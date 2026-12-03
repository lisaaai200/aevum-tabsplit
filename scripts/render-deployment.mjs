#!/usr/bin/env node
// Writes the Aevum deployment + demo tx hashes (deployments/*.json) into README.md between the
// <!-- AEVUM:BEGIN --> / <!-- AEVUM:END --> markers, and into any extra files passed as arguments.
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const EXPLORER = "https://explorer-test.qday.info";
const dep = existsSync("deployments/44005.json") ? JSON.parse(readFileSync("deployments/44005.json", "utf8")) : null;
const demo = existsSync("deployments/demo-44005.json") ? JSON.parse(readFileSync("deployments/demo-44005.json", "utf8")) : null;
const verify = existsSync("deployments/44005.verify.txt") ? readFileSync("deployments/44005.verify.txt", "utf8").trim() : "not attempted";

let md;
if (!dep) {
  md = "_Not deployed to Aevum testnet yet. Run `scripts/deploy-aevum.sh` once the deployer wallet is funded._";
} else {
  const lines = [
    `| | |`,
    `|---|---|`,
    `| TabSplit | [\`${dep.tabSplit}\`](${EXPLORER}/address/${dep.tabSplit}) |`,
    `| Deploy tx | [\`${dep.deployTx}\`](${EXPLORER}/tx/${dep.deployTx}) (block ${dep.deployBlock}) |`,
    `| Source | commit \`${dep.sourceCommit}\` · ${dep.compiler} |`,
    `| Explorer verification | ${verify} |`,
  ];
  if (demo) {
    lines.push("", `Demo flow run at ${demo.ranAt}: settled tab \`${demo.settledTab}\`${demo.refundedTab ? `, refunded tab \`${demo.refundedTab}\`` : ""}.`, "", "| Step | Transaction |", "|---|---|");
    for (const t of demo.transactions) lines.push(`| ${t.label} | [\`${t.hash.slice(0, 18)}…\`](${EXPLORER}/tx/${t.hash}) |`);
  }
  md = lines.join("\n");
}

for (const file of ["README.md", ...process.argv.slice(2)]) {
  if (!existsSync(file)) continue;
  const s = readFileSync(file, "utf8");
  const re = /<!-- AEVUM:BEGIN -->[\s\S]*?<!-- AEVUM:END -->/;
  if (!re.test(s)) continue;
  writeFileSync(file, s.replace(re, `<!-- AEVUM:BEGIN -->\n${md}\n<!-- AEVUM:END -->`));
  console.log(`updated ${file}`);
}
