/**
 * Gift code landing page: `https://lisovault.com/g/<code>`.
 *
 * Contract: liso-flutter `docs/superpowers/plans/2026-12-04-gift-codes.md` §9 and Appendix A.
 *
 * - Normalizes the code, asks the Liso Cloud preview route what it gives, and renders a small
 *   self-contained HTML page (no scripts, no analytics, no third-party requests).
 * - The code only ever goes to Liso's own API (`GIFT_API_BASE`) and to app.lisovault.com.
 *   `Referrer-Policy: no-referrer` keeps it out of the Referer when someone taps a store link.
 * - The phone apps never open this link (see scripts/gift-links.test.mjs).
 *
 * Kept free of imports and TypeScript-only runtime syntax so `node --test` can load it directly.
 */

export interface GiftEnv {
  GIFT_API_BASE?: string;
}

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export type GiftPlan = "pro" | "families" | "lifetime";

export type GiftPreview =
  | { kind: "valid"; plan: GiftPlan; months: number | null }
  | { kind: "invalid" }
  /** Gifts are off, or the preview could not be reached or understood. */
  | { kind: "unknown" };

export const DEFAULT_GIFT_API_BASE = "https://api.lisovault.com";
export const PREVIEW_TIMEOUT_MS = 3_000;
const REDEEM_BASE = "https://app.lisovault.com/redeem";
const SITE = "https://lisovault.com";
const FAMILIES_OTHERS = 5; // Families has 6 seats: the person plus 5 others.

const ALPHABET = /^[0-9ABCDEFGHJKMNPQRSTVWXYZ]{10}$/;

/**
 * Appendix A normalization. Returns `LISO-XXXXX-XXXXX`, or null when the input can't be a code.
 */
export function normalizeGiftCode(input: string | null | undefined): string | null {
  if (!input) return null;
  let raw = String(input).trim();
  if (raw.length > 512) return null;

  // 1. The last path segment of a link, or the `code` parameter of a /redeem?code= link.
  if (/^https?:\/\//i.test(raw) || raw.includes("/") || raw.includes("?")) {
    let url: URL | null = null;
    try {
      url = new URL(raw, SITE);
    } catch {
      url = null;
    }
    if (url) {
      const fromQuery = url.searchParams.get("code");
      if (fromQuery) {
        raw = fromQuery;
      } else {
        const segments = url.pathname.split("/").filter(Boolean);
        raw = segments.length ? segments[segments.length - 1] : "";
      }
    }
  }
  try {
    raw = decodeURIComponent(raw);
  } catch {
    // Keep the raw text; the filter below drops the stray % characters.
  }

  // 2. Upper-case and keep only 0-9A-Z. 3. Map look-alikes.
  let s = raw
    .toUpperCase()
    .replace(/[^0-9A-Z]/g, "")
    .replace(/O/g, "0")
    .replace(/[IL]/g, "1")
    .replace(/U/g, "V");

  // 4. Strip a leading LISO when 14 characters remain. Step 3 already turned "LISO" into
  //    "11S0" (L→1, I→1, O→0), so match the mapped form.
  if (s.length === 14 && s.startsWith("11S0")) s = s.slice(4);

  // 5. Exactly 10 alphabet characters.
  if (!ALPHABET.test(s)) return null;
  return `LISO-${s.slice(0, 5)}-${s.slice(5)}`;
}

export function redeemUrl(code: string): string {
  return `${REDEEM_BASE}?code=${encodeURIComponent(code)}`;
}

function apiBase(env: GiftEnv): string {
  const base = (env.GIFT_API_BASE || "").trim() || DEFAULT_GIFT_API_BASE;
  return base.replace(/\/+$/, "");
}

export async function fetchGiftPreview(
  code: string,
  env: GiftEnv,
  fetchImpl: FetchLike = fetch,
): Promise<GiftPreview> {
  const url = `${apiBase(env)}/cloud/v1/gifts/preview?code=${encodeURIComponent(code)}`;
  let res: Response;
  try {
    res = await fetchImpl(url, {
      method: "GET",
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(PREVIEW_TIMEOUT_MS),
    });
  } catch {
    return { kind: "unknown" };
  }

  let body: unknown = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  if (res.status === 200 && body && typeof body === "object") {
    const b = body as { valid?: unknown; plan?: unknown; months?: unknown };
    if (b.valid === false) return { kind: "invalid" };
    if (b.valid === true && (b.plan === "pro" || b.plan === "families" || b.plan === "lifetime")) {
      const months =
        typeof b.months === "number" && Number.isInteger(b.months) && b.months > 0 ? b.months : null;
      if (b.plan !== "lifetime" && months === null) return { kind: "unknown" };
      return { kind: "valid", plan: b.plan, months: b.plan === "lifetime" ? null : months };
    }
    return { kind: "unknown" };
  }

  // `gift_invalid` is a 404 too; treat it like `valid: false`. `gift_unavailable` (gifts off),
  // rate limits and server errors fall through to "unknown": the web app checks for itself.
  const reason = (body as { error?: { details?: { reason?: unknown } } } | null)?.error?.details
    ?.reason;
  if (res.status === 404 && reason === "gift_invalid") return { kind: "invalid" };
  return { kind: "unknown" };
}

function duration(months: number): string {
  if (months % 12 === 0) {
    const years = months / 12;
    return years === 1 ? "1 year" : `${years} years`;
  }
  return months === 1 ? "1 month" : `${months} months`;
}

export function giftHeadline(preview: GiftPreview): string {
  if (preview.kind === "invalid") return "This code isn't valid";
  if (preview.kind === "unknown") return "Someone sent you a Liso gift";
  if (preview.plan === "lifetime") return "Someone sent you Liso Lifetime";
  const d = duration(preview.months ?? 0);
  if (preview.plan === "families") {
    return `Someone sent you ${d} of Liso Families, for you and ${FAMILIES_OTHERS} others`;
  }
  return `Someone sent you ${d} of Liso Premium`;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

// Colors, buttons and font stack mirror styles/globals.css and tailwind.config.js.
export const GIFT_PAGE_CSS = `
:root{color-scheme:light dark;--bg:#F7F8F7;--fg:#141414;--muted:rgba(20,20,20,.68);--card:#fff;--line:rgba(0,0,0,.1);--accent:#00A465;--ring-offset:#F7F8F7}
@media (prefers-color-scheme:dark){:root{--bg:#141414;--fg:#F4F6F5;--muted:rgba(244,246,245,.68);--card:#1C1C1C;--line:rgba(255,255,255,.1);--accent:#02F297;--ring-offset:#141414}}
*{box-sizing:border-box}
html{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale}
body{margin:0;min-height:100vh;background:var(--bg);color:var(--fg);font-family:"SF Pro Display","SF Pro Text","Segoe UI",ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,sans-serif;line-height:1.5}
a{color:inherit}
header{max-width:44rem;margin:0 auto;padding:20px 16px;display:flex;align-items:center}
.brand{display:inline-flex;align-items:center;gap:10px;font-weight:700;font-size:18px;text-decoration:none}
.brand img{width:32px;height:32px;border-radius:8px}
main{max-width:44rem;margin:0 auto;padding:24px 16px 64px}
.card{background:var(--card);border:1px solid var(--line);border-radius:24px;padding:32px 24px;box-shadow:0 30px 80px -40px rgba(0,90,55,.45)}
.eyebrow{display:inline-block;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin:0 0 12px}
h1{font-size:clamp(26px,5vw,36px);line-height:1.15;letter-spacing:-.02em;margin:0 0 12px}
.code{font-family:"SF Mono",ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:15px;color:var(--muted);margin:0 0 24px;word-break:break-all}
p{margin:0 0 16px;color:var(--muted)}
.actions{display:flex;flex-wrap:wrap;gap:12px;margin:8px 0 20px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:999px;padding:12px 24px;font-size:14px;text-decoration:none;transition:opacity .15s,border-color .15s}
.btn:focus{outline:none}
.btn:focus-visible{box-shadow:0 0 0 2px var(--ring-offset),0 0 0 4px #02F297}
.btn-primary{font-weight:600;color:#0B1410;background-image:linear-gradient(135deg,#00AB69 0%,#00FFD5 100%)}
.btn-primary:hover{opacity:.9}
.btn-secondary{font-weight:500;border:1px solid var(--line);background:transparent;color:var(--fg)}
.btn-secondary:hover{border-color:var(--accent)}
h2{font-size:16px;margin:32px 0 12px}
.downloads{display:flex;flex-wrap:wrap;gap:10px;margin:0;padding:0;list-style:none}
footer{max-width:44rem;margin:0 auto;padding:0 16px 40px;font-size:13px;color:var(--muted)}
`;

let cssHashPromise: Promise<string> | null = null;
function cssHash(): Promise<string> {
  if (!cssHashPromise) {
    cssHashPromise = crypto.subtle
      .digest("SHA-256", new TextEncoder().encode(GIFT_PAGE_CSS))
      .then((buf) => {
        let bin = "";
        for (const b of new Uint8Array(buf)) bin += String.fromCharCode(b);
        return `'sha256-${btoa(bin)}'`;
      });
  }
  return cssHashPromise;
}

// Same targets as lib/siteConfig.js (SITE.webAppUrl, DOWNLOADS ios/android/macos).
const DOWNLOAD_LINKS = [
  { label: "App Store (iPhone, iPad, Mac)", href: "https://apps.apple.com/app/id1621225567" },
  { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.liso.app" },
  { label: "Web app", href: "https://app.lisovault.com" },
];

export function renderGiftPage(code: string | null, preview: GiftPreview): string {
  const headline = giftHeadline(preview);
  const title = preview.kind === "invalid" ? "Gift code not valid · Liso" : "A Liso gift for you · Liso";
  const showRedeem = code !== null && preview.kind !== "invalid";

  let body: string;
  if (!showRedeem) {
    body = `
      <p class="eyebrow">Liso gift code</p>
      <h1>${escapeHtml(headline)}</h1>
      <p>Check that the link or code was copied in full. Codes look like <strong>LISO-XXXXX-XXXXX</strong>. If someone sent it to you, ask them for a new one.</p>
      <div class="actions"><a class="btn btn-secondary" href="/">Go to lisovault.com</a></div>`;
  } else {
    const lead =
      preview.kind === "unknown"
        ? "<p>Open it in Liso to see what it gives you and add it to your account.</p>"
        : "";
    body = `
      <p class="eyebrow">Liso gift code</p>
      <h1>${escapeHtml(headline)}</h1>
      <p class="code">${escapeHtml(code)}</p>
      ${lead}
      <div class="actions"><a class="btn btn-primary" href="${escapeHtml(redeemUrl(code))}" rel="noreferrer">Redeem in Liso</a></div>
      <p>Already use Liso on your phone? Redeem here, and your phone shows Premium on its next sync.</p>
      <h2>New to Liso? Get the app</h2>
      <ul class="downloads">
        ${DOWNLOAD_LINKS.map(
          (l) =>
            `<li><a class="btn btn-secondary" href="${escapeHtml(l.href)}" rel="noreferrer noopener">${escapeHtml(l.label)}</a></li>`,
        ).join("\n        ")}
      </ul>`;
  }

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="referrer" content="no-referrer">
<title>${escapeHtml(title)}</title>
<link rel="icon" href="/favicon.ico">
<style>${GIFT_PAGE_CSS}</style>
</head>
<body>
<header><a class="brand" href="/"><img src="/images/liso-icon.png" alt="" width="32" height="32">Liso</a></header>
<main><div class="card">${body}
</div></main>
<footer>Liso is a zero-knowledge password manager and encrypted file vault. <a href="/privacy">Privacy</a></footer>
</body>
</html>
`;
}

/** Path → code text, or null when the path isn't under /g/. */
export function giftPathCode(pathname: string): string | null {
  const m = /^\/g\/(.*)$/.exec(pathname);
  if (!m) return null;
  const segments = m[1].split("/").filter(Boolean);
  return segments.length ? segments[segments.length - 1] : "";
}

export async function handleGiftRequest(
  request: Request,
  env: GiftEnv,
  fetchImpl: FetchLike = fetch,
): Promise<Response> {
  const url = new URL(request.url);
  const baseHeaders: Record<string, string> = {
    "X-Robots-Tag": "noindex, nofollow",
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "DENY",
    "Referrer-Policy": "no-referrer",
    "Strict-Transport-Security": "max-age=31536000; includeSubDomains",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  };

  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method not allowed", {
      status: 405,
      headers: { ...baseHeaders, Allow: "GET, HEAD", "Cache-Control": "no-store" },
    });
  }

  const code = normalizeGiftCode(giftPathCode(url.pathname));
  const preview: GiftPreview = code ? await fetchGiftPreview(code, env, fetchImpl) : { kind: "invalid" };
  const html = renderGiftPage(code, preview);

  const csp = [
    "default-src 'none'",
    `style-src ${await cssHash()}`,
    "img-src 'self'",
    "base-uri 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "object-src 'none'",
  ].join("; ");

  return new Response(request.method === "HEAD" ? null : html, {
    status: preview.kind === "invalid" ? 404 : 200,
    headers: {
      ...baseHeaders,
      "Content-Type": "text/html; charset=utf-8",
      "Content-Security-Policy": csp,
      // Valid pages may sit in the visitor's own browser briefly; nothing else is cached.
      "Cache-Control": preview.kind === "valid" ? "private, max-age=60" : "private, no-store",
    },
  });
}
