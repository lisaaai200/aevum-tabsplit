// Adapted from the Aevum starter kit's relayer (github.com/qday-io/aevum-starter-kit, MIT).
import { NextResponse } from "next/server";
import { BaseError, createPublicClient, createWalletClient, http, isAddress, isHex, parseSignature, parseUnits, type Hex } from "viem";
import { nonceManager, privateKeyToAccount, type PrivateKeyAccount } from "viem/accounts";
import { aevumFork, isAnvilAccount, localAnvil, tabSplitAbi, TAB_STATUS, toAuthorization, TUSD8_DECIMALS } from "@aevum-kit/aevum";
import { defaultNetwork, networkByChainId, type Network } from "@/lib/env";
import { explain } from "@/lib/errors";

/**
 * The relayer behind gasless share payments. The payer only signs an EIP-3009
 * ReceiveWithAuthorization; this route submits TabSplit.payShareWithAuthorization and pays the gas
 * from RELAYER_PRIVATE_KEY.
 *
 * Anyone on the internet can call this route, and every transaction it sends costs YOUR gas.
 * The rails, in the order they run:
 *  1. Only YOUR TabSplit, only payShareWithAuthorization. It never forwards arbitrary calls.
 *  2. The amount isn't even a parameter: the contract takes the share fixed at tab creation.
 *  3. The tab must be open, the share unpaid and at least RELAYER_MIN_SHARE (default 0.01 tUSD8),
 *     and the share must not already be in flight.
 *  4. Simulated first, so a bad or expired signature costs nothing.
 *  5. Rate limits per IP and per payer, and a daily cap on transactions.
 *
 * The limits below live in this process's memory. That's fine for `next start` / Docker on one
 * server. On serverless (Vercel…) every instance has its own copy: move them to a shared store
 * (Redis, Upstash, your database) before you rely on them.
 */
export const runtime = "nodejs";

const MAX_WINDOW_SECONDS = 3600n;
const PER_IP_PER_MINUTE = 10;
const PER_PAYER_PER_MINUTE = 3;
const DAILY_TX_LIMIT = Number(process.env.RELAYER_DAILY_TX_LIMIT ?? 500);
const IN_FLIGHT_MS = 120_000;
const MIN_SHARE = parseUnits(process.env.RELAYER_MIN_SHARE ?? "0.01", TUSD8_DECIMALS);
const LOCAL_CHAINS = new Set<number>([localAnvil.id, aevumFork.id]);
const isDev = process.env.NODE_ENV !== "production";

// One account for the whole process, so viem's nonce manager can hand out nonces to
// concurrent requests without two transactions colliding.
let cachedAccount: PrivateKeyAccount | null | undefined;
function relayer(): PrivateKeyAccount | undefined {
  if (cachedAccount !== undefined) return cachedAccount ?? undefined;
  const raw = process.env.RELAYER_PRIVATE_KEY?.trim();
  const key = (raw?.startsWith("0x") ? raw : `0x${raw ?? ""}`) as Hex;
  cachedAccount = raw && isHex(key) && key.length === 66 ? privateKeyToAccount(key, { nonceManager }) : null;
  return cachedAccount ?? undefined;
}

/** anvil's default keys are public. On a real network, bots would empty that relayer in seconds. */
function usable(account: PrivateKeyAccount | undefined, net: Network): PrivateKeyAccount | undefined {
  if (!account) return undefined;
  if (isAnvilAccount(account.address) && !LOCAL_CHAINS.has(net.chain.id)) return undefined;
  return account;
}

// ---- in-memory limits (see the note at the top) ----
const hits = new Map<string, number[]>();
function limited(bucket: string, max: number): boolean {
  const now = Date.now();
  const recent = (hits.get(bucket) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(bucket, recent);
  if (hits.size > 10_000) {
    for (const [k, times] of hits) if (times.every((t) => now - t >= 60_000)) hits.delete(k);
  }
  return recent.length > max;
}

let day = "";
let sentToday = 0;
function overDailyLimit(): boolean {
  const today = new Date().toISOString().slice(0, 10);
  if (today !== day) {
    day = today;
    sentToday = 0;
  }
  return sentToday >= DAILY_TX_LIMIT;
}

const inFlight = new Map<string, number>();
function claimInFlight(key: string): boolean {
  const now = Date.now();
  for (const [k, t] of inFlight) if (now - t > IN_FLIGHT_MS) inFlight.delete(k);
  if (inFlight.has(key)) return false;
  inFlight.set(key, now);
  return true;
}

/**
 * The caller's IP. Clients can write any X-Forwarded-For they like, so never trust its first entry.
 * Set TRUSTED_IP_HEADER to the header your host sets itself (Vercel: x-vercel-forwarded-for,
 * Cloudflare: cf-connecting-ip). Otherwise this takes the entry your own proxy appended last.
 */
function clientIp(req: Request): string {
  const trusted = process.env.TRUSTED_IP_HEADER?.trim().toLowerCase();
  if (trusted) return req.headers.get(trusted)?.split(",")[0]?.trim() || "unknown";
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",").at(-1)?.trim() || "unknown";
  return req.headers.get("x-real-ip")?.trim() || "unknown";
}

const isUint = (v: unknown): v is string => typeof v === "string" && /^\d{1,78}$/.test(v);

/** The configured network a request is for. No chainId means the default network. */
function networkFor(chainId: unknown): Network | undefined {
  if (chainId === undefined || chainId === null || chainId === "") return defaultNetwork;
  return networkByChainId(Number(chainId));
}

const CORS = {
  // The static (GitHub Pages) build calls this relayer from another origin.
  "Access-Control-Allow-Origin": process.env.RELAY_ALLOW_ORIGIN?.trim() || "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
const json = (body: unknown, status = 200) => NextResponse.json(body, { status, headers: CORS });
const failCors = (error: string, status = 400) => json({ error }, status);

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

/** GET /api/relay?chainId=… tells the app whether gasless mode is available on that network. */
export async function GET(req: Request) {
  const net = networkFor(new URL(req.url).searchParams.get("chainId"));
  const account = net ? usable(relayer(), net) : undefined;
  return json({ enabled: Boolean(account && net?.tabSplit), relayer: account?.address ?? null });
}

export async function POST(req: Request) {
  if (limited(`ip:${clientIp(req)}`, PER_IP_PER_MINUTE)) return failCors("Too many requests. Wait a minute.", 429);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return failCors("Invalid JSON.");
  }

  const net = networkFor(body.chainId);
  if (!net) return failCors("This network isn't enabled in the app.");
  const account = usable(relayer(), net);
  const tabSplit = net.tabSplit;
  if (!account || !tabSplit) {
    return failCors(
      isDev
        ? `Gasless mode is off on ${net.label}. Set RELAYER_PRIVATE_KEY (not an anvil key, except on local chains) and NEXT_PUBLIC_TABSPLIT_${net.key.toUpperCase()}.`
        : "Gasless mode isn't available right now. Use Standard mode.",
      503,
    );
  }

  const { tabId, participant, from, validAfter, validBefore, signature } = body;
  if (
    !(typeof tabId === "string" && isHex(tabId) && tabId.length === 66) ||
    !(typeof participant === "string" && isAddress(participant)) ||
    !(typeof from === "string" && isAddress(from)) ||
    !isUint(validAfter) || !isUint(validBefore) ||
    !(typeof signature === "string" && isHex(signature))
  ) {
    return failCors("Malformed payment request.");
  }
  const now = BigInt(Math.floor(Date.now() / 1000));
  if (BigInt(validBefore) > now + MAX_WINDOW_SECONDS) return failCors("Signature window is too long (max 1 hour).");
  if (BigInt(validBefore) <= now) return failCors("The signature has already expired. Sign again.");
  if (limited(`payer:${from.toLowerCase()}`, PER_PAYER_PER_MINUTE)) return failCors("Too many payments from this address. Wait a minute.", 429);

  let auth;
  try {
    auth = toAuthorization(from, BigInt(validAfter), BigInt(validBefore), parseSignature(signature));
  } catch {
    return failCors("Invalid signature.");
  }

  const transport = http();
  const client = createPublicClient({ chain: net.chain, transport });
  const wallet = createWalletClient({ account, chain: net.chain, transport });

  const flightKey = `${net.chain.id}:${tabId.toLowerCase()}:${participant.toLowerCase()}`;
  if (!claimInFlight(flightKey)) return failCors("This share is already being submitted.", 409);
  try {
    const [status, share] = await Promise.all([
      client.readContract({ address: tabSplit, abi: tabSplitAbi, functionName: "statusOf", args: [tabId as Hex] }),
      client.readContract({ address: tabSplit, abi: tabSplitAbi, functionName: "shareOf", args: [tabId as Hex, participant] }),
    ]);
    const reject = (msg: string, code = 409) => {
      inFlight.delete(flightKey);
      return failCors(msg, code);
    };
    if (TAB_STATUS[status] !== "Open") return reject(`This tab is ${TAB_STATUS[status]?.toLowerCase() ?? "unknown"}, not collecting payments.`);
    if (share.amount === 0n) return reject("That address isn't on this tab.", 400);
    if (share.paidAt !== 0) return reject("This share is already paid.");
    if (share.amount < MIN_SHARE) return reject("This share is too small for the relayer. Use Standard mode.", 400);
    if (overDailyLimit()) return reject("The relayer reached its daily limit. Use Standard mode.", 503);

    const call = {
      account,
      address: tabSplit,
      abi: tabSplitAbi,
      functionName: "payShareWithAuthorization",
      args: [tabId as Hex, participant, auth],
    } as const;
    await client.simulateContract(call);
    const hash = await wallet.writeContract({ ...call, type: "legacy" });
    sentToday++;
    return json({ hash });
  } catch (e) {
    inFlight.delete(flightKey);
    if (e instanceof BaseError && /insufficient funds/i.test(e.message)) {
      console.error("[relay] relayer is out of gas", account.address);
      return failCors("The relayer is out of gas. Use Standard mode for now.", 503);
    }
    return failCors(explain(e));
  }
}
