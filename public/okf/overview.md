---
type: WebPage
title: "Liso — Zero-Knowledge Password Manager & Encrypted Vault"
description: "Product overview of Liso 2: zero-knowledge password manager, encrypted file vault, 2FA authenticator, CLI/MCP server, sync modes, pricing summary, and downloads."
resource: https://lisovault.com/
tags: [password-manager, zero-knowledge, encrypted-files, open-source, mcp]
timestamp: 2026-12-04T00:00:00Z
---

# Liso — Zero-Knowledge Password Manager & Encrypted File Vault

> Last updated: 2026-12-04 | Canonical URL: https://lisovault.com/ | Web App: https://app.lisovault.com/

Liso 2 is an open-source, zero-knowledge, local-first password manager and encrypted file vault built on **XChaCha20-Poly1305-IETF**, **Argon2id (64 MiB)**, **X-Wing (X25519 + ML-KEM-768)**, and **hybrid Ed25519 + ML-DSA-65**. It requires **no email address, username, or phone number**, contains **zero ads, analytics, or tracking SDKs**, includes a native **CLI, `liso ssh-agent`, and 36-tool MCP server (`liso mcp`)** for AI coding agents, and syncs through **Liso Cloud**, a **free self-hosted Cloudflare Worker**, or **offline on-device only**.

## Core Capabilities

- Post-quantum zero-knowledge encryption with XChaCha20-Poly1305-IETF, Argon2id, X-Wing (X25519 + ML-KEM-768), and hybrid Ed25519 + ML-DSA-65
- No email address, username, or phone number required; 24-word BIP-39 recovery phrase (12-word phrases also accepted on recovery)
- Three first-class sync modes: Liso Cloud, free unrestricted Cloudflare self-hosting, or fully offline local-only
- Encrypted file vault with 64 KiB chunked AEAD and in-memory local previews (PDF, media, Office, Markdown, code)
- Built-in 2FA authenticator (TOTP/HOTP) with QR code setup and migration
- liso CLI, liso ssh-agent, and 36-tool MCP server (liso mcp) for Claude Code, Cursor, VS Code, Windsurf, and Codex with scoped tokens, human approvals, and hash-chained local audit logs
- Shared vaults with Owner, Admin, Editor, and Viewer roles, X-Wing (SealPQ) post-quantum sealed keys, Safety Numbers, and key rotation on member removal
- Emergency Access for up to 5 trusted contacts with a 1-30 day waiting period and view-only access
- Password Health reports and k-anonymity Have I Been Pwned breach checks with padding
- Hardware-bound biometric unlock, device passcode, PIN unlock, and WebAuthn PRF passkey unlock
- Chrome 116+ and Firefox 128+ browser extension with Public Suffix List domain matching and anti-clickjacking protection
- Declarative, schema-validated data-only Packs (templates, importers, audits, wordlists, themes) with zero third-party code execution
- Direct import from Bitwarden, 1Password, LastPass, KeePass, Apple Passwords, Chrome, Firefox, Dashlane, NordPass, Proton Pass, CSV/JSON, and Liso v1
- Zero ads, zero analytics, and zero crash-reporting SDKs in any Liso app, extension, CLI, or web vault; 34 supported languages

## Sync Modes Compared

| Capability | Liso Cloud | Self-Hosted (AGPL-3.0) | This Device Only |
| --- | --- | --- | --- |
| Encryption | End-to-end encrypted on device | End-to-end encrypted on device | Encrypted on device only |
| Realtime multi-device sync | Included (Cloudflare global edge) | Included (your Cloudflare account) | Offline only |
| Encrypted file storage | 10 GiB Premium / Families each · 5 GiB Lifetime | Optional (Cloudflare R2) | Requires sync server |
| Cost | Free ($0) · Premium $19.99/yr · Lifetime $99 · Families $39.99/yr | Free (every feature unlocked) | Free forever (every feature unlocked) |

## Watch the Film

[Liso: the film](https://lisovault.com/film) (1:42): A 102-second tour of Liso: a password manager that encrypts your vault on your device with post-quantum encryption, syncs it to all your devices in real time, and keeps the key with you. Transcript: https://lisovault.com/film.md

## Platforms & Availability

- **Available now:** Web App (https://app.lisovault.com), iOS & iPadOS (https://apps.apple.com/app/id1621225567), Android (https://play.google.com/store/apps/details?id=com.liso.app), macOS (https://apps.apple.com/app/id1621225567).
- **Rolling out next / build from source:** Windows, Linux, Chrome 116+ & Firefox 128+ browser extension, `liso` CLI & `liso mcp` server (https://github.com/Liso-Vault/liso).

## Documentation & Guides

- [The Film](https://lisovault.com/film) ([Markdown](https://lisovault.com/film.md)): The 102-second Liso film (16:9 and 9:16 MP4 downloads) with its full narration transcript: on-device post-quantum encryption, real-time sync, QR pairing, 2FA, breach checks, encrypted files, sharing, autofill, and AI agent approvals.
- [Pricing](https://lisovault.com/pricing) ([Markdown](https://lisovault.com/pricing.md)): Complete pricing and exact quota limits for Liso Cloud (Free, Premium, Lifetime, Families), 14-day trial rules, downgrade policy, and free unrestricted self-hosting.
- [CLI & MCP](https://lisovault.com/cli-mcp) ([Markdown](https://lisovault.com/cli-mcp.md)): Technical documentation for the liso native CLI and 36-tool MCP server: one-command setup for 6 AI coding clients, scoped agent tokens, 4 approval modes, and cryptographic hard blocks.
- [Self-Hosting](https://lisovault.com/self-host) ([Markdown](https://lisovault.com/self-host.md)): Step-by-step guide to self-hosting Liso's AGPL-3.0 sync server on Cloudflare Workers, Durable Objects, D1, and optional R2, including registration modes and free-tier limits.
- [Cryptography](https://lisovault.com/cryptography) ([Markdown](https://lisovault.com/cryptography.md)): Deep technical specification of Vault v2 encryption, key hierarchy, chunked file AEAD, hardened QR pairing, exact server-visible metadata disclosure, and cross-platform test vectors.
- [Compare](https://lisovault.com/compare) ([Markdown](https://lisovault.com/compare.md)): Balanced, verifiable technical and pricing comparison of Liso 2 against Bitwarden, 1Password, Proton Pass, and KeePass, including honest guidance on when to pick each tool.
- [Migration Guide](https://lisovault.com/migrate) ([Markdown](https://lisovault.com/migrate.md)): Instructions for importing vaults from 12 password managers and browsers with preview-before-commit, exporting without lock-in, and safely upgrading from Liso v1 to Liso 2.
- [Support](https://lisovault.com/support) ([Markdown](https://lisovault.com/support.md)): Troubleshooting hub for recovery phrases, QR device pairing, self-hosted sync setup, Liso Cloud billing, MCP diagnostics, and official support email and GitHub channels.
- [Security Policy](https://lisovault.com/security) ([Markdown](https://lisovault.com/security.md)): Responsible vulnerability disclosure policy, response SLA (3 business days acknowledgment), in-scope cryptographic and sync components, and researcher safe harbor.
- [Privacy Policy](https://lisovault.com/privacy) ([Markdown](https://lisovault.com/privacy.md)): Complete disclosure of Liso's zero-knowledge data handling, zero client telemetry policy, operational metadata stored by Liso Cloud, marketing-site-only GA4 on lisovault.com, and payment processors.
- [Terms of Service](https://lisovault.com/terms) ([Markdown](https://lisovault.com/terms.md)): Terms governing the open-source Liso apps, extension, CLI, self-hosted sync server, and hosted Liso Cloud service.
- [Liso vs Bitwarden](https://lisovault.com/vs/bitwarden) ([Markdown](https://lisovault.com/vs/bitwarden.md)): Honest 2026 comparison of Liso 2 vs Bitwarden across cryptography, zero-email accounts, encrypted file vaults, Cloudflare self-hosting, MCP, and pricing.
- [Liso vs Vaultwarden](https://lisovault.com/vs/vaultwarden) ([Markdown](https://lisovault.com/vs/vaultwarden.md)): Compare self-hosting Liso on Cloudflare Workers Free vs running Vaultwarden in Docker: zero VPS maintenance, R2 file storage, zero-email auth, and MCP.
- [Liso vs 1Password](https://lisovault.com/vs/1password) ([Markdown](https://lisovault.com/vs/1password.md)): Compare Liso 2 vs 1Password: open-source code, free & $99 Lifetime plans, zero-email accounts, free Cloudflare self-hosting, and approval-gated MCP.
- [Liso vs KeePassXC](https://lisovault.com/vs/keepassxc) ([Markdown](https://lisovault.com/vs/keepassxc.md)): Compare Liso 2 vs KeePassXC: both offer zero-telemetry local storage, while Liso adds realtime WebSocket sync, shared vaults, chunked files, and MCP.
- [Liso vs Proton Pass](https://lisovault.com/vs/proton-pass) ([Markdown](https://lisovault.com/vs/proton-pass.md)): Compare Liso 2 vs Proton Pass: standalone zero-email accounts, free Cloudflare self-hosting, XChaCha20-Poly1305 encryption, AI agent MCP, and pricing.
- [Claude Code MCP Secrets](https://lisovault.com/guides/claude-code-mcp-secrets) ([Markdown](https://lisovault.com/guides/claude-code-mcp-secrets.md)): Connect Claude Code to your encrypted Liso vault with scoped la1 tokens, desktop biometric approvals, run_with_secrets output redaction, and local audit logs.
- [Cursor MCP Secrets](https://lisovault.com/guides/cursor-mcp-secrets) ([Markdown](https://lisovault.com/guides/cursor-mcp-secrets.md)): Wire Cursor (~/.cursor/mcp.json) to Liso's 36-tool MCP server in one command with scoped la1 tokens, human approvals, and zero-exposure command execution.
- [Cloudflare Self-Host Guide](https://lisovault.com/guides/cloudflare-workers-password-manager) ([Markdown](https://lisovault.com/guides/cloudflare-workers-password-manager.md)): Deploy Liso's AGPL-3.0 zero-knowledge sync server on Cloudflare Workers Free with Durable Objects, D1, and optional R2 in under 5 minutes—no VPS or Docker.
- [Blog](https://lisovault.com/blog) ([Markdown](https://lisovault.com/blog.md)): Liso engineering and security blog covering open-source password manager comparisons, zero-email vaults, AI agent MCP security, and Vault v2 architecture.
- [Best Open-Source Password Managers (2026)](https://lisovault.com/blog/best-open-source-password-managers-2026) ([Markdown](https://lisovault.com/blog/best-open-source-password-managers-2026.md)): Honest 2026 guide to open-source password managers: Liso 2, Bitwarden, Vaultwarden, KeePassXC, and Proton Pass compared on crypto, files, self-hosting, MCP.
- [Why Password Managers Shouldn't Require Email](https://lisovault.com/blog/why-password-managers-should-not-require-email) ([Markdown](https://lisovault.com/blog/why-password-managers-should-not-require-email.md)): Email logins add phishing, inbox-takeover, and metadata risks. See how Liso 2 replaces emails with UUIDv7 IDs and rotatable 24-word BIP-39 recovery phrases.
- [Stop Putting API Keys in .env for AI Agents](https://lisovault.com/blog/stop-putting-api-keys-in-env-files-for-ai-agents) ([Markdown](https://lisovault.com/blog/stop-putting-api-keys-in-env-files-for-ai-agents.md)): Plaintext .env files leak to AI IDE indexes, logs, and prompt injection. Use scoped la1 tokens, biometric approvals, and run_with_secrets via liso mcp instead.
- [Inside Liso 2 Architecture](https://lisovault.com/blog/inside-liso-2-architecture-libsodium-cloudflare-mcp) ([Markdown](https://lisovault.com/blog/inside-liso-2-architecture-libsodium-cloudflare-mcp.md)): How we built Liso 2: XChaCha20-Poly1305 & Argon2id cross-platform vectors, Cloudflare Durable Objects sync, 64 KiB chunked files, and 36-tool liso mcp.
- [Free Tools](https://lisovault.com/tools) ([Markdown](https://lisovault.com/)): Hub of 100% browser-side, zero-network security utilities from Liso: cryptographic password/passphrase generator, entropy strength checker, and local TOTP code tester.
- [Password Generator](https://lisovault.com/tools/password-generator) ([Markdown](https://lisovault.com/)): Client-side cryptographic password and Diceware passphrase generator using window.crypto.getRandomValues() with zero network requests.
- [Strength Checker](https://lisovault.com/tools/password-strength-checker) ([Markdown](https://lisovault.com/)): Client-side password entropy calculator and crack-time estimator comparing fast GPU hashing against memory-hard Argon2id.
- [2FA TOTP Tester](https://lisovault.com/tools/2fa-qr-viewer) ([Markdown](https://lisovault.com/)): Local browser-only RFC 6238 TOTP code generator and otpauth:// URI parser using Web Crypto HMAC-SHA1/SHA256/SHA512.

## Frequently Asked Questions

### Why doesn't Liso ask for an email address or username?

Your Liso account is identified by random UUIDv7 IDs and post-quantum public cryptographic keys, not personal contact details. When you create a vault, you receive a 24-word BIP-39 recovery phrase shown once (12-word phrases are also accepted when recovering). That phrase (or QR pairing with a device you already trust) is how new devices join your vault—so there is no email inbox to hijack and no password-reset backdoor.

### What happens if I forget my master password or lose my recovery phrase?

If you forget your master password on a synced vault, tap 'Forgot Password?' and restore using your 24-word (or 12-word) recovery phrase to set a new master password. If you lose your recovery phrase while another device is still unlocked, you can rotate to a new phrase in Settings → Security without changing your Liso ID or shared vaults. If you lose both your recovery phrase and every signed-in device, nobody—including the Liso team—can recover your vault. Save or print your Emergency Kit PDF during setup.

### What can Liso Cloud see if I use hosted sync?

Liso Cloud only stores ciphertext it cannot decrypt—your passwords, notes, item titles, 2FA secrets, files, and keys are encrypted on your device before upload. To route sync and enforce quotas, the server sees operational metadata: random account and vault IDs, record IDs and types, byte sizes, revision numbers, timestamps, device names and platforms, and shared-vault membership.

### What happens when my 14-day free trial ends?

Every new Liso Cloud account starts with 14 days of individual Premium with no credit card needed. When your trial ends, you automatically move to Liso Cloud Free and keep all your data—your vault never becomes read-only. Premium features (built-in 2FA codes, Password Health, new file uploads beyond Free limits) simply pause until you upgrade or switch to a free self-hosted server.

### Why are 2FA codes Premium on Liso Cloud?

Liso has no ads, no analytics, and no data monetization—Premium features like built-in 2FA authenticator codes, Password Health breach alerts, Emergency Access, 10 GiB encrypted file storage, and up to 100 vaults fund ongoing development and zero-knowledge cloud hosting. If you prefer every feature free, self-hosting the open-source AGPL-3.0 sync server or using This Device Only unlocks everything with no paywalls.

### Can the Liso Families organizer see my passwords?

No. Every member of Liso Families gets their own private, end-to-end encrypted vault with their own recovery phrase and master password. The organizer manages the family subscription and invites—never your vault keys or items.

### I already pay for Premium—what if I join Liso Families?

You keep the better plan automatically, so your individual Premium access stays uninterrupted.

### What happens if a Liso Families plan ends?

Every member drops back to their own existing plan or Liso Cloud Free, and nothing is ever deleted. Existing files stay downloadable and deletable, and vaults keep syncing.

### How do I invite people to Liso Families?

Invite up to 5 other people (6 accounts total) using their public Liso ID or a one-time invite code—no email address is required.

### Is self-hosting really free and unrestricted?

Yes. The sync server (server/sync) is open source under AGPL-3.0-only and deploys directly to your own Cloudflare account—a personal or family server fits on Cloudflare's Workers Free plan (100,000 requests/day). Self-hosted servers have no Liso Cloud billing or paywalls, and adding Cloudflare R2 enables encrypted file storage.

### How does the Breach Scanner work without sending my passwords?

When you tap 'Check for Breaches' in Password Health, Liso sends only the first 5 hex characters of each password's SHA-1 hash to the Have I Been Pwned range API using k-anonymity with Add-Padding enabled. Your passwords and full hashes never leave your device, and the check only runs when you initiate it.

### Can AI agents read my entire vault through liso mcp?

No. liso mcp requires a dedicated scoped agent token (la1.<id>.<key>) cryptographically bound to a profile that restricts vaults, folders, tags, and permissions (--read, --write, --delete, --files, --share, --exec). By default, secret reads and changes require human confirmation via the Liso desktop app (biometric/password) or a native OS dialog, recovery phrases and master passwords are hard-blocked at the cryptographic layer, and every request is recorded in a hash-chained local audit log.

### How do I move from Liso v1 to Liso 2?

Liso 2 is a complete cryptographic rewrite, so every migrating user receives a fresh v2 recovery phrase. Your v1 data can be imported directly on the same device or offline from a v1 .liso backup or JSON export—Liso copies your v1 database without modifying the original file and keeps your legacy v1 wallet inside a protected item called 'Liso v1 wallet (legacy)'. Active App Store and Google Play v1 Pro and Lifetime purchases carry over via Restore Purchases.


## Related Concepts

- [Pricing](./pricing.md)
- [CLI & MCP](./cli-mcp.md)
- [Self-Hosting](./self-host.md)
- [Cryptography](./cryptography.md)
- [Compare](./compare.md)
