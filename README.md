# Agent Tools Showcase — Deterministic Utilities for AI Agents, Traders & E-Commerce

[![MCP Ready](https://img.shields.io/badge/MCP-Apify%20Hosted%20%7C%20Glama-0ea5e9)](https://mcp.apify.com)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20Commercial-10b981)](#privacy--support)
[![Privacy Policy](https://img.shields.io/badge/Privacy-Zero%20Custody%20%26%20Local--First-6366f1)](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md)

A curated suite of **fast, deterministic, read-only & local-first developer tools** built for autonomous AI agents (Claude, Cursor, Windsurf, Claude Code), quantitative crypto researchers, video pipelines, and e-commerce teams.

- **Zero headless browser bloat** — Lightweight Python/TypeScript/FFmpeg/Canvas engines running in milliseconds to seconds.
- **Zero custody, zero sensitive data collection** — Read-only public feeds or 100% local execution.
- **Pay-per-use first, flexible Pro options** — Pay only per real scan/verification on Apify Store & MCP (zero charge on errors/empty runs), or pick monthly subscription / one-time lifetime Pro licenses for local IDE & browser tools.
- **Actively maintained** — Continuously updated for upstream API/SDK changes. Questions, bug reports, or custom requests: **haideng649@gmail.com**.

---

## Product Lineup at a Glance (8 Live & Production-Hardened Tools)

| # | Tool | What It Solves | Live Channels | Pricing |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **[VaultLens](#1-vaultlens--hyperliquid-vault-risk--drawdown-screener)** | Filters out closed, micro-TVL & fake-APR blow-up Hyperliquid vaults (9K+ scanned) | [Apify Store](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener) · Apify MCP | **`$0.03/vault-scan`** (Pay-Per-Event) |
| **2** | **[BountyScout](#2-bountyscout--verified-oss--web3-bounties)** | Strips spam repos, CI bots, pre-assigned & trap bounties from GitHub + Superteam | [Apify Store](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties) · Apify MCP | **`$0.02/verified-bounty`** (Pay-Per-Event) |
| **3** | **[AgentGuard & ShadowSave](#3-agentguard--shadowsave--ai-undo--loop-guard)** | 1-click AI multi-file undo without touching `.git` + kills infinite retry loops | [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentguard-shadowsave) · [Open VSX](https://open-vsx.org/extension/agentguard/agentguard-shadowsave) · [Pro Checkout](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/) | **Free Core** (5 checkpoints) · **`$2.99/mo`** or **`$8.99`** Lifetime |
| **4** | **[PureWhiteQA](#4-purewhiteqa--amazon-pure-white-ffffff-image-checker--fixer)** | Zero-LLM `#FFFFFF` compliance audit, halo/shadow-cliff QA & lossless auto-fix | [Apify Store](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor) · Edge & Firefox Add-ons · [Pro Checkout](https://checkout.freemius.com/app/52082/plan/92508/licenses/1/) | **`$0.008/audit`** · **`$0.02/fix`** · Free 3/day Ext · **`$6.99/mo`** or **`$18.99`** Lifetime |
| **5** | **[SolPayGuard](#5-solpayguard--solana-pay-anti-spoof-usdc--sol-verifier)** | Catches fake USDC mints, 1-lamport drift, rollbacks & replay attacks (12 states) | [Apify Store](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier) · Apify MCP · Framer/Notion Kit | **`$0.02/tx-verified`** · **`$14`** UI Kit |
| **6** | **[AgentProof Gate](#6-agentproof-gate--test-verify-stop-hook)** | Stops AI coding agents from claiming "All tests pass!" when zero tests ran | [Open VSX](https://open-vsx.org/extension/agentguard/agentproof-gate) · VS Code Marketplace | **Free Community Edition** (MIT) |
| **7** | **[FrameAudit & BeatCut](#7-frameaudit--beatcut--ai-video-black-frame-qa--audio-beat-sync)** | Catches AI video black/frozen frames, clipping & computes beat-sync cut markers | [Apify Store](https://apify.com/wrought_evidence/frameaudit-video-qa-beat-sync) · Apify MCP | **`$0.05/video-audited`** (Pay-Per-Event) |
| **8** | **[SafeHook](#8-safehook--webhook-hmac-replay--ssrf-security-probe)** | Deterministic 6-check webhook security auditor (HMAC, replay, DNS-rebinding SSRF) | Commercial Source SDK · Apify (queued) | **`$0.02/webhook-probe`** · **`$12`** Source SDK |

---

## 1. VaultLens — Hyperliquid Vault Risk & Drawdown Screener (9K+)

![VaultLens Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/vaultlens_demo.gif)

Over **99% of Hyperliquid vaults** are closed, under `$100K` TVL, or mask severe drawdowns behind short-term APR spikes. **VaultLens** scans Hyperliquid's official public read-only stats feed (`stats-data.hyperliquid.xyz/Mainnet/vaults`) in ~2–4 seconds with **zero wallet connection and zero custody**.

- **Hard Survival Filters**: Drops closed vaults, low-TVL traps, and accounts younger than your threshold (default `90 days`).
- **Fake-APR & Drawdown Guard**: Bounds extreme APR outliers (`5%–150%`) and flags peak-to-trough PnL drops vs. TVL.
- **Public-Deposit Hygiene**: Excludes internal non-depositable protocol sub-vaults and models realistic monthly net return after leader profit share.
- **Explicit Risk Flags**: Outputs `ELEVATED_DRAWDOWN`, `HIGH_APR_VERIFY_LEVERAGE`, `NEGATIVE_7D_PNL`, and `PROTOCOL_VAULT_0_FEE`.

> **Launch on Apify Store**: [wrought_evidence/vaultlens-hyperliquid-vault-screener](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener) (**`$0.03/vault-scan`** · `$5` Apify monthly free credit covers ~160 full scans)

---

## 2. BountyScout — Verified OSS & Web3 Bounties (No Bots or Spam)

![BountyScout Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/bountyscout_demo.gif)

Public bounty boards are flooded with automated mirror repos, CI bot comments disguised as competition, pre-assigned issues, and hidden recruiting/fee traps. **BountyScout** queries live **GitHub (Algora / USDC labels)** and **Superteam Global** feeds and filters them deterministically.

- **Bot vs. Human Comment Separation**: Strips `[bot]` and automated triage comments to reveal genuine competing human proposals.
- **Maintainer Verification**: Validates `author_association` to eliminate fake third-party `[Bounty Proposal]` spam.
- **Pre-Assigned & Trap Removal**: Excludes `Reviewing`/`Hold` issues, regional locks, disguised job ads, and volume-gate traps.
- **0–100 Winnability Score**: Ranks open bounties by USD/USDC payout, low human competition, and freshness.

> **Launch on Apify Store**: [wrought_evidence/bountyscout-paid-oss-web3-bounties](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties) (**`$0.02/verified-bounty`** · pay only for verified bounties returned)

---

## 3. AgentGuard & ShadowSave — AI Undo & Loop Guard

![AgentGuard & ShadowSave Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agentguard_demo.gif)

Roll back broken AI multi-file edits in **1 click without touching `.git`**—and auto-kill infinite retry loops before they burn your API credits.

- **ShadowSave (Zero-`.git` Time-Machine)**: Uses isolated `GIT_DIR` + `GIT_INDEX_FILE` plumbing inside `~/.agentguard/shadows/` with serialized mutex locking (zero `index.lock` races). Restore single files or entire workspaces atomically with automatic `pre-restore-safety` backups and unified diff previews.
- **AgentGuard Loop-Breaker Hook**: Zero-dependency Python 3.9+ circuit breaker (`PreToolUse` / `Stop`) for **Claude Code, Cursor, Windsurf, and CLI runners**. Blocks `5x` identical tool loops, `6x` unmodified file re-reads, and excessive per-turn Vision image reads.
- **IDE Commands**: `Cmd+Alt+G` / `Ctrl+Alt+G` instant checkpoint, status bar counter (`ShadowSave: N`), and 1-click hook installer.

> **Install Free Core**: [Official VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentguard-shadowsave) · [Open VSX Registry](https://open-vsx.org/extension/agentguard/agentguard-shadowsave)  
> **Upgrade to Pro (Unlimited Auto-Save & History)**: [`$2.99/mo` Subscription or `$8.99` One-Time Lifetime License](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/)

---

## 4. PureWhiteQA — Amazon Pure White `#FFFFFF` Image Checker & Fixer

![PureWhiteQA Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/purewhiteqa_demo.gif)

Using multimodal LLMs to inspect product photos for marketplace compliance is slow, costly, and inconsistent. **PureWhiteQA** executes **5 deterministic pixel-level checks in ~35ms per image** with exact defect bounding-box coordinates and SSRF/OOM-hardened streaming downloads.

1. **`border_pure_white`**: Detects non-`#FFFFFF` studio sweeps, gray margins, and faint rectangular paste-boxes (`RGB < 253`).
2. **`halo_and_fringe`**: Inspects the `2–4px` outer perimeter for green/white cutout halos and stair-step edges.
3. **`shadow_cliff`**: Flags abrupt horizontal/vertical shadow cuts in the bottom `15%`.
4. **`fill_ratio`**: Verifies `>= 85%` (Amazon) or `>= 70%` (Shopify) subject occupancy without clipped borders.
5. **`resolution_check`**: Confirms `>= 1000px` longest edge for marketplace zoom eligibility.
- **Lossless Edge-Connected Auto-Fix**: Linearly pushes only 4-edge-connected outer background pixels (`[215..bg] -> [215..255]`) to `#FFFFFF`, keeping white product surfaces 100% intact.

> **Cloud API (Pay-Per-Use)**: [wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor) (**`$0.008/image-audited`** · **`$0.02/image-fixed`**)  
> **Browser Extension (Edge & Firefox)**: 100% local HTML5 Canvas (`storage`-only permission, zero uploads, 3 free/day) · [Pro Unlimited Batch License (`$6.99/mo` or `$18.99` lifetime)](https://checkout.freemius.com/app/52082/plan/92508/licenses/1/)

---

## 5. SolPayGuard — Solana Pay Anti-Spoof USDC & SOL Verifier

![SolPayGuard Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/solpayguard_demo.gif)

Checking only `meta.err == null` leaves Solana merchants vulnerable to spoofed USDC mints, floating-point underpayments, `confirmed`-state rollbacks, and signature replay attacks. **SolPayGuard** validates Solana Pay transactions (`SOL`, official `USDC`, and custom `SPL` / `Token-2022` mints) using **integer-only atomic math** and **zero wallet custody**.

- **12 Deterministic States**: `VERIFIED_FINALIZED`, `PENDING_CONFIRMED`, `INVALID_TX_NOT_FOUND`, `TX_FAILED_ONCHAIN`, `WRONG_RECIPIENT`, `WRONG_MINT_SPOOF`, `UNDERPAID_AMOUNT`, `OVERPAID_AMOUNT`, `MISSING_REFERENCE`, `REPLAY_DETECTED`, `EXPIRED_WINDOW`, and `RPC_UNAVAILABLE`.
- **v0 Lookup Table Aware**: Checks `reference` pubkeys across both `message.accountKeys` and `meta.loadedAddresses`, with built-in HTTPS/SSRF guard and RPC 429 exponential backoff.
- **Ready for No-Code & Agents**: Ships as an Apify Actor, HTTP/MCP server, real scannable QR Framer Checkout Component (`SolPayGuardCheckout.tsx`), and Notion Reconciliation Ledger.

> **Launch on Apify Store**: [wrought_evidence/solpayguard-solana-pay-verifier](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier) (**`$0.02/tx-verified`**) · Framer + Notion Commercial Bundle (`$14`)

---

## 6. AgentProof Gate — Test-Verify Stop Hook (Community Edition)

![AgentProof Gate Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agentproof_demo.gif)

Stop Claude Code, Cursor, and autonomous coding agents from saying *"Fixed! All tests pass!"* when zero tests actually ran—and auto-freeze repeated failing edits on the same file.

- **Real Test-Verify Stop-Gate**: Blocks premature completion claims whenever source files were modified in the current turn without a real test/build/lint verification tool run (read-only inspections never satisfy the gate).
- **2-Strike Freeze Lock**: Automatically halts blind retries if the same target fails twice in a row, forcing root-cause analysis.
- **Markdown Reference Linter**: Catches broken local file links and stale line citations before final delivery.

> **Install Free (MIT)**: [Open VSX Registry](https://open-vsx.org/extension/agentguard/agentproof-gate) · Official VS Code Marketplace (publisher `phr-hubtools`)

---

## 7. FrameAudit & BeatCut — AI Video Black-Frame QA & Audio Beat Sync

![FrameAudit & BeatCut Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/frameaudit_demo.gif)

Deterministic **FFmpeg / FFprobe** quality-assurance and beat-cut engine for AI-generated videos (Runway, Kling, Sora, Veo, Pika) and short-form ad pipelines.

- **Instant Visual Defect Detection**: Flags unexpected black frames, frozen static segments, duration/codec anomalies, and generates a `qa_contact_sheet.jpg` visual proof strip.
- **Audio Clipping & Beat-Sync Markers**: Checks peak/loudness clipping and extracts exact millisecond beat cut markers for rapid editing.
- **SSRF & Resource Hardened**: Safe streaming download (`<=150MB`, `<=180s` clip cap) with zero LLM cost.

> **Launch on Apify Store**: [wrought_evidence/frameaudit-video-qa-beat-sync](https://apify.com/wrought_evidence/frameaudit-video-qa-beat-sync) (**`$0.05/video-audited`**)

---

## 8. SafeHook — Webhook HMAC, Replay & SSRF Security Probe

![SafeHook Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/safehook_demo.gif)

Deterministic **6-check webhook security auditor** that tests your live webhook receiver like a red-teamer before attackers do.

- **6 Automated Security Probes**: Valid HMAC-SHA256 acceptance, tampered payload rejection, stale timestamp (`>300s`) replay rejection, duplicate delivery idempotency, malformed JSON resilience, and DNS-rebinding-safe pinned-socket SSRF protection.
- **Commercial Source SDK (`$12`)**: Zero-dependency Python verifier + probe CLI ready for CI/CD pipelines.

---

## One-Click AI Agent Integration via Hosted Apify MCP (`mcp.apify.com`)

Connect all **5 live Apify Actors** (`VaultLens`, `BountyScout`, `PureWhiteQA`, `SolPayGuard`, `FrameAudit`) directly to your AI assistant with **zero server setup** using Apify's official hosted Streamable HTTP MCP endpoint (`https://mcp.apify.com/`).

### Cursor / Windsurf / Claude Code (`.cursor/mcp.json` or `.mcp.json`)

```json
{
  "mcpServers": {
    "apify-agent-tools": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=actors,wrought_evidence/vaultlens-hyperliquid-vault-screener,wrought_evidence/bountyscout-paid-oss-web3-bounties,wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor,wrought_evidence/solpayguard-solana-pay-verifier,wrought_evidence/frameaudit-video-qa-beat-sync"
    }
  }
}
```

### Claude Desktop (`claude_desktop_config.json`)

```json
{
  "mcpServers": {
    "apify-agent-tools": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "https://mcp.apify.com/?tools=actors,wrought_evidence/vaultlens-hyperliquid-vault-screener,wrought_evidence/bountyscout-paid-oss-web3-bounties,wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor,wrought_evidence/solpayguard-solana-pay-verifier,wrought_evidence/frameaudit-video-qa-beat-sync"
      ]
    }
  }
}
```

---

## Privacy, Continuous Updates & Direct Support

- **Privacy Policy**: Read our full zero-custody, local-first commitment in [`PRIVACY.md`](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md).
- **Continuous Updates & Support**: Every plugin and Apify Actor in this suite is actively maintained and continuously optimized. If you encounter any bug, edge case, or need a new filter/platform integration, email **haideng649@gmail.com** directly (typical response within 24 hours).
