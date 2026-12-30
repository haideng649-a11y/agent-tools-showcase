# Privacy Policy — Agent Tools Showcase

**Effective Date:** December 30, 2026  
**Publisher / Contact:** Independent Developer (`haideng649-a11y`)  
**Support Email:** [haideng649@gmail.com](mailto:haideng649@gmail.com)  
**Repository:** [https://github.com/haideng649-a11y/agent-tools-showcase](https://github.com/haideng649-a11y/agent-tools-showcase)

This Privacy Policy applies to all software tools, browser extensions, IDE extensions, and cloud Actors published under the **Agent Tools Showcase** suite, including **PureWhiteQA**, **AgentGuard & ShadowSave**, **VaultLens**, **BountyScout**, and **SolPayGuard**.

---

## 1. Core Principle: Zero Collection of Sensitive Personal Data

We design our tools to operate **locally** or strictly on **public, read-only endpoints**:

- We **do not** sell, rent, trade, or share user data with third-party advertisers, data brokers, or AI model training pipelines.
- We **do not** collect, store, or transmit wallet private keys, seed phrases, exchange API secrets, or payment card numbers.
- We **do not** embed third-party analytics trackers, behavioral telemetry, or advertising SDKs in our extensions or scripts.

---

## 2. Per-Product Data Handling

### PureWhiteQA (Microsoft Edge / Chromium Extension & Python Core / Apify Actor)
- **Browser Extension (100% Local Processing):** All `#FFFFFF` background, cutout halo, shadow-cliff, fill-ratio, and resolution audits—as well as edge-connected white background repairs—execute **100% locally inside your browser using HTML5 Canvas**. Images never leave your device and are never uploaded to our servers.
- **Permissions (`storage` only):** The extension requests only the browser `storage` permission to save your local daily quota counter, marketplace preset preference (`amazon`, `shopify`, `ebay`), and optional Pro license status locally in your browser.
- **Apify Actor (Batch URL Mode):** When you explicitly supply public image URLs to the Apify Actor, those images are processed ephemerally in memory during your run and written solely to your own Apify Dataset and Key-Value Store under your Apify account controls.

### AgentGuard & ShadowSave (Open VSX / VS Code / Cursor / Windsurf Extension & Python Hook)
- **Local Workspace Snapshots:** ShadowSave creates isolated Git checkpoints exclusively on your local disk (`~/.agentguard/shadows/` by default). Source code, diffs, and checkpoint histories never leave your machine.
- **Local AI Loop-Breaker Hook:** `agentguard_loop_hook.py` inspects tool-call loop counts locally using Python's standard library and stores temporary turn counters locally in your system temp/state directory.
- **Optional Pro License Activation:** If you choose to activate a Pro license key, only the license validation request is sent to the payment/licensing provider (e.g., Freemius); your workspace files, Git history, and prompts are never transmitted.

### VaultLens (Read-Only Hyperliquid Vault Screener)
- Reads exclusively **public** mainnet vault metrics from Hyperliquid's official public stats endpoint (`stats-data.hyperliquid.xyz/Mainnet/vaults`).
- Requires **zero wallet connection**, **zero signatures**, and **zero custody**.

### BountyScout (Read-Only OSS & Web3 Bounty Aggregator)
- Queries exclusively **public** bounty metadata from GitHub Search Issues and Superteam Global APIs.
- If you optionally provide a read-only `githubToken` input for higher GitHub API rate limits, it is used solely in memory for the duration of that run's `Authorization` header and is never logged, stored, or shared.

### SolPayGuard (Read-Only Solana Pay Verifier)
- Queries **public** Solana JSON-RPC `getTransaction` endpoints to verify transaction finality, recipient address, token mint, atomic amount, and invoice reference.
- Operates strictly **read-only** with zero private keys, zero wallet custody, and zero fund forwarding.

---

## 3. Third-Party Hosting & Payment Platforms

When you install or run these tools through third-party marketplaces or payment providers—such as **Apify**, **Microsoft Edge Add-ons**, **Open VSX Registry**, **Glama.ai**, **Framer**, or **Freemius**—those platforms process your account, billing, or installation metadata under their own respective privacy policies.

---

## 4. Data Retention & User Rights

Because our extensions and CLI/MCP tools do not operate a centralized user database or retain your source files or images:
- **Browser Extension Data:** You may clear all locally stored PureWhiteQA preferences at any time by clearing extension storage or uninstalling the extension.
- **Local ShadowCheckpoints:** You may delete `~/.agentguard/shadows/` at any time to remove all ShadowSave checkpoints immediately.
- **Cloud Actor Outputs:** Outputs stored in your Apify Dataset or Key-Value Store are governed by your Apify account retention settings and can be deleted from your Apify Console at any time.

---

## 5. Contact & Policy Updates

If you have questions about this Privacy Policy, permission justifications, or security disclosures, please contact:

- **Email:** [haideng649@gmail.com](mailto:haideng649@gmail.com) (typical response within 24 hours)
- **GitHub:** [https://github.com/haideng649-a11y/agent-tools-showcase](https://github.com/haideng649-a11y/agent-tools-showcase)

Any material updates to this policy will be committed to `PRIVACY.md` in the public repository with an updated effective date.
