/**
 * Deploys TabSplit with viem from the Foundry artifact (run `make build` first) and records the
 * deployment in deployments/<chainId>.json. The key comes from the DEPLOYER_KEY environment
 * variable, never from the command line.
 *
 *   DEPLOYER_KEY=0x… pnpm --filter examples deploy-tabsplit            # Aevum testnet
 *   RPC_URL=http://127.0.0.1:8555 DEPLOYER_KEY=0x… pnpm …     # `make fork`
 */
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createWalletClient, http, type Hex } from "viem";
import { privateKeyToAccount } from "viem/accounts";
import { aevumTestnet, tabSplitAbi, TUSD8_ADDRESS, txUrl } from "@aevum-kit/aevum";
import { connect, requiredKey } from "./env";

const { client, chain, rpcUrl } = await connect();
const account = privateKeyToAccount(requiredKey("DEPLOYER_KEY"));
const wallet = createWalletClient({ account, chain, transport: http(rpcUrl) });
const artifact = JSON.parse(readFileSync(new URL("../../contracts/out/TabSplit.sol/TabSplit.json", import.meta.url), "utf8"));
const bytecode = artifact.bytecode.object as Hex;

const tokenCode = await client.getCode({ address: TUSD8_ADDRESS });
if (!tokenCode || tokenCode === "0x") throw new Error(`tUSD8 not found on chain ${chain.id}`);

console.log(`Deploying TabSplit to ${chain.name} (${chain.id}) from ${account.address}…`);
const hash = await wallet.deployContract({ abi: tabSplitAbi, bytecode, args: [TUSD8_ADDRESS], type: "legacy" });
const receipt = await client.waitForTransactionReceipt({ hash });
if (receipt.status !== "success" || !receipt.contractAddress) throw new Error(`Deployment failed: ${hash}`);

let commit = "unknown";
try {
  commit = execSync("git rev-parse HEAD", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
} catch {
  // not a git checkout
}
const out = {
  chainId: chain.id,
  network: chain.name,
  tabSplit: receipt.contractAddress,
  token: TUSD8_ADDRESS,
  deployer: account.address,
  deployTx: hash,
  deployBlock: Number(receipt.blockNumber),
  sourceCommit: commit,
  compiler: "solc 0.8.24, optimizer 200 runs, evm_version shanghai",
  deployedAt: new Date().toISOString(),
};
const dir = new URL("../../deployments/", import.meta.url);
mkdirSync(dir, { recursive: true });
writeFileSync(new URL(`${chain.id}.json`, dir), JSON.stringify(out, null, 2) + "\n");
console.log(`TabSplit ${receipt.contractAddress} · block ${receipt.blockNumber}`);
console.log(chain.id === aevumTestnet.id ? txUrl(hash) : `tx ${hash}`);
console.log(`Wrote deployments/${chain.id}.json`);
