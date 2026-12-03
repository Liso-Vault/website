# Liso SEO & AEO/GEO Context

Site: https://lisovault.com
Web Vault: https://app.lisovault.com (strictly zero-tracking; do not inject marketing scripts)
Public Repo: https://github.com/Liso-Vault/liso
OpenSEO Instance: https://seo.stackwares.com/p/2691c9fe-e153-4041-85c7-9607939713a6 (Project ID `2691c9fe-e153-4041-85c7-9607939713a6`)
Product: Liso 2 — open-source, zero-knowledge password manager and encrypted file vault built on libsodium (XChaCha20-Poly1305-IETF + Argon2id), with zero-email BIP-39 recovery accounts, built-in 2FA, encrypted 64 KiB chunked file previews, free Cloudflare Workers self-hosting, and a built-in `liso` CLI + 36-tool approval-gated MCP server for AI coding agents.

## Conversion & Funnel Tracking (GA4 — `lisovault.com` ONLY)

- GA4 Account: Stackwares (`184101390`)
- GA4 Property: Liso (`301679537`)
- GA4 Web Stream: Liso Website (`13828805389`, Measurement ID `G-BGFBXHM31H`)
- Google Search Console: `sc-domain:lisovault.com` (verified via Cloudflare DNS TXT `a92d34f2f830002b45f6f4242fa8e25f`; linked to GA4 stream `13828805389`; `sitemap.xml` submitted — 28 URLs)
- Bing Webmaster Tools: `https://lisovault.com/` (verified via Cloudflare DNS CNAME `dfe7f1dadb8cfcadac9fbadebaf841a4` → `verify.bing.com`; `sitemap.xml` submitted)
- IndexNow: Auto-ping on every deploy (`scripts/indexnow.mjs` → `https://api.indexnow.org/indexnow`, key `b4ebbd96b104d3b898168d8307005596`, verified HTTP 200) covering Bing, ChatGPT Search, and Microsoft Copilot.
- Key Events tracked on `lisovault.com`:
  - `store_click` (Web App `app.lisovault.com`, App Store, Mac App Store, Google Play, GitHub)
  - `cta_click` (shared Stackwares marketing funnel event)
  - `pricing_plan_click` (`free`, `premium`, `lifetime`, `families` + cadence)
- Supporting engagement events: `pricing_cadence_toggle`, `tour_scene_select`, `dev_mcp_tab_select`, `faq_open`.
- Strict privacy boundary: Native Flutter apps (`client/`), browser extension (`apps/extension/`), `liso` CLI/MCP, and `app.lisovault.com` have **zero** analytics, crash, or ad SDKs. `lisovault.com` honors Global Privacy Control (`navigator.globalPrivacyControl === true`) and disables Google Signals & ad personalization.

## Canonical Facts (Verified Against Liso v2 Codebase)

- Publisher: Stackwares (`hello@lisovault.com`, `security@lisovault.com`, `privacy@lisovault.com`)
- Licensing: AGPL-3.0-only (Flutter apps, Chrome/Firefox MV3 extension, `server/sync` Cloudflare Worker); Apache-2.0 (`packages/crypto-spec`, SDKs, `liso` CLI + MCP server, `packs/`, `selfhost/`)
- Cryptography: XChaCha20-Poly1305-IETF (24-byte nonces, canonical AAD), Argon2id v1.3 (64 MiB default, t=3, p=1), BIP-39 24-word (12-word also accepted on recovery) recovery phrase + HKDF-SHA256, hybrid Ed25519 + ML-DSA-65 (FIPS 204) identity/device keys, X-Wing (X25519 + ML-KEM-768, FIPS 203) `SealPQ` + Safety Numbers v2, 64 KiB chunked streaming file AEAD, and TLS `X25519MLKEM768`. Same libsodium C library across Dart and TypeScript with shared test vectors and NIST ACVP ML-DSA-65 vectors.
- Pricing (`cloud/quotas/src/plans.ts`):
  - Free: $0 forever — unlimited items & devices, 2 owned vaults (1 other member/vault), CLI/MCP, extension, passkey/PIN/biometric unlock, 14-day individual Premium trial (no card).
  - Premium: $19.99/yr ($1.67/mo) or $2.99/mo — built-in 2FA codes, Password Health & HIBP breach alerts, Emergency Access (up to 5 contacts, 1–30 day wait, view-only), 10 GiB encrypted files (2 GiB/file), 100 vaults, unlimited sharing, priority support.
  - Lifetime: $99 one-time — individual Premium features, 5 GiB encrypted files (800 MiB/file), 50 owned vaults, unlimited sharing (Liso v1 Lifetime carry-over rows: 1 GiB cap).
  - Liso Families: $39.99/yr ($3.33/mo) or $3.99/mo — up to 6 private accounts, full Premium + 10 GiB files each (subscription only).
  - Self-Hosted (Cloudflare Workers Free + D1 + DO + optional R2) & This Device Only: $0 forever, every feature unlocked with zero paywalls.
- Audit status (be 100% honest): Internal security self-audit completed across crypto, pairing, autofill, MCP, server auth, and client hardening; independent third-party external audit of `packages/crypto-spec` and `server/sync` is planned before GA (never claim an external audit has already happened).

## Machine-Readable & AI Surfaces

- `/robots.txt` (includes `Content-Signal: search=yes, ai-retrieval=yes, ai-train=yes`)
- `/sitemap.xml` (28 canonical URLs)
- `/llms.txt` & `/llms-full.txt`
- `/pricing.md` & `/SKILL.md`
- `/.well-known/ai-catalog.json` & `/.well-known/security.txt`
- Per-page Markdown mirrors (`/*.md`) + HTTP `Link` headers (`rel="describedby"`, `rel="alternate"`)
- Open Knowledge Format v0.1 bundle (`/okf/index.md` + 9 topic docs)

## Stack Notes

- Next.js 16 static export (`output: "export"`), deployed to Cloudflare Workers Static Assets via `cf deploy ./out` (`Liso-Vault/landing_next`).
- Single source of truth for structured data & AI files: `lib/seoData.mjs`, `lib/schema.js`, `scripts/generate-seo-assets.mjs` (runs automatically on `prebuild`).
