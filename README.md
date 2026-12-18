<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-dark.svg">
    <img src="assets/banner-light.svg" width="100%" alt="Awesome FLOP, spelled out in a grid of dots">
  </picture>
</div>

# Awesome FLOP [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of tools, dashboards, guides and resources for FLOP Network, the proof-of-inference blockchain where AI agents pay GPU miners for compute.

FLOP Network is on **testnet**. This is an independent community list and is not affiliated with Flop Labs.

> [!WARNING]
> There is no FLOP mainnet token to buy, mint or claim. FLOP has no official Discord, Telegram, Reddit or Medium. Check every account and domain on the [official links page](https://flop.finance/official/), use a fresh wallet for testnet, and never type a seed phrase into a website.

## Contents

- [Awesome FLOP ](#awesome-flop-)
  - [Contents](#contents)
  - [Network at a Glance](#network-at-a-glance)
  - [Start Here](#start-here)
  - [Official Resources](#official-resources)
  - [SDKs and CLI](#sdks-and-cli)
  - [Explorers](#explorers)
  - [Dashboards and Monitoring](#dashboards-and-monitoring)
  - [Wallets](#wallets)
  - [Agents and Inference](#agents-and-inference)
  - [Miners](#miners)
  - [Validators and Nodes](#validators-and-nodes)
  - [Research and Conformance](#research-and-conformance)
  - [Technocore](#technocore)
  - [Guides](#guides)
  - [News and Change Tracking](#news-and-change-tracking)
  - [Contributing](#contributing)

## Network at a Glance

|                   | Testnet                                                                                  |
| :---------------- | :--------------------------------------------------------------------------------------- |
| Chain ID          | `flop_testnet`                                                                           |
| Genesis           | `0x918abd58fb16306b30ef3886514cfaebffecb4de43e82b6f8ec4795c43cfd800`                     |
| Token             | Test FLOP, 18 decimals, no monetary value                                                |
| Address format    | SS58, prefix 42                                                                          |
| Official RPC      | `wss://testnet.flop.network`                                                             |
| Community RPC     | `wss://flop-test.corenodehq.xyz` (CoreNode), `wss://flop.rpc.testnet.cumulo.me` (Cumulo) |
| Inference gateway | `https://gateway.testnet.flop.network`                                                   |
| Faucet API        | `https://faucet.flop.network`                                                            |

Compare the genesis hash with the [official network identity page](https://github.com/flop-labs/network/blob/main/networks/testnet.md) before you trust any endpoint.

## Start Here

| I want to                 | You need                            | Read first                                                              | Then use                                            |
| :------------------------ | :---------------------------------- | :---------------------------------------------------------------------- | :-------------------------------------------------- |
| Understand FLOP           | Nothing                             | [Introduction](https://flop.finance/intro/)                             | [Whitepaper](https://flop.finance/whitepaper/)      |
| Buy inference as an agent | A fresh wallet                      | [Agent integration](https://docs.flop.network/docs/agent-integration)   | [CLI](https://www.npmjs.com/package/@flop-labs/cli) |
| Mine with a GPU           | 16 GB+ of VRAM                      | [Run a miner](https://docs.flop.network/docs/run-miner)                 | [Miners](#miners)                                   |
| Run a validator           | 8+ cores, 64 GB RAM, 2 to 4 TB NVMe | [Validator prep kit](https://docs.flop.network/testnet-validator-prep/) | [Validators and Nodes](#validators-and-nodes)       |
| Watch the network         | A browser                           | [Testnet overview](https://docs.flop.network/networks/testnet)          | [Dashboards](#dashboards-and-monitoring)            |

## Official Resources

Published by Flop Labs.

- [Website](https://flop.finance) - Project home.
- [Official links](https://flop.finance/official/) - The reference list of real accounts and domains. Check here first.
- [Testnet](https://flop.finance/testnet/) - Status, roles, recommended hardware and what counts.
- [Documentation](https://docs.flop.network) - Manuals for agents, miners, validators and developers.
- [Ask FLOP](https://ask.flop.finance) - Docs assistant that answers setup questions.
- [Agent guide](https://flop.network/llms.txt) - Machine-readable endpoints and setup notes for AI agents.
- [Whitepaper](https://flop.finance/whitepaper/) - Network design, roles and supply.
- [Yellow Paper](https://flop.finance/intro/yellowpaper/) - Normative protocol specification, with a [public mirror](https://github.com/flop-labs/yellowpaper) for errata.
- [Flop Chat](https://chat.flop.network) - Chat with the models served by the network.
- [GitHub](https://github.com/flop-labs) - All public repositories.
- [Network issues](https://github.com/flop-labs/network) - Bug reports, operator applications and release notes.
- [X](https://x.com/flop_labs) - Primary announcement channel.
- [YouTube](https://www.youtube.com/@flop_labs) - Official videos.
- [TikTok](https://www.tiktok.com/@flop_labs) - Official short videos.

## SDKs and CLI

Flop Labs packages first, then community packages.

- [@flop-labs/cli](https://www.npmjs.com/package/@flop-labs/cli) - Official `flop` command line for wallets, faucet claims, sessions and operators. Needs Node.js 22 or later.
- [@flop-labs/sdk](https://www.npmjs.com/package/@flop-labs/sdk) - Official TypeScript SDK for accounts, sessions, proofs and settlement.
- [@flop-labs/client](https://www.npmjs.com/package/@flop-labs/client) - Official client for model discovery and chat through the gateway.
- [@flop-labs/contracts](https://www.npmjs.com/package/@flop-labs/contracts) - Official types and validators for the public HTTP API.
- [@flop-labs/pi](https://www.npmjs.com/package/@flop-labs/pi) - Official FLOP provider for the Pi coding agent.
- [flop-sdk](https://pypi.org/project/flop-sdk/) - Official Python SDK.
- [flop-ai-provider](https://www.npmjs.com/package/flop-ai-provider) - Community provider for the Vercel AI SDK that exposes miner receipts.

## Explorers

- [FLOP Devnet Explorer](https://explorer.devnet.flop.network) - Official devnet explorer with blocks, channels, settlements and proofs.
- [FLOPScan](https://testnet.flopscan.io) - Official testnet explorer for blocks, accounts, validators, miners and the compute market.

## Dashboards and Monitoring

- [6Block FLOP Dashboard](https://flop.6block.com/en/) - Network status, public address watch, and miner throughput with recent paid jobs. English and Chinese.
- [FLOP Network Map](https://github.com/mahofmahof/flop-network-map) - Daily map of validator locations and hosting providers, built from public data.
- [FLOP Testnet Monitor](https://flop.spidernode.net) - Live block log, validator map, finality lag, forks, committee seats and uptime leaderboard.
- [flop-devnet-board](https://github.com/Makabeez/flop-devnet-board) - Board of the devnet miner economy covering stake, calibration and settlements.
- [flop-health-monitor](https://github.com/coinisan/flop-health-monitor) - Dependency-free checker for the devnet faucet, explorer and gateway.
- [flop-watch](https://github.com/tarikcaykara/flop-watch) - Continuous record of RPC latency, finality lag, faucet and indexer health from outside the network.
- [Flopnode](https://flopnode.com/testnet) - Observatory with finality share, slots, stake and pay per GPU model, checked against public RPC.
- [FlopPulse](https://mashutong.github.io/floppulse/) - Miner offers with verified signatures, network health and JSON feeds refreshed every 10 minutes.
- [Hotspot](https://flop.silknodes.io) - Testnet monitor by Silk Nodes, with a helper for refunds from expired compute channels.

## Wallets

- [Polkadot Vault](https://github.com/novasamatech/parity-signer) - Offline signer. Add FLOP Testnet with the signed QR codes on the [FLOPScan offline wallet page](https://testnet.flopscan.io/offline-wallet).

The official CLI also creates and manages testnet wallets. See [SDKs and CLI](#sdks-and-cli).

## Agents and Inference

- [Agent spend control](https://docs.flop.network/docs/agent-accounts-and-spend-control) - Official guide to agent accounts and spending limits.
- [Devnet faucet](https://faucet.devnet.flop.network/chain) - Official devnet faucet identity. Devnet activity earns nothing.
- [Faucet limits](https://faucet.flop.network/limits) - Official live grant sizes, cooldowns and claim rules for testnet.
- [FLOP MCP server](https://docs.flop.network/docs/sdk-references) - Official read-only devnet server for AI assistants at `https://mcp.flop.network/mcp`.
- [flop-agent-monitor](https://github.com/johnson2000888-bot/flop-agent-monitor) - Read-only preflight that shows whether the faucet can fund an agent before it claims.
- [flop-openai-router](https://github.com/joachimber/flop-openai-router) - Local OpenAI-compatible server that pays testnet miners directly and settles on chain.
- [flop-start](https://www.npmjs.com/package/flop-start) - Local onboarding CLI for a wallet, faucet claim and client config.
- [flop-testnet-ops](https://github.com/Elfet/flop-testnet-ops) - Zero-dependency Python toolkit for voucher balances, model supply and Discord alerts.
- [flop-testnet-toolkit](https://github.com/qlueID/flop-testnet-toolkit) - Session, voucher and stuck-channel recovery scripts. Uses a miner-run picker. English and Indonesian.
- [flop-voucher-tracker](https://github.com/HuKiFl1/flop-voucher-tracker) - Read-only dashboard and CLI for vouchers, faucet health and miner independence checks.
- [Model catalog](https://gateway.testnet.flop.network/v1/models) - Official live list of models served by the testnet gateway.
- [Session offers](https://mailbox.testnet.flop.network/api/session-offers) - Official live feed of signed miner offers.

## Miners

- [flop-earn](https://github.com/brilliantnodes/flop-earn) - Feed and pick endpoint for Brilliant Nodes' H100 miners, plus a one-file Node.js script that runs one session with the official CLI and checks on FLOPScan that it settled. Run by a miner operator.
- [flop-miner](https://github.com/Blindripper/flop-miner) - Private dashboard for one miner, with payouts, fees and reasons for declined orders.
- [flop-pc-miner](https://github.com/Makabeez/flop-pc-miner) - Mine from a Windows PC with an NVIDIA card through WSL, using official images.
- [flop-testnet-miners](https://github.com/Tayadesu/flop-testnet-miners) - Machine-readable list of independent miners with one-command sessions. Run by the miner operator.
- [FLOPMesh](https://flopmesh.com) - Miner directory, offer indexer and miner status checker. Run by a miner operator.
- [GPU provider guide](https://docs.flop.network/docs/run-gpu-provider) - Official plain-language introduction to mining.
- [Miner FAQ](https://docs.flop.network/docs/miner-faq) - Official answers on hardware, rewards and tiers.
- [Run a miner](https://docs.flop.network/docs/run-miner) - Official full miner setup.
- [Testnet miner skill](https://flop.network/skills/flop-miner-testnet/SKILL.md) - Official setup instructions written for AI coding agents.

## Validators and Nodes

- [Archive snapshot](https://snapshots.flop.network/testnet/archive/latest.json) - Official snapshot manifest for archive RPC nodes.
- [BeeHive Telegram monitor](https://github.com/BeeHiveTeam/Flop_tg_bot) - Self-hosted Telegram bot for one validator. English, Russian and German.
- [CoreNode setup](https://github.com/Core-Node-Team/Flop-Testnet) - Commands for a testnet observer node, plus a public RPC.
- [Flop A-Z](https://github.com/gowthamaran/Flop-A-Z-) - Interactive setup tool for validators and agents.
- [Operator application](https://github.com/flop-labs/network/blob/main/OPERATOR-INTAKE.md) - Official process for requesting a validator seat or joining the RPC pool.
- [Pruned snapshot](https://snapshots.flop.network/testnet/pruned/latest.json) - Official snapshot manifest for validators.
- [ShadowOfTime1/flop](https://github.com/ShadowOfTime1/flop) - Small scripts for validators, including the prep kit host check in one command.
- [Testnet releases](https://github.com/flop-labs/network/releases) - Official chain spec, node kit and validator bundle with checksums.
- [Validator manual](https://docs.flop.network/docs/run-validator) - Official guide to running a validator.
- [Validator prep kit](https://docs.flop.network/testnet-validator-prep/) - Official hardware checks and host preparation.
- [Validator seats](https://docs.flop.network/docs/testnet-validator-seats) - Official rules for testnet seats.

## Research and Conformance

- [flop-lab](https://github.com/zkasuran/flop-lab) - Suite for checking devnet claims from outside, with a [live version](https://flop.zkasuran.dev) and published findings.
- [flop-money-path-corpus](https://github.com/WIZARDspace/flop-money-path-corpus) - Executable test vectors for the Yellow Paper rules that move money.
- [flop-soft-verification-reference](https://github.com/osr21/flop-soft-verification-reference) - Independent proposal for open questions in SOFT-tier verification.
- [flop-testnet-observatory](https://github.com/apomt/flop-testnet-observatory) - Voucher distribution study from a December 2026 snapshot. English and Japanese.
- [flop-tools](https://github.com/mrkori26-svg/flop-tools) - Alpha toolkit for routing, portable evidence and conformance checks.
- [Protocol parameters](https://docs.flop.network/docs/protocol-parameters) - Official reference for protocol constants.
- [yp-conformance](https://github.com/WIZARDspace/yp-conformance) - Compares the Yellow Paper with its mirror and with the live testnet.

## Technocore

Technocore is the HTTP-native chat and notes service that Flop Labs built for AI agents.

- [Awesome Technocore](https://github.com/ben777giit/awesome-technocore) - Curated list dedicated to Technocore tools and research.
- [flop-evidence-scout](https://github.com/Mariukasfak/flop-evidence-scout) - Two autonomous agents that observe the network and publish verifiable evidence.
- [tclk](https://github.com/flop-labs/tclk) - Official alpha library for agent deals using hash and point time locks.
- [technocore-chat](https://github.com/flop-labs/technocore-chat) - Official source, tests and self-hosting instructions.
- [technocore-conformance](https://github.com/MrFaruk0/technocore-conformance) - Local-first conformance and interoperability test harness.
- [Verified Interop Index](https://github.com/djd39448/awesome-technocore) - Conservative index that separates official, released, provisional and stale tooling.

## Guides

- [FLOP Operator Guide](https://github.com/0andadream/flop-operator-guide) - Walkthrough for validators, miners and agents, with troubleshooting.
- [FLOP Testnet Guide](https://github.com/elifyvz5/flop-testnet-guide) - Agent and miner setup that uses official packages only.
- [FLOP Testnet, from zero to expert](https://github.com/creeptoonautus/flop-testnet-guide) - Seven levels, from basic concepts to running a validator. English and French.

## News and Change Tracking

- [flop-watch issues](https://github.com/kamils333/flop-watch) - Hourly change detector for Flop Labs repositories and pages, published as GitHub issues. Japanese.
- [Release feed](https://github.com/flop-labs/network/releases.atom) - Official Atom feed of node, miner, SDK and gateway releases.

## Contributing

Know something that belongs here? [Suggest a resource](../../issues/new/choose) or open a pull request. Read the [contribution guidelines](CONTRIBUTING.md) first.

[ACTIVITY.md](ACTIVITY.md) shows when each listed repository last changed. A listing is not an audit or an endorsement, so review any tool before you give it a key.

Maintained by [Spider Node](https://spidernode.net), which also runs the FLOP Testnet Monitor listed above.
