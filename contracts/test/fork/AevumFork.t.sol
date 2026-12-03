// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {IERC20} from "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import {TabSplit} from "../../src/TabSplit.sol";
import {TabSplitBase, IUSD8} from "../TabSplitBase.sol";

/// @notice TabSplit against the REAL tUSD8 (FiatToken v2, EIP-3009) on a local fork of Aevum testnet.
///         No funds needed: `deal` writes balances into the fork only.
///         Run with: make test-fork
contract AevumForkTest is TabSplitBase {
    IUSD8 constant TUSD8 = IUSD8(0x456569838f1d43009A91ebA4263147Afd7233483);

    function setUp() public {
        require(block.chainid == 44005, "run with --fork-url https://rpc-test.qday.info");
        usd = TUSD8;
        tabs = new TabSplit(IERC20(address(TUSD8)));
        _setUpBase();
    }

    function _fund(address to, uint256 amount) internal override {
        deal(address(TUSD8), to, amount);
    }

    function test_fork_tusd8Domain() public view {
        bytes32 expected = keccak256(
            abi.encode(
                keccak256(
                    "EIP712Domain(string name,string version,uint256 chainId,address verifyingContract)"
                ),
                keccak256("tUSD8"),
                keccak256("2"),
                uint256(44005),
                address(TUSD8)
            )
        );
        assertEq(TUSD8.DOMAIN_SEPARATOR(), expected);
    }

    function test_fork_mixedModesSettleToPayee() public {
        bytes32 id = _open();
        _payStandard(id, carol);
        _payGasless(id, alice, aliceKey);
        assertEq(TUSD8.balanceOf(address(tabs)), A + C);
        _payGasless(id, bob, bobKey);
        assertEq(TUSD8.balanceOf(payee), A + B + C);
        assertEq(TUSD8.balanceOf(address(tabs)), 0);
        assertTrue(TUSD8.authorizationState(alice, tabs.authorizationNonce(id, alice)));
        assertEq(uint8(tabs.statusOf(id)), uint8(TabSplit.Status.Settled));
    }

    function test_fork_signatureForWrongShareRejectedByToken() public {
        bytes32 id = _open();
        TabSplit.Authorization memory auth =
            _auth(id, alice, alice, aliceKey, A, block.timestamp + 10 minutes);
        vm.prank(relayer);
        vm.expectRevert(); // FiatToken: invalid signature (nonce bound to alice's share)
        tabs.payShareWithAuthorization(id, bob, auth);
    }

    function test_fork_expiredTabRefundsEveryPayer() public {
        bytes32 id = _open();
        _payStandard(id, alice);
        _payGasless(id, bob, bobKey);
        vm.warp(block.timestamp + 1 days + 1);
        vm.prank(relayer);
        assertEq(tabs.refundAll(id), 2);
        assertEq(TUSD8.balanceOf(alice), 100e6);
        assertEq(TUSD8.balanceOf(bob), 100e6);
        assertEq(TUSD8.balanceOf(payee), 0);
    }
}
