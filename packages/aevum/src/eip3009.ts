import type { Address, Hex } from "viem";
import { tusd8Domain } from "./contracts";

// Adapted from the Aevum starter kit (github.com/qday-io/aevum-starter-kit, MIT).

/** EIP-712 types for the message a payer signs to pay `TabSplit.payShareWithAuthorization`. */
export const receiveWithAuthorizationTypes = {
  ReceiveWithAuthorization: [
    { name: "from", type: "address" },
    { name: "to", type: "address" },
    { name: "value", type: "uint256" },
    { name: "validAfter", type: "uint256" },
    { name: "validBefore", type: "uint256" },
    { name: "nonce", type: "bytes32" },
  ],
} as const;

export interface ShareAuthorization {
  from: Address;
  /** Must be the TabSplit contract. */
  to: Address;
  /** Must be the share amount (TabSplit.shareOf(tabId, participant).amount). */
  value: bigint;
  validAfter: bigint;
  validBefore: bigint;
  /** Must be `TabSplit.authorizationNonce(tabId, participant)`. */
  nonce: Hex;
}

/**
 * Typed data for `signTypedData` (viem / wagmi). Pass the result straight to the wallet.
 *
 *   const sig = await walletClient.signTypedData({ account, ...shareTypedData(...) })
 */
export function shareTypedData(chainId: number, token: Address, message: ShareAuthorization) {
  return {
    domain: tusd8Domain(chainId, token),
    types: receiveWithAuthorizationTypes,
    primaryType: "ReceiveWithAuthorization" as const,
    message,
  };
}

/** A signature window that is valid at once (validAfter = 0, so clock drift can't reject it) and lasts `seconds`. */
export function authorizationWindow(seconds = 600, nowMs = Date.now()) {
  const now = BigInt(Math.floor(nowMs / 1000));
  return { validAfter: 0n, validBefore: now + BigInt(seconds) };
}

/** Splits a 65-byte signature into the `Authorization` struct `payShareWithAuthorization` takes. */
export function toAuthorization(from: Address, validAfter: bigint, validBefore: bigint, sig: { v?: bigint; yParity?: number; r: Hex; s: Hex }) {
  const v = sig.v !== undefined ? Number(sig.v) : 27 + (sig.yParity ?? 0);
  return { from, validAfter, validBefore, v, r: sig.r, s: sig.s } as const;
}
