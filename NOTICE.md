# Third-party notices

TabSplit is MIT licensed (see [LICENSE](LICENSE)).

## Aevum starter kit

This project started from the **Aevum Starter Kit** by PQA Labs
(https://github.com/qday-io/aevum-starter-kit, MIT, commit `e87bcff`). Reused and adapted plumbing,
each marked with a comment naming the source:

- `packages/aevum` (chain config, tUSD8 domain, EIP-3009 typed data, chunked log reader)
- `web/src/lib/{env,network,wagmi,errors}.ts`, `web/src/app/providers.tsx`, `web/src/components/Header.tsx`,
  `web/src/components/useToken.ts`, `web/src/app/setup/page.tsx`, `web/src/app/activity/page.tsx`
  and the theme in `web/src/app/globals.css`
- `web/src/app/api/relay/route.ts` (the relayer's rate limits and in-flight guard)
- `contracts/src/mocks/MockUSD8.sol` (verbatim), `contracts/test/Signing.sol`, `contracts/script/Deploy.s.sol`,
  `tools/check-shanghai.mjs`, the `Makefile` and the CI workflow

New in TabSplit: `contracts/src/TabSplit.sol` and its tests, the tab pages (`/`, `/new`, `/tab`, `/docs`),
`web/src/lib/useTab.ts`, the relayer's TabSplit rules, `examples/src/{deploy,demo-flow,relay-smoke}.ts`,
the deployment scripts, the static export and the Dockerfile.

## Solidity libraries (`contracts/lib`, git submodules)

| Project | Version | License | Source |
|---|---|---|---|
| forge-std | v1.9.6 | MIT or Apache-2.0 | https://github.com/foundry-rs/forge-std |
| OpenZeppelin Contracts | v5.1.0 | MIT | https://github.com/OpenZeppelin/openzeppelin-contracts |

## JavaScript packages (direct dependencies)

| Package | Version | License | Used in |
|---|---|---|---|
| next | 16.5.0 | MIT | web |
| react, react-dom | 19.2.0 | MIT | web |
| @rainbow-me/rainbowkit | 2.2.11 | MIT | web |
| wagmi | 2.19.5 | MIT | web |
| @tanstack/react-query | 5.90.2 | MIT | web |
| qrcode | 1.5.4 | MIT | web |
| viem | 2.57.12 | MIT | web, examples, packages/aevum |
| tsx | 4.23.15 | MIT | examples (dev) |
| typescript | 5.9.3 | Apache-2.0 | all (dev) |

Their own dependencies carry their own licenses (`pnpm licenses list`).
