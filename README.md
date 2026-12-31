# Agent Tools Showcase — Deterministic Utilities for AI Agents, Traders & E-Commerce

[![MCP Ready](https://img.shields.io/badge/MCP-Apify%20Hosted%20%7C%20Glama-0ea5e9)](https://mcp.apify.com)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20Commercial-10b981)](#privacy--support)
[![Privacy Policy](https://img.shields.io/badge/Privacy-Zero%20Custody%20%26%20Local--First-6366f1)](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md)

A curated suite of **fast, deterministic, read-only & local-first developer tools** built for autonomous AI agents (Claude, Cursor, Windsurf, Claude Code), quantitative crypto researchers, and e-commerce teams.

- **Zero headless browser bloat** — Lightweight Python/TypeScript/Canvas engines running in milliseconds.
- **Zero custody, zero sensitive data collection** — Read-only public feeds or 100% local execution.
- **Pay-per-use pricing** — Undercuts `$29–$199/mo` SaaS subscriptions by 80–95% with generous free trial tiers.

---

## Product Lineup at a Glance

| Tool | What It Solves | Primary Channels | Starting Price |
| :--- | :--- | :--- | :--- |
| **[VaultLens](#1-vaultlens--hyperliquid-vault-risk--drawdown-screener)** | Filters out closed, micro-TVL, & fake-APR blow-up Hyperliquid vaults | [Apify Store](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener) · Apify MCP | Free tier + `$0.01/run` |
| **[BountyScout](#2-bountyscout--paid-oss--web3-bounty-aggregator)** | Strips spam repos, CI bots, pre-assigned & trap bounties | [Apify Store](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties) · Apify MCP | 20 free + `$0.005/bounty` |
| **[AgentGuard & ShadowSave](#3-agentguard--shadowsave--ai-loop-breaker--shadow-git)** | Stops AI infinite retry loops + snapshots code without touching `.git` | [Open VSX](https://open-vsx.org/extension/agentguard/agentguard-shadowsave) · [Pro Checkout](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/) | **Free** Core · `$8.99` Pro |
| **[PureWhiteQA](#4-purewhiteqa--zero-llm-ecommerce-white-background-auditor)** | Zero-LLM `#FFFFFF` compliance check, halo/shadow-cliff QA & fixer | [Apify Store](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor) · Edge Add-ons | 50 free (`$0.004/img`) · Free 5/day Edge |
| **[SolPayGuard](#5-solpayguard--12-state-read-only-solana-pay-verifier)** | Catches fake USDC mints, 1-lamport drift, rollbacks & replay attacks | [Apify Store](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier) · Glama MCP · Framer/Notion | 50 free (`$0.005/verify`) · `$14` UI Kit |

---

## 1. VaultLens — Hyperliquid Vault Risk & Drawdown Screener

![VaultLens Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/vaultlens_demo.gif)

Over **99% of Hyperliquid vaults** are closed, under `$100K` TVL, or mask severe drawdowns behind short-term APR spikes. **VaultLens** scans Hyperliquid's official public read-only stats feed (`stats-data.hyperliquid.xyz/Mainnet/vaults`) in ~2 seconds with **zero wallet connection and zero custody**.

- **Hard Survival Filters**: Drops closed vaults, low-TVL traps, and accounts younger than your threshold (default `90 days`).
- **Fake-APR & Drawdown Guard**: Bounds extreme APR outliers (`5%–150%`) and flags peak-to-trough PnL drops vs. TVL.
- **Public-Deposit Hygiene**: Excludes internal non-depositable protocol sub-vaults and models realistic monthly net return after leader profit share.
- **Explicit Risk Flags**: Outputs `ELEVATED_DRAWDOWN`, `HIGH_APR_VERIFY_LEVERAGE`, `NEGATIVE_7D_PNL`, and `PROTOCOL_VAULT_0_FEE`.

> **Launch on Apify Store**: [wrought_evidence/vaultlens-hyperliquid-vault-screener](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener) (`$0.01/run` · `$5` Apify free credit covers ~500 runs)

---

## 2. BountyScout — Paid OSS & Web3 Bounty Aggregator

![BountyScout Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/bountyscout_demo.gif)

Public bounty boards are flooded with automated mirror repos, CI bot comments disguised as competition, pre-assigned issues, and hidden recruiting/fee traps. **BountyScout** queries live **GitHub (Algora / USDC labels)** and **Superteam Global** feeds and filters them deterministically.

- **Bot vs. Human Comment Separation**: Strips `[bot]` and automated triage comments to reveal genuine competing human proposals.
- **Maintainer Verification**: Validates `author_association` to eliminate fake third-party `[Bounty Proposal]` spam.
- **Pre-Assigned & Trap Removal**: Excludes `Reviewing`/`Hold` issues, regional locks, disguised job ads, and volume-gate traps.
- **0–100 Winnability Score**: Ranks open bounties by USD/USDC payout, low human competition, and freshness.

> **Launch on Apify Store**: [wrought_evidence/bountyscout-paid-oss-web3-bounties](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties) (First 20 bounties free, then `$0.005/bounty` or `$9/mo`)

---

## 3. AgentGuard & ShadowSave — AI Loop-Breaker & Shadow Git

![AgentGuard & ShadowSave Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agentguard_demo.gif)

Stop paying API credits for AI coding agents stuck in infinite retry loops—and stop polluting your real `git log` with temporary "before-agent-refactor" commits.

- **ShadowSave (Zero-`.git` Time-Machine)**: Uses isolated `GIT_DIR` + `GIT_INDEX_FILE` plumbing inside `~/.agentguard/shadows/`. Restore single files or entire workspaces atomically with automatic `pre-restore-safety` backups and unified diff previews.
- **AgentGuard Loop-Breaker Hook**: Zero-dependency Python 3.9+ circuit breaker (`PreToolUse` / `Stop`) for **Claude Code, Cursor, Windsurf, and CLI runners**. Blocks `5x` identical tool loops, `6x` unmodified file re-reads, and excessive per-turn Vision image reads.
- **IDE Commands**: `Cmd+Alt+G` / `Ctrl+Alt+G` instant checkpoint, status bar counter (`ShadowSave: N`), and 1-click hook installer.

> **Distribution**: [Free Core on Open VSX](https://open-vsx.org/extension/agentguard/agentguard-shadowsave) · [Pro Auto-Save Lifetime License (`$8.99` one-time)](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/)

---

## 4. PureWhiteQA — Zero-LLM E-Commerce White Background Auditor

![PureWhiteQA Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/purewhiteqa_demo.gif)

Using multimodal LLMs to inspect product photos for marketplace compliance is slow, costly, and inconsistent. **PureWhiteQA** executes **5 deterministic pixel-level checks in ~35ms per image** with exact defect bounding-box coordinates.

1. **`border_pure_white`**: Detects non-`#FFFFFF` studio sweeps, gray margins, and faint rectangular paste-boxes (`RGB < 253`).
2. **`halo_and_fringe`**: Inspects the `2–4px` outer perimeter for green/white cutout halos and stair-step edges.
3. **`shadow_cliff`**: Flags abrupt horizontal/vertical shadow cuts in the bottom `15%`.
4. **`fill_ratio`**: Verifies `>= 85%` (Amazon) or `>= 70%` (Shopify) subject occupancy without clipped borders.
5. **`resolution_check`**: Confirms `>= 1000px` longest edge for marketplace zoom eligibility.
- **Lossless Edge-Connected Auto-Fix**: Linearly pushes only 4-edge-connected outer background pixels (`[215..bg] -> [215..255]`) to `#FFFFFF`, keeping white product surfaces 100% intact.

> **Launch on Apify Store**: [wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor) (First 50 images free, `$0.004/image` after) · **Browser Extension**: 100% local HTML5 Canvas (`storage`-only permission, zero uploads, 5 free/day) · [Pro Batch License (`$6.99/mo` or `$18.99` lifetime)](https://checkout.freemius.com/app/52082/plan/92508/licenses/1/)

---

## 5. SolPayGuard — 12-State Read-Only Solana Pay Verifier

![SolPayGuard Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/solpayguard_demo.gif)

Checking only `meta.err == null` leaves Solana merchants vulnerable to spoofed USDC mints, floating-point underpayments, `confirmed`-state rollbacks, and signature replay attacks. **SolPayGuard** validates Solana Pay transactions (`SOL`, official `USDC`, and custom `SPL` / `Token-2022` mints) using **integer-only atomic math** and **zero wallet custody**.

- **12 Deterministic States**: `VERIFIED_FINALIZED`, `PENDING_CONFIRMED`, `INVALID_TX_NOT_FOUND`, `TX_FAILED_ONCHAIN`, `WRONG_RECIPIENT`, `WRONG_MINT_SPOOF`, `UNDERPAID_AMOUNT`, `OVERPAID_AMOUNT`, `MISSING_REFERENCE`, `REPLAY_DETECTED`, `EXPIRED_WINDOW`, and `RPC_UNAVAILABLE`.
- **v0 Lookup Table Aware**: Checks `reference` pubkeys across both `message.accountKeys` and `meta.loadedAddresses`.
- **Ready for No-Code & Agents**: Ships as an Apify Actor, HTTP/Glama x402 MCP server, Framer Checkout Component (`SolPayGuardCheckout.tsx`), and Notion Reconciliation Ledger.

> **Launch on Apify Store**: [wrought_evidence/solpayguard-solana-pay-verifier](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier) (First 50 verifications free, `$0.005/verification` after) · Framer + Notion Commercial Bundle (`$14`)

---

## One-Click AI Agent Integration via Hosted Apify MCP (`mcp.apify.com`)

Connect **VaultLens**, **BountyScout**, **PureWhiteQA**, and **SolPayGuard** directly to your AI assistant with **zero server setup** using Apify's official hosted Streamable HTTP MCP endpoint (`https://mcp.apify.com/`).

### Cursor / Windsurf / Claude Code (`.cursor/mcp.json` or `.mcp.json`)

```json
{
  "mcpServers": {
    "apify-agent-tools": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=actors,wrought_evidence/vaultlens-hyperliquid-vault-screener,wrought_evidence/bountyscout-paid-oss-web3-bounties,wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor,wrought_evidence/solpayguard-solana-pay-verifier"
    }
  }
}
```

> Or run via Apify CLI: `apify mcp install cursor` and authenticate via OAuth when prompted (or pass `Authorization: Bearer <APIFY_TOKEN>`).

### Claude Desktop (`claude_desktop_config.json`)

- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`

```json
{
  "mcpServers": {
    "apify-agent-tools": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=actors,wrought_evidence/vaultlens-hyperliquid-vault-screener,wrought_evidence/bountyscout-paid-oss-web3-bounties,wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor,wrought_evidence/solpayguard-solana-pay-verifier"
      ]
    }
  }
}
```

<details>
<summary>Alternative: Local stdio server via <code>@apify/actors-mcp-server</code> (Node.js 22+)</summary>

```json
{
  "mcpServers": {
    "apify-agent-tools": {
      "command": "npx",
      "args": ["-y", "@apify/actors-mcp-server"],
      "env": {
        "APIFY_TOKEN": "your_apify_api_token_here"
      }
    }
  }
}
```

</details>

---

## Price Comparison vs. Alternatives

| Tool | Typical Market Alternative | Our Deterministic Pricing | Savings |
| :--- | :--- | :--- | :--- |
| **VaultLens** | `$29–$99/mo` DeFi analytics dashboards | **`$0.01/run`** (~500 free runs via `$5` Apify credit) | **~95% cheaper** |
| **BountyScout** | `$29–$49/mo` bounty/job scrapers or `$0.05–$0.20/run` | **20 free**, then **`$0.005/bounty`** (or `$9/mo`) | **~80–90% cheaper** |
| **AgentGuard & ShadowSave** | `$15–$20/mo` cloud backup / manual git stashes | **Free Core** (`$9` one-time Pro · `$15` Source Kit) | **No recurring SaaS fee** |
| **PureWhiteQA** | `$49–$199/mo` SaaS QA or `$0.02–$0.08/img` LLM Vision | **50 free**, then **`$0.004/img`** · **Free 5/day** local Edge | **Up to 90% cheaper** |
| **SolPayGuard** | `0.5%–1.0%` custodial checkout processor fees | **50 free**, then **`$0.005/verify`** · **`$14`** UI kit | **0% transaction cut** |

---

## Privacy & Support

- **Privacy Policy**: Read our full zero-custody, local-first commitment in [`PRIVACY.md`](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md).
- **Support & Continuous Updates**: All five tools are actively maintained for upstream API compatibility and user-requested filters. For bug reports, feature requests, or custom integration questions, contact **haideng649@gmail.com** (typical response within 24 hours).
