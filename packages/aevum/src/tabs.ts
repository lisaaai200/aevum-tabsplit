import { encodeAbiParameters, keccak256, toHex, type Address, type Hex } from "viem";

/** Same as TabSplit.tabIdOf(organizer, salt). */
export function tabIdOf(organizer: Address, salt: Hex): Hex {
  return keccak256(encodeAbiParameters([{ type: "address" }, { type: "bytes32" }], [organizer, salt]));
}

/** A random salt, so tab ids can't be guessed (and links can't be enumerated). */
export function newSalt(): Hex {
  return keccak256(toHex(crypto.getRandomValues(new Uint8Array(32))));
}

/**
 * Splits `total` (token units) into `n` shares that add up exactly: the first `total % n` people
 * pay one unit more. 10.00 / 3 → 3.34, 3.33, 3.33.
 */
export function splitEvenly(total: bigint, n: number): bigint[] {
  if (n <= 0) return [];
  const base = total / BigInt(n);
  const extra = Number(total % BigInt(n));
  return Array.from({ length: n }, (_, i) => base + (i < extra ? 1n : 0n));
}
