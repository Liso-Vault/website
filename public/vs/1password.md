# Liso 2 vs 1Password

> Last updated: 2026-12-04 | Canonical URL: https://lisovault.com/vs/1password

1Password is a polished, proprietary password manager with a strong enterprise track record, SOC 2 Type II compliance, and mature SCIM/SSO tooling. Liso 2 is a verifiable open-source alternative (AGPL-3.0 apps/sync, Apache-2.0 crypto spec/SDKs/CLI) with a free forever tier, a $99 Lifetime plan, free Cloudflare self-hosting, zero app telemetry, a 10 GiB encrypted file vault, and native approval-gated MCP access for AI coding agents.

## Side-by-Side Comparison

| Criterion | Liso 2 | 1Password |
| --- | --- | --- |
| Source code & verifiability | 100% open-source clients, sync server, byte-level crypto spec, and cross-platform test vectors | Proprietary (closed-source clients and cloud infrastructure) |
| Free forever tier | Yes — unlimited passwords & devices on Liso Cloud Free, plus free unrestricted Self-Hosted & Device-Only | No free tier (14-day trial only, then paid subscription required) |
| Individual & Lifetime pricing | Free ($0) · Premium $19.99/yr ($2.99/mo) · Lifetime $99 once | Individual ~$35.88/yr ($2.99/mo billed annually) · No lifetime option |
| Family pricing | Liso Families $39.99/yr for up to 6 private accounts (10 GiB files each) | Families ~$59.88/yr for up to 5 users (1 GB document storage each) |
| Account identity & recovery | No email required; 24-word BIP-39 recovery phrase + printable Emergency Kit PDF | Email address + 34-character Secret Key + account password + Emergency Kit |
| Self-hosting & offline mode | Full Cloudflare Workers self-hosting OR completely offline This Device Only mode | 1Password Cloud only (no self-hosting or standalone offline vault mode in 1Password 8) |
| Encrypted file storage | 10 GiB Premium / 5 GiB Lifetime (up to 2 GiB/file) with local RAM previews for PDFs, media, Office, code | 1 GB document storage on Individual/Families |
| CLI & AI Agent MCP | Apache-2.0 liso CLI + built-in 36-tool liso mcp with scoped la1 tokens, biometric/OS approvals, output redaction | Official op CLI + Service Accounts + community MCP wrappers |
| App analytics & telemetry | Zero analytics, ads, or crash-reporting SDKs in any app, extension, CLI, or web vault | Diagnostic telemetry enabled with opt-out settings |
| Enterprise compliance & audits | Internal self-audit complete; external crypto/sync audit planned before GA; consumer/dev focused | SOC 2 Type II, ISO 27001, SCIM/SSO, Travel Mode, and a decade+ of external audits |

## Choose Liso 2 If

- You want verifiable open-source cryptography (XChaCha20-Poly1305 + Argon2id via libsodium) instead of trusting closed-source binaries.
- You want a free forever sync tier, a lower-cost Premium ($19.99/yr) / Families ($39.99/yr for 6) plan, or a $99 one-time Lifetime option.
- You want to self-host on your own Cloudflare account or run strictly offline without cloud lock-in.
- You want 10× more encrypted file storage (10 GiB vs 1 GB) with local in-RAM previews and zero telemetry in any app.
- You want native human-approved MCP integration for Claude Code, Cursor, VS Code, Windsurf, or Codex.

## Choose 1Password If

- You are buying for a company that requires SOC 2 Type II, SCIM/Okta/Entra ID directory sync, or Extended Access Management.
- You want mature Travel Mode, Watchtower business admin dashboards, and a long-established commercial vendor SLA.
- You rely on 1Password's SSH agent / Git commit signing integrations today.

## Key Architectural Differences

### Open-source verifiability vs proprietary trust

1Password publishes a respected security design whitepaper, but its clients and servers remain closed source. Liso publishes the complete Vault v2 specification (packages/crypto-spec/SPEC.md), shared cross-platform JSON test vectors verified identically in Dart and TypeScript, and the full AGPL-3.0 source for every client and sync server.

### 10 GiB encrypted file vault & zero-lock-in self-hosting

1Password 8 removed local-only vaults and caps Individual storage at 1 GB. Liso 2 gives you three first-class modes—Liso Cloud (10 GiB files on Premium and per Families member), free unrestricted Cloudflare self-hosting (with optional R2), or offline This Device Only—and lets you export encrypted .liso backups or standard CSV/JSON anytime.

### Native approval-gated MCP vs CLI wrappers

Both tools offer strong developer CLIs (liso run and op run) to inject secrets without .env files. Liso goes further for AI coding agents by baking a 36-tool MCP server directly into liso with scoped la1 tokens, desktop biometric or native OS confirmation dialogs, output redaction in run_with_secrets, and a hash-chained local audit log.

## Migrating from 1Password to Liso 2

Recommended export format: **1Password .1pux export (recommended — preserves custom fields, tags, and 2FA secrets) or 1Password CSV**.

1. In the 1Password desktop app, select your vault and choose File → Export → 1Password Unencrypted Export (.1pux).
2. Open Liso 2 and go to Settings → Import Items (or run liso import in the CLI).
3. Choose your .1pux file—Liso parses it locally on your device and shows a preview of logins, cards, notes, tags, and TOTP codes.
4. Confirm the import, verify your entries, and securely delete the temporary .1pux file.

## Liso vs 1Password FAQ

### Does Liso have an Emergency Kit like 1Password?

Yes. When you create a Liso 2 vault, Liso generates a printable Emergency Kit PDF containing your 24-word BIP-39 recovery phrase and account details so you can store an offline backup safely.

### How much cheaper is Liso Families than 1Password Families?

Liso Families is $39.99/year (or $3.99/month) for up to 6 private accounts—each with 10 GiB of encrypted files, built-in 2FA, Password Health, and Emergency Access—compared to roughly $59.88/year for 5 users on 1Password Families.

### Can I import 1Password .1pux files directly into Liso?

Yes. Liso 2 includes a declarative on-device 1Password importer supporting .1pux and CSV exports with preview-before-commit.

### Does Liso support SSH agent forwarding like 1Password?

Yes for POSIX systems (macOS and Linux): the open-source liso CLI includes `liso ssh-agent`, which serves Ed25519 SSH keys directly from your unlocked vault over a local SSH_AUTH_SOCK Unix socket without writing plaintext keys to ~/.ssh. 1Password also supports SSH agent integration natively on Windows and Git commit signing inside its desktop app.
