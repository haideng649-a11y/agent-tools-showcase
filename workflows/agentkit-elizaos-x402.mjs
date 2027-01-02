/**
 * PHR-HUB Generic Node.js x402 v2 + v1 Discovery & Policy-Guarded Client (Base Mainnet USDC, <= $0.05/call)
 *
 * Compatible with custom tool wrappers in Coinbase AgentKit, ElizaOS, or any Node.js 20.3+ agent
 * runtime. This file does NOT bundle Coinbase AgentKit or ElizaOS runtime/plugin code; it provides
 * a standalone x402 v2 (`PAYMENT-REQUIRED` / `PAYMENT-SIGNATURE` / `PAYMENT-RESPONSE` on
 * `eip155:8453`) + v1 (`X-Payment-Required` / `X-PAYMENT` / `X-PAYMENT-RESPONSE` on `base`) client
 * and a policy + receipt verifier tested offline with `@x402/fetch@2.35.0`, `@x402/evm@2.35.0`,
 * and `viem@2.58.19`.
 *
 * Immutable payment policy invariants (cannot be loosened by caller options):
 *   - Asset pinned strictly to Base Mainnet USDC (`0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913`).
 *   - Recipient (`payTo`) pinned strictly to `0x53F39a4C73c419c53b302904C21811B2c7c5Ba89`.
 *   - EIP-712 USDC domain pinned strictly to `extra.name === "USD Coin"` and `extra.version === "2"`.
 *   - Hard maximum payment cap of 50,000 atomic USDC ($0.05) — callers may only pass a LOWER cap.
 *   - Hard maximum authorization timeout ceiling of 300 seconds — callers may only pass a LOWER cap.
 *   - Strict scalar type checks (arrays/objects/booleans rejected; zero `String(...)` coercion on wire fields).
 *   - Strict protocol-version consistency between challenge header, `challenge.x402Version`, and network.
 *   - Exact resource URL binding (`challenge.resource.url` / `accept.resource`) to the requested endpoint.
 *   - HTTP redirects rejected (`redirect: "error"`), bounded `AbortSignal.timeout(...)` (default 30s, max 120s),
 *     and bounded response body reader (default 2 MiB) on both discovery and paid calls.
 *   - Post-payment failures, body-read/JSON failures, missing/malformed settlement headers, or unconfirmed
 *     settlement receipts throw `X402PostPaymentReconciliationError` (`paymentSubmitted: true`,
 *     `retrySafe: false`) via `verifyPaidX402Response` (used by BOTH `callWithX402` and the `@x402/fetch`
 *     reference integration snippet).
 *   - Settlement receipt verification enforces `success === true`, exact 32-byte EVM tx hash
 *     (`/^0x[0-9a-fA-F]{64}$/`), exact `network` match, and valid `payer` address when present.
 *     Note on standard x402 `SettleResponse`: Coinbase `@x402/core` `SettleResponse` defines
 *     `{ success, transaction, network, payer?, amount? }` without `payTo`/`asset` because EIP-3009
 *     `TransferWithAuthorization` cryptographically binds `asset`, `payTo`, and `amount` inside the
 *     client's signed authorization before submission. Whenever `amount`, `payTo`, or `asset` appear
 *     in a receipt they are verified strictly; set `options.requireExtendedReceiptFields: true` if
 *     talking to a custom facilitator that guarantees all three fields on wire.
 *
 * Configurable origin allowlist (explicit caller opt-in):
 *   - Defaults to pinned `DEFAULT_GATEWAY_ORIGIN` (`https://phrhub-x402-gateway.onrender.com`).
 *   - Callers may opt into additional strict `https://` origins via `options.trustedOrigins`.
 *   - Plaintext `http://localhost` / `http://127.0.0.1` is REJECTED unless the caller explicitly sets
 *     `options.allowInsecureLocalhostForTesting: true` AND includes that local origin in `trustedOrigins`.
 *
 * Strictly Non-Paying CLI Dry-Run (exits 0 on valid verified HTTP 402 challenge; never pays):
 *   node workflows/agentkit-elizaos-x402.mjs
 */

import { pathToFileURL } from "node:url";

export const DEFAULT_GATEWAY_ORIGIN = "https://phrhub-x402-gateway.onrender.com";
export const EXPECTED_BASE_USDC = "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913".toLowerCase();
export const EXPECTED_PAYTO = "0x53F39a4C73c419c53b302904C21811B2c7c5Ba89".toLowerCase();
export const EXPECTED_USDC_DOMAIN_NAME = "USD Coin";
export const EXPECTED_USDC_DOMAIN_VERSION = "2";
export const HARD_MAX_AUTO_PAY_ATOMIC_USDC = 50_000n; // Immutable ceiling: $0.05
export const HARD_MAX_TIMEOUT_SECONDS = 300; // Immutable ceiling: 5 minutes
export const DEFAULT_FETCH_TIMEOUT_MS = 30_000;
export const HARD_MAX_FETCH_TIMEOUT_MS = 120_000;
export const DEFAULT_MAX_RESPONSE_BYTES = 2 * 1024 * 1024; // 2 MiB
export const HARD_MAX_RESPONSE_BYTES = 6 * 1024 * 1024; // 6 MiB

const TX_HASH_RE = /^0x[0-9a-fA-F]{64}$/;
const EVM_ADDRESS_RE = /^0x[0-9a-fA-F]{40}$/;

export class X402PostPaymentReconciliationError extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = "X402PostPaymentReconciliationError";
    this.paymentSubmitted = true;
    this.retrySafe = false;
    this.reconciliationRequired = true;
    this.reason = details.reason || "POST_PAYMENT_RECONCILIATION_REQUIRED";
    this.status = details.status ?? null;
    this.url = details.url ?? null;
    this.x402Version = details.x402Version ?? null;
    this.expectedNetwork = details.expectedNetwork ?? null;
    this.expectedAmountAtomic = details.expectedAmountAtomic ?? null;
    this.expectedPayTo = details.expectedPayTo ?? null;
    this.paymentResponse = details.paymentResponse ?? null;
    this.reconciliationKey = details.reconciliationKey ?? null;
    this.data = details.data ?? null;
    this.rawTextSnippet = details.rawTextSnippet ?? "";
  }
}

function isLocalLoopbackHost(hostname) {
  return hostname === "127.0.0.1" || hostname === "localhost";
}

function resolveFetchTimeoutMs(rawTimeoutMs) {
  if (rawTimeoutMs === undefined) return DEFAULT_FETCH_TIMEOUT_MS;
  if (
    typeof rawTimeoutMs !== "number" ||
    !Number.isInteger(rawTimeoutMs) ||
    rawTimeoutMs < 100 ||
    rawTimeoutMs > HARD_MAX_FETCH_TIMEOUT_MS
  ) {
    throw new Error(
      `Invalid timeoutMs ${rawTimeoutMs}: must be an integer in [100, ${HARD_MAX_FETCH_TIMEOUT_MS}]`
    );
  }
  return rawTimeoutMs;
}

function resolveMaxResponseBytes(rawMaxBytes) {
  if (rawMaxBytes === undefined) return DEFAULT_MAX_RESPONSE_BYTES;
  if (
    typeof rawMaxBytes !== "number" ||
    !Number.isInteger(rawMaxBytes) ||
    rawMaxBytes < 1024 ||
    rawMaxBytes > HARD_MAX_RESPONSE_BYTES
  ) {
    throw new Error(
      `Invalid maxResponseBytes ${rawMaxBytes}: must be an integer in [1024, ${HARD_MAX_RESPONSE_BYTES}]`
    );
  }
  return rawMaxBytes;
}

function requireStrictString(rawValue, label) {
  if (typeof rawValue !== "string" || !rawValue.trim()) {
    throw new Error(`Refusing non-string or empty ${label}.`);
  }
  return rawValue.trim();
}

async function readTextWithLimit(resp, maxBytes) {
  const contentLengthHeader = resp.headers?.get?.("content-length");
  if (contentLengthHeader !== null && contentLengthHeader !== undefined) {
    const trimmedLen = String(contentLengthHeader).trim();
    if (/^[0-9]+$/.test(trimmedLen) && Number(trimmedLen) > maxBytes) {
      throw new Error(`Response Content-Length (${trimmedLen} bytes) exceeds ${maxBytes}-byte limit.`);
    }
  }
  if (resp.body && typeof resp.body.getReader === "function") {
    const reader = resp.body.getReader();
    const chunks = [];
    let total = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const buf = value instanceof Uint8Array ? value : Buffer.from(value);
        total += buf.byteLength;
        if (total > maxBytes) {
          await reader.cancel().catch(() => {});
          throw new Error(`Response body exceeded ${maxBytes}-byte limit.`);
        }
        chunks.push(buf);
      }
    } finally {
      reader.releaseLock();
    }
    return Buffer.concat(chunks, total).toString("utf8");
  }
  const text = await resp.text();
  if (Buffer.byteLength(text, "utf8") > maxBytes) {
    throw new Error(`Response body exceeded ${maxBytes}-byte limit.`);
  }
  return text;
}

function parseValidatedOrigin(rawOrigin, label, allowInsecureLocalhostForTesting = false) {
  if (typeof rawOrigin !== "string" || !rawOrigin.trim()) {
    throw new Error(`Invalid ${label}: must be a non-empty URL string.`);
  }
  const candidate = rawOrigin.trim().replace(/\/+$/, "");
  let parsed;
  try {
    parsed = new URL(candidate);
  } catch {
    throw new Error(`Invalid ${label}: ${candidate}`);
  }
  if (parsed.username || parsed.password) {
    throw new Error(`Refusing ${label} with embedded credentials.`);
  }
  if (parsed.search || parsed.hash) {
    throw new Error(`Refusing ${label} with query string or fragment.`);
  }
  if (parsed.pathname && parsed.pathname !== "/") {
    throw new Error(`Refusing ${label} with non-root path (${parsed.pathname}); supply origin only.`);
  }
  if (parsed.hostname.endsWith(".")) {
    throw new Error(`Refusing ${label} with trailing FQDN dot (${parsed.hostname}).`);
  }
  const allowLocalHttp =
    allowInsecureLocalhostForTesting === true &&
    parsed.protocol === "http:" &&
    isLocalLoopbackHost(parsed.hostname);
  if (parsed.protocol !== "https:" && !allowLocalHttp) {
    throw new Error(`Refusing non-HTTPS ${label}: ${parsed.origin}`);
  }
  return parsed.origin;
}

function resolveTrustedGatewayOrigin(
  rawGateway,
  allowedOrigins = [DEFAULT_GATEWAY_ORIGIN],
  allowInsecureLocalhostForTesting = false
) {
  const candidateOrigin = parseValidatedOrigin(
    rawGateway || DEFAULT_GATEWAY_ORIGIN,
    "PHRHUB_GATEWAY_URL",
    allowInsecureLocalhostForTesting
  );
  const normalizedAllowlist = new Set(
    allowedOrigins.map((o) =>
      parseValidatedOrigin(o, "trustedOrigins entry", allowInsecureLocalhostForTesting)
    )
  );
  if (!normalizedAllowlist.has(candidateOrigin)) {
    throw new Error(
      `Refusing untrusted gateway origin ${candidateOrigin} (allowed: ${[...normalizedAllowlist].join(", ")})`
    );
  }
  return candidateOrigin;
}

function parsePositiveAtomicBigInt(rawValue, label) {
  let val;
  if (typeof rawValue === "bigint") {
    val = rawValue;
  } else if (typeof rawValue === "number") {
    if (!Number.isSafeInteger(rawValue)) {
      throw new Error(`Refusing non-safe-integer ${label}: ${rawValue}`);
    }
    val = BigInt(rawValue);
  } else if (typeof rawValue === "string") {
    const str = rawValue.trim();
    if (!/^[0-9]+$/.test(str)) {
      throw new Error(`Refusing non-integer ${label}: ${rawValue}`);
    }
    val = BigInt(str);
  } else {
    throw new Error(`Refusing unsupported type for ${label}: ${typeof rawValue}`);
  }
  if (val <= 0n) {
    throw new Error(`Refusing non-positive ${label}: ${val}`);
  }
  return val;
}

function normalizeHttpUrl(rawUrl, label, allowInsecureLocalhostForTesting = false) {
  if (typeof rawUrl !== "string" || !rawUrl.trim()) {
    throw new Error(`Missing ${label}`);
  }
  let parsed;
  try {
    parsed = new URL(rawUrl.trim());
  } catch {
    throw new Error(`Invalid ${label}: ${rawUrl}`);
  }
  if (parsed.username || parsed.password) {
    throw new Error(`Refusing ${label} with embedded credentials.`);
  }
  if (parsed.hostname.endsWith(".")) {
    throw new Error(`Refusing ${label} with trailing FQDN dot (${parsed.hostname}).`);
  }
  const allowLocalHttp =
    allowInsecureLocalhostForTesting === true &&
    parsed.protocol === "http:" &&
    isLocalLoopbackHost(parsed.hostname);
  if (parsed.protocol !== "https:" && !allowLocalHttp) {
    throw new Error(`Refusing non-HTTPS ${label}: ${parsed.href}`);
  }
  return parsed;
}

function parseChallengeResponse(probe, jsonBodyFallback) {
  const v2Hdr = probe.headers.get("payment-required");
  if (v2Hdr) {
    const parsed = JSON.parse(Buffer.from(v2Hdr, "base64").toString("utf8"));
    return { source: "PAYMENT-REQUIRED", expectedHeaderVersion: 2, challenge: parsed };
  }
  const v1Hdr = probe.headers.get("x-payment-required");
  if (v1Hdr) {
    const parsed = JSON.parse(Buffer.from(v1Hdr, "base64").toString("utf8"));
    return { source: "X-Payment-Required", expectedHeaderVersion: 1, challenge: parsed };
  }
  return { source: "body", expectedHeaderVersion: null, challenge: jsonBodyFallback };
}

/**
 * Validate an x402 payment requirement against IMMUTABLE pinned asset, recipient,
 * EIP-712 USDC domain, maxTimeoutSeconds ceiling, resource binding, protocol-version
 * consistency, strict scalar types, and <= $0.05 hard spend ceiling.
 */
export function validateX402Requirement(accept, x402Version, options = {}) {
  const allowInsecureLocalhost = options.allowInsecureLocalhostForTesting === true;
  let requestedCap = HARD_MAX_AUTO_PAY_ATOMIC_USDC;
  if (options.maxAtomic !== undefined) {
    requestedCap = parsePositiveAtomicBigInt(options.maxAtomic, "options.maxAtomic");
  }
  if (requestedCap <= 0n || requestedCap > HARD_MAX_AUTO_PAY_ATOMIC_USDC) {
    throw new Error(
      `Invalid maxAtomic cap ${requestedCap}: must be in [1, ${HARD_MAX_AUTO_PAY_ATOMIC_USDC}]`
    );
  }
  const effectiveCap = requestedCap;

  const effectiveMaxTimeout =
    options.maxTimeoutSeconds !== undefined ? options.maxTimeoutSeconds : HARD_MAX_TIMEOUT_SECONDS;
  if (
    typeof effectiveMaxTimeout !== "number" ||
    !Number.isInteger(effectiveMaxTimeout) ||
    effectiveMaxTimeout < 1 ||
    effectiveMaxTimeout > HARD_MAX_TIMEOUT_SECONDS
  ) {
    throw new Error(
      `Invalid maxTimeoutSeconds cap ${effectiveMaxTimeout}: must be integer in [1, ${HARD_MAX_TIMEOUT_SECONDS}]`
    );
  }

  if (!accept || typeof accept !== "object" || Array.isArray(accept)) {
    throw new Error("Missing x402 accept entry.");
  }
  if (typeof accept.scheme !== "string" || accept.scheme !== "exact") {
    throw new Error(`Refusing unsupported x402 scheme: ${JSON.stringify(accept.scheme)}`);
  }
  if (typeof accept.network !== "string") {
    throw new Error("Refusing non-string x402 network.");
  }
  if (x402Version === 2) {
    if (accept.network !== "eip155:8453") {
      throw new Error(`Refusing non-Base v2 network: ${accept.network}`);
    }
  } else if (x402Version === 1) {
    if (accept.network !== "base") {
      throw new Error(`Refusing non-Base v1 network: ${accept.network}`);
    }
  } else {
    throw new Error(`Unsupported x402Version: ${x402Version}`);
  }

  const assetStr = requireStrictString(accept.asset, "accept.asset");
  if (assetStr.toLowerCase() !== EXPECTED_BASE_USDC) {
    throw new Error(`Refusing unpinned USDC asset contract: ${assetStr}`);
  }
  const payToStr = requireStrictString(accept.payTo, "accept.payTo");
  if (payToStr.toLowerCase() !== EXPECTED_PAYTO) {
    throw new Error(`Refusing unpinned payTo recipient: ${payToStr}`);
  }

  const maxTimeout = accept.maxTimeoutSeconds;
  if (
    typeof maxTimeout !== "number" ||
    !Number.isInteger(maxTimeout) ||
    maxTimeout < 1 ||
    maxTimeout > effectiveMaxTimeout
  ) {
    throw new Error(
      `Refusing accept.maxTimeoutSeconds ${maxTimeout}: must be integer in [1, ${effectiveMaxTimeout}]`
    );
  }

  if (!accept.extra || typeof accept.extra !== "object" || Array.isArray(accept.extra)) {
    throw new Error("Refusing x402 requirement missing EIP-712 domain metadata (`accept.extra`).");
  }
  if (
    accept.extra.name !== EXPECTED_USDC_DOMAIN_NAME ||
    accept.extra.version !== EXPECTED_USDC_DOMAIN_VERSION
  ) {
    throw new Error(
      `Refusing unexpected EIP-712 USDC domain extra=${JSON.stringify(accept.extra)} ` +
        `(expected name=${EXPECTED_USDC_DOMAIN_NAME}, version=${EXPECTED_USDC_DOMAIN_VERSION})`
    );
  }

  const amountField = x402Version === 2 ? "amount" : "maxAmountRequired";
  const amountAtomic = parsePositiveAtomicBigInt(
    accept[amountField],
    `x402 v${x402Version} ${amountField}`
  );
  if (amountAtomic > effectiveCap) {
    throw new Error(`Refusing amount ${amountAtomic} > cap ${effectiveCap} atomic USDC`);
  }

  // Bind challenge/accept resource URL strictly to the requested endpoint (and allowed origins)
  const rawChallengeResource =
    typeof options.challengeResource === "string"
      ? options.challengeResource
      : options.challengeResource &&
        typeof options.challengeResource === "object" &&
        !Array.isArray(options.challengeResource)
      ? options.challengeResource.url
      : undefined;
  const rawAcceptResource = accept.resource;

  const declaredResources = [];
  if (rawChallengeResource !== undefined) {
    declaredResources.push(
      normalizeHttpUrl(rawChallengeResource, "challenge.resource.url", allowInsecureLocalhost)
    );
  }
  if (rawAcceptResource !== undefined) {
    declaredResources.push(
      normalizeHttpUrl(rawAcceptResource, "accept.resource", allowInsecureLocalhost)
    );
  }
  if (declaredResources.length === 0) {
    throw new Error(
      `Refusing x402 v${x402Version} requirement without resource URL binding (missing challenge.resource.url / accept.resource).`
    );
  }
  if (declaredResources.length === 2 && declaredResources[0].href !== declaredResources[1].href) {
    throw new Error(
      `Refusing mismatched resource URLs: challenge.resource.url=${declaredResources[0].href} vs accept.resource=${declaredResources[1].href}`
    );
  }
  const boundResource = declaredResources[0];

  const allowedOrigins = Array.isArray(options.trustedOrigins)
    ? options.trustedOrigins
    : [DEFAULT_GATEWAY_ORIGIN];
  const normalizedAllowlist = new Set(
    allowedOrigins.map((o) =>
      parseValidatedOrigin(o, "trustedOrigins entry", allowInsecureLocalhost)
    )
  );
  if (!normalizedAllowlist.has(boundResource.origin)) {
    throw new Error(
      `Refusing resource URL origin ${boundResource.origin} outside trustedOrigins (${[...normalizedAllowlist].join(", ")})`
    );
  }

  if (options.expectedResourceUrl !== undefined) {
    const expectedUrl = normalizeHttpUrl(
      options.expectedResourceUrl,
      "expectedResourceUrl",
      allowInsecureLocalhost
    );
    if (boundResource.href !== expectedUrl.href) {
      throw new Error(
        `Refusing resource URL mismatch: challenge declared ${boundResource.href}, requested ${expectedUrl.href}`
      );
    }
  }

  return {
    x402Version,
    network: accept.network,
    asset: assetStr,
    payTo: payToStr,
    maxTimeoutSeconds: maxTimeout,
    domain: { name: accept.extra.name, version: accept.extra.version },
    resourceUrl: boundResource.href,
    amountAtomic,
    amountUsd: Number(amountAtomic) / 1_000_000,
    accept,
  };
}

/**
 * Strictly READ-ONLY x402 challenge discovery. Never signs or submits any payment.
 */
export async function discoverX402Challenge(path, payload, options = {}) {
  const allowInsecureLocalhost = options.allowInsecureLocalhostForTesting === true;
  const timeoutMs = resolveFetchTimeoutMs(options.timeoutMs);
  const maxResponseBytes = resolveMaxResponseBytes(options.maxResponseBytes);
  const allowedOrigins = Array.isArray(options.trustedOrigins)
    ? options.trustedOrigins
    : [DEFAULT_GATEWAY_ORIGIN];
  const origin = resolveTrustedGatewayOrigin(
    options.gatewayUrl || process.env.PHRHUB_GATEWAY_URL,
    allowedOrigins,
    allowInsecureLocalhost
  );
  if (typeof path !== "string" || !path.startsWith("/") || path.startsWith("//")) {
    throw new Error(`Endpoint path must be a single-leading-slash relative path: ${JSON.stringify(path)}`);
  }
  const url = `${origin}${path}`;
  const body = JSON.stringify(payload);

  const probe = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    redirect: "error",
    signal: AbortSignal.timeout(timeoutMs),
  });

  const probeText = await readTextWithLimit(probe, maxResponseBytes);
  if (probe.status !== 402) {
    throw new Error(`Expected HTTP 402 challenge, got HTTP ${probe.status}: ${probeText.slice(0, 400)}`);
  }

  let bodyJson = null;
  if (!probe.headers.get("payment-required") && !probe.headers.get("x-payment-required")) {
    bodyJson = JSON.parse(probeText);
  }
  const { source, expectedHeaderVersion, challenge } = parseChallengeResponse(probe, bodyJson);
  const declaredVersion = challenge?.x402Version;
  if (declaredVersion !== 1 && declaredVersion !== 2) {
    throw new Error(`Invalid or missing challenge.x402Version: ${declaredVersion}`);
  }
  if (expectedHeaderVersion !== null && declaredVersion !== expectedHeaderVersion) {
    throw new Error(
      `Protocol version mismatch: header ${source} implies v${expectedHeaderVersion}, body declares v${declaredVersion}`
    );
  }

  const accepts = Array.isArray(challenge?.accepts) ? challenge.accepts : [];
  const expectedNet = declaredVersion === 2 ? "eip155:8453" : "base";
  const matchingAccept = accepts.find((a) => a?.scheme === "exact" && a?.network === expectedNet);
  if (!matchingAccept) {
    throw new Error(
      `No matching Base Mainnet exact USDC option for x402 v${declaredVersion} (${expectedNet}) in challenge.`
    );
  }

  const validated = validateX402Requirement(matchingAccept, declaredVersion, {
    ...options,
    trustedOrigins: allowedOrigins,
    expectedResourceUrl: url,
    challengeResource: challenge?.resource,
  });
  return {
    url,
    challengeSource: source,
    ...validated,
  };
}

function validateSettlementReceipt(receipt, expectedContext, options = {}) {
  const requireExtended = options.requireExtendedReceiptFields === true;
  if (!receipt || typeof receipt !== "object" || Array.isArray(receipt)) {
    return "Settlement receipt header decoded to non-object JSON.";
  }
  if (receipt.success !== true) {
    return `Settlement receipt did not confirm success=true (got ${JSON.stringify(receipt.success)}).`;
  }
  if (typeof receipt.transaction !== "string" || !TX_HASH_RE.test(receipt.transaction.trim())) {
    return "Settlement receipt transaction must be a valid 32-byte 0x-prefixed hex hash (66 chars).";
  }
  if (typeof receipt.network !== "string" || receipt.network !== expectedContext.network) {
    return `Settlement receipt network mismatch: got ${JSON.stringify(receipt.network)}, expected ${expectedContext.network}.`;
  }
  if (receipt.payer !== undefined) {
    if (typeof receipt.payer !== "string" || !EVM_ADDRESS_RE.test(receipt.payer.trim())) {
      return `Invalid settlement receipt payer address: ${JSON.stringify(receipt.payer)}.`;
    }
  }
  if (receipt.amount !== undefined) {
    try {
      const settledAtomic = parsePositiveAtomicBigInt(receipt.amount, "receipt.amount");
      if (settledAtomic !== expectedContext.amountAtomic) {
        return `Settlement receipt amount mismatch: got ${settledAtomic}, expected ${expectedContext.amountAtomic}.`;
      }
    } catch (err) {
      return `Invalid settlement receipt amount: ${err.message}`;
    }
  } else if (requireExtended) {
    return "Settlement receipt missing required extended field `amount`.";
  }

  const receiptPayTo = receipt.payTo ?? receipt.extra?.payTo;
  if (receiptPayTo !== undefined) {
    if (typeof receiptPayTo !== "string" || receiptPayTo.trim().toLowerCase() !== EXPECTED_PAYTO) {
      return `Settlement receipt payTo mismatch: got ${JSON.stringify(receiptPayTo)}, expected ${EXPECTED_PAYTO}.`;
    }
  } else if (requireExtended) {
    return "Settlement receipt missing required extended field `payTo`.";
  }

  const receiptAsset = receipt.asset ?? receipt.extra?.asset;
  if (receiptAsset !== undefined) {
    if (typeof receiptAsset !== "string" || receiptAsset.trim().toLowerCase() !== EXPECTED_BASE_USDC) {
      return `Settlement receipt asset mismatch: got ${JSON.stringify(receiptAsset)}, expected ${EXPECTED_BASE_USDC}.`;
    }
  } else if (requireExtended) {
    return "Settlement receipt missing required extended field `asset`.";
  }

  return null;
}

/**
 * Verify a post-payment HTTP response + base64 `PAYMENT-RESPONSE` / `X-PAYMENT-RESPONSE` receipt.
 * Used by BOTH `callWithX402` and `@x402/fetch` integrations so any HTTP, body-read, JSON, or
 * settlement-receipt anomaly throws a non-retryable `X402PostPaymentReconciliationError`.
 */
export async function verifyPaidX402Response(paidResp, expectedContext, options = {}) {
  const maxResponseBytes = resolveMaxResponseBytes(options.maxResponseBytes);
  const validContext =
    expectedContext &&
    typeof expectedContext === "object" &&
    !Array.isArray(expectedContext) &&
    (expectedContext.x402Version === 1 || expectedContext.x402Version === 2) &&
    typeof expectedContext.network === "string" &&
    typeof expectedContext.amountAtomic === "bigint" &&
    typeof expectedContext.payTo === "string";
  if (!validContext) {
    throw new X402PostPaymentReconciliationError(
      "Missing or invalid expectedContext for paid x402 response verification; reconcile before any retry.",
      {
        reason: "INVALID_EXPECTED_CONTEXT",
        status: paidResp?.status ?? null,
        url: expectedContext?.url ?? expectedContext?.resourceUrl ?? null,
      }
    );
  }
  const baseDetails = {
    url: expectedContext.url || expectedContext.resourceUrl || null,
    x402Version: expectedContext.x402Version,
    expectedNetwork: expectedContext.network,
    expectedAmountAtomic: expectedContext.amountAtomic.toString(),
    expectedPayTo: expectedContext.payTo,
  };

  let rawText;
  try {
    rawText = await readTextWithLimit(paidResp, maxResponseBytes);
  } catch (err) {
    throw new X402PostPaymentReconciliationError(
      `Body read failure after signed x402 payment submission (HTTP ${paidResp.status}); DO NOT auto-retry without reconciling on-chain settlement: ${err.message}`,
      { ...baseDetails, reason: "BODY_READ_ERROR_AFTER_PAYMENT", status: paidResp.status }
    );
  }

  const rawTextSnippet = rawText.slice(0, 400);
  let bodyJson = null;
  let bodyParseError = null;
  try {
    bodyJson = JSON.parse(rawText);
  } catch (err) {
    bodyParseError = err;
  }

  const rawReceipt =
    expectedContext.x402Version === 2
      ? paidResp.headers.get("payment-response") || paidResp.headers.get("x-payment-response")
      : paidResp.headers.get("x-payment-response") || paidResp.headers.get("payment-response");
  let parsedReceipt = null;
  let receiptParseError = null;
  if (rawReceipt) {
    try {
      parsedReceipt = JSON.parse(Buffer.from(rawReceipt, "base64").toString("utf8"));
    } catch (err) {
      receiptParseError = err;
    }
  }

  const reconciliationKey =
    (bodyJson && typeof bodyJson === "object" && bodyJson.error && bodyJson.error.reconciliationKey) ||
    paidResp.headers.get("x-reconciliation-key") ||
    null;

  if (!paidResp.ok) {
    throw new X402PostPaymentReconciliationError(
      `Paid call returned HTTP ${paidResp.status} after payment submission; reconcile before any retry.`,
      {
        ...baseDetails,
        reason: "HTTP_ERROR_AFTER_PAYMENT",
        status: paidResp.status,
        paymentResponse: parsedReceipt,
        reconciliationKey,
        data: bodyJson,
        rawTextSnippet,
      }
    );
  }

  if (bodyParseError !== null || bodyJson === null || typeof bodyJson !== "object") {
    throw new X402PostPaymentReconciliationError(
      `Paid call returned HTTP ${paidResp.status} with non-JSON/invalid body after payment submission; reconcile before any retry.`,
      {
        ...baseDetails,
        reason: "INVALID_JSON_BODY_AFTER_PAYMENT",
        status: paidResp.status,
        paymentResponse: parsedReceipt,
        reconciliationKey,
        rawTextSnippet,
      }
    );
  }

  if (!rawReceipt) {
    throw new X402PostPaymentReconciliationError(
      `Paid call returned HTTP ${paidResp.status} without PAYMENT-RESPONSE / X-PAYMENT-RESPONSE settlement receipt; reconcile before any retry.`,
      {
        ...baseDetails,
        reason: "MISSING_PAYMENT_RECEIPT",
        status: paidResp.status,
        reconciliationKey,
        data: bodyJson,
        rawTextSnippet,
      }
    );
  }

  if (receiptParseError !== null) {
    throw new X402PostPaymentReconciliationError(
      `Paid call returned malformed base64/JSON settlement receipt header; reconcile before any retry.`,
      {
        ...baseDetails,
        reason: "INVALID_PAYMENT_RECEIPT",
        status: paidResp.status,
        reconciliationKey,
        data: bodyJson,
        rawTextSnippet,
      }
    );
  }

  const receiptError = validateSettlementReceipt(parsedReceipt, expectedContext, options);
  if (receiptError) {
    throw new X402PostPaymentReconciliationError(
      `Paid call settlement receipt failed verification (${receiptError}); reconcile before any retry.`,
      {
        ...baseDetails,
        reason: "RECEIPT_MISMATCH_OR_UNCONFIRMED",
        status: paidResp.status,
        paymentResponse: parsedReceipt,
        reconciliationKey,
        data: bodyJson,
        rawTextSnippet,
      }
    );
  }

  return {
    status: paidResp.status,
    x402Version: expectedContext.x402Version,
    paymentSubmitted: true,
    paymentResponse: parsedReceipt,
    data: bodyJson,
  };
}

/**
 * Execute a paid x402 call using an explicit caller-supplied cryptographic signer callback.
 * Once a signed payment header is transmitted, ANY post-payment transport, timeout, body-read,
 * HTTP, JSON, or settlement-receipt error throws `X402PostPaymentReconciliationError`
 * (`paymentSubmitted: true`, `retrySafe: false`) so callers never blindly retry and double-pay.
 */
export async function callWithX402(path, payload, signPaymentHeader, options = {}) {
  if (typeof signPaymentHeader !== "function") {
    throw new Error("A real cryptographic signPaymentHeader(verifiedReq) callback is required.");
  }
  const timeoutMs = resolveFetchTimeoutMs(options.timeoutMs);
  const discovered = await discoverX402Challenge(path, payload, options);
  const paymentHeader = await signPaymentHeader(discovered);
  if (typeof paymentHeader !== "string" || !paymentHeader.trim()) {
    throw new Error("signPaymentHeader returned an empty payment header.");
  }

  const paymentHeaderName = discovered.x402Version === 2 ? "PAYMENT-SIGNATURE" : "X-PAYMENT";
  const baseDetails = {
    url: discovered.url,
    x402Version: discovered.x402Version,
    expectedNetwork: discovered.network,
    expectedAmountAtomic: discovered.amountAtomic.toString(),
    expectedPayTo: discovered.payTo,
  };

  let paidResp;
  try {
    paidResp = await fetch(discovered.url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        [paymentHeaderName]: paymentHeader.trim(),
      },
      body: JSON.stringify(payload),
      redirect: "error",
      signal: AbortSignal.timeout(timeoutMs),
    });
  } catch (err) {
    throw new X402PostPaymentReconciliationError(
      `Transport/timeout/redirect failure after signed x402 payment submission; DO NOT auto-retry without reconciling on-chain settlement: ${err.message}`,
      { ...baseDetails, reason: "TRANSPORT_ERROR_AFTER_PAYMENT" }
    );
  }

  return verifyPaidX402Response(paidResp, discovered, options);
}

/**
 * Create an origin-locked, redirect-refusing, timeout-bounded fetch wrapper safe for string, URL,
 * or Request inputs. Strict HTTPS only by default; pass `{ allowInsecureLocalhostForTesting: true }`
 * for local loopback tests.
 */
export function createOriginLockedFetch(
  allowedOrigin = DEFAULT_GATEWAY_ORIGIN,
  baseFetch = fetch,
  options = {}
) {
  const allowInsecureLocalhost = options.allowInsecureLocalhostForTesting === true;
  const timeoutMs = resolveFetchTimeoutMs(options.timeoutMs);
  const pinnedOrigin = resolveTrustedGatewayOrigin(
    allowedOrigin,
    [allowedOrigin],
    allowInsecureLocalhost
  );
  return (input, init = {}) => {
    const rawUrl =
      input instanceof Request ? input.url : input instanceof URL ? input.href : String(input);
    const parsed = new URL(rawUrl);
    if (parsed.origin !== pinnedOrigin) {
      throw new Error(`Refusing untrusted fetch origin ${parsed.origin} (pinned: ${pinnedOrigin})`);
    }
    const signals = [AbortSignal.timeout(timeoutMs)];
    if (input instanceof Request && input.signal) {
      signals.push(input.signal);
    }
    if (init && init.signal) {
      signals.push(init.signal);
    }
    const signal = signals.length === 1 ? signals[0] : AbortSignal.any(signals);
    return baseFetch(input, { ...init, redirect: "error", signal });
  };
}

/**
 * Policy callback for `@x402/core` `client.onBeforePaymentCreation(...)`:
 * reads `paymentRequired.x402Version` and `paymentRequired.resource`, enforcing immutable Base USDC
 * asset, pinned recipient `payTo`, EIP-712 USDC domain, maxTimeoutSeconds <= 300s, resource URL
 * origin/exact binding, strict scalar types, and <= $0.05 cap on every live payment attempt.
 */
export async function enforceX402PaymentPolicy(context, options = {}) {
  const version = context?.paymentRequired?.x402Version;
  return validateX402Requirement(context?.selectedRequirements, version, {
    ...options,
    challengeResource: context?.paymentRequired?.resource,
  });
}

/**
 * Reference `@x402/fetch` + `@x402/evm` integration verified offline (mock signer) against pinned packages:
 *   `npm install --save-exact @x402/fetch@2.35.0 @x402/evm@2.35.0 viem@2.58.19`
 * (Can be wrapped as a custom tool inside Coinbase AgentKit or ElizaOS; enforces BOTH pre-sign policy
 * via `enforceX402PaymentPolicy` AND post-payment settlement receipt + non-retryable reconciliation
 * error via `verifyPaidX402Response` & `X402PostPaymentReconciliationError`):
 *
 *   import { wrapFetchWithPayment, x402Client } from "@x402/fetch";
 *   import { registerExactEvmScheme } from "@x402/evm/exact/client";
 *   import { privateKeyToAccount } from "viem/accounts";
 *   import {
 *     DEFAULT_GATEWAY_ORIGIN,
 *     X402PostPaymentReconciliationError,
 *     createOriginLockedFetch,
 *     enforceX402PaymentPolicy,
 *     verifyPaidX402Response,
 *   } from "./agentkit-elizaos-x402.mjs";
 *
 *   const signer = privateKeyToAccount(process.env.EVM_PRIVATE_KEY);
 *   const client = new x402Client();
 *   registerExactEvmScheme(client, { signer });
 *   const endpointUrl = `${DEFAULT_GATEWAY_ORIGIN}/v1/unitecon/audit`;
 *   let approvedReq = null;
 *   client.onBeforePaymentCreation(async (ctx) => {
 *     approvedReq = await enforceX402PaymentPolicy(ctx, { expectedResourceUrl: endpointUrl });
 *   });
 *   const paidFetch = wrapFetchWithPayment(createOriginLockedFetch(DEFAULT_GATEWAY_ORIGIN), client);
 *   let res;
 *   try {
 *     res = await paidFetch(endpointUrl, {
 *       method: "POST",
 *       headers: { "Content-Type": "application/json" },
 *       body: JSON.stringify({ mode: "demo" }),
 *     });
 *   } catch (err) {
 *     if (approvedReq) {
 *       throw new X402PostPaymentReconciliationError(
 *         `Paid @x402/fetch request failed after signing; reconcile before retry: ${err.message}`,
 *         {
 *           reason: "TRANSPORT_ERROR_AFTER_PAYMENT",
 *           url: endpointUrl,
 *           x402Version: approvedReq.x402Version,
 *           expectedNetwork: approvedReq.network,
 *           expectedAmountAtomic: approvedReq.amountAtomic.toString(),
 *           expectedPayTo: approvedReq.payTo,
 *         }
 *       );
 *     }
 *     throw err;
 *   }
 *   if (!approvedReq) {
 *     // Server responded without an HTTP 402 challenge (no payment was signed or submitted)
 *     if (!res.ok) throw new Error(`Unpaid request failed with HTTP ${res.status}`);
 *     const unpaidData = await res.json();
 *   } else {
 *     const verified = await verifyPaidX402Response(res, { ...approvedReq, url: endpointUrl });
 *   }
 */

const isMainModule =
  Boolean(process.argv[1]) && import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMainModule) {
  discoverX402Challenge("/v1/unitecon/audit", { mode: "demo" })
    .then((res) => {
      console.log(
        JSON.stringify(
          {
            dryRun: true,
            paymentSubmitted: false,
            url: res.url,
            challengeSource: res.challengeSource,
            x402Version: res.x402Version,
            network: res.network,
            asset: res.asset,
            payTo: res.payTo,
            maxTimeoutSeconds: res.maxTimeoutSeconds,
            domain: res.domain,
            resourceUrl: res.resourceUrl,
            amountAtomic: res.amountAtomic.toString(),
            amountUsd: res.amountUsd,
            spendCapAtomic: HARD_MAX_AUTO_PAY_ATOMIC_USDC.toString(),
          },
          null,
          2
        )
      );
    })
    .catch((err) => {
      console.error("[x402-dry-run-error]", err.message);
      process.exitCode = 1;
    });
}
