---
type: TechArticle
title: "Liso vs Bitwarden, 1Password, Proton Pass & KeePass (2026)"
description: "Balanced, verifiable technical and pricing comparison of Liso 2 against Bitwarden, 1Password, Proton Pass, and KeePass, including honest guidance on when to pick each tool."
resource: https://lisovault.com/compare
tags: [comparison, bitwarden, 1password, proton-pass, keepass, alternatives]
timestamp: 2026-12-04T00:00:00Z
---

# Liso 2 vs Bitwarden, 1Password, Proton Pass & KeePass (2026 Comparison)

> Last updated: 2026-12-04 | Canonical URL: https://lisovault.com/compare

An honest, side-by-side comparison of Liso 2 against Bitwarden, 1Password, Proton Pass, and KeePass / KeePassXC.

## Comparison Matrix

| Criterion | Liso 2 | Bitwarden | 1Password | Proton Pass | KeePass / XC |
| --- | --- | --- | --- | --- | --- |
| Open-source license | AGPL-3.0 (apps, extension, sync server) + Apache-2.0 (spec, SDKs, CLI/MCP, packs) | GPL-3.0 (clients/server) + source-available server features | Proprietary (closed source) | GPL-3.0 (clients) | GPL-2.0 / MIT (varies by client: KeePass, KeePassXC, Strongbox) |
| Account identity | No email or username (random UUIDv7 + 24-word BIP-39 phrase) | Email address + master password | Email + Secret Key + account password | Proton email account | Local .kdbx file (no account) |
| Primary encryption & KDF | XChaCha20-Poly1305-IETF + Argon2id (64 MiB) + X-Wing (ML-KEM-768) + ML-DSA-65 | AES-256-CBC + HMAC-SHA256; PBKDF2 or Argon2id | AES-256-GCM + 2SKD (PBKDF2-HMAC-SHA256 + Secret Key) | AES-256-GCM + OpenPGP (Argon2/bcrypt) | AES-256 / ChaCha20 / Twofish + Argon2id / Argon2d |
| Encrypted file vault + local preview | Built-in foldered file vault (64 KiB chunked AEAD, in-RAM previews for PDF/media/Office/code) | Item attachments (1 GB Premium) | Item attachments (1 GB Individual) | File attachments (10 GB Plus) | Binary attachments inside .kdbx file |
| Self-hosting & sync modes | Liso Cloud, free unrestricted Cloudflare Workers self-host (fits free tier), or offline device-only | Cloud or self-hosted (Docker / Vaultwarden community server) | Cloud only (no self-hosting) | Proton Cloud only (no self-hosting) | Local-first; DIY sync via Syncthing, WebDAV, iCloud, or Dropbox |
| AI Agent MCP server & CLI | Built-in liso CLI + 36-tool liso mcp with scoped la1 tokens, biometric/OS approvals, hard blocks, audit log | Official CLI + @bitwarden/mcp-server (no native desktop biometric approval IPC) | Official CLI (op) + Service Accounts / community MCP wrappers | CLI beta; no built-in approval-gated MCP server | keepassxc-cli; no native MCP server |
| Built-in 2FA (TOTP) codes | Free on Self-Hosted & Device-Only; Premium on Liso Cloud | Premium ($10/yr) on Cloud; free on Vaultwarden | Included in paid plans | Included in Free & Plus | Included free |
| Individual pricing (USD) | Free ($0) · Premium $19.99/yr ($2.99/mo) · Lifetime $99 once | Free ($0) · Premium ~$10/yr | No free tier · Individual ~$35.88/yr ($2.99/mo billed annually) | Free ($0) · Pass Plus ~$35.88/yr (promos vary) · Lifetime occasional promos | Free (open source); some paid iOS/macOS clients |
| Family pricing (USD) | Liso Families $39.99/yr ($3.99/mo) for 6 accounts (10 GiB files each) | Families ~$40/yr for 6 users | Families ~$59.88/yr for 5 users | Family ~$59.88/yr for 6 users | Free (manual shared .kdbx syncing) |
| Analytics & telemetry | Zero analytics, ads, crash SDKs, or tracking in any Liso app, extension, CLI, or web vault (marketing site lisovault.com uses GPC-respecting GA4) | Minimal telemetry (opt-out available in settings) | Opt-out diagnostic telemetry | Opt-out crash/telemetry | Zero telemetry |
| Independent external audit | Internal self-audit complete; external crypto + sync audit planned before GA | Multiple annual third-party audits (Cure53, Insight Risk) | Multiple annual third-party audits & SOC 2 Type II | Third-party audited by Cure53 | EU-FOSSA & community audits (varies by client) |

## Balanced Verdicts

- **Liso 2 vs Bitwarden:** Choose Liso for zero-email BIP-39 accounts, XChaCha20-Poly1305 + Argon2id, built-in 10 GiB encrypted file vault with in-RAM previews, serverless Cloudflare Workers self-hosting without a VPS, 36-tool `liso mcp` with desktop biometric approvals, and a $99 Lifetime option. Choose Bitwarden if you need multi-year external audit history today, $10/yr hosted Premium, or enterprise SSO/SCIM.
- **Liso 2 vs 1Password:** Choose Liso for AGPL-3.0/Apache-2.0 open source, free forever tier, free self-hosting, zero telemetry, and native approval-gated MCP support. Choose 1Password for mature proprietary enterprise features (SOC 2 Type II, SCIM/SSO, Travel Mode).
- **Liso 2 vs Proton Pass:** Choose Liso for standalone zero-email identity, self-hosting, encrypted foldered file previews, and `liso mcp`. Choose Proton Pass if you already use Proton Unlimited (Mail, VPN, Drive) and want bundled Hide-My-Email aliases and free cloud TOTP.
- **Liso 2 vs KeePass / KeePassXC:** Choose Liso for realtime multi-device WebSocket sync, shared vaults with Safety Numbers, streaming encrypted file storage, and AI agent MCP tools with the same zero-telemetry ethos. Choose KeePassXC if you want the classic standalone `.kdbx` file standard with manual Syncthing/WebDAV sync.

## Comparison FAQ

### How is Liso different from Bitwarden and Vaultwarden?

Liso shares Bitwarden's open-source ethos and free unlimited-device sync tier, but differs in five key ways: (1) zero-email accounts identified by a 24-word BIP-39 phrase instead of an email login; (2) post-quantum encryption (XChaCha20-Poly1305 + Argon2id + X-Wing + ML-DSA-65) with a unified encrypted file vault and in-RAM previews; (3) serverless self-hosting on Cloudflare Workers Free without running a VPS or Docker host; (4) built-in 36-tool liso mcp with desktop biometric approvals for AI agents; and (5) a $99 Lifetime option. Bitwarden remains stronger today if you need an established multi-year external audit history or enterprise SSO/SCIM.

### When should I choose 1Password instead of Liso?

Choose 1Password if you want a mature, proprietary enterprise suite with SOC 2 Type II compliance, SCIM/SSO directory provisioning, Travel Mode, Watchtower business dashboards, and years of external audits—and you do not need open-source code, self-hosting, or a free tier.

### When should I choose KeePass or KeePassXC instead of Liso?

Choose KeePassXC if you want the classic single-file .kdbx standard with decades of ecosystem tooling and prefer managing sync manually across Syncthing, WebDAV, or USB drives. Choose Liso if you want that same local-first zero-tracking privacy plus realtime WebSocket sync, encrypted file previews, QR device pairing, shared vaults with Safety Numbers, and an approval-gated MCP server for AI agents.


## Related Concepts

- [Home](./overview.md)
- [Pricing](./pricing.md)
- [Migration Guide](./migrate.md)
- [Cryptography](./cryptography.md)
