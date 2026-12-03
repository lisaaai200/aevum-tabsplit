"use client";

import { addressUrl } from "@aevum-kit/aevum";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { isTabId, short, tabLabel } from "@/lib/format";
import { useNetwork } from "@/lib/network";
import { recentTabs, type RecentTab } from "@/lib/useTab";

const FLOW = [
  { n: "01", title: "Open a tab", text: "Who gets paid, by when, and a fixed share for each friend. One transaction." },
  { n: "02", title: "Share the link", text: "Send the link or show the QR code. Everyone sees the same live progress." },
  { n: "03", title: "Everyone pays their share", text: "In tUSD8. Sign once and a relayer pays the gas, or approve and pay yourself." },
  { n: "04", title: "Auto-settle or auto-refund", text: "The last share pays the payee in the same transaction. Miss the deadline and every payer gets their money back." },
];

export default function Home() {
  const router = useRouter();
  const { net } = useNetwork();
  const [open, setOpen] = useState("");
  const [recent, setRecent] = useState<RecentTab[]>([]);
  useEffect(() => setRecent(recentTabs().filter((r) => r.chainId === net.chain.id)), [net.chain.id]);

  const parsed = (() => {
    const m = /0x[0-9a-fA-F]{64}/.exec(open);
    return m && isTabId(m[0]) ? m[0] : null;
  })();

  return (
    <main className="shell">
      <section className="hero">
        <div>
          <p className="eyebrow">Group payments on QDay Aevum</p>
          <h1>Split the bill. Settle in tUSD8. Nobody fronts the money.</h1>
          <p className="lede">
            TabSplit collects everyone&apos;s share into an on-chain escrow. When the last share lands, the whole amount goes to the payee
            in the same transaction. If the tab isn&apos;t complete by the deadline, everyone gets refunded. Friends without gas just sign.
          </p>
          <div className="actions">
            <Link className="btn big" href="/new">
              Open a tab
            </Link>
            <Link className="btn big secondary" href="/docs">
              How it works
            </Link>
          </div>
        </div>
        <div className="card stack">
          <h2>Why not just send money to the organizer?</h2>
          <ul>
            <li>
              <strong>No one carries the risk.</strong> The organizer doesn&apos;t pay up front and chase friends; friends don&apos;t pay into a
              tab that never happens.
            </li>
            <li>
              <strong>All or nothing.</strong> The payee gets the full total or nobody pays. Refunds are permissionless.
            </li>
            <li>
              <strong>Fixed terms.</strong> Shares, payee and deadline are locked at creation. Nobody can change what you owe or redirect it.
            </li>
            <li>
              <strong>Gasless for payers.</strong> An EIP-3009 signature bound to your exact share. The relayer can&apos;t change the amount,
              reuse it, or pay someone else with it.
            </li>
          </ul>
          <p className="fine">
            Contract on {net.label}:{" "}
            {net.tabSplit ? (
              net.hasExplorer ? (
                <a href={addressUrl(net.tabSplit)} target="_blank" rel="noreferrer">
                  {short(net.tabSplit)}
                </a>
              ) : (
                <code>{short(net.tabSplit)}</code>
              )
            ) : (
              "not deployed yet"
            )}
          </p>
        </div>
      </section>

      <section className="flow" aria-label="How it works">
        {FLOW.map((f) => (
          <div key={f.n} className="card">
            <span className="n">{f.n}</span>
            <h2>{f.title}</h2>
            <p>{f.text}</p>
          </div>
        ))}
      </section>

      <section className="grid-2">
        <div className="card stack">
          <h2>Got a link?</h2>
          <p className="sub">Paste a TabSplit link or tab id to see it and pay your share.</p>
          <form
            className="copy-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (parsed) router.push(`/tab?id=${parsed}`);
            }}
          >
            <input className="field" placeholder="https://…/tab?id=0x… or 0x…" value={open} onChange={(e) => setOpen(e.target.value)} />
            <button className="btn" type="submit" disabled={!parsed}>
              Open
            </button>
          </form>
        </div>
        <div className="card stack">
          <h2>Your recent tabs</h2>
          {recent.length === 0 ? (
            <p className="sub">Tabs you open or create in this browser show up here.</p>
          ) : (
            <ul className="feed">
              {recent.map((r) => (
                <li key={r.id}>
                  <Link href={`/tab?id=${r.id}`}>{r.title || "Untitled tab"}</Link>
                  <span className="mono fine">{tabLabel(r.id)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </main>
  );
}
