# Liso 2 vs Proton Pass

> Last updated: 2026-12-04 | Canonical URL: https://lisovault.com/vs/proton-pass

Proton Pass is an open-source password manager tightly integrated with the Proton ecosystem (Proton Mail, VPN, Drive, and SimpleLogin email aliases) with free cloud TOTP and a Cure53 audit. Liso 2 is built for users who want standalone zero-email identity (not tied to any email account), free unrestricted self-hosting on Cloudflare Workers, completely offline device-only mode, lower standalone pricing ($19.99/yr Premium, $39.99/yr Families for 6), and a built-in 36-tool approval-gated MCP server for AI agents.

## Side-by-Side Comparison

| Criterion | Liso 2 | Proton Pass |
| --- | --- | --- |
| Account identity & ecosystem | Standalone zero-email account (random UUIDv7 + 24-word BIP-39 recovery phrase) | Requires a Proton account (tied to Proton ecosystem login) |
| Self-hosting & offline mode | Free unrestricted Cloudflare Workers self-hosting OR completely offline This Device Only mode | Proton Cloud only (no self-hosting) |
| Cryptography | XChaCha20-Poly1305-IETF + Argon2id (64 MiB) via libsodium (public SPEC.md + shared test vectors) | AES-256-GCM + OpenPGP (Argon2 / bcrypt) |
| Encrypted file storage | Foldered encrypted file vault (10 GiB Premium & per Families seat / 5 GiB Lifetime) with local RAM previews | File attachments (10 GB on Pass Plus) |
| Built-in 2FA (TOTP) | Free on Self-Hosted & Device-Only; Premium ($19.99/yr) on Liso Cloud | Included on Free & Pass Plus (up to 3/unlimited depending on tier) |
| Hide-My-Email aliases | Not bundled (pair with any external alias service) | Built-in SimpleLogin aliases (10 Free / unlimited on Pass Plus) |
| AI Agent MCP & CLI | Apache-2.0 liso CLI + 36-tool liso mcp with scoped la1 tokens, biometric/OS approvals, output redaction | CLI beta; no built-in human-approved MCP server |
| Individual & Lifetime pricing | Free ($0) · Premium $19.99/yr ($2.99/mo) · Lifetime $99 once | Free ($0) · Pass Plus ~$35.88/yr (promos vary) · Occasional Lifetime promos |
| Family pricing | Liso Families $39.99/yr for 6 accounts (10 GiB files each) | Pass Family ~$59.88/yr for 6 users |
| Independent external audit | Internal self-audit complete; external crypto + sync audit planned before GA | Independently audited by Cure53 |

## Choose Liso 2 If

- You want a standalone vault with zero email dependency rather than tying passwords to an email provider.
- You want the freedom to self-host on Cloudflare Workers Free or run completely offline on your device.
- You want lower standalone annual pricing ($19.99/yr Premium, $39.99/yr Families for 6) or a standard $99 Lifetime plan.
- You want zero telemetry SDKs compiled into any client build and a built-in approval-gated MCP server for AI coding agents.

## Choose Proton Pass If

- You already pay for Proton Unlimited and want bundled Mail, VPN, Drive, and unlimited SimpleLogin Hide-My-Email aliases.
- You want built-in email aliasing inside your password manager.
- You require a completed Cure53 external audit report today.

## Key Architectural Differences

### Standalone zero-email vaults vs single-provider bundles

Putting your email, recovery inbox, and password vault under a single account increases blast radius if that account is ever locked or compromised. Liso decouples your vault from email completely—no email address is stored, and you can move between Liso Cloud, your own Cloudflare Worker, and local-only storage whenever you choose.

### Self-hosting and offline freedom

Proton Pass is open source on the client side, but sync requires Proton's hosted servers. Liso open-sources its sync server too (AGPL-3.0) so you can run the entire stack on your own Cloudflare account for $0 with every feature unlocked.

### Built for developers and AI coding assistants

Liso ships a native Apache-2.0 CLI (liso run) and a 36-tool MCP server (liso mcp) that gives Claude Code, Cursor, VS Code, Windsurf, and Codex scoped, human-approved access to non-sensitive project vaults while cryptographically hard-blocking recovery phrases and master passwords.

## Migrating from Proton Pass to Liso 2

Recommended export format: **Proton Pass JSON / ZIP export (recommended) or CSV**.

1. In Proton Pass (Web, Extension, or Desktop), go to Settings → Export and choose JSON (unencrypted ZIP) or CSV.
2. Open Liso 2 and navigate to Settings → Import Items.
3. Select your Proton Pass export—Liso auto-detects Proton Pass format on-device and previews vaults, logins, notes, and TOTP codes.
4. Confirm the import and securely delete the temporary export archive.

## Liso vs Proton Pass FAQ

### Can I migrate directly from Proton Pass to Liso 2?

Yes. Liso 2 includes a dedicated on-device Proton Pass importer supporting Proton Pass JSON/ZIP and CSV exports with preview-before-commit.

### Does Liso offer email aliases like Proton Pass / SimpleLogin?

No. Liso stays focused on end-to-end encrypted passwords, 2FA, files, sharing, self-hosting, and CLI/MCP secrets workflows—you can pair it with SimpleLogin, Addy.io, DuckDuckGo Email Protection, or Fastmail masked emails.

### Does Liso have a permanent Lifetime plan?

Yes. Liso Cloud Lifetime is $99 one-time for 1 account, including 5 GiB of encrypted files (800 MiB/file), 50 owned vaults, built-in 2FA, Password Health, Emergency Access, and unlimited sharing.

### Does Liso Cloud store my email address for billing?

Liso accounts have no email address. App Store / Google Play purchases validate via RevenueCat using only your random Liso account ID; Web/Desktop purchases use Dodo Payments as Merchant of Record for tax receipts while linking your plan strictly to your random account ID.
