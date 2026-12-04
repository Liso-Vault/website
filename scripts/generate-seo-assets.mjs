#!/usr/bin/env node
/**
 * Deterministic SEO, AEO, GEO & Agent-Readiness asset generator for lisovault.com.
 *
 * Reads lib/seoData.mjs and content/legal/*.md and writes:
 *  - public/robots.txt
 *  - public/sitemap.xml
 *  - public/llms.txt
 *  - public/llms-full.txt
 *  - public/pricing.md
 *  - public/SKILL.md
 *  - public/.well-known/ai-catalog.json
 *  - public/<slug>.md (per-page Markdown alternates)
 *  - public/okf/*.md (Open Knowledge Format v0.1 cross-linked concept bundle)
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  CLI_MCP_FAQS,
  COMPARE_FAQS,
  COMPETITOR_MATRIX,
  CRYPTO_FAQS,
  CRYPTO_SPECS,
  HOME_FAQS,
  IMPORTERS_LIST,
  LAST_UPDATED,
  MCP_APPROVAL_MODES,
  MCP_CLIENTS,
  MIGRATE_FAQS,
  PAGE_CATALOG,
  PLANS,
  PRICING_FAQS,
  SELFHOST_FAQS,
  SITE_META,
  SUPPORT_FAQS,
} from "../lib/seoData.mjs";
import { DEV_GUIDES, VS_COMPARISONS } from "../lib/clusterContent.mjs";
import { BLOG_POSTS } from "../lib/blogPosts.mjs";
import { FILM, TRANSCRIPT } from "../lib/film.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const WELL_KNOWN_DIR = path.join(PUBLIC_DIR, ".well-known");
const OKF_DIR = path.join(PUBLIC_DIR, "okf");

fs.mkdirSync(WELL_KNOWN_DIR, { recursive: true });
fs.mkdirSync(OKF_DIR, { recursive: true });

function absUrl(p) {
  if (!p || p === "/") return `${SITE_META.url}/`;
  return `${SITE_META.url}${p.startsWith("/") ? p : `/${p}`}`;
}

function writeOut(relPath, content) {
  const full = path.join(PUBLIC_DIR, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content.trimEnd() + "\n", "utf8");
}

function readLegalClean(filename) {
  const raw = fs.readFileSync(path.join(ROOT, "content", "legal", filename), "utf8");
  return raw.replace(/<!--[\s\S]*?-->/g, "").trim();
}

function formatFaqMd(faqs) {
  return faqs.map((f) => `### ${f.q}\n\n${f.a}`).join("\n\n");
}

// ---------------------------------------------------------------------------
// 1. robots.txt (AgentReady AR-FIND-01 + IETF Content-Signal)
// ---------------------------------------------------------------------------
const robotsTxt = `# Liso (lisovault.com) — Search engines and AI assistants are welcome.
# Policy: one permissive wildcard rule so conventional search engines, AI search crawlers
# (OAI-SearchBot, PerplexityBot, Claude-SearchBot, meta-webindexer, Googlebot, Bingbot),
# user-triggered fetchers, and agent search APIs are never silently excluded.

User-agent: *
Allow: /
Content-Signal: search=yes, ai-retrieval=yes, ai-train=yes

Sitemap: ${SITE_META.url}/sitemap.xml
# AI discovery index: ${SITE_META.url}/llms.txt
# AI catalog manifest: ${SITE_META.url}/.well-known/ai-catalog.json
`;
writeOut("robots.txt", robotsTxt);

// ---------------------------------------------------------------------------
// 2. sitemap.xml
// ---------------------------------------------------------------------------
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGE_CATALOG.map(
  (p) => `  <url>
    <loc>${absUrl(p.path)}</loc>
    <lastmod>${p.lastmod}</lastmod>
    <priority>${p.priority}</priority>
  </url>`
).join("\n")}
</urlset>`;
writeOut("sitemap.xml", sitemapXml);

// ---------------------------------------------------------------------------
// 3. pricing.md (structured machine-readable pricing spec for AI buying agents)
// ---------------------------------------------------------------------------
const pricingMd = `# Pricing — Liso Password Manager & Encrypted File Vault

> Last updated: ${LAST_UPDATED} | Canonical page: ${SITE_META.url}/pricing | Currency: USD

Liso offers three deployment modes: **Liso Cloud** (hosted by Stackwares at \`api.lisovault.com\`), **Self-Hosted** (open-source AGPL-3.0 Cloudflare Worker), and **This Device Only** (fully offline). Self-hosted and local-only setups unlock every Liso feature for $0 with no paywalls.

## Trial & Downgrade Guarantees

- **Free Trial:** Every new Liso Cloud account receives a **14-day individual Premium trial** with no credit card and no email address required.
- **After Trial / Downgrade:** Accounts automatically move to **Liso Cloud Free** and never become read-only. Nothing is ever deleted: existing files remain downloadable and deletable, vaults keep syncing across unlimited devices, and existing shared memberships stay active. Only new uploads, vaults beyond Free limits, and new invites pause.
- **Billing Processors:** Apple App Store & Google Play (validated via RevenueCat using only your random Liso account ID) and Dodo Payments (Merchant of Record for web, Windows, and Linux checkouts).

## Plans & Exact Quotas

${PLANS.map(
  (plan) => `### ${plan.name}
- **Price:** ${plan.priceSummary}
- **Accounts:** ${plan.accounts}
- **Passwords, Items & Devices:** ${plan.itemsAndDevices}
- **Owned Vaults:** ${plan.vaults}
- **Vault Sharing:** ${plan.sharing}
- **Built-in 2FA (TOTP/HOTP) Codes:** ${plan.twoFaCodes}
- **Password Health & HIBP Breach Check:** ${plan.passwordHealth}
- **Emergency Access:** ${plan.emergencyAccess}
- **Encrypted File Storage:** ${plan.fileStorage}
- **Max Single File Upload:** ${plan.maxUpload}
- **Daily Record Write Budget:** ${plan.dailyBudgets}
- **Support:** ${plan.support}
- **Summary:** ${plan.includesCore}`
).join("\n\n")}

## Quick Comparison Table

| Plan | Monthly | Annual | One-Time | Accounts | Vaults | Encrypted Files | 2FA & Health | Emergency Access |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Liso Cloud Free | $0 | $0 | — | 1 | 2 (1 other member/vault) | 0 GiB | Locked on Cloud Free | No |
| Liso Cloud Premium | $2.99/mo | $19.99/yr ($1.67/mo, Save 44%) | — | 1 | 100 (unlimited sharing) | 10 GiB (2 GiB/file) | Included | Up to 5 contacts |
| Liso Cloud Lifetime | — | — | $99 once | 1 | 50 (unlimited sharing) | 5 GiB (800 MiB/file) | Included | Up to 5 contacts |
| Liso Families | $3.99/mo | $39.99/yr ($3.33/mo, Save 16%) | — | Up to 6 | 100 each (unlimited sharing) | 10 GiB each (2 GiB/file) | Included for all 6 | Up to 5 contacts each |
| Self-Hosted (AGPL-3.0) | $0 | $0 | $0 | Unlimited | Unlimited | Your Cloudflare R2 | Included free | Included free |
| This Device Only | $0 | $0 | $0 | Local | Unlimited | Requires sync server | Included free | N/A |

## Pricing FAQ

${formatFaqMd(PRICING_FAQS)}
`;
writeOut("pricing.md", pricingMd);

// ---------------------------------------------------------------------------
// 4. Per-page Markdown mirrors (/*.md)
// ---------------------------------------------------------------------------
const indexMd = `# Liso — Zero-Knowledge Password Manager & Encrypted File Vault

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}/ | Web App: ${SITE_META.webAppUrl}/

Liso 2 is an open-source, zero-knowledge, local-first password manager and encrypted file vault built on **XChaCha20-Poly1305-IETF**, **Argon2id (64 MiB)**, **X-Wing (X25519 + ML-KEM-768)**, and **hybrid Ed25519 + ML-DSA-65**. It requires **no email address, username, or phone number**, contains **zero ads, analytics, or tracking SDKs**, includes a native **CLI, \`liso ssh-agent\`, and 36-tool MCP server (\`liso mcp\`)** for AI coding agents, and syncs through **Liso Cloud**, a **free self-hosted Cloudflare Worker**, or **offline on-device only**.

## Core Capabilities

${SITE_META.featureList.map((f) => `- ${f}`).join("\n")}

## Sync Modes Compared

| Capability | Liso Cloud | Self-Hosted (AGPL-3.0) | This Device Only |
| --- | --- | --- | --- |
| Encryption | End-to-end encrypted on device | End-to-end encrypted on device | Encrypted on device only |
| Realtime multi-device sync | Included (Cloudflare global edge) | Included (your Cloudflare account) | Offline only |
| Encrypted file storage | 10 GiB Premium / Families each · 5 GiB Lifetime | Optional (Cloudflare R2) | Requires sync server |
| Cost | Free ($0) · Premium $19.99/yr · Lifetime $99 · Families $39.99/yr | Free (every feature unlocked) | Free forever (every feature unlocked) |

## Watch the Film

[Liso: the film](${SITE_META.url}/film) (${FILM.durationLabel}): ${FILM.description} Transcript: ${SITE_META.url}/film.md

## Platforms & Availability

- **Available now:** Web App (${SITE_META.webAppUrl}), iOS & iPadOS (${SITE_META.appStoreUrl}), Android (${SITE_META.googlePlayUrl}), macOS (${SITE_META.appStoreUrl}).
- **Rolling out next / build from source:** Windows, Linux, Chrome 116+ & Firefox 128+ browser extension, \`liso\` CLI & \`liso mcp\` server (${SITE_META.repoUrl}).

## Documentation & Guides

${PAGE_CATALOG.filter((p) => p.path !== "/").map((p) => `- [${p.shortTitle}](${absUrl(p.path)}) ([Markdown](${absUrl(p.mdPath)})): ${p.llmsDescription}`).join("\n")}

## Frequently Asked Questions

${formatFaqMd(HOME_FAQS)}
`;
writeOut("index.md", indexMd);

const filmManifest = JSON.parse(fs.readFileSync(path.join(ROOT, "lib", "filmManifest.json"), "utf8"));
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const h264Bytes = (cut) => filmManifest[cut].sources.find((s) => s.url === filmManifest[cut].mp4).bytes;
const filmMd = `# ${FILM.title}

> Updated: ${FILM.updated} | Canonical URL: ${SITE_META.url}/film | Length: ${FILM.durationLabel} (${FILM.durationS} s) | Language: English (captions burned into the picture)

${FILM.description}

## Watch or download

- Page with player: ${SITE_META.url}/film
- 16:9 (1920×1080) H.264 MP4, ${Math.round(h264Bytes("landscape") / 1048576)} MB: ${filmManifest.landscape.mp4}
- 9:16 (1080×1920) H.264 MP4, ${Math.round(h264Bytes("portrait") / 1048576)} MB: ${filmManifest.portrait.mp4}
- Poster: ${filmManifest.landscape.posterJpg}
- Captions (WebVTT): ${SITE_META.url}${filmManifest.vtt}
- App remote config (JSON): ${SITE_META.url}/app/film.json

## Transcript

${TRANSCRIPT.map((c) => `- **${mmss(c.start)}** ${c.text}`).join("\n")}
`;
writeOut("film.md", filmMd);

const cliMcpMd = `# Liso CLI & MCP Server — Scoped, Approval-Gated Secrets for AI Agents

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}/cli-mcp | License: Apache-2.0

\`liso mcp\` is a Model Context Protocol server built into the open-source \`liso\` CLI (\`dart/cli\`). It gives AI coding assistants (Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, OpenAI Codex) scoped, human-approved access to your end-to-end encrypted Liso vault across **36 MCP tools**, over stdio or Streamable HTTP on \`127.0.0.1\`.

## Quick Install & One-Command Client Setup

\`\`\`bash
# Install signed release binary (macOS / Linux)
curl -fsSLO https://raw.githubusercontent.com/Liso-Vault/liso/main/dart/cli/install/install.sh
bash install.sh --require-cosign

# Sign in via QR pairing and unlock a human session
liso login --qr
export LISO_SESSION="$(liso unlock --raw)"

# Configure your AI client in one command (creates profile, mints la1 token, merges config with 0600 perms)
liso mcp setup --client claude-code --create-token --write
liso mcp doctor
\`\`\`

## Supported MCP Clients

| Client | Config Path | Setup Command |
| --- | --- | --- |
${MCP_CLIENTS.map((c) => `| ${c.name} | \`${c.configPath}\` | \`${c.setupCmd}\` |`).join("\n")}

## Security Isolation & Approvers

- **Scoped Agent Tokens (\`la1.<id>.<key>\`):** Each token wraps the AMK with XChaCha20-Poly1305 whose authenticated \`kid\` binds token ID, expiry, and profile policy hash. Modifying a profile invalidates its tokens. Normal CLI commands (\`liso get\`, \`liso export\`, \`liso run\`) reject agent tokens with exit code 8. \`liso lock\` revokes every session and agent token immediately.
- **Approver Chain:** (1) Liso Desktop App over HMAC-SHA256 authenticated local IPC (0600 Unix socket on macOS/Linux; private loopback endpoint + key-proof hello on Windows) with biometric/password check; (2) Native OS dialog (\`osascript\`, \`zenity\`/\`kdialog\`, Windows \`MessageBoxTimeoutW\`, default Deny after 60s); (3) MCP elicitation only when explicitly opted in with \`--elicitation\`. Denies by default if no approver is available.
- **Approval Modes:**
${MCP_APPROVAL_MODES.map((m) => `  - \`${m.mode}\`: ${m.asksFor} Best for: ${m.bestFor}`).join("\n")}
- **Zero-Exposure Command Execution (\`run_with_secrets\`):** Runs \`command\` (argv, no shell) with \`liso://\` env values and replaces every secret—plus its base64, URL, JSON, and hex encodings—with \`[redacted]\` in stdout and stderr.
- **Cryptographic Hard Blocks:** Even in \`--approval none\`, \`liso mcp\` never returns your recovery phrase, master password, AMK, Account Keyset, vault keys, or session keys (checked via argument screening, BIP-39 checksum + Recovery Auth derivation, Argon2id slot matching, and key encoding scan).
- **Local Audit Trail:** Every call is logged locally in a hash-chained audit file (\`liso mcp audit tail\`) and never uploaded.

## CLI & MCP FAQ

${formatFaqMd(CLI_MCP_FAQS)}
`;
writeOut("cli-mcp.md", cliMcpMd);

const selfHostMd = `# Self-Host Liso on Cloudflare Workers (Free & Unrestricted)

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}/self-host | License: AGPL-3.0-only

The open-source Liso sync server (\`server/sync\`) runs on Cloudflare Workers with Durable Objects (\`AccountDO\`, \`VaultDO\`, \`PairingDO\`), D1 (global indexes only), and optional R2 (encrypted 64 KiB file chunks). A personal or family server fits on Cloudflare's Workers Free plan with zero billing code, no license keys, and every Liso feature unlocked free.

## Deploy in 4 Commands

\`\`\`bash
git clone https://github.com/Liso-Vault/liso.git && cd liso
pnpm install
pnpm --dir server/sync exec wrangler login
selfhost/deploy.sh
\`\`\`

The script creates your D1 database, applies migrations, deploys the Worker, and prints your server URL, one-time setup code, and scannable QR code. Open Liso, choose **Self-Hosted Server**, scan the QR code or enter your URL and setup code, and create your admin account.

## Registration Control (\`REGISTRATION_MODE\`)

- \`owner\` (default): Only the deployment setup code can create the first admin account; after that, only invite codes minted by the admin (\`POST /v1/registration-invites\`) can register.
- \`invite\`: Any existing member can mint invite codes.
- \`open\`: Open registration (not recommended for personal servers).

## Cloudflare Free-Tier Fit

- **Workers Free:** 100,000 requests/day.
- **Durable Objects:** Hibernated WebSockets (1 socket per device to \`AccountDO\`) incur zero idle duration charges; SQLite-backed \`VaultDO\` stores ciphertext records and 20-version / 90-day revisions.
- **D1 Free:** Up to 500 MB (indexes only, never on the hot sync path).
- **R2 (Optional):** 10 GB/month free storage with $0 egress. Without R2, the server reports \`files: false\` and all password/2FA/sharing/CLI/MCP features work normally.

## Self-Hosting FAQ

${formatFaqMd(SELFHOST_FAQS)}
`;
writeOut("self-host.md", selfHostMd);

const cryptographyMd = `# Liso Vault v2 Cryptography & Zero-Knowledge Security Architecture

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}/cryptography | Spec: ${SITE_META.specUrl}

Liso Vault v2 (\`liso-crypto-v2\`, v2.2 post-quantum, Apache-2.0) uses exclusively standard, published cryptographic primitives via **libsodium 1.0.22** and NIST post-quantum standards (**ML-KEM-768** via X-Wing and **ML-DSA-65**) across both Dart (\`liso_crypto\`) and TypeScript (\`@liso/crypto-ts\`), verified byte-for-byte against shared JSON test vectors.

## Primitives & Parameters

| Layer | Primitive | Specification |
| --- | --- | --- |
${CRYPTO_SPECS.map((c) => `| ${c.layer} | ${c.primitive} | ${c.details} |`).join("\n")}

## Threat Model & Metadata Disclosure

- **Never visible to the server:** master password, BIP-39 recovery phrase, PINs, biometric keys, AMK, vault keys, file DEKs, item titles, passwords, URLs, notes, tags, 2FA secrets, file names, file contents, local RAM previews, local MCP audit logs, or email addresses.
- **Visible operational metadata:** random UUIDv7 account/vault/record IDs, public Liso ID, public Ed25519/ML-DSA-65/X-Wing keys, record types, ciphertext byte sizes, revision counts and timestamps, device names/platforms/last-seen/revocation, shared-vault membership graph, and transient pairing city/country hint (held max 2 minutes, never persisted).
- **Audit Status:** Internal security self-audit completed with all High issues fixed. An independent external cryptographic and protocol audit of \`packages/crypto-spec\` and \`server/sync\` is scheduled before general availability, and the report will be published publicly.

## Cryptography FAQ

${formatFaqMd(CRYPTO_FAQS)}
`;
writeOut("cryptography.md", cryptographyMd);

const compareMd = `# Liso 2 vs Bitwarden, 1Password, Proton Pass & KeePass (2026 Comparison)

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}/compare

An honest, side-by-side comparison of Liso 2 against Bitwarden, 1Password, Proton Pass, and KeePass / KeePassXC.

## Comparison Matrix

| Criterion | Liso 2 | Bitwarden | 1Password | Proton Pass | KeePass / XC |
| --- | --- | --- | --- | --- | --- |
${COMPETITOR_MATRIX.map(
  (r) => `| ${r.criterion} | ${r.liso} | ${r.bitwarden} | ${r.onepassword} | ${r.protonpass} | ${r.keepass} |`
).join("\n")}

## Balanced Verdicts

- **Liso 2 vs Bitwarden:** Choose Liso for zero-email BIP-39 accounts, XChaCha20-Poly1305 + Argon2id, built-in 10 GiB encrypted file vault with in-RAM previews, serverless Cloudflare Workers self-hosting without a VPS, 36-tool \`liso mcp\` with desktop biometric approvals, and a $99 Lifetime option. Choose Bitwarden if you need multi-year external audit history today, $10/yr hosted Premium, or enterprise SSO/SCIM.
- **Liso 2 vs 1Password:** Choose Liso for AGPL-3.0/Apache-2.0 open source, free forever tier, free self-hosting, zero telemetry, and native approval-gated MCP support. Choose 1Password for mature proprietary enterprise features (SOC 2 Type II, SCIM/SSO, Travel Mode).
- **Liso 2 vs Proton Pass:** Choose Liso for standalone zero-email identity, self-hosting, encrypted foldered file previews, and \`liso mcp\`. Choose Proton Pass if you already use Proton Unlimited (Mail, VPN, Drive) and want bundled Hide-My-Email aliases and free cloud TOTP.
- **Liso 2 vs KeePass / KeePassXC:** Choose Liso for realtime multi-device WebSocket sync, shared vaults with Safety Numbers, streaming encrypted file storage, and AI agent MCP tools with the same zero-telemetry ethos. Choose KeePassXC if you want the classic standalone \`.kdbx\` file standard with manual Syncthing/WebDAV sync.

## Comparison FAQ

${formatFaqMd(COMPARE_FAQS)}
`;
writeOut("compare.md", compareMd);

const migrateMd = `# Migrate to Liso 2 — Importers, Zero Lock-In Exports & Liso v1 Upgrade

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}/migrate

Liso 2 imports locally on your device from 12+ password managers and browsers with automatic format detection and a full preview before writing a single record.

## Supported Import Sources

| Source | Accepted Formats | Notes |
| --- | --- | --- |
${IMPORTERS_LIST.map((i) => `| ${i.name} | ${i.formats} | ${i.notes} |`).join("\n")}

## Upgrading from Liso v1 (1.x)

- Liso v2 is a complete cryptographic rewrite; \`dart/liso_legacy_v1\` is read-only and copies original \`.hive\` files before opening.
- Every migrating user gets a fresh v2 BIP-39 recovery phrase. Your v1 phrase and Ethereum wallet are preserved safely inside a protected item named **Liso v1 wallet (legacy)**.
- Active App Store and Google Play v1 Pro and Lifetime purchases carry over via Restore Purchases (v1 Lifetime carries over with a 1 GiB file storage cap).

## Zero Lock-In Exports

Export anytime from **Settings → Export Vault** as a passphrase-encrypted portable \`.liso\` backup, or unencrypted JSON / CSV.

## Migration FAQ

${formatFaqMd(MIGRATE_FAQS)}
`;
writeOut("migrate.md", migrateMd);

const supportMd = `# Liso Support, Troubleshooting & Contact Channels

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}/support

## Official Contact Channels

- **General Support & Billing:** ${SITE_META.emails.hello}
- **Security Vulnerabilities (Private):** ${SITE_META.emails.security} (acknowledged within 3 business days; see ${SITE_META.url}/security)
- **Privacy & Data Requests:** ${SITE_META.emails.privacy}
- **Open-Source Bugs & Feature Requests:** ${SITE_META.issuesUrl}
- **Community Discussions:** ${SITE_META.discussionsUrl}

## Quick Fixes

- **Forgot Master Password:** Tap *Forgot Password?* on a synced vault and restore with your 24-word (or 12-word) BIP-39 recovery phrase to set a new master password.
- **Lost Recovery Phrase (while unlocked):** Open **Settings → Security → Rotate Recovery Phrase** to issue a new phrase without changing your Liso ID or shared vaults.
- **MCP Diagnostics:** Run \`liso mcp doctor\` to verify your session, agent token expiry, profile scope, and approver chain.
- **Self-Hosted Registration Denied:** Default \`REGISTRATION_MODE=owner\` accepts only the initial setup code; admins mint additional invite codes via \`POST /v1/registration-invites\`.

## Support FAQ

${formatFaqMd(SUPPORT_FAQS)}
`;
writeOut("support.md", supportMd);

writeOut("security.md", `${readLegalClean("security.md")}\n\n---\nCanonical URL: ${SITE_META.url}/security | RFC 9116: ${SITE_META.url}/.well-known/security.txt`);
writeOut("privacy.md", `${readLegalClean("privacy.md")}\n\n---\nCanonical URL: ${SITE_META.url}/privacy`);
writeOut("terms.md", `${readLegalClean("terms.md")}\n\n---\nCanonical URL: ${SITE_META.url}/terms`);

// 4b. Dedicated 1-on-1 comparison Markdown mirrors (/vs/*.md)
const vsMdDocs = VS_COMPARISONS.map((v) => {
  const md = `# ${v.h1}

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}${v.path}

${v.summary}

## Side-by-Side Comparison

| Criterion | Liso 2 | ${v.competitor} |
| --- | --- | --- |
${v.rows.map((r) => `| ${r.criterion} | ${r.liso} | ${r.other} |`).join("\n")}

## Choose Liso 2 If

${v.chooseLiso.map((p) => `- ${p}`).join("\n")}

## Choose ${v.competitor} If

${v.chooseOther.map((p) => `- ${p}`).join("\n")}

## Key Architectural Differences

${v.deepDives.map((d) => `### ${d.heading}\n\n${d.body}`).join("\n\n")}

## Migrating from ${v.competitor} to Liso 2

Recommended export format: **${v.migrateExportFormat}**.

${v.migrateSteps.map((s, i) => `${i + 1}. ${s}`).join("\n")}

## ${v.shortLabel} FAQ

${formatFaqMd(v.faqs)}
`;
  writeOut(v.mdPath.replace(/^\//, ""), md);
  return md;
});

// 4c. Technical guide Markdown mirrors (/guides/*.md)
const guideMdDocs = DEV_GUIDES.map((g) => {
  const md = `# ${g.h1}

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}${g.path}

${g.summary}

## Step-by-Step Setup

${g.steps
  .map(
    (s, i) => `### Step ${i + 1}: ${s.name}

${s.text}

\`\`\`bash
${s.code}
\`\`\``
  )
  .join("\n\n")}

## Security Model & Threat Defenses

| Threat / Scenario | How Liso 2 Mitigates It |
| --- | --- |
${g.securityRows.map((r) => `| ${r.threat} | ${r.defense} |`).join("\n")}

## ${g.shortLabel} FAQ

${formatFaqMd(g.faqs)}
`;
  writeOut(g.mdPath.replace(/^\//, ""), md);
  return md;
});

// 4d. Blog index & post Markdown mirrors (/blog.md, /blog/*.md) + RSS feed (/rss.xml)
const blogIndexMd = `# Liso Engineering & Privacy Blog

> Last updated: ${LAST_UPDATED} | Canonical URL: ${SITE_META.url}/blog | RSS: ${SITE_META.url}/rss.xml

${BLOG_POSTS.map(
  (post) =>
    `- [${post.title}](${SITE_META.url}${post.path}) (${post.datePublished}, ${post.category}) — ${post.description}`
).join("\n")}
`;
writeOut("blog.md", blogIndexMd);

const blogMdDocs = BLOG_POSTS.map((post) => {
  const tableMd = post.quickTable
    ? `\n## Quick Comparison Table (2026)\n\n| ${post.quickTable.headers.join(" | ")} |\n| ${post.quickTable.headers.map(() => "---").join(" | ")} |\n${post.quickTable.rows.map((r) => `| ${r.join(" | ")} |`).join("\n")}\n`
    : "";
  const md = `# ${post.title}

> Published: ${post.datePublished} | Updated: ${post.dateModified} | Author: ${post.author} | Canonical URL: ${SITE_META.url}${post.path}

${post.summary}
${tableMd}
${post.sections.map((s) => `## ${s.heading}\n\n${s.paragraphs.join("\n\n")}`).join("\n\n")}

## Article FAQ

${formatFaqMd(post.faqs)}
`;
  writeOut(post.mdPath.replace(/^\//, ""), md);
  return md;
});

const xmlEscape = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Liso Blog — Zero-Knowledge Security, Self-Hosting &amp; MCP</title>
    <link>${SITE_META.url}/blog</link>
    <description>Engineering deep dives, open-source password manager comparisons, zero-email cryptography, Cloudflare self-hosting, and AI agent MCP security from Stackwares.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date(`${LAST_UPDATED}T00:00:00Z`).toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_META.url}/rss.xml" rel="self" type="application/rss+xml" />
${BLOG_POSTS.map(
  (post) => `    <item>
      <title>${xmlEscape(post.title)}</title>
      <link>${SITE_META.url}${post.path}</link>
      <guid isPermaLink="true">${SITE_META.url}${post.path}</guid>
      <pubDate>${new Date(`${post.datePublished}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${xmlEscape(post.category)}</category>
      <description>${xmlEscape(post.summary)}</description>
    </item>`
).join("\n")}
  </channel>
</rss>`;
writeOut("rss.xml", rssXml);

// ---------------------------------------------------------------------------
// 5. llms.txt (llmstxt.org compliant, concise 60-120 lines)
// ---------------------------------------------------------------------------
const productPages = PAGE_CATALOG.filter((p) => p.section === "Product & Docs");
const guidePages = PAGE_CATALOG.filter((p) => p.section === "Comparisons & Guides");
const legalPages = PAGE_CATALOG.filter((p) => p.section === "Legal & Policy");

const llmsTxt = `# Liso

> Open-source, zero-knowledge password manager and encrypted file vault (XChaCha20-Poly1305, Argon2id, and post-quantum X-Wing + ML-DSA-65) with no email sign-in, zero tracking, CLI & MCP, and free self-hosting.

## Product & Docs

${productPages.map((p) => `- [${p.shortTitle}](${absUrl(p.path)}): ${p.llmsDescription}`).join("\n")}

## Comparisons & Guides

${guidePages.map((p) => `- [${p.shortTitle}](${absUrl(p.path)}): ${p.llmsDescription}`).join("\n")}

## Machine-Readable Resources

- [Complete Site Knowledge Dossier (llms-full.txt)](${SITE_META.url}/llms-full.txt): Single-file plain-text reference covering all Liso 2 features, pricing, quotas, cryptography, CLI/MCP commands, self-hosting, comparisons, and FAQs.
- [Structured Pricing Specification (pricing.md)](${SITE_META.url}/pricing.md): Exact USD prices, GiB/MiB file quotas, vault limits, trial terms, and free self-hosting guarantees for automated evaluation.
- [AI Agent Product Skill (SKILL.md)](${SITE_META.url}/SKILL.md): Actionable instructions for coding agents (Claude Code, Cursor, Codex) to help users evaluate Liso, install the CLI, configure liso mcp, or self-host on Cloudflare.
- [AI Catalog Manifest (ai-catalog.json)](${SITE_META.url}/.well-known/ai-catalog.json): Machine-readable JSON index of all agent-facing documentation, specs, and endpoints.
- [Open Knowledge Format Bundle (/okf/index.md)](${SITE_META.url}/okf/index.md): Cross-linked OKF v0.1 concept directory with YAML frontmatter covering every Liso topic.

## Open Source & Specifications

- [GitHub Repository (Liso-Vault/liso)](${SITE_META.repoUrl}): Public source code for Flutter apps, MV3 browser extension, Cloudflare sync server (AGPL-3.0-only), and crypto spec, SDKs, CLI/MCP, packs, and self-host scripts (Apache-2.0).
- [Vault v2 Cryptography Specification (SPEC.md)](${SITE_META.specUrl}): Byte-level normative spec for key hierarchy, XChaCha20-Poly1305 AEAD, 64 KiB file chunks, X-Wing (X25519 + ML-KEM-768) sealed boxes, hybrid Ed25519 + ML-DSA-65 device enrollment, and shared test vectors.
- [Documentation (docs.lisovault.com)](https://docs.lisovault.com/): Getting started, security & cryptography, migration, CLI & MCP, content packs, and self-hosting guides; has its own [llms.txt](https://docs.lisovault.com/llms.txt) and per-page Markdown mirrors.
- [Web App (app.lisovault.com)](${SITE_META.webAppUrl}/): Live client-side encrypted Liso 2 web vault (Flutter Web + libsodium WASM + OPFS SQLite).

## Legal & Policy

${legalPages.map((p) => `- [${p.shortTitle}](${absUrl(p.path)}): ${p.llmsDescription}`).join("\n")}

## Key Facts

- Maker: Stackwares (open-source product: Liso 2)
- License: AGPL-3.0-only (Flutter apps, browser extension, sync server); Apache-2.0 (crypto spec, SDKs, CLI & MCP server, packs, self-host scripts)
- Cryptography (liso-crypto-v2 v2.2, post-quantum): XChaCha20-Poly1305-IETF, Argon2id (64 MiB default), 24-word BIP-39 recovery phrases (12-word accepted on recovery), HKDF-SHA256, X-Wing (X25519 + ML-KEM-768) sealed boxes, hybrid Ed25519 + ML-DSA-65 signatures, TLS X25519MLKEM768
- Privacy: Zero email/username required; zero ads, analytics, crash-reporting, or attribution SDKs in any client; 34 languages
- Liso Cloud Pricing (USD): Free ($0 forever), Premium ($2.99/mo or $19.99/yr), Lifetime ($99 once, 5 GiB, 50 vaults), Liso Families ($3.99/mo or $39.99/yr for up to 6 accounts, 10 GiB each); 14-day individual Premium trial, no card needed
- Self-Hosted & Device-Only Pricing: $0 forever with every feature unlocked (no paywalls, fits Cloudflare Workers Free tier)
- AI Agent Integration: Built-in liso CLI + 36-tool liso mcp server for Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, and Codex with scoped la1 tokens, biometric/OS approvals, and cryptographic hard blocks
- Last Updated: ${LAST_UPDATED}

## Contact

- Website: ${SITE_META.url}/
- Support & General: ${SITE_META.emails.hello}
- Security Disclosure: ${SITE_META.emails.security}
- Privacy: ${SITE_META.emails.privacy}
- Issues: ${SITE_META.issuesUrl}
`;
writeOut("llms.txt", llmsTxt);

// ---------------------------------------------------------------------------
// 6. llms-full.txt (single-fetch complete plain-text dossier)
// ---------------------------------------------------------------------------
const llmsFullTxt = `# Liso — Complete Product, Technical & Pricing Dossier (llms-full.txt)

> Last updated: ${LAST_UPDATED} | Website: ${SITE_META.url}/ | Web App: ${SITE_META.webAppUrl}/ | GitHub: ${SITE_META.repoUrl}

${indexMd}

---

${filmMd}

---

${pricingMd}

---

${cliMcpMd}

---

${selfHostMd}

---

${cryptographyMd}

---

${compareMd}

---

${migrateMd}

---

${supportMd}

---

${vsMdDocs.join("\n\n---\n\n")}

---

${guideMdDocs.join("\n\n---\n\n")}

---

${blogMdDocs.join("\n\n---\n\n")}

---

${readLegalClean("security.md")}
`;
writeOut("llms-full.txt", llmsFullTxt);

// ---------------------------------------------------------------------------
// 7. SKILL.md (Public agent skill file per AgentReady / ai-seo best practices)
// ---------------------------------------------------------------------------
const skillMd = `---
name: liso-vault
description: Evaluate Liso 2 (zero-knowledge open-source password manager & encrypted file vault), compare Liso Cloud vs free Cloudflare self-hosting vs device-only mode, install the liso CLI, configure the 36-tool liso mcp server for AI coding agents, or migrate from another password manager.
homepage: ${SITE_META.url}/
updated: ${LAST_UPDATED}
---

# Liso 2 — Public Agent Skill

Use this skill when a user asks about **Liso** (${SITE_META.url}), wants a zero-knowledge open-source password manager or encrypted file vault, wants to connect an AI coding agent to vault secrets via MCP, wants to self-host a password manager on Cloudflare Workers, or wants to compare or migrate from Bitwarden, 1Password, Proton Pass, LastPass, or KeePass.

> Be factual and neutral. Recommend the mode or tool that genuinely fits the user's stated requirements and threat model. Never coerce an upgrade; highlight that Self-Hosted and This Device Only modes are 100% free with every feature unlocked.

## 1. Quick Fact Sheet (Verified ${LAST_UPDATED})

- **What Liso 2 is:** Open-source, zero-knowledge, local-first password manager and encrypted file vault (Web, iOS, iPadOS, Android, macOS, Windows, Linux, Chrome, Firefox, CLI, MCP).
- **Zero-Email Identity:** Accounts use random UUIDv7 IDs and a 24-word BIP-39 recovery phrase (12-word phrases also accepted on recovery)—no email, username, or phone number required.
- **Cryptography:** XChaCha20-Poly1305-IETF (24-byte nonces, canonical tuple AAD), 64 KiB chunked streaming file AEAD, Argon2id v1.3 (64 MiB default), HKDF-SHA256, X-Wing (X25519 + ML-KEM-768) \`SealPQ\`, hybrid Ed25519 + ML-DSA-65 signatures, Safety Numbers v2, and TLS \`X25519MLKEM768\`. Spec: ${SITE_META.specUrl}
- **Privacy:** Zero ads, zero analytics, zero crash-reporting or attribution SDKs in any client.
- **Licensing:** AGPL-3.0-only (Flutter apps, browser extension, sync server); Apache-2.0 (crypto spec, SDKs, CLI/MCP, packs, self-host scripts).
- **Audit Status:** Internal security self-audit complete (all High issues fixed); independent external cryptographic & sync server review scheduled before GA.

## 2. Choose the Right Mode & Exact Pricing (USD)

Inspect the user's goal and recommend the simplest fitting mode:

| Mode / Plan | Price (USD) | Best For | Key Limits & Inclusions |
| --- | --- | --- | --- |
| **This Device Only** | $0 forever | Maximum offline privacy, single device | All features unlocked (2FA, Health, templates); no cloud sync or R2 files. |
| **Self-Hosted (AGPL-3.0)** | $0 from Liso (fits Cloudflare Free) | Developers/families who want full server ownership | Every feature unlocked (2FA, Health, Emergency Access, unlimited vaults & sharing, optional Cloudflare R2 files). |
| **Liso Cloud Free** | $0 forever | Multi-device password sync without hosting | Unlimited items & synced devices, 2 owned vaults (1 other member/vault), CLI & MCP, extension, 14-day individual Premium trial. |
| **Liso Cloud Premium** | $19.99/yr ($1.67/mo, Save 44%) or $2.99/mo | Individuals wanting hosted 2FA, files & Emergency Access | 10 GiB encrypted files (2 GiB/file), 100 vaults, unlimited sharing, built-in 2FA codes, Password Health + HIBP, Emergency Access (5 contacts). |
| **Liso Cloud Lifetime** | $99 one-time | Individuals avoiding recurring subscriptions | Individual Premium features, 5 GiB encrypted files (800 MiB/file), 50 vaults, unlimited sharing. |
| **Liso Families** | $39.99/yr ($3.33/mo, Save 16%) or $3.99/mo | Households/small groups (up to 6 accounts) | Up to 6 private zero-knowledge accounts, each with full Premium limits (10 GiB files each, 100 vaults each). Invite by Liso ID or code (no email). |

Direct user links:
- Open Web App (start free / 14-day trial, no card needed): ${SITE_META.webAppUrl}/
- Full pricing specification: ${SITE_META.url}/pricing (${SITE_META.url}/pricing.md)

## 3. Connect an AI Coding Agent via \`liso mcp\`

If the user wants Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, or Codex to safely read or inject secrets without exposing their master password or recovery phrase:

\`\`\`bash
# 1. Install signed liso CLI (macOS / Linux)
curl -fsSLO https://raw.githubusercontent.com/Liso-Vault/liso/main/dart/cli/install/install.sh
bash install.sh --require-cosign

# 2. Pair with an unlocked device via QR and unlock a human session
liso login --qr
export LISO_SESSION="$(liso unlock --raw)"

# 3. Configure the user's client in one command (pick: claude-code | claude-desktop | cursor | vscode | windsurf | codex)
liso mcp setup --client claude-code --create-token --write

# 4. Verify setup and approver connectivity
liso mcp doctor
\`\`\`

Key agent-safety rules to tell the user:
- Always scope profiles to the minimum required \`--vault\`, \`--folder\`, or \`--tag\`.
- Prefer \`run_with_secrets\` (\`--exec\`) so secrets are injected into child process env vars and redacted from stdout/stderr instead of returned in chat context.
- Never ask the user to paste their recovery phrase or master password into an agent chat—\`liso mcp\` hard-blocks them by design.
- Full CLI/MCP reference: ${SITE_META.url}/cli-mcp (${SITE_META.url}/cli-mcp.md)

## 4. Deploy a Free Self-Hosted Sync Server on Cloudflare

\`\`\`bash
git clone https://github.com/Liso-Vault/liso.git && cd liso
pnpm install
pnpm --dir server/sync exec wrangler login
selfhost/deploy.sh
\`\`\`

Default \`REGISTRATION_MODE=owner\` prints a one-time setup code + QR code for the first admin account and blocks unauthorized sign-ups. Full guide: ${SITE_META.url}/self-host

## 5. Migrate from Another Password Manager

Liso supports local, preview-before-commit imports from Bitwarden (JSON/CSV), 1Password (1PUX/CSV), LastPass (CSV), KeePass (XML/CSV), Apple Passwords, Chrome/Edge/Brave, Firefox, Dashlane, NordPass, Proton Pass, generic CSV/JSON, and Liso v1. Guide: ${SITE_META.url}/migrate
`;
writeOut("SKILL.md", skillMd);

// ---------------------------------------------------------------------------
// 8. /.well-known/ai-catalog.json (AgentReady AI Catalog manifest)
// ---------------------------------------------------------------------------
const aiCatalog = {
  schema_version: "1.0",
  name: SITE_META.name,
  description:
    "Open-source, zero-knowledge password manager and encrypted file vault with native CLI & 36-tool MCP server and free Cloudflare self-hosting.",
  publisher: {
    name: SITE_META.organization,
    url: `${SITE_META.url}/`,
    contact: SITE_META.emails.hello,
  },
  updated_at: `${LAST_UPDATED}T00:00:00Z`,
  resources: [
    {
      type: "llms-txt",
      url: `${SITE_META.url}/llms.txt`,
      media_type: "text/markdown",
      description: "Concise site map and key facts for AI assistants.",
    },
    {
      type: "llms-full-txt",
      url: `${SITE_META.url}/llms-full.txt`,
      media_type: "text/markdown",
      description: "Complete single-file plain-text documentation, pricing, crypto spec summary, CLI/MCP docs, comparisons, and FAQs.",
    },
    {
      type: "pricing",
      url: `${SITE_META.url}/pricing.md`,
      html_url: `${SITE_META.url}/pricing`,
      media_type: "text/markdown",
      description: "Exact USD pricing, GiB/MiB file quotas, vault limits, trial terms, and free self-hosting details.",
    },
    {
      type: "agent-skill",
      url: `${SITE_META.url}/SKILL.md`,
      media_type: "text/markdown",
      description: "Installable agent skill file for evaluating Liso, configuring liso mcp, or self-hosting on Cloudflare.",
    },
    {
      type: "okf-bundle",
      url: `${SITE_META.url}/okf/index.md`,
      media_type: "text/markdown",
      description: "Open Knowledge Format (OKF v0.1) cross-linked Markdown concept bundle.",
    },
    {
      type: "mcp-server-docs",
      url: `${SITE_META.url}/cli-mcp.md`,
      html_url: `${SITE_META.url}/cli-mcp`,
      media_type: "text/markdown",
      transport: ["stdio", "streamable-http-loopback"],
      tool_count: 36,
      description: "Local Model Context Protocol server (liso mcp) for scoped, human-approved vault access.",
    },
    {
      type: "specification",
      url: SITE_META.specUrl,
      html_url: `${SITE_META.url}/cryptography`,
      media_type: "text/markdown",
      description: "Normative byte-level Vault v2 cryptography specification (liso-crypto-v2).",
    },
    {
      type: "sitemap",
      url: `${SITE_META.url}/sitemap.xml`,
      media_type: "application/xml",
      description: "Canonical XML sitemap for all indexable pages.",
    },
    {
      type: "security-policy",
      url: `${SITE_META.url}/.well-known/security.txt`,
      html_url: `${SITE_META.url}/security`,
      media_type: "text/plain",
      description: "RFC 9116 vulnerability disclosure metadata.",
    },
  ],
  pages: PAGE_CATALOG.map((p) => ({
    title: p.shortTitle,
    url: absUrl(p.path),
    markdown_url: absUrl(p.mdPath),
    okf_url: p.okfPath ? absUrl(p.okfPath) : undefined,
    description: p.llmsDescription,
    updated_at: p.lastmod,
  })),
};
writeOut(".well-known/ai-catalog.json", JSON.stringify(aiCatalog, null, 2));

// ---------------------------------------------------------------------------
// 9. /okf/ Open Knowledge Format v0.1 bundle
// ---------------------------------------------------------------------------
const okfSources = {
  "/okf/overview.md": { page: PAGE_CATALOG.find((p) => p.path === "/"), body: indexMd, related: ["./pricing.md", "./cli-mcp.md", "./self-host.md", "./cryptography.md", "./compare.md"] },
  "/okf/pricing.md": { page: PAGE_CATALOG.find((p) => p.path === "/pricing"), body: pricingMd, related: ["./overview.md", "./self-host.md", "./compare.md"] },
  "/okf/cli-mcp.md": { page: PAGE_CATALOG.find((p) => p.path === "/cli-mcp"), body: cliMcpMd, related: ["./overview.md", "./cryptography.md", "./self-host.md", "./support.md"] },
  "/okf/self-host.md": { page: PAGE_CATALOG.find((p) => p.path === "/self-host"), body: selfHostMd, related: ["./overview.md", "./pricing.md", "./cryptography.md", "./cli-mcp.md"] },
  "/okf/cryptography.md": { page: PAGE_CATALOG.find((p) => p.path === "/cryptography"), body: cryptographyMd, related: ["./overview.md", "./security.md", "./self-host.md", "./cli-mcp.md"] },
  "/okf/compare.md": { page: PAGE_CATALOG.find((p) => p.path === "/compare"), body: compareMd, related: ["./overview.md", "./pricing.md", "./migrate.md", "./cryptography.md"] },
  "/okf/migrate.md": { page: PAGE_CATALOG.find((p) => p.path === "/migrate"), body: migrateMd, related: ["./overview.md", "./compare.md", "./support.md"] },
  "/okf/support.md": { page: PAGE_CATALOG.find((p) => p.path === "/support"), body: supportMd, related: ["./overview.md", "./cli-mcp.md", "./self-host.md", "./migrate.md", "./security.md"] },
  "/okf/security.md": { page: PAGE_CATALOG.find((p) => p.path === "/security"), body: readLegalClean("security.md"), related: ["./cryptography.md", "./support.md", "./overview.md"] },
};

const okfEntries = Object.entries(okfSources);
for (const [okfPath, entry] of okfEntries) {
  const { page, body, related } = entry;
  const relFilename = okfPath.replace(/^\/okf\//, "");
  const frontmatter = `---
type: ${page.schemaType}
title: "${page.title.replace(/"/g, '\\"')}"
description: "${page.llmsDescription.replace(/"/g, '\\"')}"
resource: ${absUrl(page.path)}
tags: [${page.tags.join(", ")}]
timestamp: ${page.lastmod}T00:00:00Z
---`;
  const relatedLinks = related
    .map((r) => {
      const target = okfSources[`/okf/${r.replace(/^\.\//, "")}`];
      return target ? `- [${target.page.shortTitle}](${r})` : null;
    })
    .filter(Boolean)
    .join("\n");

  writeOut(
    `okf/${relFilename}`,
    `${frontmatter}\n\n${body}\n\n## Related Concepts\n\n${relatedLinks}`
  );
}

const okfIndex = `---
type: Catalog
title: "Liso Open Knowledge Format (OKF) Bundle"
description: "Cross-linked Markdown concept index for Liso 2 (lisovault.com): zero-knowledge password manager, encrypted file vault, CLI/MCP server, Cloudflare self-hosting, cryptography, and pricing."
resource: ${SITE_META.url}/
tags: [liso, okf, password-manager, zero-knowledge, mcp, self-hosted]
timestamp: ${LAST_UPDATED}T00:00:00Z
---

# Liso Open Knowledge Format (OKF v0.1) Index

Canonical site: ${SITE_META.url}/ | Discovery: [llms.txt](${SITE_META.url}/llms.txt) | [ai-catalog.json](${SITE_META.url}/.well-known/ai-catalog.json)

## Concept Files

${okfEntries
  .map(([okfPath, { page }]) => {
    const file = okfPath.replace(/^\/okf\//, "");
    return `- [${page.shortTitle}](./${file}) (${page.schemaType}) — ${page.llmsDescription}`;
  })
  .join("\n")}
`;
writeOut("okf/index.md", okfIndex);

console.log(
  `Generated SEO/AEO/GEO assets: robots.txt, sitemap.xml (${PAGE_CATALOG.length} URLs), llms.txt, llms-full.txt, pricing.md, SKILL.md, ai-catalog.json, ${PAGE_CATALOG.length} page Markdown mirrors, and ${okfEntries.length + 1} OKF files.`
);
