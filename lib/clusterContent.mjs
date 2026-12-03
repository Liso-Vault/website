/**
 * Verified single source of truth for dedicated 1-on-1 comparison pages (/vs/*)
 * and developer / self-hosting technical guides (/guides/*).
 *
 * Every Liso claim is verified against the Liso v2 codebase:
 * - packages/crypto-spec/SPEC.md
 * - cloud/quotas/src/plans.ts
 * - dart/cli/README.md
 * - selfhost/README.md
 *
 * Competitor facts are strictly neutral, dated (2026-12-03), and honest about
 * where each alternative is stronger.
 */

export const VS_COMPARISONS = [
  {
    slug: "bitwarden",
    competitor: "Bitwarden",
    shortLabel: "Liso vs Bitwarden",
    path: "/vs/bitwarden",
    mdPath: "/vs/bitwarden.md",
    title: "Liso vs Bitwarden (2026) — Open-Source Vaults Compared",
    description:
      "Honest 2026 comparison of Liso 2 vs Bitwarden across cryptography, zero-email accounts, encrypted file vaults, Cloudflare self-hosting, MCP, and pricing.",
    eyebrow: "Open-Source Password Manager Comparison",
    h1: "Liso 2 vs Bitwarden",
    summary:
      "Both Liso 2 and Bitwarden are open-source, zero-knowledge password managers with free unlimited-device sync. Liso 2 differs by removing email logins (24-word BIP-39 phrase), using post-quantum cryptography (XChaCha20-Poly1305 + Argon2id + X-Wing + ML-DSA-65), adding a foldered encrypted file vault with local RAM previews, offering serverless Cloudflare Workers self-hosting, and shipping a 36-tool approval-gated MCP server for AI agents. Bitwarden remains stronger today if you need an established multi-year external audit history, $10/yr hosted TOTP, or enterprise SSO/SCIM.",
    rows: [
      {
        criterion: "Account identity",
        liso: "No email or username (UUIDv7 + 24-word BIP-39 recovery phrase)",
        other: "Email address + master password",
      },
      {
        criterion: "Encryption & KDF",
        liso: "XChaCha20-Poly1305-IETF + Argon2id (64 MiB) + X-Wing (ML-KEM-768) + ML-DSA-65",
        other: "AES-256-CBC + HMAC-SHA256; PBKDF2 or Argon2id",
      },
      {
        criterion: "Open-source license",
        liso: "AGPL-3.0 (apps, extension, sync server) + Apache-2.0 (spec, CLI, SDKs)",
        other: "GPL-3.0 (clients/core server) + source-available commercial server parts",
      },
      {
        criterion: "Encrypted file storage",
        liso: "Dedicated foldered file vault (10 GiB Premium / 5 GiB Lifetime), 64 KiB chunked AEAD, in-RAM previews",
        other: "Per-item file attachments (1 GB included on Premium; extra storage add-on)",
      },
      {
        criterion: "Self-hosting architecture",
        liso: "Serverless Cloudflare Workers + Durable Objects + D1 + optional R2 (fits free tier, no VPS)",
        other: "Official Docker stack (Linux VPS + MSSQL/Postgres) or community Vaultwarden",
      },
      {
        criterion: "AI Agent MCP & CLI",
        liso: "Built-in liso CLI + 36-tool liso mcp with scoped la1 tokens, desktop biometric/OS approvals, output redaction, audit log",
        other: "Official CLI (bw) + @bitwarden/mcp-server (no native desktop biometric approval IPC)",
      },
      {
        criterion: "Built-in 2FA (TOTP)",
        liso: "Free on Self-Hosted & Device-Only; Premium ($19.99/yr) on Liso Cloud",
        other: "Included in Bitwarden Premium (~$10/yr) or standalone Bitwarden Authenticator",
      },
      {
        criterion: "Individual & Lifetime pricing",
        liso: "Free ($0) · Premium $19.99/yr ($2.99/mo) · Lifetime $99 once",
        other: "Free ($0) · Premium ~$10/yr · No lifetime tier",
      },
      {
        criterion: "Families pricing",
        liso: "$39.99/yr ($3.99/mo) for 6 accounts (10 GiB files each)",
        other: "~$40/yr for 6 users (1 GB shared + 1 GB personal attachments)",
      },
      {
        criterion: "Independent external audit",
        liso: "Internal self-audit complete; external crypto + sync audit planned before GA",
        other: "Multiple annual independent third-party audits (Cure53, Insight Risk)",
      },
    ],
    chooseLiso: [
      "You want zero-email accounts so no inbox compromise or password-reset phishing vector exists.",
      "You want a unified encrypted file vault (10 GiB Premium / 5 GiB Lifetime) with local in-RAM previews for PDFs, photos, Office docs, and code.",
      "You want to self-host on Cloudflare Workers Free without paying for or patching a Linux VPS.",
      "You use Claude Code, Cursor, VS Code, Windsurf, or Codex and want approval-gated MCP secrets access with hard blocks on master keys.",
      "You prefer a $99 one-time Lifetime cloud tier instead of a recurring annual renewal.",
    ],
    chooseOther: [
      "You require an established multi-year history of independent third-party audits today.",
      "You want the lowest possible hosted cloud subscription price (~$10/yr for Bitwarden Premium with TOTP).",
      "Your organization requires mature enterprise SSO, SCIM directory sync, or Bitwarden Secrets Manager for large teams.",
    ],
    deepDives: [
      {
        heading: "Zero-email identity & recovery phrase rotation",
        body: "Bitwarden ties every account to an email address used to derive keys and receive security emails. Liso identifies accounts strictly with random UUIDv7 IDs and public keys. Your 24-word BIP-39 recovery phrase wraps a random 256-bit Account Master Key—meaning you can rotate an exposed recovery phrase in Settings → Security without changing your Liso ID, breaking shared vaults, or resetting Safety Numbers.",
      },
      {
        heading: "Integrated encrypted file vault vs item attachments",
        body: "Bitwarden treats files as attachments nested inside individual login items (1 GB on Premium). Liso 2 includes a dedicated foldered encrypted file vault backed by 64 KiB streaming XChaCha20-Poly1305 chunks with bound chunk-index AAD, 10 GiB on Premium (and each member of Liso Families), and local in-memory previews for PDFs, images, audio/video, Office files, archives, Markdown, and code.",
      },
      {
        heading: "Serverless Cloudflare self-hosting & AI agent approvals",
        body: "Bitwarden's official self-hosted deployment requires a Docker host and SQL database. Liso's AGPL-3.0 sync server deploys in 4 commands to Cloudflare Workers Free (Durable Objects + D1 + optional R2) with zero paywalls. For developers, liso mcp adds desktop biometric/OS confirmation dialogs, cryptographically bound la1 tokens, and run_with_secrets stdout/stderr redaction.",
      },
    ],
    migrateExportFormat: "Bitwarden JSON (recommended — preserves folders, custom fields, and TOTP URIs) or Bitwarden CSV",
    migrateSteps: [
      "In Bitwarden Web Vault or Desktop, go to Tools → Export Vault and export as unencrypted .json (preferred) or .csv.",
      "Open Liso 2 (Web, Desktop, Mobile, or CLI) and navigate to Settings → Import Items.",
      "Select your Bitwarden export file—Liso auto-detects Bitwarden format on-device and previews exact item, folder, and 2FA counts before writing.",
      "Confirm the import, verify your items and TOTP codes, and permanently delete the temporary unencrypted export file.",
    ],
    faqs: [
      {
        q: "Can I import my Bitwarden folders and 2FA TOTP secrets into Liso 2?",
        a: "Yes. Exporting from Bitwarden in JSON format preserves item titles, usernames, passwords, URLs, notes, custom fields, folder hierarchy, and otpauth:// TOTP secrets. Liso parses the export strictly on your device and previews every item before committing.",
      },
      {
        q: "Why is Liso Cloud Premium $19.99/yr when Bitwarden Premium is ~$10/yr?",
        a: "Liso Cloud Premium includes 10 GiB of encrypted file storage (up to 2 GiB/file), 100 owned vaults with unlimited sharing, built-in 2FA, Password Health, and Emergency Access—plus there is a $99 Lifetime option and 100% free unrestricted self-hosting on Cloudflare Workers Free.",
      },
      {
        q: "Does Liso have the same third-party audit history as Bitwarden?",
        a: "No—not yet. Bitwarden has completed years of annual third-party audits. Liso 2 has completed an internal security self-audit across cryptography, sync, autofill, and MCP isolation, and an independent external audit of packages/crypto-spec and server/sync is planned before GA.",
      },
      {
        q: "Are Liso's clients and sync server completely open source?",
        a: "Yes. The Flutter apps, Chrome/Firefox extension, and Cloudflare sync server are AGPL-3.0-only; the Vault v2 crypto specification, cross-platform test vectors, SDKs, CLI, MCP server, packs, and selfhost scripts are Apache-2.0.",
      },
    ],
  },
  {
    slug: "vaultwarden",
    competitor: "Vaultwarden",
    shortLabel: "Liso vs Vaultwarden",
    path: "/vs/vaultwarden",
    mdPath: "/vs/vaultwarden.md",
    title: "Liso vs Vaultwarden (2026) — Self-Hosted Sync Compared",
    description:
      "Compare self-hosting Liso on Cloudflare Workers Free vs running Vaultwarden in Docker: zero VPS maintenance, R2 file storage, zero-email auth, and MCP.",
    eyebrow: "Self-Hosted Password Manager Comparison",
    h1: "Liso Self-Hosted vs Vaultwarden",
    summary:
      "Vaultwarden is the gold-standard community Rust server for self-hosting Bitwarden clients via Docker on a VPS or homelab. Liso's official AGPL-3.0 sync server takes a serverless edge approach: deploy directly to Cloudflare Workers Free (Durable Objects + D1 + optional R2) with no Linux VPS to patch, no reverse proxy or TLS renewals, zero license paywalls, native Safety Numbers vault sharing, and built-in liso mcp AI agent approvals.",
    rows: [
      {
        criterion: "Hosting model",
        liso: "Serverless Cloudflare Worker (Durable Objects + D1 + optional R2)",
        other: "Docker container / Rust binary on your Linux VPS, NAS, or homelab",
      },
      {
        criterion: "Monthly infrastructure cost",
        liso: "$0/mo on Cloudflare Workers Free (100k req/day) + 10 GB/mo free R2 ($0 egress)",
        other: "$4–$10/mo VPS or existing homelab hardware + electricity/backups",
      },
      {
        criterion: "TLS, reverse proxy & OS patching",
        liso: "Handled automatically by Cloudflare edge (zero server OS maintenance)",
        other: "You manage Caddy/Nginx/Traefik, TLS certificates, Linux updates, and firewall",
      },
      {
        criterion: "Official vs third-party server",
        liso: "First-party official sync server (server/sync, AGPL-3.0) tested with every client release",
        other: "Unofficial community Rust reimplementation of the Bitwarden API",
      },
      {
        criterion: "Registration lockdown",
        liso: "REGISTRATION_MODE: owner (default, one-time setup QR), invite, or open",
        other: "SIGNUPS_ALLOWED=false + Admin panel invitations",
      },
      {
        criterion: "Offline & air-gapped homelab",
        liso: "Runs locally via wrangler dev or This Device Only offline mode; production sync targets Cloudflare",
        other: "Runs 100% inside a private LAN / Tailscale network with zero cloud dependency",
      },
      {
        criterion: "Encrypted file storage",
        liso: "Optional Cloudflare R2 binding (64 KiB chunked streaming AEAD, local RAM previews)",
        other: "Local disk volume attachments inside Docker container",
      },
      {
        criterion: "Feature paywalls",
        liso: "None — 2FA, Password Health, Emergency Access, unlimited vaults & sharing all unlocked free",
        other: "None — Bitwarden Premium/Organization features unlocked free",
      },
      {
        criterion: "Shared vault verification",
        liso: "X-Wing (ML-KEM-768) sealed keys + out-of-band Safety Numbers + key rotation on removal",
        other: "Bitwarden Organizations & Collections",
      },
      {
        criterion: "AI Agent MCP & CLI",
        liso: "Native liso CLI + 36-tool approval-gated liso mcp server included",
        other: "Bitwarden CLI + community/official MCP wrappers",
      },
    ],
    chooseLiso: [
      "You want $0 self-hosting without maintaining a Linux VPS, Docker daemon, reverse proxy, or SSL certificates.",
      "You want a first-party, officially supported AGPL-3.0 sync server guaranteed to stay in sync with mobile, desktop, web, and CLI releases.",
      "You want built-in encrypted file previews backed by Cloudflare R2 (10 GB free, zero egress fees).",
      "You want zero-email accounts, Safety Numbers for family sharing, and native approval-gated MCP for AI coding agents.",
    ],
    chooseOther: [
      "You want 100% on-premise LAN-only hosting on a Raspberry Pi, Synology NAS, or home server with zero Cloudflare dependency.",
      "You already have a mature Docker/Proxmox homelab stack with automated local SQLite/Postgres backups.",
      "You specifically want to use Bitwarden's existing desktop/mobile/browser ecosystem.",
    ],
    deepDives: [
      {
        heading: "Zero-ops Cloudflare Workers Free vs VPS operations",
        body: "Running Vaultwarden safely requires a VPS or home server with reverse proxy (Caddy/Nginx), automated backups, fail2ban/firewall rules, and OS security updates. Liso's sync server runs on per-account and per-vault SQLite Durable Objects with WebSocket hibernation, so idle connections cost nothing and a personal or family server fits cleanly inside Cloudflare's free tier.",
      },
      {
        heading: "First-party protocol parity & zero-knowledge guarantees",
        body: "Because Liso's server/sync is the exact same open-source codebase that powers Liso Cloud (minus the closed billing/quota PolicyHook), self-hosters never face API drift or broken client updates. Even though your Worker runs on Cloudflare's edge, every vault record, title, 2FA secret, and 64 KiB file chunk is encrypted on your device with XChaCha20-Poly1305 before transmission.",
      },
      {
        heading: "Locking down sign-ups with one-time setup QR codes",
        body: "Running selfhost/deploy.sh provisions D1, applies SQL migrations, deploys your Worker in REGISTRATION_MODE=owner by default, and prints a one-time setup code and QR code. Once you enroll your admin account, nobody else can register without an explicit invite code you mint.",
      },
    ],
    migrateExportFormat: "Bitwarden / Vaultwarden JSON export",
    migrateSteps: [
      "Deploy your own Liso server in under 5 minutes with selfhost/deploy.sh (or start on Liso Cloud / This Device Only).",
      "In your Vaultwarden Web Vault, go to Tools → Export Vault and save as .json.",
      "Open Liso 2, connect to your self-hosted Worker URL, and go to Settings → Import Items.",
      "Select the Vaultwarden JSON export, review the preview (items, folders, 2FA secrets), commit, and securely erase the export file.",
    ],
    faqs: [
      {
        q: "Does Cloudflare ever see my passwords if I self-host Liso on Cloudflare Workers?",
        a: "No. Everything—passwords, notes, item titles, TOTP secrets, and 64 KiB file chunks—is encrypted on your device using XChaCha20-Poly1305 before leaving the client. Your Cloudflare Worker and Durable Objects only store authenticated ciphertext and operational sync metadata.",
      },
      {
        q: "Can I self-host Liso on Docker without Cloudflare?",
        a: "Today Liso's production sync server is built natively for Cloudflare Workers, Durable Objects, D1, and optional R2 (you can also run it locally with wrangler dev or use completely offline This Device Only mode). If strict LAN-only Docker hosting without Cloudflare is a hard requirement, Vaultwarden is a better fit today.",
      },
      {
        q: "How much traffic does Cloudflare Workers Free allow for a family Liso server?",
        a: "Cloudflare Workers Free includes 100,000 requests/day and D1 databases up to 500 MB, while Durable Object WebSocket hibernation avoids idle duration charges. For typical personal or 6-person family vault syncing, usage stays well within the free tier.",
      },
      {
        q: "Are 2FA codes, Password Health, and Emergency Access unlocked on self-hosted Liso?",
        a: "Yes. Self-hosted Liso uses the open-source AGPL-3.0 PolicyHook default with zero paywalls, zero license keys, and every client capability enabled free.",
      },
    ],
  },
  {
    slug: "1password",
    competitor: "1Password",
    shortLabel: "Liso vs 1Password",
    path: "/vs/1password",
    mdPath: "/vs/1password.md",
    title: "Liso vs 1Password (2026) — Open-Source Alternative",
    description:
      "Compare Liso 2 vs 1Password: open-source code, free & $99 Lifetime plans, zero-email accounts, free Cloudflare self-hosting, and approval-gated MCP.",
    eyebrow: "Open-Source 1Password Alternative",
    h1: "Liso 2 vs 1Password",
    summary:
      "1Password is a polished, proprietary password manager with a strong enterprise track record, SOC 2 Type II compliance, and mature SCIM/SSO tooling. Liso 2 is a verifiable open-source alternative (AGPL-3.0 apps/sync, Apache-2.0 crypto spec/SDKs/CLI) with a free forever tier, a $99 Lifetime plan, free Cloudflare self-hosting, zero app telemetry, a 10 GiB encrypted file vault, and native approval-gated MCP access for AI coding agents.",
    rows: [
      {
        criterion: "Source code & verifiability",
        liso: "100% open-source clients, sync server, byte-level crypto spec, and cross-platform test vectors",
        other: "Proprietary (closed-source clients and cloud infrastructure)",
      },
      {
        criterion: "Free forever tier",
        liso: "Yes — unlimited passwords & devices on Liso Cloud Free, plus free unrestricted Self-Hosted & Device-Only",
        other: "No free tier (14-day trial only, then paid subscription required)",
      },
      {
        criterion: "Individual & Lifetime pricing",
        liso: "Free ($0) · Premium $19.99/yr ($2.99/mo) · Lifetime $99 once",
        other: "Individual ~$35.88/yr ($2.99/mo billed annually) · No lifetime option",
      },
      {
        criterion: "Family pricing",
        liso: "Liso Families $39.99/yr for up to 6 private accounts (10 GiB files each)",
        other: "Families ~$59.88/yr for up to 5 users (1 GB document storage each)",
      },
      {
        criterion: "Account identity & recovery",
        liso: "No email required; 24-word BIP-39 recovery phrase + printable Emergency Kit PDF",
        other: "Email address + 34-character Secret Key + account password + Emergency Kit",
      },
      {
        criterion: "Self-hosting & offline mode",
        liso: "Full Cloudflare Workers self-hosting OR completely offline This Device Only mode",
        other: "1Password Cloud only (no self-hosting or standalone offline vault mode in 1Password 8)",
      },
      {
        criterion: "Encrypted file storage",
        liso: "10 GiB Premium / 5 GiB Lifetime (up to 2 GiB/file) with local RAM previews for PDFs, media, Office, code",
        other: "1 GB document storage on Individual/Families",
      },
      {
        criterion: "CLI & AI Agent MCP",
        liso: "Apache-2.0 liso CLI + built-in 36-tool liso mcp with scoped la1 tokens, biometric/OS approvals, output redaction",
        other: "Official op CLI + Service Accounts + community MCP wrappers",
      },
      {
        criterion: "App analytics & telemetry",
        liso: "Zero analytics, ads, or crash-reporting SDKs in any app, extension, CLI, or web vault",
        other: "Diagnostic telemetry enabled with opt-out settings",
      },
      {
        criterion: "Enterprise compliance & audits",
        liso: "Internal self-audit complete; external crypto/sync audit planned before GA; consumer/dev focused",
        other: "SOC 2 Type II, ISO 27001, SCIM/SSO, Travel Mode, and a decade+ of external audits",
      },
    ],
    chooseLiso: [
      "You want verifiable open-source cryptography (XChaCha20-Poly1305 + Argon2id via libsodium) instead of trusting closed-source binaries.",
      "You want a free forever sync tier, a lower-cost Premium ($19.99/yr) / Families ($39.99/yr for 6) plan, or a $99 one-time Lifetime option.",
      "You want to self-host on your own Cloudflare account or run strictly offline without cloud lock-in.",
      "You want 10× more encrypted file storage (10 GiB vs 1 GB) with local in-RAM previews and zero telemetry in any app.",
      "You want native human-approved MCP integration for Claude Code, Cursor, VS Code, Windsurf, or Codex.",
    ],
    chooseOther: [
      "You are buying for a company that requires SOC 2 Type II, SCIM/Okta/Entra ID directory sync, or Extended Access Management.",
      "You want mature Travel Mode, Watchtower business admin dashboards, and a long-established commercial vendor SLA.",
      "You rely on 1Password's SSH agent / Git commit signing integrations today.",
    ],
    deepDives: [
      {
        heading: "Open-source verifiability vs proprietary trust",
        body: "1Password publishes a respected security design whitepaper, but its clients and servers remain closed source. Liso publishes the complete Vault v2 specification (packages/crypto-spec/SPEC.md), shared cross-platform JSON test vectors verified identically in Dart and TypeScript, and the full AGPL-3.0 source for every client and sync server.",
      },
      {
        heading: "10 GiB encrypted file vault & zero-lock-in self-hosting",
        body: "1Password 8 removed local-only vaults and caps Individual storage at 1 GB. Liso 2 gives you three first-class modes—Liso Cloud (10 GiB files on Premium and per Families member), free unrestricted Cloudflare self-hosting (with optional R2), or offline This Device Only—and lets you export encrypted .liso backups or standard CSV/JSON anytime.",
      },
      {
        heading: "Native approval-gated MCP vs CLI wrappers",
        body: "Both tools offer strong developer CLIs (liso run and op run) to inject secrets without .env files. Liso goes further for AI coding agents by baking a 36-tool MCP server directly into liso with scoped la1 tokens, desktop biometric or native OS confirmation dialogs, output redaction in run_with_secrets, and a hash-chained local audit log.",
      },
    ],
    migrateExportFormat: "1Password .1pux export (recommended — preserves custom fields, tags, and 2FA secrets) or 1Password CSV",
    migrateSteps: [
      "In the 1Password desktop app, select your vault and choose File → Export → 1Password Unencrypted Export (.1pux).",
      "Open Liso 2 and go to Settings → Import Items (or run liso import in the CLI).",
      "Choose your .1pux file—Liso parses it locally on your device and shows a preview of logins, cards, notes, tags, and TOTP codes.",
      "Confirm the import, verify your entries, and securely delete the temporary .1pux file.",
    ],
    faqs: [
      {
        q: "Does Liso have an Emergency Kit like 1Password?",
        a: "Yes. When you create a Liso 2 vault, Liso generates a printable Emergency Kit PDF containing your 24-word BIP-39 recovery phrase and account details so you can store an offline backup safely.",
      },
      {
        q: "How much cheaper is Liso Families than 1Password Families?",
        a: "Liso Families is $39.99/year (or $3.99/month) for up to 6 private accounts—each with 10 GiB of encrypted files, built-in 2FA, Password Health, and Emergency Access—compared to roughly $59.88/year for 5 users on 1Password Families.",
      },
      {
        q: "Can I import 1Password .1pux files directly into Liso?",
        a: "Yes. Liso 2 includes a declarative on-device 1Password importer supporting .1pux and CSV exports with preview-before-commit.",
      },
      {
        q: "Does Liso support SSH agent forwarding like 1Password?",
        a: "Yes for POSIX systems (macOS and Linux): the open-source liso CLI includes `liso ssh-agent`, which serves Ed25519 SSH keys directly from your unlocked vault over a local SSH_AUTH_SOCK Unix socket without writing plaintext keys to ~/.ssh. 1Password also supports SSH agent integration natively on Windows and Git commit signing inside its desktop app.",
      },
    ],
  },
  {
    slug: "keepassxc",
    competitor: "KeePassXC",
    shortLabel: "Liso vs KeePassXC",
    path: "/vs/keepassxc",
    mdPath: "/vs/keepassxc.md",
    title: "Liso vs KeePassXC (2026) — Local-First Vaults Compared",
    description:
      "Compare Liso 2 vs KeePassXC: both offer zero-telemetry local storage, while Liso adds realtime WebSocket sync, shared vaults, chunked files, and MCP.",
    eyebrow: "Local-First Open-Source Vault Comparison",
    h1: "Liso 2 vs KeePassXC",
    summary:
      "KeePassXC is the gold standard for single-file (.kdbx) offline password storage with zero telemetry and decades of ecosystem tooling. Liso 2 preserves that local-first, zero-app-telemetry foundation—including an offline This Device Only mode—while eliminating .kdbx sync conflicts through per-record encrypted realtime WebSocket sync (on Liso Cloud or your own Cloudflare Worker), chunked encrypted file previews, QR device pairing, Safety Number vault sharing, and an approval-gated MCP server.",
    rows: [
      {
        criterion: "Storage & sync model",
        liso: "Local encrypted SQLite + per-record CRDT/optimistic-locked WebSocket sync (Cloud, Self-Host, or Offline)",
        other: "Single encrypted .kdbx database file; DIY sync via Syncthing, WebDAV, iCloud, or Dropbox",
      },
      {
        criterion: "Multi-device sync conflicts",
        liso: "Record-level sync with 20-version / 90-day revision history—no whole-file merge conflicts",
        other: "Editing on two devices offline can produce conflicted .kdbx copies requiring manual merge",
      },
      {
        criterion: "Encryption & KDF",
        liso: "XChaCha20-Poly1305-IETF + Argon2id (64 MiB default) via libsodium",
        other: "AES-256 / ChaCha20 / Twofish + Argon2id / Argon2d (.kdbx v4)",
      },
      {
        criterion: "Mobile & web support",
        liso: "First-party iOS, Android, macOS, Web (app.lisovault.com), plus Windows/Linux/Extension rolling out",
        other: "Desktop-only (Windows/macOS/Linux); mobile relies on third-party apps (KeePassDX, Strongbox, Keepassium)",
      },
      {
        criterion: "Encrypted file vault",
        liso: "Streaming 64 KiB chunked AEAD files (up to 2 GiB/file) with local RAM previews—doesn't bloat vault DB",
        other: "Binary attachments embedded directly inside the single .kdbx file (slows sync for large files)",
      },
      {
        criterion: "Shared vaults & Emergency Access",
        liso: "Role-based shared vaults (X-Wing SealPQ + Safety Numbers) + Emergency Access (up to 5 contacts)",
        other: "Shared .kdbx files with shared master password/keyfile (no granular per-member revocation or roles)",
      },
      {
        criterion: "Device onboarding",
        liso: "24-word BIP-39 phrase OR hardened QR pairing (ephemeral X-Wing + 6-digit HMAC confirmation)",
        other: "Manually copy .kdbx file + optional keyfile to each device",
      },
      {
        criterion: "AI Agent MCP & CLI",
        liso: "Built-in liso CLI + 36-tool liso mcp with scoped tokens, biometric/OS approvals, and audit log",
        other: "keepassxc-cli (no native approval-gated MCP server)",
      },
      {
        criterion: "Client telemetry",
        liso: "Zero analytics, ads, or crash SDKs in any Liso app, extension, CLI, or web vault",
        other: "Zero telemetry",
      },
      {
        criterion: "Price",
        liso: "$0 forever (Offline, Self-Hosted, or Cloud Free) · Optional Cloud Premium $19.99/yr / Lifetime $99",
        other: "$0 (open source; some third-party iOS/macOS clients charge separately)",
      },
    ],
    chooseLiso: [
      "You want KeePassXC's zero-telemetry, local-first ethos without managing Syncthing/WebDAV .kdbx sync conflicts across phone and desktop.",
      "You want first-party apps across Web, iOS, Android, and desktop backed by a single verified libsodium engine.",
      "You want to store large encrypted files (PDFs, scans, media up to 2 GiB) without bloating a single database file.",
      "You want shared vaults with Owner/Admin/Editor/Viewer roles, Safety Numbers, and Emergency Access.",
      "You want a built-in, human-approved MCP server for AI coding agents.",
    ],
    chooseOther: [
      "You strictly want the decades-old open .kdbx file format compatible with dozens of independent clients (KeePassDX, Strongbox, Keepassium).",
      "You want hardware YubiKey HMAC-SHA1 challenge-response database unlock on an air-gapped desktop with zero server component.",
      "You already have a Syncthing/Nextcloud workflow that fits your needs.",
    ],
    deepDives: [
      {
        heading: "Record-level encrypted sync vs whole-file .kdbx syncing",
        body: "Because KeePassXC stores everything in one .kdbx file, editing a login on your phone and desktop simultaneously over Dropbox or Syncthing can create conflict copies. Liso encrypts every item, folder, and 64 KiB file chunk individually with XChaCha20-Poly1305 and syncs deltas in real time with optimistic locking and 20-version history—either on Liso Cloud or your own Cloudflare Worker.",
      },
      {
        heading: "True role-based vault sharing without sharing master passwords",
        body: "Sharing passwords with a spouse or teammate in KeePass usually means sharing a single .kdbx database password. Liso seals each shared vault's symmetric key directly to every member's X-Wing post-quantum public key, verifies identities with Safety Numbers, supports Owner/Admin/Editor/Viewer roles, and rotates the vault key automatically when a member is removed.",
      },
      {
        heading: "Offline This Device Only mode stays 100% free",
        body: "If you never want a sync server at all, Liso's This Device Only mode keeps your vault strictly inside a local encrypted SQLite database with built-in 2FA codes, Password Health, and encrypted .liso backups unlocked forever at $0.",
      },
    ],
    migrateExportFormat: "KeePass / KeePassXC XML 2.x export (recommended — preserves groups, custom attributes, and TOTP) or CSV",
    migrateSteps: [
      "In KeePassXC, open your database and go to Database → Export → XML File (KeePass 2.x format).",
      "Open Liso 2 (This Device Only, Self-Hosted, or Liso Cloud) and go to Settings → Import Items.",
      "Select the KeePass XML file—Liso auto-detects groups/folders, logins, notes, and TOTP secrets locally and shows a preview before committing.",
      "Confirm the import and securely delete the temporary unencrypted XML export.",
    ],
    faqs: [
      {
        q: "Can I use Liso completely offline like KeePassXC?",
        a: "Yes. Choose This Device Only during setup and Liso never connects to a sync server. Every local feature—including 2FA TOTP codes and Password Health—is free with no paywalls, and you can export passphrase-encrypted .liso backups anytime.",
      },
      {
        q: "Does Liso import KeePassXC .xml exports with folder hierarchy?",
        a: "Yes. Liso's KeePass XML importer maps KeePass groups to Liso folders and imports logins, notes, custom fields, and TOTP secrets strictly on your device.",
      },
      {
        q: "Why does Liso use a 24-word recovery phrase instead of a .kdbx keyfile?",
        a: "A standard BIP-39 24-word phrase (256-bit entropy; 12-word phrases are also accepted on recovery) is easy to write down or print on your Emergency Kit PDF and lets you restore your encrypted account across Web, mobile, desktop, and CLI without transferring binary keyfiles.",
      },
      {
        q: "Can I leave Liso later without vendor lock-in?",
        a: "Yes. Export anytime as an encrypted .liso backup or unencrypted JSON/CSV, and Liso's clients, format spec, and sync server are open source.",
      },
    ],
  },
  {
    slug: "proton-pass",
    competitor: "Proton Pass",
    shortLabel: "Liso vs Proton Pass",
    path: "/vs/proton-pass",
    mdPath: "/vs/proton-pass.md",
    title: "Liso vs Proton Pass (2026) — Privacy Vaults Compared",
    description:
      "Compare Liso 2 vs Proton Pass: standalone zero-email accounts, free Cloudflare self-hosting, XChaCha20-Poly1305 encryption, AI agent MCP, and pricing.",
    eyebrow: "Privacy Password Manager Comparison",
    h1: "Liso 2 vs Proton Pass",
    summary:
      "Proton Pass is an open-source password manager tightly integrated with the Proton ecosystem (Proton Mail, VPN, Drive, and SimpleLogin email aliases) with free cloud TOTP and a Cure53 audit. Liso 2 is built for users who want standalone zero-email identity (not tied to any email account), free unrestricted self-hosting on Cloudflare Workers, completely offline device-only mode, lower standalone pricing ($19.99/yr Premium, $39.99/yr Families for 6), and a built-in 36-tool approval-gated MCP server for AI agents.",
    rows: [
      {
        criterion: "Account identity & ecosystem",
        liso: "Standalone zero-email account (random UUIDv7 + 24-word BIP-39 recovery phrase)",
        other: "Requires a Proton account (tied to Proton ecosystem login)",
      },
      {
        criterion: "Self-hosting & offline mode",
        liso: "Free unrestricted Cloudflare Workers self-hosting OR completely offline This Device Only mode",
        other: "Proton Cloud only (no self-hosting)",
      },
      {
        criterion: "Cryptography",
        liso: "XChaCha20-Poly1305-IETF + Argon2id (64 MiB) via libsodium (public SPEC.md + shared test vectors)",
        other: "AES-256-GCM + OpenPGP (Argon2 / bcrypt)",
      },
      {
        criterion: "Encrypted file storage",
        liso: "Foldered encrypted file vault (10 GiB Premium & per Families seat / 5 GiB Lifetime) with local RAM previews",
        other: "File attachments (10 GB on Pass Plus)",
      },
      {
        criterion: "Built-in 2FA (TOTP)",
        liso: "Free on Self-Hosted & Device-Only; Premium ($19.99/yr) on Liso Cloud",
        other: "Included on Free & Pass Plus (up to 3/unlimited depending on tier)",
      },
      {
        criterion: "Hide-My-Email aliases",
        liso: "Not bundled (pair with any external alias service)",
        other: "Built-in SimpleLogin aliases (10 Free / unlimited on Pass Plus)",
      },
      {
        criterion: "AI Agent MCP & CLI",
        liso: "Apache-2.0 liso CLI + 36-tool liso mcp with scoped la1 tokens, biometric/OS approvals, output redaction",
        other: "CLI beta; no built-in human-approved MCP server",
      },
      {
        criterion: "Individual & Lifetime pricing",
        liso: "Free ($0) · Premium $19.99/yr ($2.99/mo) · Lifetime $99 once",
        other: "Free ($0) · Pass Plus ~$35.88/yr (promos vary) · Occasional Lifetime promos",
      },
      {
        criterion: "Family pricing",
        liso: "Liso Families $39.99/yr for 6 accounts (10 GiB files each)",
        other: "Pass Family ~$59.88/yr for 6 users",
      },
      {
        criterion: "Independent external audit",
        liso: "Internal self-audit complete; external crypto + sync audit planned before GA",
        other: "Independently audited by Cure53",
      },
    ],
    chooseLiso: [
      "You want a standalone vault with zero email dependency rather than tying passwords to an email provider.",
      "You want the freedom to self-host on Cloudflare Workers Free or run completely offline on your device.",
      "You want lower standalone annual pricing ($19.99/yr Premium, $39.99/yr Families for 6) or a standard $99 Lifetime plan.",
      "You want zero telemetry SDKs compiled into any client build and a built-in approval-gated MCP server for AI coding agents.",
    ],
    chooseOther: [
      "You already pay for Proton Unlimited and want bundled Mail, VPN, Drive, and unlimited SimpleLogin Hide-My-Email aliases.",
      "You want built-in email aliasing inside your password manager.",
      "You require a completed Cure53 external audit report today.",
    ],
    deepDives: [
      {
        heading: "Standalone zero-email vaults vs single-provider bundles",
        body: "Putting your email, recovery inbox, and password vault under a single account increases blast radius if that account is ever locked or compromised. Liso decouples your vault from email completely—no email address is stored, and you can move between Liso Cloud, your own Cloudflare Worker, and local-only storage whenever you choose.",
      },
      {
        heading: "Self-hosting and offline freedom",
        body: "Proton Pass is open source on the client side, but sync requires Proton's hosted servers. Liso open-sources its sync server too (AGPL-3.0) so you can run the entire stack on your own Cloudflare account for $0 with every feature unlocked.",
      },
      {
        heading: "Built for developers and AI coding assistants",
        body: "Liso ships a native Apache-2.0 CLI (liso run) and a 36-tool MCP server (liso mcp) that gives Claude Code, Cursor, VS Code, Windsurf, and Codex scoped, human-approved access to non-sensitive project vaults while cryptographically hard-blocking recovery phrases and master passwords.",
      },
    ],
    migrateExportFormat: "Proton Pass JSON / ZIP export (recommended) or CSV",
    migrateSteps: [
      "In Proton Pass (Web, Extension, or Desktop), go to Settings → Export and choose JSON (unencrypted ZIP) or CSV.",
      "Open Liso 2 and navigate to Settings → Import Items.",
      "Select your Proton Pass export—Liso auto-detects Proton Pass format on-device and previews vaults, logins, notes, and TOTP codes.",
      "Confirm the import and securely delete the temporary export archive.",
    ],
    faqs: [
      {
        q: "Can I migrate directly from Proton Pass to Liso 2?",
        a: "Yes. Liso 2 includes a dedicated on-device Proton Pass importer supporting Proton Pass JSON/ZIP and CSV exports with preview-before-commit.",
      },
      {
        q: "Does Liso offer email aliases like Proton Pass / SimpleLogin?",
        a: "No. Liso stays focused on end-to-end encrypted passwords, 2FA, files, sharing, self-hosting, and CLI/MCP secrets workflows—you can pair it with SimpleLogin, Addy.io, DuckDuckGo Email Protection, or Fastmail masked emails.",
      },
      {
        q: "Does Liso have a permanent Lifetime plan?",
        a: "Yes. Liso Cloud Lifetime is $99 one-time for 1 account, including 5 GiB of encrypted files (800 MiB/file), 50 owned vaults, built-in 2FA, Password Health, Emergency Access, and unlimited sharing.",
      },
      {
        q: "Does Liso Cloud store my email address for billing?",
        a: "Liso accounts have no email address. App Store / Google Play purchases validate via RevenueCat using only your random Liso account ID; Web/Desktop purchases use Dodo Payments as Merchant of Record for tax receipts while linking your plan strictly to your random account ID.",
      },
    ],
  },
];

export const DEV_GUIDES = [
  {
    slug: "claude-code-mcp-secrets",
    shortLabel: "Claude Code MCP Secrets",
    parent: { name: "CLI & MCP", path: "/cli-mcp" },
    path: "/guides/claude-code-mcp-secrets",
    mdPath: "/guides/claude-code-mcp-secrets.md",
    title: "Give Claude Code Vault Secrets Safely via Liso MCP",
    description:
      "Connect Claude Code to your encrypted Liso vault with scoped la1 tokens, desktop biometric approvals, run_with_secrets output redaction, and local audit logs.",
    eyebrow: "AI Agent Security Guide · Claude Code + MCP",
    h1: "How to Give Claude Code Access to Secrets Safely (Without .env Files)",
    summary:
      "Pasting API keys into plaintext .env files or Claude Code's chat context exposes production credentials to prompt injection, git leaks, and cloud conversation logs. With liso mcp, you configure Claude Code in one command using a scoped la1.<id>.<key> agent token restricted to specific vaults or folders, require human biometric/OS approval before secret reads, inject keys directly into child processes via run_with_secrets (with automatic stdout/stderr redaction), and hard-block your recovery phrase and master password at the cryptographic layer.",
    totalTime: "PT5M",
    howToName: "How to connect Claude Code to Liso via liso mcp",
    howToDescription:
      "Set up scoped, human-approved vault secrets access for Claude Code in under 5 minutes without exposing plaintext .env files or master keys.",
    steps: [
      {
        id: "install",
        name: "Install the liso CLI and unlock a session",
        text: "Install the signed Apache-2.0 liso binary, sign in via QR pairing (liso login --qr) or your 24-word recovery phrase, and export a time-limited session key (12h max / 2h idle default).",
        code: `# Install liso CLI (verifies SHA-256 and optional Sigstore cosign)
curl -fsSLO https://raw.githubusercontent.com/Liso-Vault/liso/main/dart/cli/install/install.sh
bash install.sh --require-cosign

# Pair with your unlocked Liso app and start a local session
liso login --qr
export LISO_SESSION="$(liso unlock --raw)"`,
      },
      {
        id: "profile",
        name: "Create a least-privilege profile for Claude Code",
        text: "Scope Claude Code strictly to a non-production vault, folder, or tag—and enable --exec so Claude can run commands with injected secrets without reading raw values into context.",
        code: `# Restrict Claude Code to the "Staging" folder in your "Work" vault
liso mcp profile add claude-dev \\
  --vault Work \\
  --folder Staging \\
  --exec \\
  --approval first-use \\
  --ttl 12h`,
      },
      {
        id: "setup",
        name: "Write Claude Code's MCP config automatically",
        text: "Run liso mcp setup to mint a cryptographically bound la1.<id>.<key> token for that profile, back up ~/.claude.json, and merge the liso MCP server entry with private 0600 file permissions.",
        code: `liso mcp setup \\
  --client claude-code \\
  --profile claude-dev \\
  --create-token \\
  --write`,
      },
      {
        id: "approvals",
        name: "Link desktop biometric approvals and run doctor",
        text: "Optionally link the Liso desktop app over HMAC-SHA256 local IPC for Touch ID / biometric confirmations (otherwise Liso falls back to a native macOS/Linux/Windows OS dialog), then verify with liso mcp doctor.",
        code: `# Route approvals to the Liso desktop app (optional; native OS dialog works out of the box)
liso mcp link-app

# Verify account, token validity, approver health, and ~/.claude.json wiring
liso mcp doctor`,
      },
      {
        id: "audit",
        name: "Use run_with_secrets and audit every call locally",
        text: "Ask Claude Code to execute deploy or test commands via run_with_secrets with liso:// references so credentials never enter the LLM transcript, and inspect the hash-chained local audit log anytime.",
        code: `# Tail the hash-chained local audit log (never uploaded to any server)
liso mcp audit tail

# Immediately revoke every active session key and agent token on this machine
liso lock`,
      },
    ],
    securityRows: [
      {
        threat: "Prompt injection asks Claude for your recovery phrase",
        defense: "Hard-blocked in every mode (even --approval none): arguments, labels, BIP-39 checksums against your Recovery Auth key, Argon2id password slot, and encoded in-memory keys are all blocked before output.",
      },
      {
        threat: "Agent prints an injected API key to stdout/stderr",
        defense: "run_with_secrets injects liso:// secrets into argv (no shell), strips LISO_* env vars, and redacts raw, base64, URL-encoded, JSON-escaped, and hex forms of every secret from command output.",
      },
      {
        threat: "Compromised script tries to run liso export with the agent token",
        defense: "Normal CLI commands reject la1.<id>.<key> tokens with exit code 8. Editing the profile policy on disk invalidates the token's authenticated XChaCha20 kid hash.",
      },
      {
        threat: "Agent probes for secrets in your personal or finance vaults",
        defense: "Items outside the profile's --vault / --folder / --tag scope return identical not-found responses so the agent cannot enumerate restricted vaults.",
      },
    ],
    faqs: [
      {
        q: "Where does liso mcp setup write Claude Code's configuration?",
        a: "liso mcp setup --client claude-code --create-token --write backs up ~/.claude.json, merges the liso MCP server entry with your scoped LISO_AGENT_TOKEN, and enforces private 0600 file permissions.",
      },
      {
        q: "Does Claude Code ever see my master password or Liso session key?",
        a: "No. Claude Code only receives a scoped la1.<id>.<key> agent token bound to a single profile's vault/folder/tag rules and TTL. Your master password, recovery phrase, and full LISO_SESSION never enter Claude Code's environment.",
      },
      {
        q: "What happens if I don't have the Liso desktop app running during a Claude Code session?",
        a: "Liso falls back automatically from desktop app IPC to a native OS confirmation dialog (osascript on macOS, zenity/kdialog on Linux, MessageBoxTimeoutW on Windows) that defaults to Deny after 60 seconds. If no interactive approver is reachable, requests fail closed.",
      },
      {
        q: "Can I use the same Liso MCP setup with OpenAI Codex CLI or Windsurf too?",
        a: "Yes. liso mcp setup supports claude-code, claude-desktop, cursor, vscode, windsurf, and codex—you can mint separate scoped profiles and tokens for each AI coding tool.",
      },
    ],
  },
  {
    slug: "cursor-mcp-secrets",
    shortLabel: "Cursor MCP Secrets",
    parent: { name: "CLI & MCP", path: "/cli-mcp" },
    path: "/guides/cursor-mcp-secrets",
    mdPath: "/guides/cursor-mcp-secrets.md",
    title: "Use Liso MCP in Cursor Without Plaintext .env Files",
    description:
      "Wire Cursor (~/.cursor/mcp.json) to Liso's 36-tool MCP server in one command with scoped la1 tokens, human approvals, and zero-exposure command execution.",
    eyebrow: "AI IDE Security Guide · Cursor + MCP",
    h1: "How to Use Liso MCP in Cursor Without Plaintext .env Files",
    summary:
      "AI IDEs like Cursor index workspace files and invoke terminal tools constantly—making plaintext .env files a high-risk target for accidental prompt inclusion or git commits. Liso's built-in Apache-2.0 liso mcp server connects directly to ~/.cursor/mcp.json in one command, confining Cursor to scoped vaults or folders, prompting you via biometric/OS dialog before sensitive reads, and injecting secrets into test or deploy commands with automatic output redaction.",
    totalTime: "PT5M",
    howToName: "How to connect Cursor to Liso via liso mcp",
    howToDescription:
      "Configure ~/.cursor/mcp.json with a scoped Liso agent token and human-in-the-loop approvals in under 5 minutes.",
    steps: [
      {
        id: "install",
        name: "Install liso CLI and authenticate your machine",
        text: "Install the signed liso binary and link your device via QR code pairing or your 24-word recovery phrase.",
        code: `curl -fsSLO https://raw.githubusercontent.com/Liso-Vault/liso/main/dart/cli/install/install.sh
bash install.sh --require-cosign
liso login --qr
export LISO_SESSION="$(liso unlock --raw)"`,
      },
      {
        id: "profile",
        name: "Create a scoped Cursor MCP profile",
        text: "Create a dedicated profile limited to your development folder or tag so Cursor can never touch personal logins, banking cards, or production keys.",
        code: `liso mcp profile add cursor-dev \\
  --vault Work \\
  --folder Development \\
  --tag agent \\
  --exec \\
  --approval first-use \\
  --ttl 8h`,
      },
      {
        id: "setup",
        name: "Configure ~/.cursor/mcp.json automatically",
        text: "Run liso mcp setup --client cursor to mint the profile-bound la1.<id>.<key> token, back up your existing Cursor MCP config, and write the entry with 0600 permissions.",
        code: `liso mcp setup \\
  --client cursor \\
  --profile cursor-dev \\
  --create-token \\
  --write`,
      },
      {
        id: "verify",
        name: "Verify with liso mcp doctor and reload Cursor",
        text: "Run liso mcp doctor to verify your token, profile scope, and approver path (Liso desktop IPC or native OS dialog), then reload Cursor's MCP servers.",
        code: `liso mcp link-app   # optional: biometric approval in Liso desktop app
liso mcp doctor
liso mcp audit tail`,
      },
    ],
    securityRows: [
      {
        threat: "Workspace indexing sweeps up plaintext .env secrets",
        defense: "Store dev/staging secrets in your encrypted Liso vault instead of on-disk .env files, and run build/test commands via liso run or MCP run_with_secrets.",
      },
      {
        threat: "Cursor calls a secret tool unexpectedly during Composer / Agent mode",
        defense: "Default --approval first-use (or --approval each for strict mode) triggers a Liso desktop biometric prompt or native OS dialog before releasing any secret.",
      },
      {
        threat: "Need to connect VS Code or Windsurf alongside Cursor",
        defense: "Create separate profiles per editor (--client vscode writes User/mcp.json; --client windsurf writes ~/.codeium/windsurf/mcp_config.json) so you can revoke one without affecting the others.",
      },
      {
        threat: "End-of-day security hygiene on a shared laptop",
        defense: "Run liso lock to wipe the local session key and immediately revoke every active agent token across Cursor, Claude Code, and VS Code.",
      },
    ],
    faqs: [
      {
        q: "Does liso mcp setup overwrite my existing MCP servers in ~/.cursor/mcp.json?",
        a: "No. liso mcp setup creates a backup of ~/.cursor/mcp.json first and merges only the liso server entry cleanly while keeping all your other MCP servers intact.",
      },
      {
        q: "Can Cursor create or update dev credentials in Liso as well as read them?",
        a: "Only if you explicitly pass --write on the profile. By default profiles are read-only, and even with --write, creates and destructive actions ask for your explicit approval every time.",
      },
      {
        q: "Does Liso work with Cursor over Streamable HTTP as well as stdio?",
        a: "Yes. Standard stdio is configured automatically by liso mcp setup, and liso mcp --http also supports Streamable HTTP bound strictly to 127.0.0.1 with bearer token and Host/Origin checks.",
      },
      {
        q: "Are MCP calls uploaded to Liso Cloud or any analytics service?",
        a: "Never. The liso CLI and MCP server contain zero analytics or telemetry, and the hash-chained MCP audit log stays strictly on your local disk.",
      },
    ],
  },
  {
    slug: "cloudflare-workers-password-manager",
    shortLabel: "Cloudflare Self-Host Guide",
    parent: { name: "Self-Hosting", path: "/self-host" },
    path: "/guides/cloudflare-workers-password-manager",
    mdPath: "/guides/cloudflare-workers-password-manager.md",
    title: "Self-Host a Password Manager on Cloudflare Workers Free",
    description:
      "Deploy Liso's AGPL-3.0 zero-knowledge sync server on Cloudflare Workers Free with Durable Objects, D1, and optional R2 in under 5 minutes—no VPS or Docker.",
    eyebrow: "Serverless Self-Hosting Tutorial · Cloudflare Workers",
    h1: "How to Self-Host a Zero-Knowledge Password Manager on Cloudflare Workers Free",
    summary:
      "Most self-hosted password managers require an always-on Linux VPS, Docker Compose, reverse proxy, TLS certificate automation, and database backups. Liso's official AGPL-3.0 sync server (server/sync) runs natively on Cloudflare Workers Free using per-account and per-vault SQLite Durable Objects, D1 lookup indexes, and optional R2 storage (10 GB/mo free, $0 egress)—with zero paywalls, zero license keys, and every Liso 2 feature unlocked free.",
    totalTime: "PT5M",
    howToName: "How to deploy Liso's sync server on Cloudflare Workers Free",
    howToDescription:
      "Provision Cloudflare D1, deploy Liso's AGPL-3.0 Worker and Durable Objects, lock down registrations, and connect Liso apps in under 5 minutes.",
    steps: [
      {
        id: "prereqs",
        name: "Clone Liso and install dependencies",
        text: "Ensure Node.js 24+, pnpm 12, and a free Cloudflare account are ready, then clone the public Liso-Vault/liso repository.",
        code: `git clone https://github.com/Liso-Vault/liso.git
cd liso
pnpm install`,
      },
      {
        id: "wrangler",
        name: "Authenticate Wrangler with Cloudflare",
        text: "Log in with Cloudflare's official Wrangler CLI so selfhost/deploy.sh can provision your D1 database and deploy the Worker.",
        code: `pnpm --dir server/sync exec wrangler login`,
      },
      {
        id: "deploy",
        name: "Run selfhost/deploy.sh to provision & deploy",
        text: "The script creates your D1 index database, runs SQL migrations, generates random signing secrets, deploys the Worker with AccountDO/VaultDO/PairingDO Durable Objects in REGISTRATION_MODE=owner, and prints a one-time setup code and QR code.",
        code: `selfhost/deploy.sh
# Optional: custom Worker name or dry run first
# selfhost/deploy.sh --name my-liso-vault --dry-run`,
      },
      {
        id: "r2",
        name: "Optionally enable Cloudflare R2 for encrypted files",
        text: "R2 is optional—without it, passwords, 2FA, sharing, CLI, and MCP work immediately. To enable encrypted 64 KiB chunked file storage (10 GB/mo free, $0 egress), create an R2 bucket and uncomment the r2_buckets binding in selfhost/wrangler.selfhost.jsonc before redeploying.",
        code: `pnpm --dir server/sync exec wrangler r2 bucket create liso-vault-files
# Uncomment the r2_buckets block in selfhost/wrangler.selfhost.jsonc, then redeploy:
selfhost/deploy.sh`,
      },
      {
        id: "connect",
        name: "Connect Liso apps, extension, and CLI",
        text: "Open Liso on Web (app.lisovault.com), iOS, Android, macOS, or CLI, pick Self-Hosted Server, scan your printed QR code (or paste your Worker URL + one-time setup code), and save your Emergency Kit PDF.",
        code: `# Verify your deployed server health & capabilities
curl -sS https://<your-worker>.workers.dev/v1/meta`,
      },
    ],
    securityRows: [
      {
        threat: "Unauthorized strangers try to register on your public *.workers.dev URL",
        defense: "Default REGISTRATION_MODE=owner accepts only the one-time setup code printed at deploy time. After creating your admin account, new accounts require explicit invite codes you mint.",
      },
      {
        threat: "Cloudflare or an attacker inspects D1, Durable Objects, or R2",
        defense: "Vault records, titles, 2FA secrets, notes, and 64 KiB file chunks are encrypted on your device with XChaCha20-Poly1305 before upload. The server never receives your master password, recovery phrase, or plaintext keys.",
      },
      {
        threat: "Idle WebSocket connections blow through free-tier Durable Object limits",
        defense: "AccountDO uses Cloudflare WebSocket Hibernation (1 hibernated socket per active device), incurring zero duration charges while idle.",
      },
      {
        threat: "Cost surprises from file downloads across devices",
        defense: "Cloudflare R2 charges $0 egress and includes 10 GB/month free storage—making personal and family encrypted file syncing free.",
      },
    ],
    faqs: [
      {
        q: "Does self-hosting Liso on Cloudflare really cost $0/month?",
        a: "Yes for personal and family use. Cloudflare Workers Free includes 100,000 requests/day, SQLite Durable Objects with WebSocket hibernation, D1 up to 500 MB, and optional R2 with 10 GB/month free storage and $0 egress.",
      },
      {
        q: "How do I invite my spouse or family members to my self-hosted server?",
        a: "In default REGISTRATION_MODE=owner, your admin account can mint one-time invite codes via POST /v1/registration-invites (or switch to REGISTRATION_MODE=invite so any member can invite others). Each family member gets their own zero-knowledge account and recovery phrase.",
      },
      {
        q: "Can I use the official App Store, Google Play, and app.lisovault.com apps with my self-hosted Worker?",
        a: "Yes. Every official Liso app, browser extension, and the liso CLI supports choosing a custom Self-Hosted Server URL (and turns off all Liso Cloud billing code when pointed at a self-hosted server).",
      },
      {
        q: "How does this compare to self-hosting Vaultwarden in Docker?",
        a: "Cloudflare Workers eliminates Linux VPS costs, Docker management, reverse proxies, and TLS renewals, and stays 100% aligned with Liso's official clients. If you specifically want air-gapped LAN-only Docker hosting without Cloudflare, see our Liso vs Vaultwarden comparison.",
      },
    ],
  },
];
