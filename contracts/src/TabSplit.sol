// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {SafeERC20} from "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
// Storage-based guard (not ReentrancyGuardTransient): Aevum runs the Shanghai EVM, no TSTORE.
import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/// @notice EIP-3009 (USDC-style) signed transfers. tUSD8 on Aevum implements this.
/// @dev Same interface as the Aevum starter kit's Checkout (github.com/qday-io/aevum-starter-kit, MIT).
interface IERC3009 {
    function receiveWithAuthorization(
        address from,
        address to,
        uint256 value,
        uint256 validAfter,
        uint256 validBefore,
        bytes32 nonce,
        uint8 v,
        bytes32 r,
        bytes32 s
    ) external;
}

/// @title TabSplit
/// @notice All-or-nothing group payments in one stablecoin.
///
///         An organizer opens a *tab*: who gets paid (the payee), a deadline, and a fixed share
///         for each participant. Participants pay their own share (or a friend covers it), either
///         with approve + pay or with a gasless EIP-3009 signature that anyone can relay.
///
///         - The money waits in this contract. Nobody, not even the organizer, can take it out early.
///         - The payment that completes the tab sends the full total to the payee in the same transaction.
///         - If the deadline passes first, or the organizer cancels, every payer gets their money
///           back. Anyone can trigger the refunds, so they never depend on the organizer.
///         - Shares and payee are fixed at creation, so a payer always knows what they pay and to whom.
contract TabSplit is ReentrancyGuard {
    using SafeERC20 for IERC20;

    enum Status {
        None, //      no tab with this id
        Open, //      collecting shares
        Settled, //   fully paid, total sent to the payee
        Cancelled, // organizer cancelled; payers can be refunded
        Expired //    deadline passed before it was fully paid; payers can be refunded
    }

    struct Tab {
        address organizer;
        uint64 deadline;
        Status status;
        uint8 participantCount;
        uint8 paidCount;
        address payee;
        // Block numbers let a UI fetch each receipt with a one-block eth_getLogs call instead of
        // scanning history (Aevum caps eth_getLogs at 1,000 blocks per request).
        uint48 createdBlock;
        uint48 closedBlock; // block where it was settled, cancelled or marked expired (0 while open)
        uint128 total;
        uint128 collected; // currently held for this tab
    }

    struct Share {
        uint128 amount;
        uint40 paidAt; //      timestamp, 0 = unpaid
        uint40 paidBlock; //   block of the SharePaid event
        uint40 refundBlock; // block of the ShareRefunded event, 0 = not refunded
        address paidBy; //     who paid it (the participant, or a friend covering them); refunds go here
    }

    /// @notice Everything needed to open a tab (a struct keeps `createTab` under the EVM stack limit).
    struct NewTab {
        bytes32 salt; //            any random value; the tab id is tabIdOf(organizer, salt)
        address payee; //           who receives the total once every share is paid
        uint64 deadline; //         unix seconds; after it an unfinished tab can be refunded
        string title; //            shown in the app, max 80 bytes
        address[] participants; //  max 50, no duplicates
        uint256[] amounts; //       one share per participant, in token units (tUSD8 has 6 decimals)
        string[] labels; //         optional nicknames, max 32 bytes each
    }

    /// @notice An EIP-3009 `ReceiveWithAuthorization` signature, minus the parts the contract fills in
    ///         itself (`to` = this contract, `value` = the share, `nonce` = authorizationNonce).
    struct Authorization {
        address from; //       who signed and whose tokens move
        uint256 validAfter;
        uint256 validBefore;
        uint8 v;
        bytes32 r;
        bytes32 s;
    }

    uint256 public constant MAX_PARTICIPANTS = 50;
    uint256 public constant MIN_DURATION = 60; // seconds
    uint256 public constant MAX_DURATION = 180 days;
    uint256 public constant MAX_TITLE_BYTES = 80;
    uint256 public constant MAX_LABEL_BYTES = 32;

    IERC20 public immutable token;

    mapping(bytes32 tabId => Tab) private _tabs;
    mapping(bytes32 tabId => address[]) private _participants;
    mapping(bytes32 tabId => mapping(address participant => Share)) private _shares;

    event TabCreated(
        bytes32 indexed tabId,
        address indexed organizer,
        address indexed payee,
        uint256 total,
        uint64 deadline,
        uint256 participantCount,
        string title
    );
    event ShareAssigned(bytes32 indexed tabId, address indexed participant, uint256 amount, string label);
    event SharePaid(
        bytes32 indexed tabId,
        address indexed participant,
        address indexed paidBy,
        uint256 amount,
        bool gasless
    );
    event TabSettled(bytes32 indexed tabId, address indexed payee, uint256 total);
    event TabCancelled(bytes32 indexed tabId);
    event TabExpired(bytes32 indexed tabId);
    event ShareRefunded(
        bytes32 indexed tabId, address indexed participant, address indexed to, uint256 amount
    );

    error ZeroAddress();
    error TabExists(bytes32 tabId);
    error UnknownTab(bytes32 tabId);
    error BadParticipants();
    error DuplicateParticipant(address participant);
    error ZeroShare(address participant);
    error BadDeadline();
    error TextTooLong();
    error TotalTooLarge();
    error NotOpen(bytes32 tabId, Status status);
    error PastDeadline(bytes32 tabId);
    error NotParticipant(bytes32 tabId, address account);
    error AlreadyPaid(bytes32 tabId, address participant);
    error NotOrganizer();
    error NotRefundable(bytes32 tabId);
    error NothingToRefund(bytes32 tabId, address participant);

    constructor(IERC20 token_) {
        if (address(token_) == address(0)) revert ZeroAddress();
        token = token_;
    }

    // ------------------------------------------------------------------ create

    /// @notice Open a tab. The id is `tabIdOf(msg.sender, t.salt)`, so nobody can claim your id first.
    ///         `t.labels` are optional nicknames shown in the app (empty, or one per participant).
    ///         They are public on chain: use first names or emoji, not personal data.
    function createTab(NewTab calldata t) external returns (bytes32 tabId) {
        tabId = tabIdOf(msg.sender, t.salt);
        if (_tabs[tabId].status != Status.None) revert TabExists(tabId);
        if (t.payee == address(0)) revert ZeroAddress();
        uint256 n = t.participants.length;
        if (n == 0 || n > MAX_PARTICIPANTS || t.amounts.length != n) revert BadParticipants();
        if (t.labels.length != 0 && t.labels.length != n) revert BadParticipants();
        if (t.deadline < block.timestamp + MIN_DURATION || t.deadline > block.timestamp + MAX_DURATION) {
            revert BadDeadline();
        }
        if (bytes(t.title).length > MAX_TITLE_BYTES) revert TextTooLong();

        uint256 total = _assignShares(tabId, t);
        Tab storage tab = _tabs[tabId];
        tab.organizer = msg.sender;
        tab.deadline = t.deadline;
        tab.status = Status.Open;
        tab.participantCount = uint8(n);
        tab.payee = t.payee;
        tab.createdBlock = uint48(block.number);
        tab.total = uint128(total);
        emit TabCreated(tabId, msg.sender, t.payee, total, t.deadline, n, t.title);
    }

    // ------------------------------------------------------------------ pay

    /// @notice Pay your own share. Approve this contract for your share first.
    function payShare(bytes32 tabId) external nonReentrant {
        _payFrom(tabId, msg.sender, msg.sender);
    }

    /// @notice Cover someone else's share with your tokens. Refunds, if any, come back to you.
    function payShareFor(bytes32 tabId, address participant) external nonReentrant {
        _payFrom(tabId, participant, msg.sender);
    }

    /// @notice Pay `participant`'s share with an EIP-3009 `ReceiveWithAuthorization` signed by `from`.
    ///         Anyone can submit it (a relayer, the organizer, a friend). `from` needs no gas.
    /// @dev The signed `to` must be this contract, `value` must be the share, and `nonce` must be
    ///      `authorizationNonce(tabId, participant)`. That binds the signature to one share of one tab:
    ///      it can't be replayed, redirected, or used for a different amount.
    function payShareWithAuthorization(bytes32 tabId, address participant, Authorization calldata auth)
        external
        nonReentrant
    {
        uint256 amount = _record(tabId, participant, auth.from, true);
        _pullWithAuthorization(auth, amount, authorizationNonce(tabId, participant));
        _settleIfComplete(tabId);
    }

    // ------------------------------------------------------------------ cancel / refund

    /// @notice Organizer only: stop collecting. Everything paid so far becomes refundable.
    function cancel(bytes32 tabId) external {
        Tab storage tab = _tabs[tabId];
        if (tab.status == Status.None) revert UnknownTab(tabId);
        if (msg.sender != tab.organizer) revert NotOrganizer();
        if (tab.status != Status.Open) revert NotOpen(tabId, tab.status);
        tab.status = Status.Cancelled;
        tab.closedBlock = uint48(block.number);
        emit TabCancelled(tabId);
    }

    /// @notice Send `participant`'s payment back to whoever paid it. Anyone can call this once the
    ///         tab is cancelled or past its deadline without being fully paid.
    function refund(bytes32 tabId, address participant) external nonReentrant {
        _openRefunds(tabId);
        if (!_refund(tabId, participant)) revert NothingToRefund(tabId, participant);
    }

    /// @notice Refund every payer of the tab in one transaction. Returns how many were refunded.
    /// @dev If one transfer fails (for example a blacklisted payer), use `refund` for the others.
    function refundAll(bytes32 tabId) external nonReentrant returns (uint256 count) {
        _openRefunds(tabId);
        address[] storage list = _participants[tabId];
        for (uint256 i; i < list.length; ++i) {
            if (_refund(tabId, list[i])) ++count;
        }
    }

    // ------------------------------------------------------------------ views

    function tabIdOf(address organizer, bytes32 salt) public pure returns (bytes32) {
        return keccak256(abi.encode(organizer, salt));
    }

    /// @notice The EIP-3009 nonce to sign when paying `participant`'s share of `tabId` through this contract.
    function authorizationNonce(bytes32 tabId, address participant) public view returns (bytes32) {
        return keccak256(abi.encode(address(this), tabId, participant));
    }

    function getTab(bytes32 tabId) external view returns (Tab memory) {
        return _tabs[tabId];
    }

    /// @notice Like `getTab(...).status`, but reports `Expired` as soon as the deadline passes.
    function statusOf(bytes32 tabId) public view returns (Status) {
        Tab storage tab = _tabs[tabId];
        if (tab.status == Status.Open && block.timestamp > tab.deadline) return Status.Expired;
        return tab.status;
    }

    function participantsOf(bytes32 tabId) external view returns (address[] memory) {
        return _participants[tabId];
    }

    function shareOf(bytes32 tabId, address participant) external view returns (Share memory) {
        return _shares[tabId][participant];
    }

    // ------------------------------------------------------------------ internal

    function _assignShares(bytes32 tabId, NewTab calldata t) private returns (uint256 total) {
        for (uint256 i; i < t.participants.length; ++i) {
            address p = t.participants[i];
            uint256 amount = t.amounts[i];
            if (p == address(0)) revert ZeroAddress();
            if (amount == 0) revert ZeroShare(p);
            if (_shares[tabId][p].amount != 0) revert DuplicateParticipant(p);
            total += amount;
            if (total > type(uint128).max) revert TotalTooLarge();
            _shares[tabId][p].amount = uint128(amount);
            _participants[tabId].push(p);
            _emitAssigned(tabId, p, amount, t.labels, i);
        }
    }

    function _emitAssigned(bytes32 tabId, address p, uint256 amount, string[] calldata labels, uint256 i)
        private
    {
        if (labels.length == 0) {
            emit ShareAssigned(tabId, p, amount, "");
            return;
        }
        if (bytes(labels[i]).length > MAX_LABEL_BYTES) revert TextTooLong();
        emit ShareAssigned(tabId, p, amount, labels[i]);
    }

    function _payFrom(bytes32 tabId, address participant, address payer) private {
        uint256 amount = _record(tabId, participant, payer, false);
        token.safeTransferFrom(payer, address(this), amount);
        _settleIfComplete(tabId);
    }

    /// @dev Checks and effects for a payment. Returns the share amount the caller must then pull in.
    function _record(bytes32 tabId, address participant, address payer, bool gasless)
        private
        returns (uint256 amount)
    {
        Tab storage tab = _tabs[tabId];
        if (tab.status != Status.Open) revert NotOpen(tabId, tab.status);
        if (block.timestamp > tab.deadline) revert PastDeadline(tabId);
        Share storage share = _shares[tabId][participant];
        amount = share.amount;
        if (amount == 0) revert NotParticipant(tabId, participant);
        if (share.paidAt != 0) revert AlreadyPaid(tabId, participant);
        if (payer == address(0)) revert ZeroAddress();

        share.paidAt = uint40(block.timestamp);
        share.paidBlock = uint40(block.number);
        share.paidBy = payer;
        tab.collected += uint128(amount);
        tab.paidCount += 1;
        emit SharePaid(tabId, participant, payer, amount, gasless);
    }

    function _pullWithAuthorization(Authorization calldata auth, uint256 amount, bytes32 nonce) private {
        IERC3009(address(token))
            .receiveWithAuthorization(
                auth.from,
                address(this),
                amount,
                auth.validAfter,
                auth.validBefore,
                nonce,
                auth.v,
                auth.r,
                auth.s
            );
    }

    function _settleIfComplete(bytes32 tabId) private {
        Tab storage tab = _tabs[tabId];
        if (tab.paidCount != tab.participantCount) return;
        uint256 total = tab.collected;
        tab.status = Status.Settled;
        tab.closedBlock = uint48(block.number);
        tab.collected = 0;
        token.safeTransfer(tab.payee, total);
        emit TabSettled(tabId, tab.payee, total);
    }

    function _openRefunds(bytes32 tabId) private {
        Tab storage tab = _tabs[tabId];
        if (tab.status == Status.Open && block.timestamp > tab.deadline) {
            tab.status = Status.Expired;
            tab.closedBlock = uint48(block.number);
            emit TabExpired(tabId);
        }
        if (tab.status != Status.Cancelled && tab.status != Status.Expired) revert NotRefundable(tabId);
    }

    function _refund(bytes32 tabId, address participant) private returns (bool) {
        Share storage share = _shares[tabId][participant];
        if (share.paidAt == 0 || share.refundBlock != 0) return false;
        share.refundBlock = uint40(block.number);
        uint256 amount = share.amount;
        _tabs[tabId].collected -= uint128(amount);
        token.safeTransfer(share.paidBy, amount);
        emit ShareRefunded(tabId, participant, share.paidBy, amount);
        return true;
    }
}
