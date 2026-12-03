"use client";

import { addressUrl, authorizationWindow, erc20Abi, shareTypedData, tabSplitAbi, txUrl } from "@aevum-kit/aevum";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import type { Address, Hash, Hex } from "viem";
import { useAccount, useConfig, useReadContract } from "wagmi";
import { readContract, signTypedData, simulateContract, waitForTransactionReceipt, writeContract } from "wagmi/actions";
import { CheckIcon } from "@/components/Icons";
import { QR } from "@/components/QR";
import { useToken } from "@/components/useToken";
import { relayUrl } from "@/lib/env";
import { explain } from "@/lib/errors";
import { isTabId, localDateTime, money, relativeTime, short, tabLabel } from "@/lib/format";
import { useNetwork } from "@/lib/network";
import { rememberTab, useTab, type TabShare, type TabView } from "@/lib/useTab";

type Mode = "gasless" | "standard";

const STATUS_STYLE: Record<string, { cls: string; text: string }> = {
  Open: { cls: "warn", text: "Collecting" },
  Settled: { cls: "good", text: "Settled · paid out" },
  Cancelled: { cls: "bad", text: "Cancelled · refundable" },
  Expired: { cls: "bad", text: "Expired · refundable" },
};

export default function TabPage() {
  return (
    <Suspense fallback={<main className="shell"><div className="card empty">Loading…</div></main>}>
      <TabScreen />
    </Suspense>
  );
}

function TabScreen() {
  const params = useSearchParams();
  const raw = params.get("id");
  const id = isTabId(raw) ? (raw as Hex) : undefined;
  const { net } = useNetwork();
  const tab = useTab(id);

  useEffect(() => {
    if (tab.data && id) rememberTab({ id, chainId: net.chain.id, title: tab.data.title, at: Date.now() });
  }, [tab.data, id, net.chain.id]);

  if (!id) return <Empty text="This link has no valid tab id. Ask the organizer for the full link." />;
  if (!net.tabSplit) return <Empty text={`TabSplit isn't deployed on ${net.label}. Switch network in the header.`} />;
  if (tab.isLoading) return <Empty text="Reading the tab from Aevum…" />;
  if (tab.error) return <Empty text={`Couldn't read the tab: ${explain(tab.error)}`} />;
  if (!tab.data) return <Empty text={`No tab ${tabLabel(id)} on ${net.label}. Check the link, or switch network in the header.`} />;
  return <TabDetails tab={tab.data} fresh={params.get("new") === "1"} />;
}

function Empty({ text }: { text: string }) {
  return (
    <main className="shell">
      <div className="card empty">{text}</div>
    </main>
  );
}

function TabDetails({ tab, fresh }: { tab: TabView; fresh: boolean }) {
  const { net } = useNetwork();
  const token = useToken();
  const config = useConfig();
  const queryClient = useQueryClient();
  const { address, isConnected, chainId } = useAccount();
  const onChain = isConnected && chainId === net.chain.id;
  const me = address?.toLowerCase();
  const explorer = net.hasExplorer;

  const myShare = tab.shares.find((s) => s.participant.toLowerCase() === me);
  const [target, setTarget] = useState<Address | null>(null);
  useEffect(() => {
    if (!target && myShare && !myShare.paidAt) setTarget(myShare.participant);
  }, [myShare, target]);
  const targetShare = tab.shares.find((s) => s.participant === target);

  const relay = useQuery({
    queryKey: ["relay-status", net.chain.id, relayUrl],
    enabled: Boolean(relayUrl),
    queryFn: async () => (await fetch(`${relayUrl}?chainId=${net.chain.id}`)).json() as Promise<{ enabled: boolean }>,
  });
  const gaslessAvailable = Boolean(relayUrl && relay.data?.enabled);
  const [mode, setMode] = useState<Mode>("gasless");
  useEffect(() => {
    if (relay.isFetched || !relayUrl) setMode(gaslessAvailable ? "gasless" : "standard");
  }, [gaslessAvailable, relay.isFetched]);

  const balance = useReadContract({
    address: token.address,
    abi: erc20Abi,
    functionName: "balanceOf",
    args: address ? [address] : undefined,
    chainId: net.chain.id,
    query: { enabled: onChain && Boolean(token.address), refetchInterval: 8000 },
  });

  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastTx, setLastTx] = useState<Hash | null>(null);

  async function run(label: string, fn: () => Promise<Hash | undefined>) {
    setError(null);
    setBusy(label);
    try {
      const hash = await fn();
      if (!hash) throw new Error("Connect your wallet first.");
      const receipt = await waitForTransactionReceipt(config, { hash, chainId: net.chain.id });
      if (receipt.status !== "success") throw new Error("The transaction reverted on chain. Nothing was charged.");
      setLastTx(hash);
      await queryClient.invalidateQueries({ queryKey: ["tab"] });
      balance.refetch();
    } catch (e) {
      setError(explain(e));
    } finally {
      setBusy(null);
    }
  }

  async function payGasless(share: TabShare): Promise<Hash | undefined> {
    if (!address || !token.address || !relayUrl) return;
    const nonce = await readContract(config, { address: net.tabSplit!, abi: tabSplitAbi, functionName: "authorizationNonce", args: [tab.id, share.participant], chainId: net.chain.id });
    const { validAfter, validBefore } = authorizationWindow(600);
    setBusy("Sign in your wallet…");
    const signature = await signTypedData(config, {
      account: address,
      ...shareTypedData(net.chain.id, token.address, { from: address, to: net.tabSplit!, value: share.amount, validAfter, validBefore, nonce }),
    });
    setBusy("Relayer is submitting…");
    const res = await fetch(relayUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chainId: net.chain.id, tabId: tab.id, participant: share.participant, from: address, validAfter: validAfter.toString(), validBefore: validBefore.toString(), signature }),
    });
    const data = (await res.json()) as { hash?: Hash; error?: string };
    if (!res.ok || !data.hash) throw new Error(data.error ?? "The relayer didn't accept the payment.");
    setBusy("Confirming on Aevum…");
    return data.hash;
  }

  async function payStandard(share: TabShare): Promise<Hash | undefined> {
    if (!address || !token.address) return;
    const allowance = await readContract(config, { address: token.address, abi: erc20Abi, functionName: "allowance", args: [address, net.tabSplit!], chainId: net.chain.id });
    if (allowance < share.amount) {
      setBusy("Approve the exact share…");
      const approveHash = await writeContract(config, { address: token.address, abi: erc20Abi, functionName: "approve", args: [net.tabSplit!, share.amount], chainId: net.chain.id });
      await waitForTransactionReceipt(config, { hash: approveHash, chainId: net.chain.id });
    }
    setBusy("Confirm the payment…");
    const mine = share.participant.toLowerCase() === me;
    let hash: Hash;
    if (mine) {
      const { request } = await simulateContract(config, { account: address, address: net.tabSplit!, abi: tabSplitAbi, functionName: "payShare", args: [tab.id], chainId: net.chain.id });
      hash = await writeContract(config, request);
    } else {
      const { request } = await simulateContract(config, { account: address, address: net.tabSplit!, abi: tabSplitAbi, functionName: "payShareFor", args: [tab.id, share.participant], chainId: net.chain.id });
      hash = await writeContract(config, request);
    }
    setBusy("Confirming on Aevum…");
    return hash;
  }

  const isOpen = tab.status === "Open";
  const refundable = (tab.status === "Expired" || tab.status === "Cancelled") && tab.shares.some((s) => s.paidAt && !s.refundBlock);
  const isOrganizer = me === tab.organizer.toLowerCase();
  const paidAmount = tab.shares.filter((s) => s.paidAt).reduce((t, s) => t + s.amount, 0n);
  const refundedCount = tab.shares.filter((s) => s.refundBlock).length;
  const pct = tab.total ? Number((paidAmount * 1000n) / tab.total) / 10 : 0;
  const style = STATUS_STYLE[tab.status] ?? { cls: "idle", text: tab.status };
  const link = typeof window !== "undefined" ? `${window.location.origin}${window.location.pathname}?id=${tab.id}` : "";
  const enough = balance.data === undefined || !targetShare || balance.data >= targetShare.amount;

  const cta = (() => {
    if (!isConnected) return "Connect a wallet to pay";
    if (!onChain) return "Switch network to pay";
    if (busy) return busy;
    if (!targetShare) return "Pick a share to pay";
    const who = targetShare.participant.toLowerCase() === me ? "my share" : `${targetShare.label || short(targetShare.participant)}'s share`;
    return `${mode === "gasless" ? "Sign & pay" : "Approve & pay"} ${who} · ${money(targetShare.amount, token.decimals)} ${token.symbol}`;
  })();

  return (
    <main className="shell">
      <div className="page-head">
        <div>
          <p className="eyebrow">
            Tab <span className="mono">{tabLabel(tab.id)}</span>
          </p>
          <h1>{tab.title || "Untitled tab"}</h1>
          <p className="lede">
            {tab.participantCount} {tab.participantCount === 1 ? "person" : "people"} · pays{" "}
            {explorer ? (
              <a href={addressUrl(tab.payee)} target="_blank" rel="noreferrer">
                {short(tab.payee)}
              </a>
            ) : (
              <code>{short(tab.payee)}</code>
            )}{" "}
            · deadline {localDateTime(tab.deadline)} ({isOpen ? relativeTime(tab.deadline) : tab.status === "Settled" ? "met" : "closed"})
          </p>
        </div>
        <div className="score">
          <span className={`status-pill ${style.cls}`}>{style.text}</span>
          <span className="score-num">
            {money(paidAmount, token.decimals)}
            <small> / {money(tab.total, token.decimals)}</small>
          </span>
          <span className="fine">
            {token.symbol} · {tab.paidCount} of {tab.participantCount} shares paid
            {refundedCount > 0 ? ` · ${refundedCount} refunded` : ""}
          </span>
        </div>
      </div>

      <div className={`progress big`} aria-label={`${pct}% paid`}>
        <span className={tab.status === "Settled" ? "done" : isOpen ? "" : "closed"} style={{ width: `${Math.min(pct, 100)}%` }} />
      </div>

      {fresh && isOpen && (
        <div className="notice good" role="status">
          <strong>Your tab is open.</strong>
          <span>Share the link or QR code below. The payee is paid automatically once every share is in.</span>
        </div>
      )}
      {tab.status === "Settled" && (
        <div className="notice good" role="status">
          <strong>
            Settled. {money(tab.total, token.decimals)} {token.symbol} went to the payee.
          </strong>
          <span>
            Every share was paid before the deadline; the last payment released the funds in the same transaction.
            {tab.events.find((e) => e.kind === "Settled") && explorer && (
              <>
                {" "}
                <a href={txUrl(tab.events.find((e) => e.kind === "Settled")!.tx)} target="_blank" rel="noreferrer">
                  See the payout on the explorer
                </a>
                .
              </>
            )}
          </span>
        </div>
      )}

      <div className="row">
        <section className="card flush" style={{ flex: "2 1 520px" }} aria-label="Shares">
          {tab.shares.map((s) => {
            const mine = s.participant.toLowerCase() === me;
            const selected = s.participant === target;
            return (
              <div key={s.participant} className={`share-row ${mine ? "me" : ""}`}>
                <div className="share-who">
                  <strong>
                    {s.label || "Participant"} {mine && <span className="tag">you</span>}
                  </strong>
                  <span className="mono fine">{short(s.participant, 8, 6)}</span>
                </div>
                <div className="share-end">
                  <span className="num" style={{ fontWeight: 600 }}>
                    {money(s.amount, token.decimals)} {token.symbol}
                  </span>
                  {s.refundBlock ? (
                    <span className="status-pill idle">
                      Refunded
                      {s.refundTx && explorer && (
                        <a href={txUrl(s.refundTx)} target="_blank" rel="noreferrer">
                          tx
                        </a>
                      )}
                    </span>
                  ) : s.paidAt ? (
                    <span className="status-pill good">
                      <CheckIcon /> Paid{s.gasless ? " · gasless" : ""}
                      {s.paidBy.toLowerCase() !== s.participant.toLowerCase() ? ` · covered by ${short(s.paidBy)}` : ""}
                      {s.payTx && explorer && (
                        <a href={txUrl(s.payTx)} target="_blank" rel="noreferrer">
                          tx
                        </a>
                      )}
                    </span>
                  ) : isOpen ? (
                    <button type="button" className={`btn small ${selected ? "" : "secondary"}`} onClick={() => setTarget(s.participant)} disabled={Boolean(busy)}>
                      {selected ? "Selected" : mine ? "Pay mine" : "Cover"}
                    </button>
                  ) : (
                    <span className="status-pill idle">Unpaid</span>
                  )}
                </div>
              </div>
            );
          })}
        </section>

        <section className="card stack" style={{ flex: "1 1 340px" }} aria-label="Pay">
          {isOpen ? (
            <>
              <h2>Pay a share</h2>
              <div className="modes" role="radiogroup" aria-label="Payment mode">
                {(
                  [
                    { id: "gasless", title: "Gasless", tag: "EIP-3009", desc: gaslessAvailable ? "Sign once; the relayer pays gas. You need no tQDAY." : "Relayer not available here." },
                    { id: "standard", title: "Standard", tag: "approve + pay", desc: "Two transactions; you pay a little tQDAY gas." },
                  ] as const
                ).map((m) => (
                  <button key={m.id} type="button" role="radio" className="mode" aria-checked={mode === m.id} disabled={Boolean(busy) || (m.id === "gasless" && !gaslessAvailable)} onClick={() => setMode(m.id)}>
                    <span className="mode-top">
                      {m.title}
                      <span className="tag">{m.tag}</span>
                    </span>
                    <span className="mode-desc">{m.desc}</span>
                  </button>
                ))}
              </div>
              {!myShare && isConnected && (
                <p className="fine">This wallet isn&apos;t on the tab. You can still cover someone&apos;s share: pick it on the left.</p>
              )}
              {!enough && (
                <div className="notice warn" role="status">
                  <strong>Not enough {token.symbol}</strong>
                  <span>
                    This share is {money(targetShare!.amount, token.decimals)} {token.symbol}. See <Link href="/setup">Setup</Link> for test tokens.
                  </span>
                </div>
              )}
              {error && (
                <div className="notice bad" role="alert">
                  <strong>Payment didn&apos;t go through</strong>
                  <span>{error}</span>
                </div>
              )}
              {lastTx && !error && (
                <div className="notice good" role="status">
                  <strong>Confirmed on {net.chain.name}.</strong>
                  {explorer ? (
                    <a href={txUrl(lastTx)} target="_blank" rel="noreferrer">
                      View transaction
                    </a>
                  ) : (
                    <span className="mono">{short(lastTx, 10, 8)}</span>
                  )}
                </div>
              )}
              <button
                type="button"
                className="btn big block"
                disabled={!onChain || !targetShare || Boolean(busy) || !enough}
                onClick={() => targetShare && run("Working…", () => (mode === "gasless" ? payGasless(targetShare) : payStandard(targetShare)))}
              >
                {cta}
              </button>
              <p className="fine">
                {mode === "gasless"
                  ? "You sign an EIP-3009 authorization for exactly this share, valid 10 minutes and only for this tab. The relayer can't change or reuse it."
                  : "The approval is for the exact share, never unlimited."}{" "}
                If the tab doesn&apos;t complete by the deadline, you get it back.
              </p>
              {isOrganizer && (
                <button type="button" className="btn ghost small" disabled={Boolean(busy)} onClick={() => run("Cancelling…", () => writeContract(config, { address: net.tabSplit!, abi: tabSplitAbi, functionName: "cancel", args: [tab.id], chainId: net.chain.id }))}>
                  Cancel tab (refunds everyone)
                </button>
              )}
            </>
          ) : refundable ? (
            <>
              <h2>Refunds are open</h2>
              <p className="sub">
                The tab {tab.status === "Cancelled" ? "was cancelled" : "missed its deadline"}. Anyone can send every payer their money back. The payee gets nothing.
              </p>
              {error && (
                <div className="notice bad" role="alert">
                  <span>{error}</span>
                </div>
              )}
              <button type="button" className="btn big block" disabled={!onChain || Boolean(busy)} onClick={() => run("Refunding…", () => writeContract(config, { address: net.tabSplit!, abi: tabSplitAbi, functionName: "refundAll", args: [tab.id], chainId: net.chain.id }))}>
                {busy ?? (onChain ? "Refund all payers" : "Connect & switch network to refund")}
              </button>
            </>
          ) : (
            <>
              <h2>{tab.status === "Settled" ? "All paid" : "Closed"}</h2>
              <p className="sub">{tab.status === "Settled" ? "Nothing left to pay. The receipts below are on chain." : "Nothing left to refund."}</p>
            </>
          )}

          <div className="rule" />
          <h2>Share this tab</h2>
          <div className="copy-row">
            <input className="field" readOnly value={link} aria-label="Share link" onFocus={(e) => e.currentTarget.select()} />
            <button type="button" className="btn small secondary" onClick={() => navigator.clipboard?.writeText(link)}>
              Copy
            </button>
          </div>
          {link && <QR value={link} />}
        </section>
      </div>

      <section className="card stack" aria-label="Activity">
        <h2>On-chain receipts</h2>
        <ul className="feed">
          {tab.events.map((e, i) => (
            <li key={`${e.tx}-${i}`}>
              <span>{describe(e, tab, token.decimals, token.symbol)}</span>
              <span className="mono fine">
                block {e.block.toString()}{" "}
                {explorer ? (
                  <a href={txUrl(e.tx)} target="_blank" rel="noreferrer">
                    {short(e.tx, 8, 6)}
                  </a>
                ) : (
                  short(e.tx, 8, 6)
                )}
              </span>
            </li>
          ))}
        </ul>
        <p className="fine">
          Organizer {short(tab.organizer)} · tab id <span className="mono">{short(tab.id, 10, 8)}</span> · read straight from {net.chain.name}, no backend.
        </p>
      </section>
    </main>
  );
}

function describe(e: TabView["events"][number], tab: TabView, decimals: number, symbol: string): string {
  const who = (a?: string) => {
    const s = tab.shares.find((x) => x.participant.toLowerCase() === a?.toLowerCase());
    return s?.label || (a ? short(a) : "someone");
  };
  const amt = e.amount !== undefined ? `${money(e.amount, decimals)} ${symbol}` : "";
  switch (e.kind) {
    case "Created":
      return `Tab opened for ${amt}`;
    case "Paid":
      return e.by && e.participant && e.by.toLowerCase() !== e.participant.toLowerCase()
        ? `${short(e.by)} covered ${who(e.participant)}'s share · ${amt}${e.gasless ? " · gasless" : ""}`
        : `${who(e.participant)} paid ${amt}${e.gasless ? " · gasless (relayed)" : ""}`;
    case "Settled":
      return `Settled: ${amt} sent to the payee`;
    case "Cancelled":
      return "Cancelled by the organizer";
    case "Expired":
      return "Deadline passed: marked expired";
    case "Refunded":
      return `Refunded ${amt} to ${short(e.by ?? "")}`;
  }
}
