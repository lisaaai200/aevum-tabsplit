import { formatUnits, type Hex } from "viem";

/** Short, human-friendly label for a bytes32 tab id. */
export function tabLabel(tabId: Hex): string {
  return `#${tabId.slice(2, 6).toUpperCase()}-${tabId.slice(-4).toUpperCase()}`;
}

export function short(value: string, head = 6, tail = 4): string {
  return value.length > head + tail + 1 ? `${value.slice(0, head)}…${value.slice(-tail)}` : value;
}

/** 1250000n, 6 → "1.25" (always at least 2 decimals, like money). */
export function money(value: bigint, decimals: number): string {
  const s = formatUnits(value, decimals);
  const [i, f = ""] = s.split(".");
  return `${Number(i).toLocaleString("en-US")}.${f.padEnd(2, "0")}`;
}

export function isTabId(v: unknown): v is Hex {
  return typeof v === "string" && /^0x[0-9a-fA-F]{64}$/.test(v);
}

/** "in 3 h 20 min" / "2 days ago". */
export function relativeTime(unixSeconds: bigint | number, nowMs = Date.now()): string {
  const diff = Number(unixSeconds) - Math.floor(nowMs / 1000);
  const abs = Math.abs(diff);
  const parts =
    abs < 90 ? `${abs} s` : abs < 5400 ? `${Math.round(abs / 60)} min` : abs < 172800 ? `${Math.round(abs / 3600)} h` : `${Math.round(abs / 86400)} days`;
  return diff >= 0 ? `in ${parts}` : `${parts} ago`;
}

export function localDateTime(unixSeconds: bigint | number): string {
  return new Date(Number(unixSeconds) * 1000).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
}
