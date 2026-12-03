// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {Test} from "forge-std/Test.sol";
import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {TabSplit} from "../src/TabSplit.sol";
import {Signing} from "./Signing.sol";

interface IUSD8 is IERC20 {
    function DOMAIN_SEPARATOR() external view returns (bytes32);
    function authorizationState(address, bytes32) external view returns (bool);
}

/// @dev Shared helpers for the unit tests (MockUSD8) and the fork tests (real tUSD8).
abstract contract TabSplitBase is Test {
    IUSD8 internal usd;
    TabSplit internal tabs;

    address internal organizer = makeAddr("organizer");
    address internal payee = makeAddr("restaurant");
    address internal relayer = makeAddr("relayer");
    address internal alice;
    uint256 internal aliceKey;
    address internal bob;
    uint256 internal bobKey;
    address internal carol = makeAddr("carol");

    uint256 internal constant A = 12_500_000; // 12.50
    uint256 internal constant B = 7_250_000; //   7.25
    uint256 internal constant C = 10_000_000; // 10.00

    function _fund(address to, uint256 amount) internal virtual;

    function _setUpBase() internal {
        (alice, aliceKey) = makeAddrAndKey("alice");
        (bob, bobKey) = makeAddrAndKey("bob");
        _fund(alice, 100e6);
        _fund(bob, 100e6);
        _fund(carol, 100e6);
    }

    function _input(bytes32 salt, uint64 deadline) internal view returns (TabSplit.NewTab memory t) {
        t.salt = salt;
        t.payee = payee;
        t.deadline = deadline;
        t.title = "Team dinner";
        t.participants = new address[](3);
        t.participants[0] = alice;
        t.participants[1] = bob;
        t.participants[2] = carol;
        t.amounts = new uint256[](3);
        t.amounts[0] = A;
        t.amounts[1] = B;
        t.amounts[2] = C;
        t.labels = new string[](3);
        t.labels[0] = "Alice";
        t.labels[1] = "Bob";
        t.labels[2] = "Carol";
    }

    function _open() internal returns (bytes32 id) {
        vm.prank(organizer);
        id = tabs.createTab(_input(keccak256("dinner"), uint64(block.timestamp + 1 days)));
    }

    function _payStandard(bytes32 id, address who) internal {
        uint256 amount = tabs.shareOf(id, who).amount;
        vm.startPrank(who);
        usd.approve(address(tabs), amount);
        tabs.payShare(id);
        vm.stopPrank();
    }

    function _auth(
        bytes32 id,
        address participant,
        address from,
        uint256 key,
        uint256 value,
        uint256 validBefore
    ) internal view returns (TabSplit.Authorization memory auth) {
        Signing.Auth memory a = Signing.Auth({
            from: from,
            to: address(tabs),
            value: value,
            validAfter: 0,
            validBefore: validBefore,
            nonce: tabs.authorizationNonce(id, participant)
        });
        (uint8 v, bytes32 r, bytes32 s) = Signing.signReceive(vm, key, usd.DOMAIN_SEPARATOR(), a);
        auth = TabSplit.Authorization({from: from, validAfter: 0, validBefore: validBefore, v: v, r: r, s: s});
    }

    function _payGasless(bytes32 id, address who, uint256 key) internal {
        TabSplit.Authorization memory auth =
            _auth(id, who, who, key, tabs.shareOf(id, who).amount, block.timestamp + 10 minutes);
        vm.prank(relayer);
        tabs.payShareWithAuthorization(id, who, auth);
    }
}
