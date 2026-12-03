# Liso 2 vs Bitwarden

> Last updated: 2026-12-04 | Canonical URL: https://lisovault.com/vs/bitwarden

Both Liso 2 and Bitwarden are open-source, zero-knowledge password managers with free unlimited-device sync. Liso 2 differs by removing email logins (24-word BIP-39 phrase), using post-quantum cryptography (XChaCha20-Poly1305 + Argon2id + X-Wing + ML-DSA-65), adding a foldered encrypted file vault with local RAM previews, offering serverless Cloudflare Workers self-hosting, and shipping a 36-tool approval-gated MCP server for AI agents. Bitwarden remains stronger today if you need an established multi-year external audit history, $10/yr hosted TOTP, or enterprise SSO/SCIM.

## Side-by-Side Comparison

| Criterion | Liso 2 | Bitwarden |
| --- | --- | --- |
| Account identity | No email or username (UUIDv7 + 24-word BIP-39 recovery phrase) | Email address + master password |
| Encryption & KDF | XChaCha20-Poly1305-IETF + Argon2id (64 MiB) + X-Wing (ML-KEM-768) + ML-DSA-65 | AES-256-CBC + HMAC-SHA256; PBKDF2 or Argon2id |
| Open-source license | AGPL-3.0 (apps, extension, sync server) + Apache-2.0 (spec, CLI, SDKs) | GPL-3.0 (clients/core server) + source-available commercial server parts |
| Encrypted file storage | Dedicated foldered file vault (10 GiB Premium / 5 GiB Lifetime), 64 KiB chunked AEAD, in-RAM previews | Per-item file attachments (1 GB included on Premium; extra storage add-on) |
| Self-hosting architecture | Serverless Cloudflare Workers + Durable Objects + D1 + optional R2 (fits free tier, no VPS) | Official Docker stack (Linux VPS + MSSQL/Postgres) or community Vaultwarden |
| AI Agent MCP & CLI | Built-in liso CLI + 36-tool liso mcp with scoped la1 tokens, desktop biometric/OS approvals, output redaction, audit log | Official CLI (bw) + @bitwarden/mcp-server (no native desktop biometric approval IPC) |
| Built-in 2FA (TOTP) | Free on Self-Hosted & Device-Only; Premium ($19.99/yr) on Liso Cloud | Included in Bitwarden Premium (~$10/yr) or standalone Bitwarden Authenticator |
| Individual & Lifetime pricing | Free ($0) · Premium $19.99/yr ($2.99/mo) · Lifetime $99 once | Free ($0) · Premium ~$10/yr · No lifetime tier |
| Families pricing | $39.99/yr ($3.99/mo) for 6 accounts (10 GiB files each) | ~$40/yr for 6 users (1 GB shared + 1 GB personal attachments) |
| Independent external audit | Internal self-audit complete; external crypto + sync audit planned before GA | Multiple annual independent third-party audits (Cure53, Insight Risk) |

## Choose Liso 2 If

- You want zero-email accounts so no inbox compromise or password-reset phishing vector exists.
- You want a unified encrypted file vault (10 GiB Premium / 5 GiB Lifetime) with local in-RAM previews for PDFs, photos, Office docs, and code.
- You want to self-host on Cloudflare Workers Free without paying for or patching a Linux VPS.
- You use Claude Code, Cursor, VS Code, Windsurf, or Codex and want approval-gated MCP secrets access with hard blocks on master keys.
- You prefer a $99 one-time Lifetime cloud tier instead of a recurring annual renewal.

## Choose Bitwarden If

- You require an established multi-year history of independent third-party audits today.
- You want the lowest possible hosted cloud subscription price (~$10/yr for Bitwarden Premium with TOTP).
- Your organization requires mature enterprise SSO, SCIM directory sync, or Bitwarden Secrets Manager for large teams.

## Key Architectural Differences

### Zero-email identity & recovery phrase rotation

Bitwarden ties every account to an email address used to derive keys and receive security emails. Liso identifies accounts strictly with random UUIDv7 IDs and public keys. Your 24-word BIP-39 recovery phrase wraps a random 256-bit Account Master Key—meaning you can rotate an exposed recovery phrase in Settings → Security without changing your Liso ID, breaking shared vaults, or resetting Safety Numbers.

### Integrated encrypted file vault vs item attachments

Bitwarden treats files as attachments nested inside individual login items (1 GB on Premium). Liso 2 includes a dedicated foldered encrypted file vault backed by 64 KiB streaming XChaCha20-Poly1305 chunks with bound chunk-index AAD, 10 GiB on Premium (and each member of Liso Families), and local in-memory previews for PDFs, images, audio/video, Office files, archives, Markdown, and code.

### Serverless Cloudflare self-hosting & AI agent approvals

Bitwarden's official self-hosted deployment requires a Docker host and SQL database. Liso's AGPL-3.0 sync server deploys in 4 commands to Cloudflare Workers Free (Durable Objects + D1 + optional R2) with zero paywalls. For developers, liso mcp adds desktop biometric/OS confirmation dialogs, cryptographically bound la1 tokens, and run_with_secrets stdout/stderr redaction.

## Migrating from Bitwarden to Liso 2

Recommended export format: **Bitwarden JSON (recommended — preserves folders, custom fields, and TOTP URIs) or Bitwarden CSV**.

1. In Bitwarden Web Vault or Desktop, go to Tools → Export Vault and export as unencrypted .json (preferred) or .csv.
2. Open Liso 2 (Web, Desktop, Mobile, or CLI) and navigate to Settings → Import Items.
3. Select your Bitwarden export file—Liso auto-detects Bitwarden format on-device and previews exact item, folder, and 2FA counts before writing.
4. Confirm the import, verify your items and TOTP codes, and permanently delete the temporary unencrypted export file.

## Liso vs Bitwarden FAQ

### Can I import my Bitwarden folders and 2FA TOTP secrets into Liso 2?

Yes. Exporting from Bitwarden in JSON format preserves item titles, usernames, passwords, URLs, notes, custom fields, folder hierarchy, and otpauth:// TOTP secrets. Liso parses the export strictly on your device and previews every item before committing.

### Why is Liso Cloud Premium $19.99/yr when Bitwarden Premium is ~$10/yr?

Liso Cloud Premium includes 10 GiB of encrypted file storage (up to 2 GiB/file), 100 owned vaults with unlimited sharing, built-in 2FA, Password Health, and Emergency Access—plus there is a $99 Lifetime option and 100% free unrestricted self-hosting on Cloudflare Workers Free.

### Does Liso have the same third-party audit history as Bitwarden?

No—not yet. Bitwarden has completed years of annual third-party audits. Liso 2 has completed an internal security self-audit across cryptography, sync, autofill, and MCP isolation, and an independent external audit of packages/crypto-spec and server/sync is planned before GA.

### Are Liso's clients and sync server completely open source?

Yes. The Flutter apps, Chrome/Firefox extension, and Cloudflare sync server are AGPL-3.0-only; the Vault v2 crypto specification, cross-platform test vectors, SDKs, CLI, MCP server, packs, and selfhost scripts are Apache-2.0.
