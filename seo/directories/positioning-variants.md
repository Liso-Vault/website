# Liso 2 — Positioning Variants by Directory Tier

Never copy-paste the exact same paragraph across directories. Use the variant matched to each directory's audience so readers and AI citation engines get distinct, authentic signals.

---

## Tier 4 — Agent & MCP Registries (Official MCP Registry, Glama, Smithery, MCP.so, MCP Market, awesome-mcp-servers)
**Lead with:** Scoped, human-approved secrets management for AI coding agents (zero plaintext `.env`, cryptographic hard blocks).
**Destination URL:** `https://lisovault.com/cli-mcp` (or `https://github.com/Liso-Vault/liso`)

> **Short (≤100 chars):** Open-source zero-knowledge password & file vault with 36-tool human-approved MCP for AI agents.
>
> **Long (~140 words):**
> `liso mcp` is a 36-tool Model Context Protocol server built into the open-source (Apache-2.0) `liso` CLI. Instead of leaving plaintext `.env` files in workspaces or handing AI coding agents full vault keys, you configure Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, or OpenAI Codex in one command (`liso mcp setup --client <name> --create-token --write`). Each agent receives a scoped `la1.<id>.<key>` token restricted to specific vaults, folders, tags, and permissions. Sensitive reads and mutations prompt for biometric confirmation in the Liso desktop app (HMAC-signed local IPC) or a native OS dialog. With `run_with_secrets`, Liso injects `liso://` references straight into child processes (no shell) and redacts raw, base64, URL, JSON, and hex encodings from stdout/stderr—while hard-blocking recovery phrases and master passwords at the cryptographic layer.

---

## Tier 2A — Open-Source & Self-Hosted Directories (Selfh.st, awesome-selfhosted, SourceForge, Privacy Guides)
**Lead with:** Verifiable libsodium cryptography, zero-email BIP-39 accounts, and $0 serverless Cloudflare Workers self-hosting without a VPS.
**Destination URL:** `https://lisovault.com/self-host` (or `https://lisovault.com/`)

> **Short (≤60 chars):** Serverless Cloudflare self-hosted zero-knowledge vault.
>
> **Long (~145 words):**
> Liso 2 is an open-source, post-quantum zero-knowledge password manager and encrypted file vault designed so you never have to choose between privacy and convenience. Accounts require no email address, username, or phone number—only random UUIDv7 IDs and a 24-word BIP-39 recovery phrase. Every item, title, 2FA TOTP secret, and 64 KiB file chunk is encrypted on-device using XChaCha20-Poly1305-IETF, Argon2id (64 MiB default), X-Wing (ML-KEM-768), and hybrid Ed25519 + ML-DSA-65, backed by a public spec and cross-platform Dart/TypeScript test vectors. Deploy the official AGPL-3.0 sync server to your own Cloudflare account in under 5 minutes (`selfhost/deploy.sh`)—Durable Objects, D1, and optional R2 fit Cloudflare's free tier with every feature unlocked free—or run completely offline on your device. Zero ads, analytics, or crash SDKs in any client build.

---

## Tier 2B — SaaS & Alternative Directories (AlternativeTo, SaaSHub, G2, Capterra, Slashdot)
**Lead with:** Direct alternative to Bitwarden, 1Password, Vaultwarden, Proton Pass, and KeePassXC with unified file vault + $99 Lifetime + free self-hosting.
**Destination URL:** `https://lisovault.com/compare` (or `https://lisovault.com/`)

> **Short (≤60 chars):** Open-source Bitwarden & 1Password alternative with files.
>
> **Long (~145 words):**
> Liso 2 combines an open-source password manager, built-in 2FA authenticator, and foldered encrypted file vault (with local in-RAM previews for PDFs, photos, Office docs, and code) in one post-quantum zero-knowledge app across Web, iOS, Android, macOS, and desktop. Unlike traditional managers tied to email accounts, Liso uses anonymous 24-word BIP-39 recovery phrases and verifiable Safety Numbers for shared vaults. Choose how you sync: Liso Cloud (Free forever for unlimited passwords & devices; Premium $19.99/yr with 10 GiB files; $99 one-time Lifetime; or Liso Families $39.99/yr for 6 accounts), free unrestricted Cloudflare Workers self-hosting, or offline-only storage. Import directly from Bitwarden, 1Password (.1pux), LastPass, KeePass, Chrome, Firefox, Apple Passwords, and Proton Pass with preview-before-commit and zero lock-in exports.

---

## Tier 1 — Flagship Launch & Developer Showcases (Product Hunt, Hacker News Show HN, DevHunt, BetaList)
**Lead with:** Concrete technical craft — why we built a zero-email libsodium vault with serverless Cloudflare sync and biometric-gated MCP for AI agents.
**Destination URL:** `https://lisovault.com/`

> **Show HN Title (≤80 chars):**
> `Show HN: Liso 2 – Open-source zero-email password & file vault with MCP + CF sync`
>
> **Maker First Comment (~150 words):**
> We just shipped Liso 2—a ground-up rewrite of our open-source password manager and encrypted file vault (AGPL-3.0 apps/extension/sync server; Apache-2.0 crypto spec, SDKs, CLI, and MCP server). Three design choices shaped v2: (1) **Post-quantum zero-email accounts** using random UUIDv7 IDs + a 24-word BIP-39 phrase wrapping a random 256-bit AMK (so you can rotate phrases without changing your Liso ID or Safety Numbers), using XChaCha20-Poly1305, Argon2id, X-Wing (ML-KEM-768), and hybrid Ed25519 + ML-DSA-65 across Dart and TypeScript with shared test vectors; (2) **Serverless self-hosting** on Cloudflare Workers Free (SQLite Durable Objects + D1 + optional R2) so you don't need a Linux VPS; and (3) **36-tool `liso mcp`** with scoped `la1` tokens, biometric/OS approvals, and `run_with_secrets` output redaction for Claude Code, Cursor, and Codex. An independent external audit is scheduled before GA—would love sharp technical critique on our spec (`packages/crypto-spec/SPEC.md`) and threat model.

---

## Tier 4B — AI & `llms.txt` Discovery Directories (llmstxt.site, directory.llmstxt.cloud, TAAFT, Futurepedia)
**Lead with:** Agent-ready documentation (`/llms.txt`, `/SKILL.md`, `/okf/index.md`) paired with the first approval-gated open-source vault MCP server.
**Destination URL:** `https://lisovault.com/cli-mcp` or `https://lisovault.com/llms.txt`

> **Short (≤60 chars):** Approval-gated vault MCP server for Claude, Cursor & Codex.
>
> **Long (~125 words):**
> Liso 2 is an open-source, zero-knowledge password manager and encrypted file vault built natively for the AI coding era. Alongside Web, mobile, and desktop apps, Liso ships an Apache-2.0 CLI and 36-tool MCP server (`liso mcp`) with one-command setup for Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, and OpenAI Codex. Scoped `la1` agent tokens restrict access by vault, folder, and tag; human-in-the-loop biometric/OS confirmations gate sensitive reads; `run_with_secrets` scrubs credentials from command output; and recovery phrases/master passwords are hard-blocked cryptographically. Full machine-readable docs live at `lisovault.com/llms.txt`, `/SKILL.md`, and `/.well-known/ai-catalog.json`.
