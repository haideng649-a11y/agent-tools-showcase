# Agent Tools Showcase — Deterministic Utilities for AI Agents, Traders & E-Commerce

[![MCP Ready](https://img.shields.io/badge/MCP-Apify%20Hosted%20%7C%20Glama-0ea5e9)](https://mcp.apify.com)
[![Payhip Store](https://img.shields.io/badge/Buy%20Source%20Kits-Payhip%20Store-10b981)](https://payhip.com/PHRHUBTools)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20Commercial-10b981)](#privacy-continuous-updates--direct-support)
[![Privacy Policy](https://img.shields.io/badge/Privacy-Zero%20Custody%20%26%20Local--First-6366f1)](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md)

A curated suite of **10 fast, deterministic, read-only & local-first developer tools** built for autonomous AI agents (Claude Code, Cursor, Windsurf, Codex), AI eval teams, quantitative crypto researchers, video pipelines, and e-commerce sellers.

- **Zero headless browser bloat** — Lightweight Python/TypeScript/FFmpeg/Canvas engines running in milliseconds to seconds.
- **Zero custody, zero sensitive data collection** — Read-only public feeds or 100% local execution.
- **Pay-per-use first, flexible commercial buyout & subscription options** — Pay per real scan/verification on Apify Store & MCP (zero charge on errors/empty demos), or buy full self-hosted commercial source kits on **[Payhip Store (`PHR-HUB Tools`)](https://payhip.com/PHRHUBTools)** (PayPal & Credit/Debit Cards).
- **Actively maintained** — Continuously updated for upstream API/SDK changes. Questions, bug reports, or custom requests: **haideng649@gmail.com**.

---

## Product Lineup at a Glance (10 Production-Hardened Tools)

| # | Tool | What It Solves | Live Channels | Pricing |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **[BenchGuard](#1-benchguard--ai-eval-anti-cheat-leak--mutation-auditor)** | *"Your eval is leaking."* Catches SWE-bench/Docker `COPY tests/`, `USER root`, `assert True` & `nop>0` cheats | **[Buy Source Kit (Payhip)](https://payhip.com/b/uq8zX)** · HTTP/x402 Ready | **`$29`** Commercial Kit · `$0.15/audit` API |
| **2** | **[StudioFX Cutout & Shadow](#2-studiofx-cutout--shadow--product-shadow-halo-fix--3d-badges)** | *"rembg cut it out. StudioFX makes it sellable."* Pure-CPU halo removal, physical ground shadows & 3D badges | **[Buy Source Kit (Payhip)](https://payhip.com/b/1SXuU)** · HTTP/x402 Ready | **`$19`** Commercial Kit · `$0.02/img` API |
| **3** | **[PureWhiteQA](#3-purewhiteqa--amazon-pure-white-ffffff-image-checker--fixer)** | Zero-LLM `#FFFFFF` compliance audit, halo/shadow-cliff QA & lossless edge-connected auto-fix | [Apify Store](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor) · **[Payhip Kit](https://payhip.com/b/VN3R5)** · [Pro Ext](https://checkout.freemius.com/app/52082/plan/92508/licenses/1/) | **`$0.008/audit` · `$0.02/fix`** · **`$19`** Kit · **`$6.99/mo` or `$18.99`** Ext Pro |
| **4** | **[AgentGuard & ShadowSave](#4-agentguard--shadowsave--ai-undo--loop-guard)** | 1-click AI multi-file undo without touching `.git` + kills infinite retry loops | [VS Code](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentguard-shadowsave) · [Open VSX](https://open-vsx.org/extension/agentguard/agentguard-shadowsave) · [Pro](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/) · **[Payhip Kit](https://payhip.com/b/lLRgx)** | **Free Core** · **`$2.99/mo` or `$8.99`** Pro · **`$19`** Source Kit |
| **5** | **[AgentProof Gate](#5-agentproof-gate--test-verify-stop-hook)** | Stops Claude Code & Cursor from claiming "All tests pass!" when zero tests ran | [Open VSX](https://open-vsx.org/extension/agentguard/agentproof-gate) · VS Code (`phr-hubtools`) | **Free Community Edition** (MIT) |
| **6** | **[VaultLens](#6-vaultlens--hyperliquid-vault-risk--drawdown-screener-9k)** | Filters out closed, micro-TVL & fake-APR blow-up Hyperliquid vaults (9K+ scanned) | [Apify Store](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener) · Apify MCP | **`$0.03/vault-scan`** (Pay-Per-Event) |
| **7** | **[BountyScout](#7-bountyscout--verified-oss--web3-bounties-no-bots-or-spam)** | Strips spam repos, CI bots, pre-assigned & trap bounties from GitHub + Superteam | [Apify Store](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties) · Apify MCP | **`$0.02/verified-bounty`** (Pay-Per-Event) |
| **8** | **[SolPayGuard](#8-solpayguard--solana-pay-anti-spoof-usdc--sol-verifier)** | Catches fake USDC mints, 1-lamport drift, rollbacks & replay attacks (12 states) | [Apify Store](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier) · **[Payhip Kit (Framer+Notion)](https://payhip.com/b/BkvNd)** | **`$0.02/tx-verified`** · **`$19`** Framer + Notion Kit |
| **9** | **[FrameAudit & BeatCut](#9-frameaudit--beatcut--ai-video-black-frame-qa--audio-beat-sync)** | Catches AI video black/frozen frames, clipping & computes beat-sync cut markers | [Apify Store](https://apify.com/wrought_evidence/frameaudit-video-qa-beat-sync) · Apify MCP | **`$0.05/video-audited`** (Pay-Per-Event) |
| **10** | **[SafeHook](#10-safehook--webhook-hmac-replay--ssrf-security-probe)** | Deterministic 6-check webhook security auditor (HMAC, replay, NaN JSON, DNS-pinned SSRF) | **[Buy Source SDK (Payhip)](https://payhip.com/b/UcwPZ)** | **`$15`** Commercial SDK · `$0.02/probe` |

---

## 1. BenchGuard — AI Eval Anti-Cheat, Leak & Mutation Auditor

![BenchGuard Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/benchguard_demo.gif)

**Your eval is leaking. Find out in one command.** Catch Dockerfile test leakage (`COPY tests/`), final-stage `USER root` escapes, reward hacking (`nop > 0.0`), and tautological `assert True` tests across **SWE-bench, Terminal-Bench, Inspect AI & Docker RL** benchmarks—before burning GPU compute on contaminated runs.

- **4 Deterministic Gates (Zero-LLM, Python 3.9+ Stdlib)**: Env/Dockerfile Anti-Cheat, Python AST + JS/Go Mutation Strength Gate (`allow_exec=False` invariant in cloud mode), `nop=0.0 / oracle=1.0` Trace Verifier, and tamper-evident SHA-256 `AUDIT_INDEX` Freezer.
- **Hardened Self-Hosted API & CLI**: Includes `--traces`, table/JSON CI output, IP-pinned SSRF defense, duplicate-path ZIP shadowing guard, separated API-key/RapidAPI/fail-closed x402 auth, 26 adversarial unit tests, and offline HTML docs.

> **Buy Full Commercial Source Kit (`$29`)**: [Payhip Instant Download](https://payhip.com/b/uq8zX)

---

## 2. StudioFX Cutout & Shadow — Product Shadow, Halo Fix & 3D Badges

![StudioFX Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/studiofx_demo.gif)

**rembg cut it out. StudioFX makes it sellable.** Turn raw transparent RGBA cutouts (from rembg, Remove.bg, Flux, or Photoroom) into studio-grounded Amazon-style `#FFFFFF` product shots and Shopify promo cards—**100% pure CPU Python (Pillow + NumPy), zero GPU, zero per-image SaaS rent**. *(Requires transparent RGBA PNG cutout input.)*

- **One Cutout, Three Channels**: Edge-halo decontamination + dust-speck removal, content-aware recentering (square or vertical), lower-convex-envelope physical ground shadow, and 3x SSAA frosted-glass/metallic 3D promo badges.
- **Production-Hardened**: Verified `277 MiB` peak RSS on `4000x4000` images (`0.33s`), batch folder CLI (`--input-dir`), hardened HTTP JSON API, 18 adversarial unit tests, and offline HTML docs. Pairs directly with **PureWhiteQA**.

> **Buy Full Commercial Source Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/1SXuU)

---

## 3. PureWhiteQA — Amazon Pure White `#FFFFFF` Image Checker & Fixer

![PureWhiteQA Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/purewhiteqa_demo.gif)

Executes **5 deterministic pixel-level checks in ~35ms per image** (`#FFFFFF` border purity, 2–4px cutout halo/fringe, bottom shadow-cliff, 85%/70% fill ratio, `>=1000px` zoom resolution) plus lossless edge-connected background auto-fixing—keeping white product surfaces 100% intact.

> **Cloud API (Pay-Per-Use)**: [Apify Store](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor) (**`$0.008/audit`** · **`$0.02/fix`**)  
> **Browser Extension (Edge & Firefox)**: 100% local HTML5 Canvas (3 free/day) · [Pro Unlimited (`$6.99/mo` or `$18.99` Lifetime)](https://checkout.freemius.com/app/52082/plan/92508/licenses/1/)  
> **Full 3-in-1 Source Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/VN3R5)

---

## 4. AgentGuard & ShadowSave — AI Undo & Loop Guard

![AgentGuard & ShadowSave Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agentguard_demo.gif)

Roll back broken AI multi-file edits in **1 click without touching `.git`** (isolated `GIT_DIR` + `GIT_INDEX_FILE` plumbing with serialized Promise mutex locking & automatic `pre-restore-safety` backups) and auto-kill infinite retry loops (`PreToolUse` / `Stop` Python hook).

> **Install Free Core**: [Official VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentguard-shadowsave) · [Open VSX Registry](https://open-vsx.org/extension/agentguard/agentguard-shadowsave)  
> **Pro Unlimited License**: [`$2.99/mo` Subscription or `$8.99` One-Time Lifetime](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/)  
> **Full Commercial Source Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/lLRgx)

---

## 5. AgentProof Gate — Test-Verify Stop Hook (Community Edition)

![AgentProof Gate Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agentproof_demo.gif)

Stops Claude Code, Cursor, and autonomous coding agents from saying *"Fixed! All tests pass!"* when zero tests actually ran—plus 2-Strike Freeze Lock on repeated failing edits and Markdown Reference Linter.

> **Install Free (MIT)**: [Open VSX Registry](https://open-vsx.org/extension/agentguard/agentproof-gate) · Official VS Code Marketplace (`phr-hubtools`)

---

## 6. VaultLens — Hyperliquid Vault Risk & Drawdown Screener (9K+)

![VaultLens Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/vaultlens_demo.gif)

Scans 9,000+ Hyperliquid vaults from the official read-only public feed in ~2–4 seconds with zero wallet connection—filtering out closed, micro-TVL, and fake-APR blow-up vaults with explicit risk flags (`ELEVATED_DRAWDOWN`, `NEGATIVE_7D_PNL`).

> **Launch on Apify Store**: [wrought_evidence/vaultlens-hyperliquid-vault-screener](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener) (**`$0.03/vault-scan`**)

---

## 7. BountyScout — Verified OSS & Web3 Bounties (No Bots or Spam)

![BountyScout Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/bountyscout_demo.gif)

Queries live **GitHub (Algora / USDC)** and **Superteam Global** bounty feeds, stripping CI bots, pre-assigned issues, and trap listings to rank genuine open USD/USDC bounties by a 0–100 Winnability Score.

> **Launch on Apify Store**: [wrought_evidence/bountyscout-paid-oss-web3-bounties](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties) (**`$0.02/verified-bounty`**)

---

## 8. SolPayGuard — Solana Pay Anti-Spoof USDC & SOL Verifier

![SolPayGuard Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/solpayguard_demo.gif)

Validates Solana Pay (`SOL`, official `USDC`, `SPL` / `Token-2022`) transactions across **12 deterministic settlement states** using integer-only atomic math, v0 Lookup Table reference checks, and zero wallet custody.

> **Launch on Apify Store**: [wrought_evidence/solpayguard-solana-pay-verifier](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier) (**`$0.02/tx-verified`**)  
> **Framer Checkout + Notion Ledger Commercial Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/BkvNd)

---

## 9. FrameAudit & BeatCut — AI Video Black-Frame QA & Audio Beat Sync

![FrameAudit & BeatCut Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/frameaudit_demo.gif)

Deterministic **FFmpeg / FFprobe** QA engine for AI-generated videos (Runway, Kling, Sora, Veo, Pika): flags black/frozen frames, audio clipping, generates `qa_contact_sheet.jpg`, and exports millisecond beat cut markers.

> **Launch on Apify Store**: [wrought_evidence/frameaudit-video-qa-beat-sync](https://apify.com/wrought_evidence/frameaudit-video-qa-beat-sync) (**`$0.05/video-audited`**)

---

## 10. SafeHook — Webhook HMAC, Replay & SSRF Security Probe

![SafeHook Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/safehook_demo.gif)

Deterministic **6-check webhook security auditor** (raw-byte HMAC-SHA256, tampered signature, stale timestamp replay, duplicate idempotency, `NaN` JSON crash, DNS-rebinding-safe pinned-socket SSRF) + zero-dependency Python middleware SDK.

> **Buy Commercial Source SDK (`$15`)**: [Payhip Instant Download](https://payhip.com/b/UcwPZ)

---

## One-Click AI Agent Integration via Hosted Apify MCP (`mcp.apify.com`)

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

---

## Privacy, Continuous Updates & Direct Support

- **Privacy Policy**: Read our full zero-custody, local-first commitment in [`PRIVACY.md`](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md).
- **Storefront**: Browse all self-hosted commercial source kits at **[payhip.com/PHRHUBTools](https://payhip.com/PHRHUBTools)**.
- **Continuous Updates & Support**: Every tool, plugin, and Actor in this suite is actively maintained and continuously optimized. Questions, bugs, or custom integration requests: **haideng649@gmail.com** (typical reply within 24 hours).
