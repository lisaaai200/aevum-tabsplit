/**
 * Integration test of the web app's gasless relayer (POST /api/relay) against a running app.
 *
 *   1. Organizer (DEPLOYER_KEY) opens a 1-person tab and gives a fresh payer exactly the share (no gas).
 *   2. The payer signs; we POST the signature to RELAY_URL like the browser does.
 *   3. Expect: relayed tx succeeds, tab settles to the payee. Then check the rails:
 *      replaying the same request and paying a share that isn't on the tab are both refused.
 *
 *   RELAY_URL=http://localhost:3000/api/relay RPC_URL=http://127.0.0.1:8555 \
 *   TABSPLIT_ADDRESS=0x… DEPLOYER_KEY=0x… pnpm --filter examples relay-smoke
 */
import { createWalletClient, http, parseSignature, parseUnits, type Hash } from "viem";
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import { authorizationWindow, erc20Abi, newSalt, shareTypedData, tabIdOf, tabSplitAbi, TAB_STATUS } from "@aevum-kit/aevum";
import { connect, required, requiredAddress, requiredKey } from "./env";

const { client, chain, rpcUrl } = await connect();
const relayUrl = required("RELAY_URL");
const tabSplit = requiredAddress("TABSPLIT_ADDRESS");
const organizer = privateKeyToAccount(requiredKey("DEPLOYER_KEY"));
const w = createWalletClient({ account: organizer, chain, transport: http(rpcUrl) });
const token = await client.readContract({ address: tabSplit, abi: tabSplitAbi, functionName: "token" });
const share = parseUnits("0.42", 6);
const payer = privateKeyToAccount(generatePrivateKey());
const wait = async (h: Hash) => {
  const r = await client.waitForTransactionReceipt({ hash: h });
  if (r.status !== "success") throw new Error(`reverted ${h}`);
  return r;
};

const salt = newSalt();
const tabId = tabIdOf(organizer.address, salt);
const block = await client.getBlock();
await wait(await w.writeContract({ address: tabSplit, abi: tabSplitAbi, functionName: "createTab", args: [{ salt, payee: organizer.address, deadline: block.timestamp + 3600n, title: "Relay smoke test", participants: [payer.address], amounts: [share], labels: [] }], type: "legacy" }));
await wait(await w.writeContract({ address: token, abi: erc20Abi, functionName: "transfer", args: [payer.address, share], type: "legacy" }));
console.log(`tab ${tabId} · payer ${payer.address} (0 gas)`);

const nonce = await client.readContract({ address: tabSplit, abi: tabSplitAbi, functionName: "authorizationNonce", args: [tabId, payer.address] });
const { validAfter, validBefore } = authorizationWindow(600);
const signature = await payer.signTypedData(shareTypedData(chain.id, token, { from: payer.address, to: tabSplit, value: share, validAfter, validBefore, nonce }));
const body = { chainId: chain.id, tabId, participant: payer.address, from: payer.address, validAfter: validAfter.toString(), validBefore: validBefore.toString(), signature };
const post = async (b: object) => {
  const res = await fetch(relayUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(b) });
  return { status: res.status, data: (await res.json()) as { hash?: Hash; error?: string } };
};

const first = await post(body);
if (!first.data.hash) throw new Error(`relay refused: ${first.status} ${first.data.error}`);
await wait(first.data.hash);
const status = await client.readContract({ address: tabSplit, abi: tabSplitAbi, functionName: "statusOf", args: [tabId] });
console.log(`✓ relayed ${first.data.hash} → tab ${TAB_STATUS[status]}`);
if (TAB_STATUS[status] !== "Settled") throw new Error("expected Settled");

const replay = await post(body);
console.log(`✓ replay refused: ${replay.status} ${replay.data.error}`);
if (replay.data.hash) throw new Error("replay was relayed");

const stranger = privateKeyToAccount(generatePrivateKey());
const bad = await post({ ...body, participant: stranger.address, signature: parseSignature(signature) && signature });
console.log(`✓ unknown participant refused: ${bad.status} ${bad.data.error}`);
if (bad.data.hash) throw new Error("stranger was relayed");
console.log("Relay smoke test passed.");
