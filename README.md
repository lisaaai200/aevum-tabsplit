# TabSplit

**Split the bill in tUSD8 on QDay Aevum. Everyone pays their share into an on-chain escrow. The last share pays the payee automatically, and if the tab isn't complete by the deadline, everyone gets their money back. Friends without gas just sign.**

Built for the **Aevum Builder Challenge #1** (stablecoin payments, Aevum testnet, chain `44005`). Tracks: *Decentralized Payments* / *Crowdfunding* / business payment tool.

| Live app | Contract (Aevum testnet) | Demo video |
|---|---|---|
| https://lisaaai200.github.io/aevum-tabsplit/ (static build; gasless needs the Docker/Vercel build, see below) | see [Aevum deployment](#aevum-deployment) | recorded for the submission |

![Tab page: settled](docs/screenshots/tab-settled.png)

---

## Contents

- [The problem](#the-problem)
- [What TabSplit does](#what-tabsplit-does)
- [Architecture](#architecture)
- [Core workflows](#core-workflows)
- [Safety, trust and controls](#safety-trust-and-controls)
- [Built for Aevum](#built-for-aevum)
- [Aevum deployment](#aevum-deployment)
- [Run it](#run-it)
- [Deploy](#deploy)
- [Tests](#tests)
- [Repository layout](#repository-layout)
- [Tech stack](#tech-stack)
- [Limitations and next steps](#limitations-and-next-steps)
- [Credits and license](#credits-and-license)

---

## The problem

Group payments run on trust and chasing:

- **Someone fronts the money.** One person pays the restaurant, the villa, the team gift or the tournament fee, then chases everyone for weeks.
- **Or everyone pre-pays the organizer** for something that falls through, and getting money back is awkward and manual.
- **Stablecoins make the transfer instant but not the coordination.** And a friend who only holds a stablecoin can't even pay without first buying gas.

## What TabSplit does

TabSplit turns the tab itself into an escrow with fixed rules:

1. **Open a tab**: payee, deadline, and a fixed share per participant (up to 50), with optional nicknames. One transaction.
2. **Share it**: a link and a QR code. The page reads everything from the chain: progress, who paid, receipts.
3. **Pay a share** in tUSD8, two ways:
   - **Gasless**: sign one EIP-3009 `ReceiveWithAuthorization`; the app's relayer submits it and pays the gas. The payer needs **no tQDAY**.
   - **Standard**: approve exactly the share, then `payShare` (or `payShareFor` to cover a friend).
4. **All or nothing**:
   - the payment that completes the tab **sends the full total to the payee in the same transaction**;
   - if the deadline passes first (or the organizer cancels), **anyone** can trigger refunds and every payer gets back exactly what they paid.

Use cases: dinners and trips, team gifts, group bookings that need everyone's money before they're confirmed, small crowdfunds with a fixed list of backers, splitting a shared invoice between companies.

| Home | Open a tab | Refunded tab | Activity |
|---|---|---|---|
| ![](docs/screenshots/home.png) | ![](docs/screenshots/new.png) | ![](docs/screenshots/tab-refunded.png) | ![](docs/screenshots/activity.png) |

_Screenshots from a local fork of Aevum testnet (`make fork`), real tUSD8 contract._

---

## Architecture

```mermaid
flowchart LR
  subgraph Browser["Browser (Next.js app)"]
    UI["Pages: / · /new · /tab?id= · /activity · /setup · /docs"]
    W["Wallet (MetaMask, Rabby, WalletConnect)"]
  end
  subgraph Server["Node server (next start / Docker / Vercel)"]
    R["/api/relay<br/>gasless relayer<br/>rate limits · simulate · rails"]
  end
  subgraph Aevum["QDay Aevum testnet (chain 44005, Shanghai EVM)"]
    T["TabSplit.sol<br/>escrow per tab"]
    U["tUSD8<br/>FiatToken v2 · EIP-2612 · EIP-3009"]
  end
  UI -- "read state + receipts (HTTPS RPC, pinpoint eth_getLogs)" --> T
  W -- "createTab · approve · payShare · cancel · refundAll" --> T
  W -- "sign ReceiveWithAuthorization (off-chain)" --> UI
  UI -- "signature" --> R
  R -- "payShareWithAuthorization (relayer pays gas)" --> T
  T -- "transferFrom / receiveWithAuthorization" --> U
  T -- "total → payee, or refunds → payers" --> U
```

- **No backend database.** Tab state and receipts come straight from the contract. The only server piece is the optional relayer, and it holds no user funds: it can only submit signatures to `payShareWithAuthorization`.
- **The static build** (GitHub Pages) is the same app without the relayer; standard payments work there, and gasless works when it is pointed at a hosted relayer (`NEXT_PUBLIC_RELAY_URL`).

### Contract API (`contracts/src/TabSplit.sol`)

| Function | Who | What |
|---|---|---|
| `createTab(NewTab)` | anyone (becomes organizer) | Opens a tab. `tabId = keccak256(organizer, salt)` |
| `payShare(tabId)` | participant | Pays own share (after `approve`) |
| `payShareFor(tabId, participant)` | anyone | Covers someone's share; refunds go to the payer |
| `payShareWithAuthorization(tabId, participant, auth)` | anyone (relayer) | Pays a share with the payer's EIP-3009 signature |
| `cancel(tabId)` | organizer | Stops collecting; paid shares become refundable |
| `refund(tabId, participant)` / `refundAll(tabId)` | anyone | After deadline or cancel: returns each payment to its payer |
| `getTab`, `statusOf`, `participantsOf`, `shareOf`, `authorizationNonce`, `tabIdOf` | view | State for the UI |

Events: `TabCreated`, `ShareAssigned`, `SharePaid(gasless)`, `TabSettled`, `TabCancelled`, `TabExpired`, `ShareRefunded`.

### Tab lifecycle

```mermaid
stateDiagram-v2
  [*] --> Open: createTab
  Open --> Open: payShare / payShareFor / payShareWithAuthorization (not last)
  Open --> Settled: last share paid → total sent to payee (same tx)
  Open --> Cancelled: organizer cancel()
  Open --> Expired: deadline passes (statusOf) / first refund marks it
  Cancelled --> Cancelled: refund / refundAll → payers
  Expired --> Expired: refund / refundAll → payers
  Settled --> [*]
```

---

## Core workflows

### Gasless share payment (EIP-3009)

```mermaid
sequenceDiagram
  actor P as Payer (no gas)
  participant App as TabSplit app
  participant Rel as Relayer (/api/relay)
  participant TS as TabSplit
  participant T as tUSD8
  App->>TS: authorizationNonce(tabId, participant), shareOf(...)
  P->>App: sign ReceiveWithAuthorization(from=P, to=TabSplit, value=share, validBefore=now+10min, nonce)
  App->>Rel: POST {tabId, participant, from, window, signature}
  Rel->>TS: checks: tab Open, share unpaid, ≥ min, window ≤ 1h, rate limits → simulate
  Rel->>TS: payShareWithAuthorization(tabId, participant, auth)
  TS->>T: receiveWithAuthorization(P → TabSplit, share, nonce)
  alt last share
    TS->>T: transfer(total → payee)
    TS-->>App: SharePaid(gasless=true) + TabSettled
  else
    TS-->>App: SharePaid(gasless=true)
  end
```

### Standard share payment

`approve(TabSplit, exactShare)` → `payShare(tabId)` (or `payShareFor(tabId, friend)`). The app never asks for an unlimited approval.

### Refund

Deadline passes with shares missing (or the organizer cancels) → anyone calls `refundAll(tabId)` → each payer receives exactly their payment back, `ShareRefunded` per payer, payee gets nothing. `refund(tabId, participant)` does it one share at a time, so one payer who can't receive (e.g. a blacklisted address) can't block the others.

### End-to-end script

`examples/src/demo-flow.ts` runs the whole story with real transactions: fund two fresh participant wallets → organizer opens a tab → Alice pays (standard) → Bob only signs, the relayer submits → **auto-release to the payee** → a second tab with a 75 s deadline is partly paid, expires, and is refunded. Every tx hash is written to `deployments/`.

---

## Safety, trust and controls

- **Locked terms.** Payee, shares and deadline are fixed at creation. No owner, admin, fee, pause or upgrade path exists in the contract.
- **Money moves only two ways**: the full total to the payee when complete, or each payment back to whoever paid it. The organizer can cancel but can never withdraw.
- **Signatures bound to one share of one tab.** `nonce = keccak256(TabSplit, tabId, participant)`; the contract supplies `value = share` itself, so a relayer can't change the amount, reuse the signature, or apply it to another share or tab. `receiveWithAuthorization` (not `transferWithAuthorization`) means only TabSplit can use it, so it can't be front-run into a plain transfer.
- **Unguessable, unsquattable ids.** `tabId = keccak256(organizer, randomSalt)`.
- **Permissionless, per-share refunds**, so refunds don't depend on the organizer and one bad recipient can't block the rest.
- **Bounded work**: ≤ 50 participants, title ≤ 80 bytes, nickname ≤ 32 bytes, deadline 1 minute to 180 days.
- **Reentrancy guard** (OpenZeppelin `ReentrancyGuard`, storage-based, Shanghai-safe) plus checks-effects-interactions.
- **Relayer rails** (`web/src/app/api/relay/route.ts`): only `payShareWithAuthorization` on the configured TabSplit; only open tabs and unpaid shares ≥ `RELAYER_MIN_SHARE`; signature window ≤ 1 hour; per-share in-flight lock; simulate before sending; per-IP and per-payer rate limits and a daily cap; refuses public anvil keys on real networks; the key is server-only and never baked into images.
- **Privacy note in the UI**: titles and nicknames are public on chain; the form says so.

---

## Built for Aevum

- **Shanghai EVM.** `evm_version = "shanghai"`, and `make build` runs `tools/check-shanghai.mjs` so a Cancun opcode (MCOPY, TSTORE…) fails the build instead of the deployment. The reentrancy guard is the storage-based one, not `ReentrancyGuardTransient`.
- **1,000-block `eth_getLogs` limit.** The contract stores the block number of every receipt (`createdBlock`, `paidBlock`, `refundBlock`, `closedBlock`). The tab page fetches exactly those blocks filtered by the tab-id topic, so a tab's receipts load with a handful of one-block queries however old it is. The global Activity page reads in 1,000-block chunks.
- **No WebSocket RPC.** The app polls over HTTPS (tab page every 4 s).
- **Legacy transactions** from the relayer and scripts, like the starter kit and the faucet.
- **Real tUSD8 in tests.** Fork tests run the full flows against the deployed FiatToken v2 (EIP-712 domain `tUSD8` / `2`, chain 44005).

---

## Aevum deployment

<!-- AEVUM:BEGIN -->
_Not deployed to Aevum testnet yet. Run `scripts/deploy-aevum.sh` once the deployer wallet is funded._
<!-- AEVUM:END -->

---

## Run it

Needs Node 22+, pnpm, Foundry.

```bash
git clone --recursive https://github.com/lisaaai200/aevum-tabsplit.git
cd aevum-tabsplit
make install
make check            # build + Shanghai check + unit/fuzz tests + fork tests vs real tUSD8 + typecheck
```

### Full app on a local copy of Aevum (no funds needed)

```bash
make fork                                   # terminal 1: Aevum testnet fork on 127.0.0.1:8555 (chain 440050)
make deploy-fork                            # terminal 2: prints the TabSplit address
make deal TO=<your wallet>                  # 100 tUSD8 + 10 tQDAY on the fork only
cp web/.env.example web/.env.local          # NEXT_PUBLIC_NETWORKS=fork, NEXT_PUBLIC_TABSPLIT_FORK=<address>,
                                            # RELAYER_PRIVATE_KEY=<an anvil test key> for gasless
make dev                                    # http://localhost:3000
```

Or the scripted end-to-end flow on the fork: `make demo-fork`.

---

## Deploy

### Contract to Aevum testnet

```bash
make build
DEPLOYER_KEY=0x<test key> ./scripts/deploy-aevum.sh
```

Deploys TabSplit (if not already deployed), tries explorer verification, runs the full demo flow on testnet and writes `deployments/44005.json` + `deployments/demo-44005.json` and the table above. The deployer needs ≥ 0.01 tQDAY and ≥ 2.5 tUSD8 (the QDay Discord `/faucet` gives 1 tQDAY + 5 tUSD8). Keys are only read from the environment.

Explorer verification uses Blockscout:
```bash
cd contracts && forge verify-contract <address> src/TabSplit.sol:TabSplit --chain-id 44005 \
  --verifier blockscout --verifier-url https://explorer-test.qday.info/api/ \
  --constructor-args $(cast abi-encode 'constructor(address)' 0x456569838f1d43009A91ebA4263147Afd7233483)
```

### Web app

| Option | Gasless | How |
|---|---|---|
| **Docker** | yes | `docker build -t tabsplit --build-arg NEXT_PUBLIC_TABSPLIT_AEVUM=0x… --build-arg NEXT_PUBLIC_DEPLOY_BLOCK_AEVUM=… .` then `docker run -p 3000:3000 -e RELAYER_PRIVATE_KEY=0x<fresh test key> tabsplit` |
| **Vercel** | yes | Import the repo, Root Directory `web`, env `NEXT_PUBLIC_NETWORKS=aevum`, `NEXT_PUBLIC_TABSPLIT_AEVUM`, `RELAYER_PRIVATE_KEY` (Sensitive), `TRUSTED_IP_HEADER=x-vercel-forwarded-for` |
| **GitHub Pages** (static) | with a hosted relayer | `scripts/publish-pages.sh` builds for Aevum (address from `deployments/44005.json`) and pushes the `gh-pages` branch; `RELAY_URL=…` to point at a hosted relayer. Also `make static` → `web/out`, and `ci/pages.yml` as an Actions alternative |

The relayer's limits live in process memory: right for one Docker container; on serverless, move them to a shared store before real traffic. Keep only a little tQDAY in the relayer wallet.

---

## Tests

```
make test        # 21 unit + fuzz tests (MockUSD8: same decimals, EIP-712 domain and EIP-3009 as tUSD8)
make test-fork   # 4 tests against the REAL tUSD8 on a fork of Aevum testnet
```

Covered: creation rules and every validation error; id binding; holding funds until complete; auto-release on the last share; covering a friend (refund goes to the friend); gasless relay, signature bound to share/tab, amount enforced by contract, replay and expiry; cancel permissions; refunds after cancel and after deadline, double-refund protection, settled tabs not refundable; fuzz: any split paid in any mix of modes pays the payee exactly and leaves the contract empty; any partial payment pattern refunds everyone exactly.

Integration: `examples/src/demo-flow.ts` (whole story with real txs) and `examples/src/relay-smoke.ts` (the HTTP relayer: relays a gasless share, refuses a replay and a non-participant).

---

## Repository layout

```
contracts/
  src/TabSplit.sol          the escrow contract
  test/TabSplit.t.sol       unit + fuzz tests      test/fork/AevumFork.t.sol  real tUSD8 on a fork
  script/Deploy.s.sol       forge deployment (local / fork)
packages/aevum/             chain config, tUSD8 domain, EIP-3009 typed data, TabSplit ABI + helpers
web/                        Next.js app: /, /new, /tab?id=, /activity, /setup, /docs, /api/relay
examples/                   deploy.ts · demo-flow.ts · relay-smoke.ts · check-setup.ts
scripts/                    deploy-aevum.sh · demo-fork.sh · publish-pages.sh · render-deployment.mjs
deployments/                addresses and tx hashes of real runs
tools/                      Shanghai opcode check, ABI generator
ci/                         GitHub Actions workflows (CI, Pages), see ci/README.md
Dockerfile                  web app + relayer
```

## Tech stack

Solidity 0.8.24 (Shanghai) · Foundry · OpenZeppelin 5.1 · tUSD8 (FiatToken v2, EIP-3009) · Next.js 16 · React 19 · wagmi 2 / viem 2 · RainbowKit · TanStack Query · qrcode · Docker · GitHub Actions/Pages.

## Limitations and next steps

- Shares are fixed per address; a participant who loses their wallet can be covered by a friend (`payShareFor`), but not re-assigned.
- One token per deployment (tUSD8).
- Relayer limits are in-memory (fine for one container).
- Next: EIP-2612 permit for one-tx standard payments; optional payee confirmation (payee signs to accept the tab: *Confirmation of Payee*); recurring tabs (rent, subscriptions); ENS-style names; notifications.

## Credits and license

MIT. Built on the [Aevum Starter Kit](https://github.com/qday-io/aevum-starter-kit) by PQA Labs (MIT): chain config, wallet plumbing, relayer rate limiting and the theme are adapted from it; see [NOTICE.md](NOTICE.md) for exactly what was reused.
