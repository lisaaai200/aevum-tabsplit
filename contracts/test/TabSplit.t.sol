// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {TabSplit} from "../src/TabSplit.sol";
import {MockUSD8} from "../src/mocks/MockUSD8.sol";
import {TabSplitBase, IUSD8} from "./TabSplitBase.sol";

contract TabSplitTest is TabSplitBase {
    MockUSD8 internal mock;

    function setUp() public {
        mock = new MockUSD8();
        usd = IUSD8(address(mock));
        tabs = new TabSplit(IERC20(address(mock)));
        _setUpBase();
    }

    function _fund(address to, uint256 amount) internal override {
        mock.mint(to, amount);
    }

    // ------------------------------------------------------------ create

    function test_create_storesTabAndShares() public {
        uint64 deadline = uint64(block.timestamp + 1 days);
        bytes32 expected = tabs.tabIdOf(organizer, keccak256("dinner"));
        vm.expectEmit(true, true, true, true, address(tabs));
        emit TabSplit.TabCreated(expected, organizer, payee, A + B + C, deadline, 3, "Team dinner");
        bytes32 id = _open();
        assertEq(id, expected);

        TabSplit.Tab memory t = tabs.getTab(id);
        assertEq(t.organizer, organizer);
        assertEq(t.payee, payee);
        assertEq(t.deadline, deadline);
        assertEq(uint8(t.status), uint8(TabSplit.Status.Open));
        assertEq(t.participantCount, 3);
        assertEq(t.paidCount, 0);
        assertEq(t.total, A + B + C);
        assertEq(t.collected, 0);
        assertEq(t.createdBlock, block.number);
        assertEq(tabs.participantsOf(id).length, 3);
        assertEq(tabs.shareOf(id, bob).amount, B);
        assertEq(uint8(tabs.statusOf(id)), uint8(TabSplit.Status.Open));
    }

    function test_create_idIsBoundToOrganizer() public {
        bytes32 id = _open();
        // Same salt from someone else gives a different id, so nobody can squat a tab id.
        vm.prank(carol);
        bytes32 other = tabs.createTab(_input(keccak256("dinner"), uint64(block.timestamp + 1 days)));
        assertTrue(id != other);
        vm.prank(organizer);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.TabExists.selector, id));
        tabs.createTab(_input(keccak256("dinner"), uint64(block.timestamp + 1 days)));
    }

    function test_create_validation() public {
        uint64 dl = uint64(block.timestamp + 1 days);
        TabSplit.NewTab memory t;

        t = _input("a", dl);
        t.payee = address(0);
        vm.expectRevert(TabSplit.ZeroAddress.selector);
        tabs.createTab(t);

        t = _input("b", dl);
        t.participants = new address[](0);
        t.amounts = new uint256[](0);
        t.labels = new string[](0);
        vm.expectRevert(TabSplit.BadParticipants.selector);
        tabs.createTab(t);

        t = _input("c", dl);
        t.amounts = new uint256[](2);
        vm.expectRevert(TabSplit.BadParticipants.selector);
        tabs.createTab(t);

        t = _input("d", dl);
        t.labels = new string[](1);
        vm.expectRevert(TabSplit.BadParticipants.selector);
        tabs.createTab(t);

        t = _input("e", dl);
        t.participants[2] = alice;
        vm.expectRevert(abi.encodeWithSelector(TabSplit.DuplicateParticipant.selector, alice));
        tabs.createTab(t);

        t = _input("f", dl);
        t.amounts[1] = 0;
        vm.expectRevert(abi.encodeWithSelector(TabSplit.ZeroShare.selector, bob));
        tabs.createTab(t);

        t = _input("g", dl);
        t.participants[0] = address(0);
        vm.expectRevert(TabSplit.ZeroAddress.selector);
        tabs.createTab(t);

        t = _input("h", uint64(block.timestamp + 59));
        vm.expectRevert(TabSplit.BadDeadline.selector);
        tabs.createTab(t);

        t = _input("i", uint64(block.timestamp + 181 days));
        vm.expectRevert(TabSplit.BadDeadline.selector);
        tabs.createTab(t);

        t = _input("j", dl);
        t.title = "this title is way too long for a tab because it goes on and on past eighty bytes!!";
        vm.expectRevert(TabSplit.TextTooLong.selector);
        tabs.createTab(t);

        t = _input("k", dl);
        t.labels[0] = "a nickname that is longer than 32b";
        vm.expectRevert(TabSplit.TextTooLong.selector);
        tabs.createTab(t);

        t = _input("l", dl);
        t.amounts[0] = type(uint128).max;
        vm.expectRevert(TabSplit.TotalTooLarge.selector);
        tabs.createTab(t);
    }

    function test_create_maxParticipants() public {
        TabSplit.NewTab memory t = _input("big", uint64(block.timestamp + 1 days));
        t.labels = new string[](0);
        t.participants = new address[](51);
        t.amounts = new uint256[](51);
        for (uint256 i; i < 51; ++i) {
            t.participants[i] = address(uint160(1000 + i));
            t.amounts[i] = 1e6;
        }
        vm.expectRevert(TabSplit.BadParticipants.selector);
        tabs.createTab(t);

        assembly {
            mstore(mload(add(t, 0x80)), 50) // participants.length = 50
            mstore(mload(add(t, 0xa0)), 50) // amounts.length = 50
        }
        bytes32 id = tabs.createTab(t);
        assertEq(tabs.getTab(id).participantCount, 50);
    }

    // ------------------------------------------------------------ pay (standard)

    function test_pay_holdsFundsUntilComplete() public {
        bytes32 id = _open();
        vm.startPrank(alice);
        usd.approve(address(tabs), A);
        vm.expectEmit(true, true, true, true, address(tabs));
        emit TabSplit.SharePaid(id, alice, alice, A, false);
        tabs.payShare(id);
        vm.stopPrank();

        assertEq(usd.balanceOf(address(tabs)), A);
        assertEq(usd.balanceOf(payee), 0);
        TabSplit.Tab memory t = tabs.getTab(id);
        assertEq(t.collected, A);
        assertEq(t.paidCount, 1);
        TabSplit.Share memory s = tabs.shareOf(id, alice);
        assertEq(s.paidBy, alice);
        assertEq(s.paidAt, block.timestamp);
        assertEq(s.paidBlock, block.number);
    }

    function test_pay_lastShareReleasesToPayee() public {
        bytes32 id = _open();
        _payStandard(id, alice);
        _payStandard(id, bob);

        vm.startPrank(carol);
        usd.approve(address(tabs), C);
        vm.expectEmit(true, true, false, true, address(tabs));
        emit TabSplit.TabSettled(id, payee, A + B + C);
        tabs.payShare(id);
        vm.stopPrank();

        assertEq(usd.balanceOf(payee), A + B + C);
        assertEq(usd.balanceOf(address(tabs)), 0);
        assertEq(uint8(tabs.statusOf(id)), uint8(TabSplit.Status.Settled));
        assertEq(tabs.getTab(id).collected, 0);
        assertEq(tabs.getTab(id).closedBlock, block.number);
    }

    function test_pay_friendCoversShare() public {
        bytes32 id = _open();
        vm.startPrank(carol);
        usd.approve(address(tabs), B);
        vm.expectEmit(true, true, true, true, address(tabs));
        emit TabSplit.SharePaid(id, bob, carol, B, false);
        tabs.payShareFor(id, bob);
        vm.stopPrank();
        assertEq(tabs.shareOf(id, bob).paidBy, carol);
        assertEq(usd.balanceOf(bob), 100e6);

        // On cancel the refund goes to whoever actually paid (carol), not to bob.
        vm.prank(organizer);
        tabs.cancel(id);
        tabs.refund(id, bob);
        assertEq(usd.balanceOf(carol), 100e6);
        assertEq(usd.balanceOf(bob), 100e6);
    }

    function test_pay_reverts() public {
        bytes32 id = _open();

        vm.prank(relayer);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.NotParticipant.selector, id, relayer));
        tabs.payShare(id);

        vm.prank(alice);
        vm.expectRevert(); // no approval
        tabs.payShare(id);

        _payStandard(id, alice);
        vm.startPrank(alice);
        usd.approve(address(tabs), A);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.AlreadyPaid.selector, id, alice));
        tabs.payShare(id);
        vm.stopPrank();

        bytes32 unknown = keccak256("nope");
        vm.expectRevert(abi.encodeWithSelector(TabSplit.NotOpen.selector, unknown, TabSplit.Status.None));
        tabs.payShare(unknown);

        vm.warp(block.timestamp + 1 days + 1);
        vm.startPrank(bob);
        usd.approve(address(tabs), B);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.PastDeadline.selector, id));
        tabs.payShare(id);
        vm.stopPrank();
    }

    function test_pay_afterSettledReverts() public {
        bytes32 id = _open();
        _payStandard(id, alice);
        _payStandard(id, bob);
        _payStandard(id, carol);
        vm.startPrank(carol);
        usd.approve(address(tabs), C);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.NotOpen.selector, id, TabSplit.Status.Settled));
        tabs.payShareFor(id, alice);
        vm.stopPrank();
    }

    // ------------------------------------------------------------ pay (gasless EIP-3009)

    function test_gasless_relayerSubmitsAndSettles() public {
        bytes32 id = _open();
        _payStandard(id, carol);
        uint256 relayerBefore = usd.balanceOf(relayer);

        TabSplit.Authorization memory auth =
            _auth(id, alice, alice, aliceKey, A, block.timestamp + 10 minutes);
        vm.expectEmit(true, true, true, true, address(tabs));
        emit TabSplit.SharePaid(id, alice, alice, A, true);
        vm.prank(relayer);
        tabs.payShareWithAuthorization(id, alice, auth);

        _payGasless(id, bob, bobKey);

        assertEq(usd.balanceOf(payee), A + B + C);
        assertEq(usd.balanceOf(alice), 100e6 - A);
        assertEq(usd.balanceOf(relayer), relayerBefore); // the relayer never touches the money
        assertTrue(usd.authorizationState(alice, tabs.authorizationNonce(id, alice)));
        assertEq(uint8(tabs.statusOf(id)), uint8(TabSplit.Status.Settled));
    }

    function test_gasless_signatureBoundToShare() public {
        bytes32 id = _open();
        // Alice signs for her own share; a relayer can't use it to pay bob's share instead.
        TabSplit.Authorization memory auth =
            _auth(id, alice, alice, aliceKey, A, block.timestamp + 10 minutes);
        vm.prank(relayer);
        vm.expectRevert();
        tabs.payShareWithAuthorization(id, bob, auth);

        // Or on another tab with the same participants.
        vm.prank(organizer);
        bytes32 other = tabs.createTab(_input(keccak256("lunch"), uint64(block.timestamp + 1 days)));
        vm.prank(relayer);
        vm.expectRevert();
        tabs.payShareWithAuthorization(other, alice, auth);
    }

    function test_gasless_amountIsTheShare() public {
        bytes32 id = _open();
        // Signed for less than the share: the contract asks the token for the full share, so it fails.
        TabSplit.Authorization memory auth =
            _auth(id, alice, alice, aliceKey, 1, block.timestamp + 10 minutes);
        vm.prank(relayer);
        vm.expectRevert();
        tabs.payShareWithAuthorization(id, alice, auth);
        assertEq(tabs.getTab(id).paidCount, 0);
    }

    function test_gasless_noReplayAndExpiry() public {
        bytes32 id = _open();
        TabSplit.Authorization memory auth =
            _auth(id, alice, alice, aliceKey, A, block.timestamp + 10 minutes);
        vm.prank(relayer);
        tabs.payShareWithAuthorization(id, alice, auth);
        vm.prank(relayer);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.AlreadyPaid.selector, id, alice));
        tabs.payShareWithAuthorization(id, alice, auth);

        TabSplit.Authorization memory late = _auth(id, bob, bob, bobKey, B, block.timestamp + 10 minutes);
        vm.warp(block.timestamp + 11 minutes);
        vm.prank(relayer);
        vm.expectRevert();
        tabs.payShareWithAuthorization(id, bob, late);
    }

    function test_gasless_friendCoversWithSignature() public {
        bytes32 id = _open();
        // Bob signs to cover alice's share. He needs no gas; refunds would go to him.
        TabSplit.Authorization memory auth = _auth(id, alice, bob, bobKey, A, block.timestamp + 10 minutes);
        vm.prank(relayer);
        tabs.payShareWithAuthorization(id, alice, auth);
        assertEq(tabs.shareOf(id, alice).paidBy, bob);
        assertEq(usd.balanceOf(bob), 100e6 - A);
    }

    // ------------------------------------------------------------ cancel / expiry / refunds

    function test_cancel_onlyOrganizerAndOnlyOpen() public {
        bytes32 id = _open();
        vm.prank(alice);
        vm.expectRevert(TabSplit.NotOrganizer.selector);
        tabs.cancel(id);

        vm.expectRevert(abi.encodeWithSelector(TabSplit.UnknownTab.selector, bytes32(0)));
        tabs.cancel(bytes32(0));

        vm.prank(organizer);
        vm.expectEmit(true, false, false, false, address(tabs));
        emit TabSplit.TabCancelled(id);
        tabs.cancel(id);

        vm.prank(organizer);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.NotOpen.selector, id, TabSplit.Status.Cancelled));
        tabs.cancel(id);

        vm.startPrank(alice);
        usd.approve(address(tabs), A);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.NotOpen.selector, id, TabSplit.Status.Cancelled));
        tabs.payShare(id);
        vm.stopPrank();
    }

    function test_cancel_settledTabCannotBeCancelled() public {
        bytes32 id = _open();
        _payStandard(id, alice);
        _payStandard(id, bob);
        _payStandard(id, carol);
        vm.prank(organizer);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.NotOpen.selector, id, TabSplit.Status.Settled));
        tabs.cancel(id);
    }

    function test_refund_afterCancel() public {
        bytes32 id = _open();
        _payStandard(id, alice);
        _payGasless(id, bob, bobKey);
        vm.prank(organizer);
        tabs.cancel(id);

        // Anyone can trigger refunds; the money only ever goes back to the payers.
        vm.expectEmit(true, true, true, true, address(tabs));
        emit TabSplit.ShareRefunded(id, alice, alice, A);
        vm.prank(relayer);
        uint256 n = tabs.refundAll(id);
        assertEq(n, 2);
        assertEq(usd.balanceOf(alice), 100e6);
        assertEq(usd.balanceOf(bob), 100e6);
        assertEq(usd.balanceOf(address(tabs)), 0);
        assertEq(tabs.getTab(id).collected, 0);
        assertEq(tabs.shareOf(id, alice).refundBlock, block.number);

        vm.expectRevert(abi.encodeWithSelector(TabSplit.NothingToRefund.selector, id, alice));
        tabs.refund(id, alice);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.NothingToRefund.selector, id, carol));
        tabs.refund(id, carol);
        assertEq(tabs.refundAll(id), 0);
    }

    function test_refund_afterDeadline() public {
        bytes32 id = _open();
        _payStandard(id, alice);

        vm.expectRevert(abi.encodeWithSelector(TabSplit.NotRefundable.selector, id));
        tabs.refund(id, alice);

        vm.warp(block.timestamp + 1 days + 1);
        assertEq(uint8(tabs.statusOf(id)), uint8(TabSplit.Status.Expired));
        assertEq(uint8(tabs.getTab(id).status), uint8(TabSplit.Status.Open)); // not written yet

        vm.expectEmit(true, false, false, false, address(tabs));
        emit TabSplit.TabExpired(id);
        tabs.refund(id, alice);
        assertEq(uint8(tabs.getTab(id).status), uint8(TabSplit.Status.Expired));
        assertEq(usd.balanceOf(alice), 100e6);

        vm.prank(organizer);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.NotOpen.selector, id, TabSplit.Status.Expired));
        tabs.cancel(id);
    }

    function test_refund_settledTabIsNotRefundable() public {
        bytes32 id = _open();
        _payStandard(id, alice);
        _payStandard(id, bob);
        _payStandard(id, carol);
        vm.warp(block.timestamp + 2 days);
        vm.expectRevert(abi.encodeWithSelector(TabSplit.NotRefundable.selector, id));
        tabs.refundAll(id);
    }

    // ------------------------------------------------------------ fuzz

    /// Any split, paid in any mix of modes, sends exactly the total to the payee and leaves nothing behind.
    function testFuzz_anySplitSettlesExactly(uint8 count, uint256 seed) public {
        uint256 n = bound(count, 1, 12);
        TabSplit.NewTab memory t = _input(bytes32(seed), uint64(block.timestamp + 1 days));
        t.labels = new string[](0);
        t.participants = new address[](n);
        t.amounts = new uint256[](n);
        uint256[] memory keys = new uint256[](n);
        uint256 total;
        for (uint256 i; i < n; ++i) {
            keys[i] = uint256(keccak256(abi.encode(seed, i))) % (type(uint128).max - 1) + 1;
            t.participants[i] = vm.addr(keys[i]);
            t.amounts[i] = bound(uint256(keccak256(abi.encode(seed, i, "amt"))), 1, 1_000e6);
            total += t.amounts[i];
            mock.mint(t.participants[i], t.amounts[i]);
        }
        vm.prank(organizer);
        bytes32 id = tabs.createTab(t);

        for (uint256 i; i < n; ++i) {
            if (uint256(keccak256(abi.encode(seed, i, "mode"))) % 2 == 0) {
                vm.startPrank(t.participants[i]);
                usd.approve(address(tabs), t.amounts[i]);
                tabs.payShare(id);
                vm.stopPrank();
            } else {
                _payGasless(id, t.participants[i], keys[i]);
            }
        }
        assertEq(usd.balanceOf(payee), total);
        assertEq(usd.balanceOf(address(tabs)), 0);
        assertEq(uint8(tabs.statusOf(id)), uint8(TabSplit.Status.Settled));
    }

    /// Partially paid then refunded: every payer gets exactly what they paid back, the payee gets nothing.
    function testFuzz_partialThenRefund(uint8 paidMask, bool cancelInsteadOfExpire) public {
        bytes32 id = _open();
        address[3] memory who = [alice, bob, carol];
        for (uint256 i; i < 3; ++i) {
            if (paidMask & (1 << i) != 0 && i < 2) _payStandard(id, who[i]); // never all three
        }
        if (cancelInsteadOfExpire) {
            vm.prank(organizer);
            tabs.cancel(id);
        } else {
            vm.warp(block.timestamp + 1 days + 1);
        }
        tabs.refundAll(id);
        assertEq(usd.balanceOf(alice), 100e6);
        assertEq(usd.balanceOf(bob), 100e6);
        assertEq(usd.balanceOf(carol), 100e6);
        assertEq(usd.balanceOf(payee), 0);
        assertEq(usd.balanceOf(address(tabs)), 0);
    }
}
