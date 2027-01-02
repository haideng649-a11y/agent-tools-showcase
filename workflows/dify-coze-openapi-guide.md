# OpenAPI 3.0.3 Import Guide: Dify, Coze & ChatGPT Actions

`phrhub-x402-gateway` exposes a strict **OpenAPI 3.0.3** schema (explicit request & response schemas, internal endpoints excluded) at `/openapi.json` covering all 5 deterministic engines (`BenchGuard`, `StudioFX`, `UnitEcon`, `CouncilAudit`, `SafeHook`).

---

## Primary Executable Path: Self-Hosted Commercial Gateway (`X-API-Key`)

Cloud Dify, Coze, and ChatGPT Custom GPT Actions support static API-key header authentication (`X-API-Key`), **not** automatic EIP-3009 x402 payment signing.

### Network Reachability & Third-Party Secret Custody Requirements
1. **Public HTTPS Reachability & Inbound Firewall Requirement**: Cloud-hosted Dify, Coze, and ChatGPT Custom GPT Actions send outbound HTTP requests from third-party cloud servers and **cannot** reach `localhost`, `127.0.0.1`, or private RFC1918 LAN addresses. Deploy your self-hosted gateway container behind a **publicly reachable HTTPS reverse proxy** with a valid CA-signed TLS certificate and inbound `443/TCP` allowed (or run a self-hosted Dify instance on the same private network if keeping the gateway non-public).
2. **Third-Party `X-API-Key` Custody, Least Privilege & Rotation**: Saving your `X-API-Key` inside Dify, Coze, or ChatGPT Actions entrusts that credential to a third-party cloud platform. Always:
   - Issue a **dedicated, per-platform `X-API-Key`** in `PHRHUB_API_KEYS` (never reuse a shared admin/production key across platforms);
   - Restrict reverse-proxy routes and rate limits to the specific `/v1/*` endpoints required by that bot. **Schema import routing note**: if you use **Import from URL** below, your reverse proxy must allow `GET /openapi.json` during import (you may close `/openapi.json` afterward); if you restrict the reverse proxy strictly to `/v1/*` from day one, fetch `/openapi.json` locally and paste/upload the JSON schema manually instead of using Import from URL;
   - **Rotate keys periodically**, and **immediately revoke and replace** the key in `PHRHUB_API_KEYS` upon suspected leakage, teammate offboarding, or platform incident.
3. **Verify `servers[0].url` before saving any secret**: confirm the imported schema's `servers[0].url` points strictly to **your own `https://<your-self-hosted-domain>`** — **NEVER** enter your self-hosted `X-API-Key` while `servers[0].url` points to `https://phrhub-x402-gateway.onrender.com` (the public Render host rejects unknown `X-API-Key` headers with `HTTP 401` and requires x402 Base Mainnet USDC payment).

### Setup Steps
1. **Deploy your self-hosted gateway** (`Dockerfile` included in your Payhip or Whop commercial source kit) at a publicly reachable `https://<your-self-hosted-domain>` with dedicated `PHRHUB_API_KEYS` configured.

### Option 1: Dify (Custom Tool Plugin)
1. Open **Tools -> Custom -> Create Custom Tool**.
2. Click **Import from URL** and enter `https://<your-self-hosted-domain>/openapi.json` (ensure `GET /openapi.json` is reachable on your reverse proxy, or paste the downloaded OpenAPI JSON directly).
3. Confirm `servers[0].url` matches your self-hosted domain, then configure **Authentication -> API Key -> Custom Header** (`X-API-Key: <YOUR_DEDICATED_DIFY_API_KEY>`).
4. Test `auditUnitEcon` with `{"mode":"demo"}` -> verify `trueBreakEvenRoasGross: 3.84`.

### Option 2: Coze (Bot Plugin via OpenAPI)
1. In Coze Workspace, go to **Plugins -> Create Plugin -> Import OpenAPI (URL or JSON)**.
2. Import `https://<your-self-hosted-domain>/openapi.json` (or upload the local JSON file if `/openapi.json` is not exposed publicly) and confirm `servers[0].url` matches your self-hosted origin.
3. Configure **Service / Header** auth (`X-API-Key: <YOUR_DEDICATED_COZE_API_KEY>`) and verify `verifySafeHookSpec` with `{"mode":"loopback-demo"}` (confirms loopback self-test passes on hosts allowing local loopback sockets).

### Option 3: ChatGPT Custom GPT Actions
1. Edit your Custom GPT -> **Configure** -> **Actions** -> **Create new action**.
2. Click **Import from URL** and enter `https://<your-self-hosted-domain>/openapi.json` (or paste the downloaded JSON schema directly if `/openapi.json` is blocked on your proxy).
3. Confirm `servers[0].url` matches your self-hosted origin.
4. Click **Authentication**, select **API Key**, set **Auth Type** to **Custom**, enter **Custom Header Name**: `X-API-Key`, and paste `<YOUR_DEDICATED_GPT_API_KEY>` into **API Key**, then test `auditBenchguard` or `auditCouncil`.

---

## Using the Live Public x402 Gateway (`https://phrhub-x402-gateway.onrender.com`)

The public Render gateway (`https://phrhub-x402-gateway.onrender.com/openapi.json`) is live for schema inspection and **permissionless Base Mainnet USDC x402** calls (`$0.02–$0.05/call`), **not** static `X-API-Key` calls. To invoke it from Dify, Coze, or ChatGPT Actions, place an x402-capable middleware/proxy (for example built on the generic Node.js x402 client [`agentkit-elizaos-x402.mjs`](./agentkit-elizaos-x402.mjs) + `@x402/fetch@2.35.0` + `@x402/evm@2.35.0`) between your bot platform and `https://phrhub-x402-gateway.onrender.com`.

---

## Commercial Source Kits & Support

- **One-Time Buyout Commercial Source Kits (Payhip)**: https://payhip.com/PHRHUBTools
- **All-Access Self-Hosted Source Suite (Whop — downloadable DIY kits, not a hosted API key; verify active subscription pricing on the live storefront)**: https://whop.com/featherlight-flow/products/
- **Hosted Pay-Per-Call MCP (Base Mainnet USDC x402 on MCPize)**: https://mcpize.com/mcp/phrhub-devsec-eval-mcp
- **Direct Engineering Support**: `haideng649@gmail.com`
