"use client";

import { addressUrl, TUSD8_ADDRESS } from "@aevum-kit/aevum";
import { repoUrl } from "@/lib/env";
import { useNetwork } from "@/lib/network";

const TOC = [
  { id: "problem", label: "The problem" },
  { id: "flow", label: "How a tab works" },
  { id: "pay", label: "Two ways to pay" },
  { id: "safety", label: "Safety & trust" },
  { id: "aevum", label: "Built for Aevum" },
  { id: "contract", label: "Contract" },
];

export default function DocsPage() {
  const { net } = useNetwork();
  return (
    <main className="shell">
      <div className="page-head">
        <div>
          <p className="eyebrow">How it works</p>
          <h1>TabSplit in five minutes</h1>
          <p className="lede">
            The full write-up, architecture diagram and run instructions are in the{" "}
            <a href={repoUrl} target="_blank" rel="noreferrer">
              README on GitHub
            </a>
            .
          </p>
        </div>
      </div>
      <div className="docs">
        <nav className="docs-toc" aria-label="On this page">
          <p className="docs-toc-title">On this page</p>
          {TOC.map((t) => (
            <a key={t.id} href={`#${t.id}`}>
              {t.label}
            </a>
          ))}
        </nav>
        <div className="docs-body">
          <section id="problem">
            <h2>The problem</h2>
            <p>
              Group payments run on trust. One person pays the restaurant, the villa or the team gift, then chases everyone for weeks. Or
              everyone sends money to the organizer for something that falls through, and getting it back is awkward. With stablecoins the
              transfer is instant, but the coordination problem is the same, and friends who only hold a stablecoin can&apos;t even pay
              without first buying gas.
            </p>
            <p>
              TabSplit makes the tab itself the escrow: <strong>the payee is paid in full or nobody pays</strong>, and nobody has to front
              the money or trust the organizer.
            </p>
          </section>

          <section id="flow">
            <h2>How a tab works</h2>
            <ol>
              <li>
                <strong>Open.</strong> The organizer calls <code>createTab</code> with the payee, a deadline and a fixed share per participant
                (up to 50). The tab id is <code>keccak256(organizer, randomSalt)</code>, so links can&apos;t be guessed or squatted.
              </li>
              <li>
                <strong>Share.</strong> The app shows a link and QR code. The page reads everything from the chain; there is no backend database.
              </li>
              <li>
                <strong>Pay.</strong> Each participant pays exactly their share in tUSD8 (or a friend covers it). Funds wait in the contract.
              </li>
              <li>
                <strong>Settle.</strong> The payment that completes the tab sends the full total to the payee in the same transaction
                (<code>TabSettled</code>).
              </li>
              <li>
                <strong>Or refund.</strong> If the deadline passes first, or the organizer cancels, anyone can call <code>refundAll</code> (or{" "}
                <code>refund</code> per share). Money goes back to whoever paid it.
              </li>
            </ol>
            <pre className="code">
              <code>{`Open ──(all shares paid before deadline)──▶ Settled   payee receives total
  │
  ├──(organizer cancels)───────────────────▶ Cancelled ─▶ refunds to payers
  └──(deadline passes, not complete)───────▶ Expired   ─▶ refunds to payers`}</code>
            </pre>
          </section>

          <section id="pay">
            <h2>Two ways to pay</h2>
            <h3>Gasless (EIP-3009)</h3>
            <p>
              The payer signs a <code>ReceiveWithAuthorization</code> for tUSD8: <code>to</code> = TabSplit, <code>value</code> = their share,{" "}
              <code>nonce</code> = <code>authorizationNonce(tabId, participant)</code>, valid for 10 minutes. The app&apos;s relayer submits{" "}
              <code>payShareWithAuthorization</code> and pays the gas. The payer needs no tQDAY at all.
            </p>
            <h3>Standard (approve + pay)</h3>
            <p>
              Approve exactly the share (never unlimited), then <code>payShare</code>, or <code>payShareFor</code> to cover a friend. The payer
              pays a little tQDAY gas.
            </p>
          </section>

          <section id="safety">
            <h2>Safety &amp; trust</h2>
            <ul>
              <li>
                <strong>Locked terms:</strong> payee, shares and deadline can&apos;t change after creation. There is no admin, owner, fee or upgrade
                path in the contract.
              </li>
              <li>
                <strong>Funds can only go two places:</strong> to the payee when complete, or back to each payer. The organizer can cancel but never
                withdraw.
              </li>
              <li>
                <strong>Signatures are bound to one share of one tab:</strong> the nonce includes the contract, tab id and participant; the
                contract fixes the amount; <code>receiveWithAuthorization</code> means only TabSplit can use the signature, so it can&apos;t be
                front-run into a plain transfer.
              </li>
              <li>
                <strong>Permissionless refunds:</strong> anyone can trigger them, so they never depend on the organizer being around. Per-share{" "}
                <code>refund</code> keeps working even if one payer can&apos;t receive.
              </li>
              <li>
                <strong>Relayer rails:</strong> it only calls <code>payShareWithAuthorization</code> on this contract, only for open tabs and
                unpaid shares above a minimum, simulates first, caps the signature window at 1 hour and rate-limits per IP and payer.
              </li>
              <li>
                <strong>Reentrancy guard</strong> (storage-based, Shanghai-safe), checks-effects-interactions, and bounded loops (≤ 50 participants).
              </li>
            </ul>
          </section>

          <section id="aevum">
            <h2>Built for Aevum</h2>
            <ul>
              <li>Compiled for the Shanghai EVM; the build fails if a Cancun opcode slips in.</li>
              <li>
                The contract stores the block number of every receipt (created, paid, refunded, closed). The tab page fetches exactly those
                blocks, so it never hits Aevum&apos;s 1,000-block <code>eth_getLogs</code> limit no matter how old the tab is.
              </li>
              <li>Polls over HTTPS (no WebSocket RPC on Aevum) and sends legacy transactions from the relayer.</li>
              <li>Tested against the real tUSD8 (FiatToken v2, EIP-3009) on a local fork of Aevum testnet.</li>
            </ul>
          </section>

          <section id="contract">
            <h2>Contract</h2>
            <table className="data docs-table">
              <tbody>
                <tr>
                  <th scope="row">TabSplit</th>
                  <td>
                    {net.tabSplit ? (
                      net.hasExplorer ? (
                        <a href={addressUrl(net.tabSplit)} target="_blank" rel="noreferrer">
                          <code className="wrap">{net.tabSplit}</code>
                        </a>
                      ) : (
                        <code className="wrap">{net.tabSplit}</code>
                      )
                    ) : (
                      "not deployed on this network"
                    )}
                  </td>
                </tr>
                <tr>
                  <th scope="row">Token</th>
                  <td>
                    <code className="wrap">{TUSD8_ADDRESS}</code> (tUSD8, 6 decimals)
                  </td>
                </tr>
                <tr>
                  <th scope="row">Network</th>
                  <td>
                    {net.chain.name} · chain {net.chain.id}
                  </td>
                </tr>
                <tr>
                  <th scope="row">Source</th>
                  <td>
                    <a href={`${repoUrl}/blob/main/contracts/src/TabSplit.sol`} target="_blank" rel="noreferrer">
                      contracts/src/TabSplit.sol
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </section>
        </div>
      </div>
    </main>
  );
}
