#!/usr/bin/env node
// Regenerates packages/aevum/src/tabsplit-abi.ts from the Foundry artifact. Run after `forge build`.
import { readFileSync, writeFileSync } from "node:fs";

const { abi } = JSON.parse(readFileSync("contracts/out/TabSplit.sol/TabSplit.json", "utf8"));
writeFileSync(
  "packages/aevum/src/tabsplit-abi.ts",
  `// Generated from contracts/out/TabSplit.sol/TabSplit.json by tools/gen-abi.mjs. Do not edit by hand.\nexport const tabSplitAbi = ${JSON.stringify(abi, null, 2)} as const;\n`,
);
console.log(`✓ tabSplitAbi: ${abi.length} entries`);
