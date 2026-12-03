/**
 * TabSplit end to end on a real chain (Aevum testnet) or a local fork:
 *
 *   A. Settle:  organizer opens a tab for two friends → Alice pays with approve + payShare (she pays gas)
 *               → Bob only SIGNS (EIP-3009, no gas); the relayer submits → the tab completes and the
 *               total goes to the payee in that same transaction.
 *   B. Refund:  organizer opens a 75-second tab → one share is paid → the deadline passes →
 *               anyone calls refundAll → the payer gets every unit back.
 *
 * One funded TEST key (DEPLOYER_KEY) plays organizer, relayer and funder. Alice and Bob are fresh
 * throwaway wallets created here; the script tops them up with just what they need.
 *
 *   DEPLOYER_KEY=0x… TABSPLIT_ADDRESS=0x… pnpm --filter examples demo-flow
 *   RPC_URL=http://127.0.0.1:8555 …                  # against `make fork`
 *   OUT=../deployments/demo-44005.json …            # also write the tx hashes to a file
 */
import { writeFileSync } from "node:fs";
import {
  createWalletClient,
  formatUnits,
  http,
  parseEther,
  parseEventLogs,
  parseSignature,
  parseUnits,
  type Address,
  type Hash,
} from "viem";
import { generatePrivateKey, privateKeyToAccount } from "viem/accounts";
import {
  aevumTestnet,
  authorizationWindow,
  erc20Abi,
  newSalt,
  shareTypedData,
  tabIdOf,
  tabSplitAbi,
  TAB_STATUS,
  toAuthorization,
  txUrl,
} from "@aevum-kit/aevum";
import { connect, requiredAddress, requiredKey } from "./env";

const { client, chain, rpcUrl } = await connect();
const isLocal = chain.id !== aevumTestnet.id;
const tabSplit = requiredAddress("TABSPLIT_ADDRESS");
const deployer = privateKeyToAccount(requiredKey("DEPLOYER_KEY"));
const payee = (process.env.PAYEE?.trim() || deployer.address) as Address;
const wallet = (account = deployer) => createWalletClient({ account, chain, transport: http(rpcUrl) });
const organizer = wallet();

const token = await client.readContract({ address: tabSplit, abi: tabSplitAbi, functionName: "token" });
const decimals = await client.readContract({ address: token, abi: erc20Abi, functionName: "decimals" });
const fmt = (v: bigint) => `${formatUnits(v, decimals)} tUSD8`;
const shareA = parseUnits(process.env.SHARE_A ?? "1.25", decimals);
const shareB = parseUnits(process.env.SHARE_B ?? "0.75", decimals);
const refundShare = parseUnits(process.env.REFUND_SHARE ?? "0.50", decimals);

const record: { label: string; hash: Hash; url?: string }[] = [];
async function sent(label: string, hash: Hash) {
  const receipt = await client.waitForTransactionReceipt({ hash });
  if (receipt.status !== "success") throw new Error(`${label} reverted: ${hash}`);
  const url = isLocal ? undefined : txUrl(hash);
  record.push({ label, hash, url });
  console.log(`  ✓ ${label.padEnd(44)} ${url ?? hash}`);
  return receipt;
}

const balance = (a: Address) => client.readContract({ address: token, abi: erc20Abi, functionName: "balanceOf", args: [a] });
const need = shareA + shareB + refundShare;
const have = await balance(deployer.address);
console.log(`Chain ${chain.id} (${chain.name}) · TabSplit ${tabSplit} · token ${token}`);
console.log(`Deployer ${deployer.address}: ${fmt(have)}, ${formatUnits(await client.getBalance({ address: deployer.address }), 18)} gas`);
if (have < need) throw new Error(`Deployer needs at least ${fmt(need)} (has ${fmt(have)}). Fund it from the faucet first.`);

// Fresh throwaway participants.
const alice = privateKeyToAccount(generatePrivateKey());
const bob = privateKeyToAccount(generatePrivateKey());
console.log(`\nParticipants (fresh test wallets): Alice ${alice.address} · Bob ${bob.address}`);

console.log("\n0. Top up the participants");
await sent("send Alice her share (tUSD8)", await organizer.writeContract({ address: token, abi: erc20Abi, functionName: "transfer", args: [alice.address, shareA], type: "legacy" }));
// Enough gas for approve + payShare at today's gas price (about 0.0006 tQDAY at Aevum's 1 gwei).
const aliceGas = process.env.ALICE_GAS ? parseEther(process.env.ALICE_GAS) : (await client.getGasPrice()) * 600_000n;
await sent("send Alice a little gas (tQDAY)", await organizer.sendTransaction({ to: alice.address, value: aliceGas, type: "legacy" }));
await sent("send Bob his share (tUSD8, NO gas)", await organizer.writeContract({ address: token, abi: erc20Abi, functionName: "transfer", args: [bob.address, shareB], type: "legacy" }));

// ---------------------------------------------------------------- A. settle
console.log("\nA. Settle a tab");
const now = BigInt(Math.floor(Date.now() / 1000));
const latest = await client.getBlock();
const chainNow = latest.timestamp > now ? latest.timestamp : now;
const saltA = newSalt();
const tabA = tabIdOf(deployer.address, saltA);
await sent("organizer: createTab (Alice 1.25 + Bob 0.75)", await organizer.writeContract({
  address: tabSplit,
  abi: tabSplitAbi,
  functionName: "createTab",
  args: [{ salt: saltA, payee, deadline: chainNow + 3600n, title: "Team dinner on Aevum", participants: [alice.address, bob.address], amounts: [shareA, shareB], labels: ["Alice", "Bob"] }],
  type: "legacy",
}));
console.log(`    tab id ${tabA}`);

const aliceWallet = wallet(alice);
await sent("Alice: approve exact share", await aliceWallet.writeContract({ address: token, abi: erc20Abi, functionName: "approve", args: [tabSplit, shareA], type: "legacy" }));
await sent("Alice: payShare (standard, she pays gas)", await aliceWallet.writeContract({ address: tabSplit, abi: tabSplitAbi, functionName: "payShare", args: [tabA], type: "legacy" }));

const payeeBefore = await balance(payee);
const nonce = await client.readContract({ address: tabSplit, abi: tabSplitAbi, functionName: "authorizationNonce", args: [tabA, bob.address] });
const { validAfter, validBefore } = authorizationWindow(600);
const signature = await bob.signTypedData(shareTypedData(chain.id, token, { from: bob.address, to: tabSplit, value: shareB, validAfter, validBefore, nonce }));
console.log(`  ✓ Bob signed ReceiveWithAuthorization off-chain (no gas, ${formatUnits(await client.getBalance({ address: bob.address }), 18)} tQDAY)`);
const auth = toAuthorization(bob.address, validAfter, validBefore, parseSignature(signature));
await client.simulateContract({ account: deployer, address: tabSplit, abi: tabSplitAbi, functionName: "payShareWithAuthorization", args: [tabA, bob.address, auth] });
const settleReceipt = await sent("relayer: payShareWithAuthorization (Bob, gasless) → auto-release", await organizer.writeContract({
  address: tabSplit,
  abi: tabSplitAbi,
  functionName: "payShareWithAuthorization",
  args: [tabA, bob.address, auth],
  type: "legacy",
}));
const events = parseEventLogs({ abi: tabSplitAbi, logs: settleReceipt.logs }).map((e) => e.eventName);
const statusA = await client.readContract({ address: tabSplit, abi: tabSplitAbi, functionName: "statusOf", args: [tabA] });
console.log(`    events in that tx: ${events.join(", ")} · status ${TAB_STATUS[statusA]} · payee +${fmt((await balance(payee)) - payeeBefore)}`);
if (TAB_STATUS[statusA] !== "Settled") throw new Error("Tab A did not settle");

// ---------------------------------------------------------------- B. refund
let tabB: `0x${string}` | undefined;
if (process.env.SKIP_REFUND !== "1") {
  console.log("\nB. Refund an expired tab");
  const saltB = newSalt();
  tabB = tabIdOf(deployer.address, saltB);
  const block = await client.getBlock();
  const deadlineB = block.timestamp + 75n;
  await sent("organizer: createTab (75 s deadline)", await organizer.writeContract({
    address: tabSplit,
    abi: tabSplitAbi,
    functionName: "createTab",
    args: [{ salt: saltB, payee, deadline: deadlineB, title: "Concert tickets (will expire)", participants: [deployer.address, alice.address], amounts: [refundShare, refundShare], labels: ["Me", "Alice"] }],
    type: "legacy",
  }));
  console.log(`    tab id ${tabB}`);
  await sent("organizer: approve exact share", await organizer.writeContract({ address: token, abi: erc20Abi, functionName: "approve", args: [tabSplit, refundShare], type: "legacy" }));
  await sent("organizer: payShare (only 1 of 2 shares)", await organizer.writeContract({ address: tabSplit, abi: tabSplitAbi, functionName: "payShare", args: [tabB], type: "legacy" }));
  const beforeRefund = await balance(deployer.address);

  if (isLocal) {
    await client.request({ method: "evm_increaseTime" as never, params: [90] as never });
    await client.request({ method: "evm_mine" as never, params: [] as never });
  } else {
    process.stdout.write("    waiting for the deadline to pass");
    while ((await client.getBlock()).timestamp <= deadlineB) {
      process.stdout.write(".");
      await new Promise((r) => setTimeout(r, 5000));
    }
    process.stdout.write("\n");
  }
  await sent("anyone: refundAll after deadline", await organizer.writeContract({ address: tabSplit, abi: tabSplitAbi, functionName: "refundAll", args: [tabB], type: "legacy" }));
  const statusB = await client.readContract({ address: tabSplit, abi: tabSplitAbi, functionName: "statusOf", args: [tabB] });
  console.log(`    status ${TAB_STATUS[statusB]} · refunded +${fmt((await balance(deployer.address)) - beforeRefund)}`);
}

const out = {
  chainId: chain.id,
  tabSplit,
  token,
  organizerAndRelayer: deployer.address,
  payee,
  participants: { alice: alice.address, bob: bob.address },
  settledTab: tabA,
  refundedTab: tabB ?? null,
  transactions: record,
  ranAt: new Date().toISOString(),
};
if (process.env.OUT) {
  writeFileSync(process.env.OUT, JSON.stringify(out, null, 2) + "\n");
  console.log(`\nWrote ${process.env.OUT}`);
}
console.log("\nDone.");
