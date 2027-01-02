# Agent Tools Showcase — Deterministic Utilities for AI Agents, Traders & E-Commerce

[![x402 Live API](https://img.shields.io/badge/x402%20API-Live%205--Engine%20Base%20USDC-059669)](https://phrhub-x402-gateway.onrender.com/openapi.json)
[![MCPize Live x402](https://img.shields.io/badge/MCPize-Live%20Base%20USDC%20x402-7c3aed)](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)
[![MCP Ready](https://img.shields.io/badge/MCP-Apify%20Hosted%20%7C%20Universal-0ea5e9)](https://mcp.apify.com)
[![llms.txt](https://img.shields.io/badge/AI%20Discovery-llms.txt%20%7C%20agents.json-8b5cf6)](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/llms.txt)
[![Payhip Store](https://img.shields.io/badge/Buy%20Source%20Kits-Payhip%20Store-10b981)](https://payhip.com/PHRHUBTools)
[![Whop Suite](https://img.shields.io/badge/All--Access%20%249%2Fmo-Whop%20Store-f97316)](https://whop.com/featherlight-flow/products/)
[![Agensi Skills](https://img.shields.io/badge/AI%20Agent%20Skills-Agensi%20Creator-6366f1)](https://www.agensi.io/creators/phr-hub-tools)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20Commercial-10b981)](#privacy-continuous-updates--direct-support)
[![Privacy Policy](https://img.shields.io/badge/Privacy-Zero%20Custody%20%26%20Bounded%20Privacy-6366f1)](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md)

A curated suite of **12 deterministic developer, AI-eval, e-commerce QA, and public-feed screening utilities (combining zero-custody cloud pay-per-use APIs/MCPs with self-hosted local-first source kits)** built to offload mechanical verification, image QA, unit-economics math, and public-feed screening from LLM context windows into reproducible Python, TypeScript, and FFmpeg code—compatible across 28 major AI agents, IDEs, and workflow platforms:
**Claude Code · Claude Desktop · Cursor · Windsurf · OpenAI Codex CLI · ChatGPT Actions · Google Antigravity · GitHub Copilot (MCP) · Cline · Roo Code · Continue.dev · Goose · Aider · Zed · JetBrains AI · OpenClaw / ClawHub · Agensi · n8n · Dify · Coze · LangChain / LangGraph · CrewAI · AutoGen · LlamaIndex · Vercel AI SDK · OpenAI Agents SDK · Coinbase AgentKit · ElizaOS**.

- **Deterministic execution** — Runs exact Python, TypeScript, FFmpeg, or HTML5 Canvas checks instead of relying on probabilistic LLM guesses.
- **Machine-readable AI discovery** — Direct [`llms.txt`](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/llms.txt) and [`agents.json`](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agents.json) manifests expose exact triggers, pricing, and live endpoints.
- **Bounded privacy & zero wallet custody** — Local CLI and hook source files make zero outbound telemetry calls and never hold wallet private keys; cloud endpoints read public feeds or caller-provided payloads, while hosting infrastructure logs follow each host provider's privacy policy.
- **Pay-Per-Use first, plus flexible source buyout & update tracks** — Call hosted tools pay-per-use on **[MCPize (Base Mainnet USDC x402)](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)**, **[PHR-HUB Unified x402 REST Gateway (Render HTTPS)](https://phrhub-x402-gateway.onrender.com)**, and **[Apify Store & Hosted MCP](https://apify.com/wrought_evidence)** (zero custom PPE event charge on empty/error runs; Apify's platform `apify-actor-start` `$0.00005/GB` still applies); run our free zero-dependency **`phr-hub-mcp`** local stdio MCP bridge (`npx -y github:haideng649-a11y/phr-hub-mcp --profile dev`); install `SKILL.md` agent packages on **[Agensi (`PHR-HUB Tools`)](https://www.agensi.io/creators/phr-hub-tools)**; subscribe on **[Whop (`PHR-HUB Tools`)](https://whop.com/featherlight-flow/products/)** to **downloadable DIY self-hosted source kits + ongoing code updates across all 8 kits for `$9/mo` (not a hosted API key)** or buy individual kits (`$15–$29`); or buy individual commercial source kits on **[Payhip Store](https://payhip.com/PHRHUBTools)** (PayPal & Cards).
- **Actively maintained** — Continuously updated for upstream API/SDK changes. Questions, bug reports, or licensing requests: **haideng649@gmail.com**.

---

## Product Lineup at a Glance (12 Tools)

| # | Tool | What It Does | Live Channels | Pricing |
| :-: | :--- | :--- | :--- | :--- |
| **1** | **[BenchGuard](#1-benchguard--ai-eval-anti-cheat-leak--ast-mutation-auditor)** | Deterministic 4-gate Dockerfile leak, `USER root`, AST mutation & `nop`/`oracle` trace auditor | **[MCPize x402](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)** · **[Render x402](https://phrhub-x402-gateway.onrender.com/openapi.json)** · **[Payhip](https://payhip.com/b/uq8zX)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools) | **`$0.05/call`** x402 · **`$29`** Kit · **`$19`** Skill |
| **2** | **[StudioFX Cutout & Shadow](#2-studiofx-cutout--shadow--cpu-defringe-ground-shadow--3d-badges)** | Pure-CPU Pillow/NumPy RGBA cutout defringe, recentering, synthesized ground contact shadow & 3x SSAA badges | **[Render x402](https://phrhub-x402-gateway.onrender.com/openapi.json)** · **[Payhip](https://payhip.com/b/1SXuU)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools) | **`$0.02/call`** x402 · **`$19`** Kit · **`$12`** Skill |
| **3** | **[UnitEcon & AdBleed Guard](#3-unitecon--adbleed-guard--post-return-roas--ppc-csv-auditor)** | Post-return `r/(1-r)` unit economics, multi-locale Amazon/Google/Shopify/Meta/TikTok PPC CSV audit & title guard | **[Render x402](https://phrhub-x402-gateway.onrender.com/openapi.json)** · **[Payhip](https://payhip.com/b/72rfi)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools) | **`$0.02/call`** x402 · **`$19`** Kit · **`$12`** Skill |
| **4** | **[CouncilAudit](#4-councilaudit--pr-excerpt-slicer-citation-verifier--freeze-green-lock)** | Pre-LLM `file:line` citation verification, untrusted-fenced diff slicing & Freeze-Green regression lock | **[MCPize x402](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)** · **[Render x402](https://phrhub-x402-gateway.onrender.com/openapi.json)** · **[Payhip](https://payhip.com/b/UhjEl)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools) | **`$0.03/$0.02`** MCPize · **`$0.05`** REST · **`$19`** Kit · **`$15`** Skill |
| **5** | **[PureWhiteQA](#5-purewhiteqa--amazon-near-white-ffffff-audit--bg-whitener)** | 5-check near-white `#FFFFFF` audit + optional edge-connected BG whitening (no resize, zero LLMs) | **[Apify Store](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor)** · **[Payhip](https://payhip.com/b/VN3R5)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools) · [Pro Ext](https://checkout.freemius.com/app/52082/plan/92508/licenses/1/) | **`$0.008`** audit / **`$0.02`** fix (PPE*) · **`$19`** Kit · **`$9`** Skill · **`$6.99/mo`** Pro |
| **6** | **[AgentGuard & ShadowSave](#6-agentguard--shadowsave--ai-undo--loop-guard)** | Zero-`.git`-pollution Shadow Git multi-file checkpoints + deterministic Python `PreToolUse`/`Stop` loop breaker | **[VS Code](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentguard-shadowsave)** · **[Open VSX](https://open-vsx.org/extension/agentguard/agentguard-shadowsave)** · [Pro](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/) · **[Payhip](https://payhip.com/b/lLRgx)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools) | **Free Core** · **`$2.99/mo` / `$8.99`** Pro · **`$19`** Kit · **`$9`** Skill |
| **7** | **[AgentProof Gate](#7-agentproof-gate--test-verify-stop-hook-community-edition)** | Stop-Gate hook verifying real test execution before an agent claims tests pass + 2-Strike Freeze Lock | **[VS Code](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentproof-gate)** · **[Open VSX](https://open-vsx.org/extension/agentguard/agentproof-gate)** · [Agensi](https://www.agensi.io/creators/phr-hub-tools) | **Free Community Edition** (MIT) |
| **8** | **[VaultLens](#8-vaultlens--hyperliquid-vault-risk--drawdown-api-mcp)** | Screen Hyperliquid vaults via public endpoint with TVL, age, APR, est. drawdown & risk flags (Not advice) | **[Apify Store](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener)** · Apify MCP | **`$0.03/vault-scan`** (PPE*) |
| **9** | **[BountyScout](#9-bountyscout--github-bounty--web3-finder-bot--spam-filter)** | Find public GitHub bounties, Algora-tagged issues & Superteam listings with spam/pre-assigned & bot filters | **[Apify Store](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties)** · Apify MCP | **`$0.02/verified-bounty`** (PPE*) |
| **10** | **[SolPayGuard](#10-solpayguard--solana-pay-anti-spoof-usdc--sol-verifier-api)** | Read-only 12-state Solana Pay USDC & SOL verifier (mint, recipient, atomic amounts, finality, replay) | **[Apify Store](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier)** · **[Payhip](https://payhip.com/b/BkvNd)** · [Whop](https://whop.com/featherlight-flow/products/) | **`$0.02/tx-verified`** (PPE*) · **`$19`** Kit (HTTP/MCP + Framer + Notion) |
| **11** | **[FrameAudit & BeatCut](#11-frameaudit--beatcut--ffmpeg-black-frame-video-qa--beat-timestamps-api)** | FFmpeg zero-LLM video QA (MP4/MOV/WebM, first 180s): blackouts, freezes, flicker, 5-frame strip & beat timestamps | **[Apify Store](https://apify.com/wrought_evidence/frameaudit-video-qa-beat-sync)** · Apify MCP | **`$0.05/video-audited`** (PPE*) |
| **12** | **[SafeHook](#12-safehook--webhook-hmac-replay-nan-json--ssrf-probe--sdk)** | Deterministic 6-check webhook security probe (HMAC, replay, NaN JSON, DNS-pinned SSRF) + Python stdlib SDK | **[MCPize x402](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)** · **[Render x402](https://phrhub-x402-gateway.onrender.com/openapi.json)** · **[Payhip](https://payhip.com/b/UcwPZ)** · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools) | **`$0.02/call`** x402 · **`$15`** Kit · **`$9`** Skill |

*\*Apify Pay-Per-Event (PPE) prices shown are FREE-tier custom event rates; Apify's platform `apify-actor-start` event (`$0.00005/GB`) also applies per run, while empty/error runs incur `$0.00` in custom PPE events.*

---

## 1. BenchGuard — AI Eval Anti-Cheat, Leak & AST Mutation Auditor

![BenchGuard Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/benchguard_demo.gif)

Catch Dockerfile test leakage (`COPY tests/`, `COPY solution/`, `COPY oracle/`, `COPY .git/`), final-stage `USER root` or missing non-root `USER`, reward hacking (`nop > 0.0`, `oracle < 1.0`), and tautological `assert True` tests across **SWE-bench, Terminal-Bench, Inspect AI, and Docker RL** benchmarks—before committing GPU compute.

- **4 Deterministic Gates (Zero-LLM, Python 3.9+ Stdlib)**: Environment/Dockerfile Anti-Cheat, Multi-Language AST Mutation Strength Gate (Python `ast` + JS/TS + Go; `allow_exec=False` enforced in cloud/API mode, optional `--allow-exec` locally), `nop=0.0 / oracle=1.0` Trial Trace Verifier (`--traces`), and tamper-evident SHA-256 Audit Index (`--write-index`).
- **Commercial Source Kit (`benchguard_commercial_bundle.zip`)**: Includes `benchguard_core.py`, `cli.py`, self-hosted `http_server.py` (`/health`, `/v1/audit`), optional Apify wrapper, non-root `Dockerfile`, 26 unit tests (`tests/test_benchguard.py`), and offline HTML docs. Regular Commercial License (`LICENSE.txt`).

> **Pay-Per-Use**: [MCPize x402 (`benchguard_audit_eval`, `$0.05/call`)](https://mcpize.com/mcp/phrhub-devsec-eval-mcp) · [Render x402 (`POST /v1/benchguard/audit`, `$0.05/call`)](https://phrhub-x402-gateway.onrender.com/openapi.json)  
> **Source Kit (`$29`) / Skill (`$19`)**: [Payhip](https://payhip.com/b/uq8zX) · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools)

---

## 2. StudioFX Cutout & Shadow — CPU Defringe, Ground Shadow & 3D Badges

![StudioFX Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/studiofx_demo.gif)

Turn transparent RGBA PNG product cutouts (from `rembg`, Remove.bg, Flux, or Photoroom) into studio-grounded `#FFFFFF` catalog shots and promo cards using **pure-CPU Python (Pillow + NumPy)**—zero GPU and zero per-image SaaS subscriptions. *(Requires transparent RGBA PNG cutout input; does not perform background segmentation on opaque photos.)*

- **4 Deterministic CPU Primitives**: `defringe_rgba` (2–4px edge-halo decontamination + dust-speck removal without altering interior highlights), `recenter_canvas` (tight alpha crop, `LANCZOS` scaling, square or vertical alignment), `add_ground_shadow` (lower-convex-envelope synthesized ground contact shadow), and 3x SSAA frosted-glass/metallic promo badges.
- **Commercial Source Kit (`studiofx_commercial_bundle.zip`)**: Includes `studiofx_core.py`, single/batch folder `cli.py` (`--input-dir`), `http_server.py` (`/health`, `/v1/process`), optional Apify wrapper, `Dockerfile`, 18 unit tests (`tests/test_studiofx.py`), and offline HTML docs. Regular Commercial License (`LICENSE.txt`).

> **Pay-Per-Use**: [Render x402 (`POST /v1/studiofx/process`, `$0.02/call`)](https://phrhub-x402-gateway.onrender.com/openapi.json)  
> **Source Kit (`$19`) / Skill (`$12`)**: [Payhip](https://payhip.com/b/1SXuU) · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools)

---

## 3. UnitEcon & AdBleed Guard — Post-Return ROAS & PPC CSV Auditor

![UnitEcon & AdBleed Guard Preview](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/unitecon_preview.png)

Compute post-return break-even ROAS via `r / (1 - r)` under explicitly stated tax-exclusive, full-refund assumptions (`USD`, `EUR`, `GBP`, `CAD`, `AUD`), audit Amazon Ads, Google Ads (`Conv. value` + report preambles), Shopify, Meta, and TikTok search-term CSVs (including EU trailing `€`/`EUR`, comma decimals, semicolon/tab CSVs, and `UTF-16`) without confusing `Avg CPC` for `Spend`, export OWASP formula-safe Negative Keyword CSVs, and check marketplace listing titles for duplicate stems and character caps.

- **Commercial Source Kit (`unitecon_commercial_bundle.zip`)**: Zero-dependency Python 3.9+ stdlib (`unitecon_core.py`, `cli.py`, `http_server.py` `/health` & `/v1/audit`, non-root `Dockerfile`, 17 unit tests `tests/test_unitecon.py`, offline HTML docs). Regular Commercial License (`LICENSE.txt`). *(Operational calculator, not accounting or tax advice.)*

> **Pay-Per-Use**: [Render x402 (`POST /v1/unitecon/audit`, `$0.02/call`)](https://phrhub-x402-gateway.onrender.com/openapi.json)  
> **Source Kit (`$19`) / Skill (`$12`)**: [Payhip](https://payhip.com/b/72rfi) · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools)

---

## 4. CouncilAudit — PR Excerpt Slicer, Citation Verifier & Freeze-Green Lock

![CouncilAudit Preview](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/councilaudit_preview.png)

Verify nested and root-level `file:line` citations (`app.py:240`, `Dockerfile:4`, `Makefile:12`) before invoking an LLM reviewer, slice token-budgeted verbatim unified-diff excerpts wrapped in `<<<UNTRUSTED_CODE_EXCERPT>>>` anti-prompt-injection fences, and enforce a deterministic **Freeze-Green lock** so Round 2 edits cannot quietly regress passing Round 1 criteria.

- **Local vs Cloud State Contract**: Local CLI (`councilaudit_core.py` + `cli.py`) stores blind multi-reviewer consensus and Freeze-Green locks in local **SQLite WAL**. Hosted cloud endpoints (`councilaudit_freeze_consensus` on MCPize and `/v1/councilaudit/audit` on Render x402) are **stateless** (zero cross-call server DB; callers pass prior round criteria/frozen state per request).
- **Commercial Source Kit (`councilaudit_commercial_bundle.zip`)**: Zero-dependency Python 3.9+ stdlib + SQLite WAL (`councilaudit_core.py`, `cli.py`, BYOK payload compiler, `http_server.py` `/health` & `/v1/audit`, non-root `Dockerfile`, 19 unit tests `tests/test_councilaudit.py`, offline HTML docs). Regular Commercial License (`LICENSE.txt`).

> **Pay-Per-Use**: [MCPize x402 (`councilaudit_slice_and_verify` `$0.03` · `councilaudit_freeze_consensus` `$0.02`)](https://mcpize.com/mcp/phrhub-devsec-eval-mcp) · [Render x402 (`POST /v1/councilaudit/audit`, `$0.05/call`)](https://phrhub-x402-gateway.onrender.com/openapi.json)  
> **Source Kit (`$19`) / Skill (`$15`)**: [Payhip](https://payhip.com/b/UhjEl) · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools)

---

## 5. PureWhiteQA — Amazon Near-White #FFFFFF Audit & BG Whitener

![PureWhiteQA Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/purewhiteqa_demo.gif)

**Apify Store V9 Description**: *Audit Amazon (85% bbox fill), Shopify & eBay photos via near-white #FFFFFF thresholds, halos, fringes & shadow cliffs. Optional connected-BG whitening only (no resize). Zero LLMs (Apify API/MCP).*

- **5 Deterministic Pixel Checks + Edge-Connected Whitening**: `border_pure_white`, `halo_and_fringe`, `shadow_cliff`, `fill_ratio`, and `resolution_check`, plus optional exterior edge-connected background whitening (`fixer.py`) that preserves interior white product surfaces without resizing.
- **Commercial Source Kit (`purewhiteqa_commercial_bundle.zip`)**: Bundles `python_core/` (`auditor.py`, `fixer.py`, 9 unit tests `python_core/tests/test_purewhiteqa.py`), Edge/Chrome Manifest V3 local HTML5 Canvas extension (`extension/`), Firefox add-on (`extension_firefox/`), Apify Actor source (`apify_actor/`), and offline HTML docs. Regular Commercial License (`LICENSE.txt`).

> **Pay-Per-Use (Apify Store & Hosted MCP)**: [wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor](https://apify.com/wrought_evidence/purewhiteqa-ecommerce-white-bg-auditor) (`image-audited` — *Product Image Audited* **`$0.008`**, `isOneTimeEvent: false`; `image-fixed` — *Background Whitening Attempt* **`$0.02`**, `isOneTimeEvent: false`; plus `apify-actor-start` `$0.00005/GB`)  
> **Browser Extension Pro**: [Freemius (`$6.99/mo` or `$18.99` Lifetime)](https://checkout.freemius.com/app/52082/plan/92508/licenses/1/)  
> **3-in-1 Source Kit (`$19`) / Skill (`$9`)**: [Payhip](https://payhip.com/b/VN3R5) · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools)

---

## 6. AgentGuard & ShadowSave — AI Undo & Loop Guard

![AgentGuard & ShadowSave Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agentguard_demo.gif)

Roll back broken multi-file AI edits without touching your repository's `.git/` directory using isolated `GIT_DIR` + `GIT_WORK_TREE` + `GIT_INDEX_FILE` plumbing under `~/.agentguard/shadows/` (with automatic `pre-restore-safety` backups before every rollback), plus a deterministic zero-dependency Python `PreToolUse` / `Stop` loop-breaker hook (`vscode-extension/hooks/agentguard_loop_hook.py`).

- **Commercial Source Kit (`agentguard_commercial_bundle.zip`)**: Full TypeScript IDE extension source (`vscode-extension/src/extension.ts`, `vscode-extension/src/shadowGit.ts`), compiled `out/`, Python hook (`vscode-extension/hooks/agentguard_loop_hook.py`, `agentguard_config.example.json`), 6 Python unit tests (`tests/test_agentguard_hook.py`), Node.js Shadow Git test suite (`vscode-extension/test/shadowGit.test.js`, 22 assertions), and offline HTML docs. Commercial Software License (`LICENSE.txt`).

> **Free Core Extension**: [Official VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentguard-shadowsave) · [Open VSX Registry](https://open-vsx.org/extension/agentguard/agentguard-shadowsave)  
> **Pro Unlimited License**: [Freemius (`$2.99/mo` or `$8.99` Lifetime)](https://checkout.freemius.com/app/52078/plan/92506/licenses/1/)  
> **Commercial Source Kit (`$19`) / Skill (`$9`)**: [Payhip](https://payhip.com/b/lLRgx) · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools)

---

## 7. AgentProof Gate — Test-Verify Stop Hook (Community Edition)

![AgentProof Gate Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agentproof_demo.gif)

Stop-Gate verification hook that checks for real test execution evidence before a coding agent claims tests passed—plus a 2-Strike Freeze Lock on repeated failing edits and a Markdown reference linter.

> **Install Free (MIT License)**: [Official VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=phr-hubtools.agentproof-gate) · [Open VSX Registry](https://open-vsx.org/extension/agentguard/agentproof-gate) · [Agensi Skill (Free)](https://www.agensi.io/creators/phr-hub-tools)

---

## 8. VaultLens — Hyperliquid Vault Risk & Drawdown API (MCP)

![VaultLens Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/vaultlens_demo.gif)

**Apify Store V9 Description**: *Screen Hyperliquid vaults via public endpoint. Filter TVL, age, APR & est. drawdown (drops closed & non-positive mo/all-time PnL) with risk flags. Apify API/MCP; JSON/CSV export. Not advice.*

> **Pay-Per-Use (Apify Store & Hosted MCP)**: [wrought_evidence/vaultlens-hyperliquid-vault-screener](https://apify.com/wrought_evidence/vaultlens-hyperliquid-vault-screener) (`vault-scan` — *Hyperliquid Vault Scan* **`$0.03`**, `isOneTimeEvent: true`; plus `apify-actor-start` `$0.00005/GB`)

---

## 9. BountyScout — GitHub Bounty & Web3 Finder (Bot & Spam Filter)

![BountyScout Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/bountyscout_demo.gif)

**Apify Store V9 Description**: *Find public GitHub bounties, Algora-tagged issues & Superteam listings via Apify API/MCP. Filter rewards, spam & pre-assigned issues. Classify bots vs human proposals when comments are fetched.*

> **Pay-Per-Use (Apify Store & Hosted MCP)**: [wrought_evidence/bountyscout-paid-oss-web3-bounties](https://apify.com/wrought_evidence/bountyscout-paid-oss-web3-bounties) (`verified-bounty` — *Filtered Bounty Returned* **`$0.02`**, `isOneTimeEvent: false`; plus `apify-actor-start` `$0.00005/GB`)

---

## 10. SolPayGuard — Solana Pay Anti-Spoof USDC & SOL Verifier API

![SolPayGuard Live Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/solpayguard_demo.gif)

**Apify Store V9 Description**: *Read-only Solana Pay USDC & SOL verifier via Apify API/MCP. Checks mint, recipient, atomic amounts & finality; flags underpayments, verified repeats in-run & caller-supplied usedSignatures.*

- **12 Deterministic Verification States**: `VERIFIED_FINALIZED`, `PENDING_CONFIRMED`, `INVALID_TX_NOT_FOUND`, `TX_FAILED_ONCHAIN`, `WRONG_RECIPIENT`, `WRONG_MINT_SPOOF`, `UNDERPAID_AMOUNT`, `OVERPAID_AMOUNT`, `MISSING_REFERENCE`, `REPLAY_DETECTED`, `EXPIRED_WINDOW`, `RPC_UNAVAILABLE` — integer-only atomic math, v0 Address Lookup Table reference verification, zero private keys, zero wallet custody.
- **Commercial Source Kit (`solpayguard_commercial_bundle.zip`)**: Includes `src/verifier.py`, local HTTP + MCP server (`src/mcp_server.py` via `ThreadingHTTPServer`, `/verify`), `src/main.py` Apify Actor wrapper, Framer checkout TSX component (`templates/framer/SolPayGuardCheckout.tsx`), Notion merchant ledger (`templates/notion/SOLPAYGUARD_MERCHANT_LEDGER.md` & `sample_invoices.csv`), 17 unit tests (`tests/test_verifier.py`), and offline HTML docs. Regular Commercial License (`LICENSE.txt`).

> **Pay-Per-Use (Apify Store & Hosted MCP)**: [wrought_evidence/solpayguard-solana-pay-verifier](https://apify.com/wrought_evidence/solpayguard-solana-pay-verifier) (`tx-verified` — *Solana Pay Transaction Check* **`$0.02`**, `isOneTimeEvent: false`; plus `apify-actor-start` `$0.00005/GB`)  
> **HTTP/MCP + Framer + Notion Commercial Kit (`$19`)**: [Payhip](https://payhip.com/b/BkvNd) · [Whop](https://whop.com/featherlight-flow/products/)

---

## 11. FrameAudit & BeatCut — FFmpeg Black-Frame Video QA & Beat Timestamps API

![FrameAudit & BeatCut Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/frameaudit_demo.gif)

**Apify Store V9 Description**: *FFmpeg zero-LLM video QA via Apify API/MCP (MP4/MOV/WebM, first 180s). Checks blackouts, freezes & flicker; outputs 5-frame strip, BPM (when >=2 rhythmic peaks) & up to 120 beat timestamps.*

> **Pay-Per-Use (Apify Store & Hosted MCP)**: [wrought_evidence/frameaudit-video-qa-beat-sync](https://apify.com/wrought_evidence/frameaudit-video-qa-beat-sync) (`video-audited` — *Media File Audited* **`$0.05`**, `isOneTimeEvent: false`; plus `apify-actor-start` `$0.00005/GB`)

---

## 12. SafeHook — Webhook HMAC, Replay, NaN JSON & SSRF Probe + SDK

![SafeHook Demo](https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/safehook_demo.gif)

Deterministic **6-check defensive webhook security probe** (raw-byte `HMAC-SHA256`, tampered signature rejection, `±300s` stale timestamp window, duplicate replay defense, strict RFC 8259 `NaN`/`Infinity` JSON rejection, and streaming payload size cap) **plus** a DNS-pinned outbound SSRF guard and zero-dependency Python 3.9+ stdlib middleware SDK (`src/safehook_core.py`).

- **Authorized Use & Self-Test**: Live probes require explicit authorization (`--authorized` / `authorizedToProbe: true`) and must target only HTTPS endpoints you own or hold written permission to test. Run local loopback self-test via `cd safehook && python3 -m src.main --selftest`.
- **Commercial Source Kit (`safehook_commercial_bundle.zip`)**: Includes `src/safehook_core.py`, `src/probe.py`, `src/main.py`, optional Apify Actor schemas, `Dockerfile`, 10 unit tests (`tests/test_safehook.py`), and offline HTML docs. Regular Commercial License (`LICENSE.txt`).

> **Pay-Per-Use**: [MCPize x402 (`safehook_audit_webhook_spec`, `$0.02/call`, offline test secrets only)](https://mcpize.com/mcp/phrhub-devsec-eval-mcp) · [Render x402 (`POST /v1/safehook/verify-spec`, `$0.02/call`)](https://phrhub-x402-gateway.onrender.com/openapi.json)  
> **Commercial Source SDK (`$15`) / Skill (`$9`)**: [Payhip](https://payhip.com/b/UcwPZ) · [Whop](https://whop.com/featherlight-flow/products/) · [Agensi](https://www.agensi.io/creators/phr-hub-tools)

---

## Universal AI Agent & Workflow Integration (MCP · Skills · HTTP · CLI)

### 1. Live Hosted MCP Servers (MCPize Base USDC x402 + Local `phr-hub-mcp` Bridge + Apify Hosted MCP)

**Option A — Zero-API-Key Pay-Per-Call Streamable HTTP MCP on MCPize (Base Mainnet USDC x402 — [Marketplace Page](https://mcpize.com/mcp/phrhub-devsec-eval-mcp)):**

Connect any MCP client (`Claude Code/Desktop`, `Cursor`, `Windsurf`, `Codex CLI`, `VS Code`, `Cline`, `n8n`, `Dify`, `Coze`, `OpenClaw`, `AgentKit`) to all 4 deterministic DevSecOps & AI Eval tools with zero buyer API keys:
- `benchguard_audit_eval` (`$0.05`) — Audit AI evaluation & RL benchmarks for test leakage, Dockerfile cheating, weak static mutation coverage & invalid oracles.
- `councilaudit_slice_and_verify` (`$0.03`) — Verify AI PR reviews against source files, catch hallucinated file:line citations & slice token-budgeted diffs.
- `councilaudit_freeze_consensus` (`$0.02`, stateless) — Compare multi-reviewer verdicts across rounds, block regressions on approved criteria & emit SHA-256 audit receipt.
- `safehook_audit_webhook_spec` (`$0.02`, offline) — Check webhook HMAC-SHA256 signatures, replay/duplicate defenses, strict JSON & static SSRF policy offline (test secrets only).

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

**Option B — Free Local Stdio MCP Bridge ([`haideng649-a11y/phr-hub-mcp`](https://github.com/haideng649-a11y/phr-hub-mcp), `v1.0.0`, zero dependencies, GitHub install while npm publish is pending):**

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
*(Swap `--profile dev` for `ecommerce`, `crypto`, or `all`; set `APIFY_TOKEN` + `PHRHUB_SESSION_MAX_USD` to enable BYOK pay-per-event Apify Actor calls with a hard session spend cap.)*

**Option C — Direct Apify Hosted Streamable HTTP MCP (5 Explicit V9 Actors Only):**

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

### 2. Live 5-Engine Pay-Per-Call x402 REST & OpenAPI 3.0.3 Gateway (Render HTTPS · Base Mainnet USDC)

- **Gateway Base URL**: `https://phrhub-x402-gateway.onrender.com` (`GET /health`, `GET /ready`)
- **OpenAPI 3.0.3 Spec**: `https://phrhub-x402-gateway.onrender.com/openapi.json`
- **ARD v1.0 Machine Catalog**: `https://phrhub-x402-gateway.onrender.com/.well-known/ai-catalog.json`
- **x402 Discovery Metadata (PayAI Facilitator)**: `https://phrhub-x402-gateway.onrender.com/.well-known/x402.json`
- **Endpoints (`HTTP 402` Base Mainnet USDC)**: `POST /v1/benchguard/audit` (`$0.05`), `POST /v1/councilaudit/audit` (`$0.05`), `POST /v1/studiofx/process` (`$0.02`), `POST /v1/unitecon/audit` (`$0.02`), `POST /v1/safehook/verify-spec` (`$0.02`)

### 3. Multi-Agent Frameworks & Automation Nodes (`n8n` · `Dify` · `Coze` · `OpenClaw` · `LangChain` · `CrewAI`)

- **Machine-readable discovery manifests**:
  - `https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/llms.txt`
  - `https://raw.githubusercontent.com/haideng649-a11y/agent-tools-showcase/main/agents.json`
- **`SKILL.md` Agent Packages**: Install directly from **[agensi.io/creators/phr-hub-tools](https://www.agensi.io/creators/phr-hub-tools)**.
- **Workflow & Self-Hosted Integration**: Connect `n8n`, `Dify`, `Coze`, `OpenClaw`, or any OpenAPI/HTTP agent directly to Apify HTTP/MCP endpoints, MCPize x402, or your own self-hosted Docker/HTTP instance from **[payhip.com/PHRHUBTools](https://payhip.com/PHRHUBTools)** or **[whop.com/featherlight-flow/products/](https://whop.com/featherlight-flow/products/)**.

---

## Privacy, Continuous Updates & Direct Support

- **Privacy Policy**: Read our zero-custody, bounded-privacy commitment in [`PRIVACY.md`](https://github.com/haideng649-a11y/agent-tools-showcase/blob/main/PRIVACY.md). Local source code performs zero outbound telemetry; hosted cloud endpoints operate under their respective host provider's infrastructure logging policies (MCPize, Render, Apify).
- **Storefronts**: Buy individual commercial source kits at **[payhip.com/PHRHUBTools](https://payhip.com/PHRHUBTools)**, or subscribe to **downloadable DIY self-hosted source kits + ongoing code updates across all 8 kits for `$9/mo` (not a hosted API key)** or buy individual kits at **[whop.com/featherlight-flow/products/](https://whop.com/featherlight-flow/products/)**.
- **Continuous Updates & Support**: Actively maintained and updated for upstream SDK/API changes. Questions, bug reports, or licensing requests: **haideng649@gmail.com**.
