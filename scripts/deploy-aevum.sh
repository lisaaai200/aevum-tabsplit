#!/usr/bin/env bash
# Deploy TabSplit to Aevum testnet and run the full demo flow there (settle + refund), recording
# every tx hash in deployments/. Reads the key from DEPLOYER_KEY (environment only).
#   DEPLOYER_KEY=0x… ./scripts/deploy-aevum.sh
# Needs on the deployer: ≥ 0.01 tQDAY and ≥ 2.5 tUSD8 (Discord /faucet gives 1 tQDAY + 5 tUSD8).
set -euo pipefail
cd "$(dirname "$0")/.."
: "${DEPLOYER_KEY:?Set DEPLOYER_KEY (a TEST wallet key) in the environment}"
RPC="${RPC_URL:-https://rpc-test.qday.info}"
TUSD8=0x456569838f1d43009A91ebA4263147Afd7233483
CHAIN="$(cast chain-id --rpc-url "$RPC")"
# ALLOW_FORK=1 lets you rehearse the whole script on `make fork` (chain 440050).
[ "$CHAIN" = "44005" ] || { [ "${ALLOW_FORK:-}" = "1" ] && [ "$CHAIN" = "440050" ]; } || { echo "RPC is not Aevum testnet (44005)"; exit 1; }
# Derive the address in-process so the key never appears on a command line.
ADDR="$(cd examples && node -e 'import("viem/accounts").then(m=>process.stdout.write(m.privateKeyToAccount(process.env.DEPLOYER_KEY).address))')"
GAS="$(cast balance "$ADDR" --rpc-url "$RPC")"
USD="$(cast call $TUSD8 'balanceOf(address)(uint256)' "$ADDR" --rpc-url "$RPC" | awk '{print $1}')"
echo "Deployer $ADDR: $(cast from-wei "$GAS") tQDAY, $(cast to-unit "$USD" 6 2>/dev/null || echo "$USD units") tUSD8"
if [ "$GAS" -lt 10000000000000000 ] || [ "$USD" -lt 2500000 ]; then
  echo "Not funded yet: need >= 0.01 tQDAY and >= 2.5 tUSD8 on $ADDR."
  echo "Get them from the QDay Discord (#faucet: /faucet $ADDR) or https://faucet.qday.info"
  exit 2
fi

make --no-print-directory build >/dev/null
DEP="deployments/$CHAIN.json"
if [ -f "$DEP" ] && [ "$(cast code "$(node -p "require('./$DEP').tabSplit")" --rpc-url "$RPC")" != "0x" ]; then
  echo "Reusing TabSplit $(node -p "require('./$DEP').tabSplit")"
else
  (cd examples && RPC_URL="$RPC" pnpm --silent deploy-tabsplit)
fi
TABSPLIT="$(node -p "require('./$DEP').tabSplit")"

# Explorer verification (Blockscout). The starter kit notes it may not work yet; failure is not fatal.
[ "$CHAIN" = "44005" ] && (cd contracts && forge verify-contract "$TABSPLIT" src/TabSplit.sol:TabSplit --chain-id 44005 \
  --verifier blockscout --verifier-url https://explorer-test.qday.info/api/ \
  --constructor-args "$(cast abi-encode 'constructor(address)' $TUSD8)" --watch) \
  && echo "verified" > "deployments/$CHAIN.verify.txt" \
  || echo "verification failed or unavailable ($(date -u +%FT%TZ))" > "deployments/$CHAIN.verify.txt"
cat "deployments/$CHAIN.verify.txt"

(cd examples && RPC_URL="$RPC" TABSPLIT_ADDRESS="$TABSPLIT" OUT="../deployments/demo-$CHAIN.json" pnpm --silent demo-flow)
[ "$CHAIN" = "44005" ] && node scripts/render-deployment.mjs || true
