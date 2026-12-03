#!/usr/bin/env bash
# Deploys TabSplit to `make fork` and runs the full demo flow there, with a throwaway key that only
# exists on your machine. Proves the whole thing end to end without any testnet funds.
set -euo pipefail
cd "$(dirname "$0")/.."
RPC="${FORK_RPC:-http://127.0.0.1:8555}"
[ "$(cast chain-id --rpc-url "$RPC")" = "440050" ] || { echo "Start 'make fork' first."; exit 1; }
KEY="$(cast wallet new --json | node -e 'let j=JSON.parse(require("fs").readFileSync(0));let w=j.data||j;w=Array.isArray(w)?w[0]:w;process.stdout.write(w.private_key)')"
ADDR="$(cast wallet address "$KEY")"
make --no-print-directory deal TO="$ADDR" AMOUNT=10 FORK_RPC="$RPC"
(cd contracts && forge script script/Deploy.s.sol --rpc-url "$RPC" --broadcast --legacy --private-key "$KEY" | grep -E 'TabSplit|block')
TABSPLIT="$(node -e 'const j=require("./contracts/broadcast/Deploy.s.sol/440050/run-latest.json");process.stdout.write(j.transactions.find(t=>t.contractName==="TabSplit").contractAddress)')"
cd examples
RPC_URL="$RPC" TABSPLIT_ADDRESS="$TABSPLIT" DEPLOYER_KEY="$KEY" OUT=../deployments/demo-fork.json pnpm --silent demo-flow
