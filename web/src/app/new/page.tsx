"use client";

import { newSalt, splitEvenly, tabIdOf, tabSplitAbi } from "@aevum-kit/aevum";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { getAddress, isAddress, parseUnits, type Address } from "viem";
import { useAccount, useConfig } from "wagmi";
import { simulateContract, waitForTransactionReceipt, writeContract } from "wagmi/actions";
import { useToken } from "@/components/useToken";
import { explain } from "@/lib/errors";
import { money } from "@/lib/format";
import { useNetwork } from "@/lib/network";
import { rememberTab } from "@/lib/useTab";

interface Row {
  label: string;
  address: string;
  amount: string;
}

const DEADLINES = [
  { label: "10 minutes (demo)", seconds: 600 },
  { label: "1 hour", seconds: 3600 },
  { label: "24 hours", seconds: 86400 },
  { label: "3 days", seconds: 3 * 86400 },
  { label: "7 days", seconds: 7 * 86400 },
  { label: "30 days", seconds: 30 * 86400 },
];

const emptyRow = (): Row => ({ label: "", address: "", amount: "" });
const bytes = (s: string) => new TextEncoder().encode(s).length;

export default function NewTab() {
  const router = useRouter();
  const config = useConfig();
  const { net } = useNetwork();
  const token = useToken();
  const { address, isConnected, chainId } = useAccount();
  const onChain = isConnected && chainId === net.chain.id;

  const [title, setTitle] = useState("Team dinner");
  const [payee, setPayee] = useState("");
  const [deadline, setDeadline] = useState(86400);
  const [rows, setRows] = useState<Row[]>([emptyRow(), emptyRow()]);
  const [splitTotal, setSplitTotal] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (address && !payee) setPayee(address);
  }, [address, payee]);

  const update = (i: number, patch: Partial<Row>) => setRows((r) => r.map((row, j) => (j === i ? { ...row, ...patch } : row)));

  const parsed = useMemo(() => {
    const problems: string[] = [];
    const seen = new Set<string>();
    const participants: Address[] = [];
    const amounts: bigint[] = [];
    const labels: string[] = [];
    rows.forEach((r, i) => {
      const n = i + 1;
      if (!isAddress(r.address.trim())) problems.push(`Row ${n}: enter a valid 0x address.`);
      else {
        const a = getAddress(r.address.trim());
        if (seen.has(a)) problems.push(`Row ${n}: this address is already on the tab.`);
        seen.add(a);
        participants.push(a);
      }
      let amt = 0n;
      try {
        amt = parseUnits(r.amount.trim() || "0", token.decimals);
      } catch {
        problems.push(`Row ${n}: the amount isn't a number.`);
      }
      if (amt <= 0n) problems.push(`Row ${n}: the share must be more than 0.`);
      amounts.push(amt);
      if (bytes(r.label) > 32) problems.push(`Row ${n}: nickname is over 32 bytes.`);
      labels.push(r.label.trim());
    });
    if (rows.length === 0) problems.push("Add at least one participant.");
    if (rows.length > 50) problems.push("At most 50 participants.");
    if (!isAddress(payee.trim())) problems.push("Enter who gets paid (payee address).");
    if (bytes(title) > 80) problems.push("The title is over 80 bytes.");
    const total = amounts.reduce((s, a) => s + a, 0n);
    return { problems, participants, amounts, labels, total };
  }, [rows, payee, title, token.decimals]);

  function splitEvenlyNow() {
    let total: bigint;
    try {
      total = parseUnits(splitTotal.trim() || "0", token.decimals);
    } catch {
      return;
    }
    if (total <= 0n || rows.length === 0) return;
    // Split in cents so shares read like money (10.00 / 3 → 3.34, 3.33, 3.33); any sub-cent rest goes to the first share.
    const unit = 10n ** BigInt(Math.max(token.decimals - 2, 0));
    const parts = splitEvenly(total / unit, rows.length).map((c) => c * unit);
    parts[0] += total % unit;
    setRows((r) => r.map((row, i) => ({ ...row, amount: money(parts[i], token.decimals).replace(/,/g, "") })));
  }

  async function create() {
    if (!address || !net.tabSplit) return;
    setError(null);
    setBusy(true);
    try {
      const salt = newSalt();
      const latest = Math.floor(Date.now() / 1000);
      const args = [
        {
          salt,
          payee: getAddress(payee.trim()),
          deadline: BigInt(latest + deadline),
          title: title.trim(),
          participants: parsed.participants,
          amounts: parsed.amounts,
          labels: parsed.labels.some(Boolean) ? parsed.labels : [],
        },
      ] as const;
      const { request } = await simulateContract(config, { account: address, address: net.tabSplit, abi: tabSplitAbi, functionName: "createTab", args, chainId: net.chain.id });
      const hash = await writeContract(config, request);
      const receipt = await waitForTransactionReceipt(config, { hash, chainId: net.chain.id });
      if (receipt.status !== "success") throw new Error("The transaction reverted. Nothing was created.");
      const id = tabIdOf(address, salt);
      rememberTab({ id, chainId: net.chain.id, title: title.trim(), at: Date.now() });
      router.push(`/tab?id=${id}&new=1`);
    } catch (e) {
      setError(explain(e));
      setBusy(false);
    }
  }

  const cta = !isConnected ? "Connect a wallet to open a tab" : !onChain ? "Switch network first" : !net.tabSplit ? "TabSplit isn't deployed on this network" : busy ? "Confirm in your wallet…" : `Open tab for ${money(parsed.total, token.decimals)} ${token.symbol}`;

  return (
    <main className="shell">
      <div className="page-head">
        <div>
          <p className="eyebrow">New tab</p>
          <h1>Who owes what?</h1>
          <p className="lede">Shares, payee and deadline are locked once the tab is open. Friends can&apos;t be overcharged, and the money can only go to the payee or back to them.</p>
        </div>
      </div>

      <div className="row">
        <section className="card stack" style={{ flex: "2 1 560px" }} aria-label="Tab details">
          <div className="form-grid">
            <label className="lbl">
              Title (public)
              <input className="field text" value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} />
            </label>
            <label className="lbl">
              Deadline
              <select className="field" value={deadline} onChange={(e) => setDeadline(Number(e.target.value))}>
                {DEADLINES.map((d) => (
                  <option key={d.seconds} value={d.seconds}>
                    {d.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="lbl">
            Payee: who receives the total when everyone has paid
            <div className="copy-row">
              <input className="field" placeholder="0x…" value={payee} onChange={(e) => setPayee(e.target.value)} />
              {address && (
                <button type="button" className="btn small secondary" onClick={() => setPayee(address)}>
                  Me
                </button>
              )}
            </div>
          </label>

          <div className="rule" />
          <div className="check-top">
            <h2>Participants</h2>
            <span className="fine">{rows.length} / 50</span>
          </div>
          <div className="stack" style={{ gap: 8 }}>
            <div className="prow fine" aria-hidden="true">
              <span>Nickname (public)</span>
              <span className="addr">Wallet address</span>
              <span>Share ({token.symbol})</span>
              <span />
            </div>
            {rows.map((r, i) => (
              <div className="prow" key={i}>
                <input className="field text" placeholder={`Friend ${i + 1}`} value={r.label} maxLength={32} onChange={(e) => update(i, { label: e.target.value })} aria-label={`Nickname ${i + 1}`} />
                <input className="field addr" placeholder="0x…" value={r.address} onChange={(e) => update(i, { address: e.target.value })} aria-label={`Address ${i + 1}`} />
                <input className="field" inputMode="decimal" placeholder="0.00" value={r.amount} onChange={(e) => update(i, { amount: e.target.value })} aria-label={`Share ${i + 1}`} />
                <button type="button" className="icon-btn" title="Remove" aria-label={`Remove row ${i + 1}`} onClick={() => setRows((rs) => rs.filter((_, j) => j !== i))}>
                  ×
                </button>
              </div>
            ))}
          </div>
          <div className="copy-row" style={{ flexWrap: "wrap" }}>
            <button type="button" className="btn small secondary" onClick={() => setRows((r) => [...r, emptyRow()])} disabled={rows.length >= 50}>
              + Add person
            </button>
            {address && (
              <button type="button" className="btn small ghost" onClick={() => setRows((r) => [...r, { label: "Me", address, amount: "" }])}>
                + Add me
              </button>
            )}
            <span style={{ flex: 1 }} />
            <input className="field" style={{ maxWidth: 140 }} inputMode="decimal" placeholder="Bill total" value={splitTotal} onChange={(e) => setSplitTotal(e.target.value)} aria-label="Bill total to split evenly" />
            <button type="button" className="btn small secondary" onClick={splitEvenlyNow}>
              Split evenly
            </button>
          </div>
        </section>

        <section className="card stack" style={{ flex: "1 1 300px" }} aria-label="Summary">
          <h2>Summary</h2>
          <div className="lines">
            {parsed.amounts.map((a, i) => (
              <div className="line muted" key={i}>
                <span>{rows[i]?.label || `Participant ${i + 1}`}</span>
                <span className="num">{money(a, token.decimals)}</span>
              </div>
            ))}
            <div className="rule" />
            <div className="line" style={{ alignItems: "baseline" }}>
              <span style={{ fontWeight: 600 }}>Total to payee</span>
              <span className="total">
                {money(parsed.total, token.decimals)} <small>{token.symbol}</small>
              </span>
            </div>
          </div>
          {parsed.problems.length > 0 && (
            <div className="notice warn" role="status">
              <strong>Before you can open it</strong>
              <span>{parsed.problems[0]}</span>
            </div>
          )}
          {error && (
            <div className="notice bad" role="alert">
              <strong>Couldn&apos;t open the tab</strong>
              <span>{error}</span>
            </div>
          )}
          <button type="button" className="btn big block" disabled={!onChain || !net.tabSplit || busy || parsed.problems.length > 0} onClick={create}>
            {cta}
          </button>
          <p className="fine">You pay a little tQDAY gas to open the tab. Nicknames and the title are public on chain: use first names or emoji.</p>
        </section>
      </div>
    </main>
  );
}
