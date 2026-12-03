"use client";

// Adapted from the Aevum starter kit's activity page (github.com/qday-io/aevum-starter-kit, MIT).
import { MAX_LOG_RANGE, tabSplitAbi, txUrl } from "@aevum-kit/aevum";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useState } from "react";
import { parseEventLogs, toHex, type PublicClient } from "viem";
import { usePublicClient } from "wagmi";
import { useToken } from "@/components/useToken";
import { money, short, tabLabel } from "@/lib/format";
import { useNetwork } from "@/lib/network";

const WINDOWS = [
  { blocks: 1_000n, label: "Last 1k blocks" },
  { blocks: 5_000n, label: "Last 5k blocks" },
  { blocks: 20_000n, label: "Last 20k blocks" },
];

const KIND: Record<string, string> = {
  TabCreated: "Tab opened",
  SharePaid: "Share paid",
  TabSettled: "Settled → payee",
  TabCancelled: "Cancelled",
  TabExpired: "Expired",
  ShareRefunded: "Refunded",
};

export default function ActivityPage() {
  const { net } = useNetwork();
  const client = usePublicClient({ chainId: net.chain.id }) as PublicClient | undefined;
  const token = useToken();
  const [windowSize, setWindowSize] = useState(5_000n);
  const [progress, setProgress] = useState(0);

  const logs = useQuery({
    queryKey: ["tab-activity", net.chain.id, net.tabSplit, windowSize.toString()],
    enabled: Boolean(client && net.tabSplit),
    refetchInterval: 15_000,
    queryFn: async () => {
      const head = await client!.getBlockNumber();
      let from = head > windowSize ? head - windowSize + 1n : 0n;
      if (net.deployBlock !== undefined && net.deployBlock > from) from = net.deployBlock;
      // One eth_getLogs per 1,000 blocks (Aevum's cap), all TabSplit events at once.
      const raw: never[] = [];
      for (let start = from; start <= head; start += MAX_LOG_RANGE) {
        const stop = start + MAX_LOG_RANGE - 1n > head ? head : start + MAX_LOG_RANGE - 1n;
        raw.push(...((await client!.request({ method: "eth_getLogs", params: [{ address: net.tabSplit!, fromBlock: toHex(start), toBlock: toHex(stop) }] } as never)) as never[]));
        setProgress(Number(((stop - from + 1n) * 100n) / (head - from + 1n || 1n)));
      }
      const parsed = parseEventLogs({ abi: tabSplitAbi, logs: raw }).filter((l) => l.eventName !== "ShareAssigned");
      return { from, head, items: parsed.reverse() };
    },
  });

  const items = logs.data?.items ?? [];
  const settled = items.filter((l) => l.eventName === "TabSettled");
  const volume = settled.reduce((s, l) => s + (l.eventName === "TabSettled" ? l.args.total : 0n), 0n);

  return (
    <main className="shell">
      <div className="page-head">
        <div>
          <p className="eyebrow">Live on {net.chain.name}</p>
          <h1>Activity</h1>
          <p className="lede">Every tab opened, share paid, payout and refund, read straight from the TabSplit contract in 1,000-block chunks.</p>
        </div>
        {logs.data && (
          <div className="score">
            <span className="score-num">{settled.length}</span>
            <span className="fine">
              tabs settled · {money(volume, token.decimals)} {token.symbol} paid out
            </span>
          </div>
        )}
      </div>

      {!net.tabSplit ? (
        <div className="card empty">
          No TabSplit configured for {net.label}. Set <code>NEXT_PUBLIC_TABSPLIT_{net.key.toUpperCase()}</code>.
        </div>
      ) : (
        <section className="card flush">
          <div className="check-top" style={{ padding: "14px 16px", alignItems: "center" }}>
            <div className="net-switch" role="radiogroup" aria-label="Range">
              {WINDOWS.map((w) => (
                <button key={w.label} type="button" role="radio" aria-checked={w.blocks === windowSize} onClick={() => setWindowSize(w.blocks)}>
                  {w.label}
                </button>
              ))}
            </div>
            <span className="fine">
              {logs.isFetching ? `Scanning… ${progress}%` : logs.data ? `blocks ${logs.data.from} → ${logs.data.head}` : ""}
            </span>
          </div>
          {logs.isFetching && !logs.data && (
            <div className="progress" style={{ margin: "0 16px 12px" }}>
              <span style={{ width: `${progress}%` }} />
            </div>
          )}
          {items.length === 0 ? (
            <div className="empty">{logs.isLoading ? "Loading…" : logs.error ? String(logs.error) : "Nothing in this range yet."}</div>
          ) : (
            <div className="table-wrap">
              <table className="data">
                <thead>
                  <tr>
                    <th>Event</th>
                    <th>Tab</th>
                    <th>Who</th>
                    <th className="right">Amount</th>
                    <th className="right">Tx</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((l, i) => {
                    const a = l.args as Record<string, unknown>;
                    const amount = (a.amount ?? a.total) as bigint | undefined;
                    const who = (a.paidBy ?? a.organizer ?? a.payee ?? a.to) as string | undefined;
                    return (
                      <tr key={`${l.transactionHash}-${i}`}>
                        <td>
                          {KIND[l.eventName] ?? l.eventName}
                          {l.eventName === "SharePaid" && (a.gasless as boolean) ? <span className="tag" style={{ marginLeft: 8 }}>gasless</span> : null}
                        </td>
                        <td className="mono">
                          <Link href={`/tab?id=${a.tabId as string}`}>{tabLabel(a.tabId as `0x${string}`)}</Link>
                          {l.eventName === "TabCreated" && <span className="fine"> · {String(a.title)}</span>}
                        </td>
                        <td className="mono">{who ? short(who) : "—"}</td>
                        <td className="right num">{amount !== undefined ? `${money(amount, token.decimals)} ${token.symbol}` : "—"}</td>
                        <td className="right mono">
                          {net.hasExplorer ? (
                            <a href={txUrl(l.transactionHash)} target="_blank" rel="noreferrer">
                              {short(l.transactionHash)}
                            </a>
                          ) : (
                            short(l.transactionHash)
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </main>
  );
}
