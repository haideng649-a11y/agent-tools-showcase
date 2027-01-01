# Agent Tools Showcase — Deterministic Utilities for AI Agents, Traders & E-Commerce

[![x402 Live API](https://img.shields.io/badge/x402%20API-Live%205--Engine%20Base%20USDC-059669)](https://phrhub-x402-gateway.onrender.com/openapi.json)
[![MCPize Live x402](https://img.shields.io/badge/MCPize-Live%20Base%20USDC%20x402-7c3aed)](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)
[![MCP Ready](https://img.shields.io/badge/MCP-Apify%20Hosted%20%7C%20Universal-0ea5e9)](https://mcp.apify.com)
[![llms.txt](https://img.shields.io/badge/AI%20Discovery-llms.txt%20%7C%20agents.json-8b5cf6)](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/llms.txt)
[![Payhip Store](https://img.shields.io/badge/Buy%20Source%20Kits-Payhip%20Store-10b981)](https://payhip.com/PHRHUBTools)
[![Whop Suite](https://img.shields.io/badge/All--Access%20%249%2Fmo-Whop%20Store-f97316)](https://whop.com/featherlight-flow/products/)
[![Agensi Skills](https://img.shields.io/badge/AI%20Agent%20Skills-Agensi%20Creator-6366f1)](https://www.agensi.io/creators/phr-hub-tools)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20Commercial-10b981)](#privacy-continuous-updates--direct-support)
[![Privacy Policy](https://img.shields.io/badge/Privacy-Zero%20Custody%20%26%20Local--First-6366f1)](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md)

A curated suite of **12 fast, deterministic, read-only & local-first developer tools** designed to **cut LLM token waste by 90%+** and plug cleanly into **every major AI Agent, IDE & workflow platform**:
**Claude Code · Claude Desktop · Cursor · Windsurf · OpenAI Codex CLI · ChatGPT Actions · Google Antigravity · GitHub Copilot (MCP) · Cline · Roo Code · Continue.dev · Goose · Aider · Zed · JetBrains AI · OpenClaw / ClawHub · Agensi · n8n · Dify · Coze · LangChain / LangGraph · CrewAI · AutoGen · LlamaIndex · Vercel AI SDK · Coinbase AgentKit · ElizaOS**.

- **Token-saving deterministic engines** — Run exact Python/TypeScript/FFmpeg/Canvas verification in milliseconds instead of burning 50K–120K LLM tokens on fragile guesses.
- **Machine-readable AI discovery built in** — Direct [`llms.txt`](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/llms.txt) and [`agents.json`](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agents.json) manifests so any AI coding agent or multi-agent router discovers exact trigger intents and connection endpoints immediately.
- **Zero custody, zero sensitive data collection** — Read-only public feeds or 100% local execution.
- **Pay-per-use first, flexible commercial buyout & subscription options** — Pay per real scan/verification on Apify Store & Hosted MCP (zero charge on errors), run our free zero-dependency **`phr-hub-mcp`** stdio MCP bridge (`npx -y github:haideng649-a11y/phr-hub-mcp`), install `SKILL.md` agent packages on **[Agensi (`PHR-HUB Tools`)](https://www.agensi.io/creators/phr-hub-tools)**, subscribe to **all 8 downloadable self-hosted source kits + continuous updates for `$9/mo` (not a hosted API key) or buy individually** on **[Whop (`PHR-HUB Tools`)](https://whop.com/featherlight-flow/products/)**, or buy individual kits on **[Payhip Store](https://payhip.com/PHRHUBTools)** (PayPal & Credit/Debit Cards).
- **Actively maintained** — Continuously updated for upstream API/SDK changes. Questions, bug reports, or custom requests: **haideng649@gmail.com**.

---

## Product Lineup at a Glance (12 Production-Hardened Tools)

| # | Tool | What It Solves | Live Channels | Pricing |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **[BenchGuard](#1-benchguard--ai-eval-anti-cheat-leak--mutation-auditor)** | *"Your eval is leaking."* Catches SWE-bench/Docker `COPY tests/`, `USER root`, `assert True` & `nop>0` cheats | **[MCPize x402 LIVE](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)** · **[Payhip Kit](https://payhip.com/b/uq8zX)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi Skill](https://www.agensi.io/creators/phr-hub-tools) | **`$0.05/call` x402** · **`$29`** Kit · **`$19`** Skill |
| **2** | **[StudioFX Cutout & Shadow](#2-studiofx-cutout--shadow--product-shadow-halo-fix--3d-badges)** | *"rembg cut it out. StudioFX makes it sellable."* Pure-CPU halo removal, physical ground shadows & 3D badges | **[x402 API LIVE](https://phrhub-x402-gateway.onrender.com/openapi.json)** · **[Payhip Kit](https://payhip.com/b/1SXuU)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi Skill](https://www.agensi.io/creators/phr-hub-tools) | **`$0.02/img` x402** · **`$19`** Kit · **`$12`** Skill |
| **3** | **[UnitEcon & AdBleed Guard](#3-unitecon--adbleed-guard--post-return-roas--ppc-circuit-breaker)** | *"See the break-even ROAS you actually need after returns."* `r/(1-r)` margin math + Amazon/Google/EU PPC auditor | **[x402 API LIVE](https://phrhub-x402-gateway.onrender.com/openapi.json)** · **[Payhip Kit](https://payhip.com/b/72rfi)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi Skill](https://www.agensi.io/creators/phr-hub-tools) | **`$0.02/audit` x402** · **`$19`** Kit · **`$12`** Skill |
| **4** | **[CouncilAudit](#4-councilaudit--pr-excerpt-slicer--freeze-green-regression-lock)** | *"Catch AI-invented `file:line` citations before paying a reviewer."* Anti-injection slicer + SQLite Freeze-Green lock | **[MCPize x402 LIVE](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)** · **[Payhip Kit](https://payhip.com/b/UhjEl)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi Skill](https://www.agensi.io/creators/phr-hub-tools) | **`$0.03/$0.02` x402** · **`$19`** Kit · **`$15`** Skill |
| **5** | **[PureWhiteQA](#5-purewhiteqa--amazon-pure-white-ffffff-image-checker--fixer)** | Zero-LLM `#FFFFFF` compliance audit, halo/shadow-cliff QA & lossless edge-connected auto-fix | [Apify Store](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor) · **[Payhip Kit](https://payhip.com/b/VN3R5)** · [Agensi](https://www.agensi.io/creators/phr-hub-tools) · [Pro Ext](https://checkout.freemius.com/app/52082/plan/92508/licenses/1/) | **`$0.008/$0.02`** · **`$19`** Kit · **`$9`** Skill · **`$6.99/mo`** Pro |
| **6** | **[AgentGuard & ShadowSave](#6-agentguard--shadowsave--ai-undo--loop-guard)** | 1-click AI multi-file undo without touching `.git` + kills infinite retry loops | [VS Code](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentguard-shadowsave) · [Open VSX](https://open-vsx.org/extension/agentguard/agentguard-shadowsave) · [Pro](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/) · **[Payhip Kit](https://payhip.com/b/lLRgx)** · [Agensi](https://www.agensi.io/creators/phr-hub-tools) | **Free Core** · **`$2.99/mo` / `$8.99`** Pro · **`$19`** Kit · **`$9`** Skill |
| **7** | **[AgentProof Gate](#7-agentproof-gate--test-verify-stop-hook)** | Stops Claude Code & Cursor from claiming "All tests pass!" when zero tests ran | [VS Code](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentproof-gate) · [Open VSX](https://open-vsx.org/extension/agentguard/agentproof-gate) · [Agensi](https://www.agensi.io/creators/phr-hub-tools) | **Free Community Edition** (MIT) |
| **8** | **[VaultLens](#8-vaultlens--hyperliquid-vault-risk--drawdown-screener-9k)** | Filters out closed, micro-TVL & fake-APR blow-up Hyperliquid vaults (9K+ scanned) | [Apify Store](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener) · Apify MCP | **`$0.03/vault-scan`** (Pay-Per-Event) |
| **9** | **[BountyScout](#9-bountyscout--verified-oss--web3-bounties-no-bots-or-spam)** | Strips spam repos, CI bots, pre-assigned & trap bounties from GitHub + Superteam | [Apify Store](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties) · Apify MCP | **`$0.02/verified-bounty`** (Pay-Per-Event) |
| **10** | **[SolPayGuard](#10-solpayguard--solana-pay-anti-spoof-usdc--sol-verifier)** | Catches fake USDC mints, 1-lamport drift, rollbacks & replay attacks (12 states) | [Apify Store](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier) · **[Payhip Kit (Framer+Notion)](https://payhip.com/b/BkvNd)** | **`$0.02/tx-verified`** · **`$19`** Framer + Notion Kit |
| **11** | **[FrameAudit & BeatCut](#11-frameaudit--beatcut--ai-video-black-frame-qa--audio-beat-sync)** | Catches AI video black/frozen frames, clipping & computes beat-sync cut markers | [Apify Store](https://apify.com/wrought_evidence/frameaudit-video-qa-beat-sync) · Apify MCP | **`$0.05/video-audited`** (Pay-Per-Event) |
| **12** | **[SafeHook](#12-safehook--webhook-hmac-replay--ssrf-security-probe)** | Deterministic 6-check webhook security auditor (HMAC, replay, NaN JSON, DNS-pinned SSRF) | **[MCPize x402 LIVE](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)** · **[Payhip SDK](https://payhip.com/b/UcwPZ)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi Skill](https://www.agensi.io/creators/phr-hub-tools) | **`$0.02/call` x402** · **`$15`** SDK · **`$9`** Skill |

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

> **Buy Full Commercial Source Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/1SXuU) · [Agensi Skill (`$12`)](https://www.agensi.io/creators/phr-hub-tools)

---

## 3. UnitEcon & AdBleed Guard — Post-Return ROAS & PPC Circuit Breaker

![UnitEcon & AdBleed Guard Preview](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/unitecon_preview.png)

**See the break-even ROAS you actually need after returns — not the spreadsheet fantasy.** Amortizes outbound shipping, return shipping, damaged COGS, restocking labor, packaging, and unrefunded referral fees across kept units via `r / (1 - r)` under explicit stated assumptions (`USD`, `EUR`, `GBP`, `CAD`, `AUD`), audits Amazon Ads, Google Ads (`Conv. value` + report title preambles), Shopify, Meta, and TikTok search-term CSVs (including EU trailing `€`/`EUR`, comma decimals, semicolon/tab CSVs, UTF-16) without confusing `Avg CPC` for `Spend`, exports OWASP formula-safe Negative Keyword CSVs, and checks listing title duplicates.

- **100% Zero-Dep Python Stdlib + Non-Root Dockerfile**: Includes CLI, self-hosted HTTP JSON API (Direct Key / RapidAPI / fail-closed x402), 17 adversarial unit tests, and offline HTML buyer docs.

> **Buy Full Commercial Source Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/72rfi) · [Agensi Skill (`$12`)](https://www.agensi.io/creators/phr-hub-tools)

---

## 4. CouncilAudit — PR Excerpt Slicer & Freeze-Green Regression Lock

![CouncilAudit Preview](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/councilaudit_preview.png)

**Stop paying 120K-token repo reviews to catch 20 changed lines.** Verifies nested and root-level `file:line` citations (`app.py:240`, `Dockerfile:4`, `Makefile:12`) pre-LLM, slices exact line-numbered excerpts wrapped in `<<<UNTRUSTED_CODE_EXCERPT>>>` anti-prompt-injection fences from unified git diffs (`~904`-token demo payload), runs isolated blind multi-reviewer audits in local SQLite WAL, and enforces a deterministic **Freeze-Green lock** so Round 2 edits cannot quietly regress passing Round 1 checks.

- **100% Python Stdlib + SQLite WAL + Non-Root Dockerfile**: Includes CLI, BYOK payload compiler (OpenAI / Anthropic / Gemini / allowlisted read-only CLI), Markdown verdict parser, stateless HTTP JSON API, 19 adversarial unit tests, and offline HTML docs.

> **Buy Full Commercial Source Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/UhjEl) · [Agensi Skill (`$15`)](https://www.agensi.io/creators/phr-hub-tools)

---

## 5. PureWhiteQA — Amazon Pure White `#FFFFFF` Image Checker & Fixer

![PureWhiteQA Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/purewhiteqa_demo.gif)

Executes **5 deterministic pixel-level checks in ~35ms per image** (`#FFFFFF` border purity, 2–4px cutout halo/fringe, bottom shadow-cliff, 85%/70% fill ratio, `>=1000px` zoom resolution) plus lossless edge-connected background auto-fixing—keeping white product surfaces 100% intact.

> **Cloud API (Pay-Per-Use)**: [Apify Store](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor) (**`$0.008/audit`** · **`$0.02/fix`**)  
> **Browser Extension (Edge & Firefox)**: 100% local HTML5 Canvas (3 free/day) · [Pro Unlimited (`$6.99/mo` or `$18.99` Lifetime)](https://checkout.freemius.com/app/52082/plan/92508/licenses/1/)  
> **Full 3-in-1 Source Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/VN3R5)

---

## 6. AgentGuard & ShadowSave — AI Undo & Loop Guard

![AgentGuard & ShadowSave Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agentguard_demo.gif)

Roll back broken AI multi-file edits in **1 click without touching `.git`** (isolated `GIT_DIR` + `GIT_INDEX_FILE` plumbing with serialized Promise mutex locking & automatic `pre-restore-safety` backups) and auto-kill infinite retry loops (`PreToolUse` / `Stop` Python hook).

> **Install Free Core**: [Official VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentguard-shadowsave) · [Open VSX Registry](https://open-vsx.org/extension/agentguard/agentguard-shadowsave)  
> **Pro Unlimited License**: [`$2.99/mo` Subscription or `$8.99` One-Time Lifetime](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/)  
> **Full Commercial Source Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/lLRgx)

---

## 7. AgentProof Gate — Test-Verify Stop Hook (Community Edition)

![AgentProof Gate Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agentproof_demo.gif)

Stops Claude Code, Cursor, and autonomous coding agents from saying *"Fixed! All tests pass!"* when zero tests actually ran—plus 2-Strike Freeze Lock on repeated failing edits and Markdown Reference Linter.

> **Install Free (MIT)**: [Official VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentproof-gate) · [Open VSX Registry](https://open-vsx.org/extension/agentguard/agentproof-gate) · [Agensi Skill (Free)](https://www.agensi.io/creators/phr-hub-tools)

---

## 8. VaultLens — Hyperliquid Vault Risk & Drawdown Screener (9K+)

![VaultLens Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/vaultlens_demo.gif)

Scans 9,000+ Hyperliquid vaults from the official read-only public feed in ~2–4 seconds with zero wallet connection—filtering out closed, micro-TVL, and fake-APR blow-up vaults with explicit risk flags (`ELEVATED_DRAWDOWN`, `NEGATIVE_7D_PNL`).

> **Launch on Apify Store**: [wrought_evidence/vaultlens-hyperliquid-vault-screener](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener) (**`$0.03/vault-scan`**)

---

## 9. BountyScout — Verified OSS & Web3 Bounties (No Bots or Spam)

![BountyScout Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/bountyscout_demo.gif)

Queries live **GitHub (Algora / USDC)** and **Superteam Global** bounty feeds, stripping CI bots, pre-assigned issues, and trap listings to rank genuine open USD/USDC bounties by a 0–100 Winnability Score.

> **Launch on Apify Store**: [wrought_evidence/bountyscout-paid-oss-web3-bounties](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties) (**`$0.02/verified-bounty`**)

---

## 10. SolPayGuard — Solana Pay Anti-Spoof USDC & SOL Verifier

![SolPayGuard Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/solpayguard_demo.gif)

Validates Solana Pay (`SOL`, official `USDC`, `SPL` / `Token-2022`) transactions across **12 deterministic settlement states** using integer-only atomic math, v0 Lookup Table reference checks, and zero wallet custody.

> **Launch on Apify Store**: [wrought_evidence/solpayguard-solana-pay-verifier](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier) (**`$0.02/tx-verified`**)  
> **Framer Checkout + Notion Ledger Commercial Kit (`$19`)**: [Payhip Instant Download](https://payhip.com/b/BkvNd)

---

## 11. FrameAudit & BeatCut — AI Video Black-Frame QA & Audio Beat Sync

![FrameAudit & BeatCut Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/frameaudit_demo.gif)

Deterministic **FFmpeg / FFprobe** QA engine for AI-generated videos (Runway, Kling, Sora, Veo, Pika): flags black/frozen frames, audio clipping, generates `qa_contact_sheet.jpg`, and exports millisecond beat cut markers.

> **Launch on Apify Store**: [wrought_evidence/frameaudit-video-qa-beat-sync](https://apify.com/wrought_evidence/frameaudit-video-qa-beat-sync) (**`$0.05/video-audited`**)

---

## 12. SafeHook — Webhook HMAC, Replay & SSRF Security Probe

![SafeHook Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/safehook_demo.gif)

Deterministic **6-check webhook security auditor** (raw-byte HMAC-SHA256, tampered signature, stale timestamp replay, duplicate idempotency, `NaN` JSON crash, DNS-rebinding-safe pinned-socket SSRF) + zero-dependency Python middleware SDK.

> **Buy Commercial Source SDK (`$15`)**: [Payhip Instant Download](https://payhip.com/b/UcwPZ)

---

## Universal AI Agent & Workflow Integration (MCP · Skills · HTTP · CLI)

### 1. Live Hosted MCP Servers (MCPize Base USDC x402 + Local `phr-hub-mcp` + Apify Hosted MCP)

**Option A — Zero-API-Key Pay-Per-Call Streamable HTTP MCP on MCPize (Base Mainnet USDC x402 — [Marketplace Page](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)):**

Connect any MCP client (`Claude`, `Cursor`, `Windsurf`, `Codex`, `VS Code`, `Cline`, `n8n`, `AgentKit`) to all 4 deterministic DevSecOps & AI Eval tools (`benchguard_audit_eval` `$0.05`, `councilaudit_slice_and_verify` `$0.03`, `councilaudit_freeze_consensus` `$0.02`, `safehook_audit_webhook_spec` `$0.02`) with zero buyer API keys:

```json
{
  "mcpServers": {
    "phrhub-devsec-eval": {
      "type": "http",
      "url": "https://phrhub-devsec-eval-mcp.mcpize.run/mcp"
    }
  }
}
```
*(Or via MCPize CLI: `mcpize install phrhub-devsec-eval-mcp`.)*

**Option B — Zero-Dependency Stdio MCP Bridge ([`haideng649-a11y/phr-hub-mcp`](https://github.com/haideng649-a11y/phr-hub-mcp)):**

```json
{
  "mcpServers": {
    "phr-hub-mcp": {
      "command": "npx",
      "args": ["-y", "github:haideng649-a11y/phr-hub-mcp", "--profile", "dev"]
    }
  }
}
```
*(Swap `--profile dev` for `ecommerce`, `crypto`, or `all`, and set `APIFY_TOKEN` + `PHRHUB_SESSION_MAX_USD` to enable pay-per-event cloud Actors with a hard session spend cap.)*

**Option C — Direct Apify Hosted Streamable HTTP MCP (5 Explicit Actors Only):**

```json
{
  "mcpServers": {
    "phr-hub-agent-tools": {
      "type": "http",
      "url": "https://mcp.apify.com/?tools=wrought_evidence/vaultlens-hyperliquid-vault-screener,wrought_evidence/bountyscout-paid-oss-web3-bounties,wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor,wrought_evidence/solpayguard-solana-pay-verifier,wrought_evidence/frameaudit-video-qa-beat-sync"
    }
  }
}
```

### 2. Live 5-Engine Pay-Per-Call x402 REST & OpenAPI 3.0.3 Gateway (Base Mainnet USDC · 0% Protocol Fee)

- **Gateway Base URL**: `https://phrhub-x402-gateway.onrender.com`
- **OpenAPI 3.0.3 Spec**: `https://phrhub-x402-gateway.onrender.com/openapi.json`
- **ARD v1.0 Machine Catalog**: `https://phrhub-x402-gateway.onrender.com/.well-known/ai-catalog.json`
- **Endpoints (`HTTP 402` Base Mainnet USDC)**: `POST /v1/benchguard/audit` (`$0.05`), `POST /v1/councilaudit/audit` (`$0.05`), `POST /v1/studiofx/process` (`$0.02`), `POST /v1/unitecon/audit` (`$0.02`), `POST /v1/safehook/verify-spec` (`$0.02`)

### 3. Multi-Agent Frameworks & Automation Nodes (n8n · Dify · Coze · LangChain · CrewAI · AutoGen · OpenClaw · AgentKit · ElizaOS)

- **Point any AI router or agent crawler directly to our machine-readable manifests**:
  - `https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/llms.txt`
  - `https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agents.json`
- **`SKILL.md` Native Agents** (`Claude Code`, `Cursor`, `Windsurf`, `Codex CLI`, `OpenClaw / ClawHub`, `Agensi`): Install directly from **[agensi.io/creators/phr-hub-tools](https://www.agensi.io/creators/phr-hub-tools)**.
- **n8n / Dify / Coze / ChatGPT Actions / LangChain / CrewAI / CI Pipelines**: Invoke the pay-per-event Apify HTTP endpoints directly or self-host any tool's zero-dependency CLI / Docker HTTP JSON API from **[payhip.com/PHRHUBTools](https://payhip.com/PHRHUBTools)**.

---

## Privacy, Continuous Updates & Direct Support

- **Privacy Policy**: Read our full zero-custody, local-first commitment in [`PRIVACY.md`](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md).
- **Storefront**: Buy individual commercial source kits at **[payhip.com/PHRHUBTools](https://payhip.com/PHRHUBTools)** or unlock **all 8 downloadable self-hosted source kits + continuous updates for `$9/mo` (not a hosted API key), or buy individually**, at **[whop.com/featherlight-flow/products](https://whop.com/featherlight-flow/products/)**.
- **Continuous Updates & Support**: Every tool, plugin, and Actor in this suite is actively maintained and continuously optimized. Questions, bugs, or custom integration requests: **haideng649@gmail.com** (typical reply within 24 hours).
