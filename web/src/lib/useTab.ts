"use client";

import { TAB_STATUS, tabSplitAbi, type TabStatus } from "@aevum-kit/aevum";
import { useQuery } from "@tanstack/react-query";
import { parseEventLogs, toHex, type Address, type Hash, type Hex, type PublicClient } from "viem";
import { usePublicClient } from "wagmi";
import { useNetwork } from "./network";

export interface TabShare {
  participant: Address;
  label: string;
  amount: bigint;
  paidAt: number;
  paidBlock: bigint;
  refundBlock: bigint;
  paidBy: Address;
  gasless?: boolean;
  payTx?: Hash;
  refundTx?: Hash;
}

export interface TabEvent {
  kind: "Created" | "Paid" | "Settled" | "Cancelled" | "Expired" | "Refunded";
  block: bigint;
  tx: Hash;
  participant?: Address;
  by?: Address;
  amount?: bigint;
  gasless?: boolean;
}

export interface TabView {
  id: Hex;
  title: string;
  organizer: Address;
  payee: Address;
  deadline: bigint;
  status: TabStatus;
  total: bigint;
  collected: bigint;
  paidCount: number;
  participantCount: number;
  createdBlock: bigint;
  closedBlock: bigint;
  shares: TabShare[];
  events: TabEvent[];
}

/**
 * Everything about one tab: state from the contract, and receipts from the event logs.
 *
 * Aevum serves at most 1,000 blocks per eth_getLogs call, so instead of scanning history the
 * contract stores the block of every receipt (createdBlock, paidBlock, refundBlock, closedBlock)
 * and we fetch exactly those blocks, filtered by the tab id topic. A tab with 10 payments costs
 * about a dozen tiny log requests, however old it is.
 */
export async function loadTab(client: PublicClient, address: Address, id: Hex): Promise<TabView | null> {
  const [tab, status, participants] = await Promise.all([
    client.readContract({ address, abi: tabSplitAbi, functionName: "getTab", args: [id] }),
    client.readContract({ address, abi: tabSplitAbi, functionName: "statusOf", args: [id] }),
    client.readContract({ address, abi: tabSplitAbi, functionName: "participantsOf", args: [id] }),
  ]);
  if (tab.status === 0) return null;
  const rawShares = await Promise.all(
    participants.map((p) => client.readContract({ address, abi: tabSplitAbi, functionName: "shareOf", args: [id, p] })),
  );

  const blocks = new Set<bigint>([BigInt(tab.createdBlock)]);
  if (tab.closedBlock) blocks.add(BigInt(tab.closedBlock));
  for (const s of rawShares) {
    if (s.paidBlock) blocks.add(BigInt(s.paidBlock));
    if (s.refundBlock) blocks.add(BigInt(s.refundBlock));
  }
  const raw = (
    await Promise.all(
      [...blocks].map((b) =>
        client.request({
          method: "eth_getLogs",
          params: [{ address, fromBlock: toHex(b), toBlock: toHex(b), topics: [null, id] }],
        } as never) as Promise<never[]>,
      ),
    )
  ).flat();
  const logs = parseEventLogs({ abi: tabSplitAbi, logs: raw });

  let title = "";
  const labels = new Map<string, string>();
  const events: TabEvent[] = [];
  for (const log of logs) {
    const base = { block: log.blockNumber, tx: log.transactionHash };
    switch (log.eventName) {
      case "TabCreated":
        title = log.args.title;
        events.push({ kind: "Created", ...base, by: log.args.organizer, amount: log.args.total });
        break;
      case "ShareAssigned":
        labels.set(log.args.participant.toLowerCase(), log.args.label);
        break;
      case "SharePaid":
        events.push({ kind: "Paid", ...base, participant: log.args.participant, by: log.args.paidBy, amount: log.args.amount, gasless: log.args.gasless });
        break;
      case "TabSettled":
        events.push({ kind: "Settled", ...base, by: log.args.payee, amount: log.args.total });
        break;
      case "TabCancelled":
        events.push({ kind: "Cancelled", ...base });
        break;
      case "TabExpired":
        events.push({ kind: "Expired", ...base });
        break;
      case "ShareRefunded":
        events.push({ kind: "Refunded", ...base, participant: log.args.participant, by: log.args.to, amount: log.args.amount });
        break;
    }
  }
  events.sort((a, b) => (a.block === b.block ? 0 : a.block < b.block ? -1 : 1));

  const shares: TabShare[] = participants.map((p, i) => {
    const s = rawShares[i];
    const key = p.toLowerCase();
    const paid = events.find((e) => e.kind === "Paid" && e.participant?.toLowerCase() === key);
    const refunded = events.find((e) => e.kind === "Refunded" && e.participant?.toLowerCase() === key);
    return {
      participant: p,
      label: labels.get(key) ?? "",
      amount: s.amount,
      paidAt: Number(s.paidAt),
      paidBlock: BigInt(s.paidBlock),
      refundBlock: BigInt(s.refundBlock),
      paidBy: s.paidBy,
      gasless: paid?.gasless,
      payTx: paid?.tx,
      refundTx: refunded?.tx,
    };
  });

  return {
    id,
    title,
    organizer: tab.organizer,
    payee: tab.payee,
    deadline: tab.deadline,
    status: TAB_STATUS[status] ?? "None",
    total: tab.total,
    collected: tab.collected,
    paidCount: tab.paidCount,
    participantCount: tab.participantCount,
    createdBlock: BigInt(tab.createdBlock),
    closedBlock: BigInt(tab.closedBlock),
    shares,
    events,
  };
}

/** Live view of one tab; polls every 4 s (Aevum has no WebSocket RPC). */
export function useTab(id: Hex | undefined) {
  const { net } = useNetwork();
  const client = usePublicClient({ chainId: net.chain.id }) as PublicClient | undefined;
  return useQuery({
    queryKey: ["tab", net.chain.id, net.tabSplit, id],
    enabled: Boolean(client && net.tabSplit && id),
    queryFn: () => loadTab(client!, net.tabSplit!, id!),
    refetchInterval: 4000,
  });
}

/** Tabs this browser created or opened, newest first (just a convenience list, kept locally). */
const RECENT_KEY = "tabsplit:recent";
export interface RecentTab {
  id: Hex;
  chainId: number;
  title: string;
  at: number;
}
export function rememberTab(t: RecentTab) {
  try {
    const list = recentTabs().filter((r) => !(r.id === t.id && r.chainId === t.chainId));
    localStorage.setItem(RECENT_KEY, JSON.stringify([t, ...list].slice(0, 20)));
  } catch {
    // storage blocked: fine
  }
}
export function recentTabs(): RecentTab[] {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? "[]") as RecentTab[];
  } catch {
    return [];
  }
}
