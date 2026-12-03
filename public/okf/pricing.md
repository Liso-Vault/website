---
type: WebPage
title: "Liso Pricing — Free Forever, Premium, Lifetime & Families"
description: "Complete pricing and exact quota limits for Liso Cloud (Free, Premium, Lifetime, Families), 14-day trial rules, downgrade policy, and free unrestricted self-hosting."
resource: https://lisovault.com/pricing
tags: [pricing, plans, free-tier, lifetime, families, self-hosted]
timestamp: 2026-12-04T00:00:00Z
---

# Pricing — Liso Password Manager & Encrypted File Vault

> Last updated: 2026-12-04 | Canonical page: https://lisovault.com/pricing | Currency: USD

Liso offers three deployment modes: **Liso Cloud** (hosted by Stackwares at `api.lisovault.com`), **Self-Hosted** (open-source AGPL-3.0 Cloudflare Worker), and **This Device Only** (fully offline). Self-hosted and local-only setups unlock every Liso feature for $0 with no paywalls.

## Trial & Downgrade Guarantees

- **Free Trial:** Every new Liso Cloud account receives a **14-day individual Premium trial** with no credit card and no email address required.
- **After Trial / Downgrade:** Accounts automatically move to **Liso Cloud Free** and never become read-only. Nothing is ever deleted: existing files remain downloadable and deletable, vaults keep syncing across unlimited devices, and existing shared memberships stay active. Only new uploads, vaults beyond Free limits, and new invites pause.
- **Billing Processors:** Apple App Store & Google Play (validated via RevenueCat using only your random Liso account ID) and Dodo Payments (Merchant of Record for web, Windows, and Linux checkouts).

## Plans & Exact Quotas

### Liso Cloud Free
- **Price:** $0 forever
- **Accounts:** 1 account
- **Passwords, Items & Devices:** Unlimited passwords, items & synced devices
- **Owned Vaults:** 2 owned vaults
- **Vault Sharing:** 1 other member per owned vault (join unlimited vaults shared by others)
- **Built-in 2FA (TOTP/HOTP) Codes:** Secrets stored; live codes locked on Cloud Free (free on Self-Hosted / Device-Only)
- **Password Health & HIBP Breach Check:** Locked on Cloud Free (free on Self-Hosted / Device-Only)
- **Emergency Access:** Not included on Cloud Free (free on Self-Hosted)
- **Encrypted File Storage:** 0 GiB (no cloud file uploads)
- **Max Single File Upload:** N/A
- **Daily Record Write Budget:** 10,000 mutations / 64 MiB record writes per UTC day
- **Support:** Community & documentation
- **Summary:** Unlimited items, unlimited devices, realtime WebSocket sync, password generator, 12+ importers, encrypted export, Chrome & Firefox extension, passkey/PIN/biometric unlock, liso CLI & MCP server (36 tools), declarative Packs, Encryption Tool, and a 14-day individual Premium trial.

### Liso Cloud Premium
- **Price:** $19.99/year ($1.67/month) or $2.99/month
- **Accounts:** 1 account
- **Passwords, Items & Devices:** Unlimited passwords, items & synced devices
- **Owned Vaults:** 100 owned vaults
- **Vault Sharing:** Unlimited members per shared vault
- **Built-in 2FA (TOTP/HOTP) Codes:** Included (apps, browser extension, desktop quick panel, CLI/MCP)
- **Password Health & HIBP Breach Check:** Included (weak, reused, old, missing 2FA, HTTP, HIBP breach check)
- **Emergency Access:** Up to 5 trusted contacts (1–30 day wait, view-only)
- **Encrypted File Storage:** 10 GiB encrypted file storage
- **Max Single File Upload:** 2 GiB per file
- **Daily Record Write Budget:** 100,000 mutations / 2 GiB record writes per UTC day
- **Support:** Priority email support
- **Summary:** Everything in Free plus built-in 2FA authenticator codes, Password Health & HIBP breach alerts, Emergency Access, 10 GiB encrypted file vault with local RAM previews, up to 100 vaults, unlimited sharing, and priority support.

### Liso Cloud Lifetime
- **Price:** $99 one-time payment
- **Accounts:** 1 account
- **Passwords, Items & Devices:** Unlimited passwords, items & synced devices
- **Owned Vaults:** 50 owned vaults
- **Vault Sharing:** Unlimited members per shared vault
- **Built-in 2FA (TOTP/HOTP) Codes:** Included (apps, browser extension, desktop quick panel, CLI/MCP)
- **Password Health & HIBP Breach Check:** Included (weak, reused, old, missing 2FA, HTTP, HIBP breach check)
- **Emergency Access:** Up to 5 trusted contacts (1–30 day wait, view-only)
- **Encrypted File Storage:** 5 GiB encrypted file storage (Liso v1 Lifetime carry-over rows: 1 GiB cap)
- **Max Single File Upload:** 800 MiB per file
- **Daily Record Write Budget:** 100,000 mutations / 2 GiB record writes per UTC day
- **Support:** Priority email support
- **Summary:** Individual Premium capabilities without a recurring subscription: built-in 2FA codes, Password Health, Emergency Access, 5 GiB encrypted file storage (800 MiB/file), 50 owned vaults, unlimited sharing, and priority support.

### Liso Families
- **Price:** $39.99/year ($3.33/month, save 16%) or $3.99/month
- **Accounts:** Up to 6 accounts (organizer + 5 members)
- **Passwords, Items & Devices:** Unlimited passwords, items & synced devices for every member
- **Owned Vaults:** 100 owned vaults per member
- **Vault Sharing:** Unlimited members per shared vault
- **Built-in 2FA (TOTP/HOTP) Codes:** Included for all 6 members
- **Password Health & HIBP Breach Check:** Included for all 6 members
- **Emergency Access:** Up to 5 trusted contacts per member (1–30 day wait, view-only)
- **Encrypted File Storage:** 10 GiB encrypted file storage per member (60 GiB total across 6 accounts)
- **Max Single File Upload:** 2 GiB per file
- **Daily Record Write Budget:** 100,000 mutations / 2 GiB record writes per UTC day per member
- **Support:** Priority email support
- **Summary:** One subscription for up to 6 private zero-knowledge accounts. Each member has their own recovery phrase and full Premium limits (10 GiB files each, 100 vaults each, 2FA, Health, Emergency Access). Invite by Liso ID or invite code—no email required. Subscription only (no lifetime tier).

### Self-Hosted (AGPL-3.0)
- **Price:** $0 from Liso (runs on Cloudflare Workers Free tier)
- **Accounts:** Unlimited (controlled by REGISTRATION_MODE: owner, invite, or open)
- **Passwords, Items & Devices:** Unlimited passwords, items & synced devices
- **Owned Vaults:** Unlimited
- **Vault Sharing:** Unlimited members per shared vault
- **Built-in 2FA (TOTP/HOTP) Codes:** Included free (no paywall)
- **Password Health & HIBP Breach Check:** Included free (no paywall)
- **Emergency Access:** Included free (no paywall)
- **Encrypted File Storage:** Your own Cloudflare R2 bucket (10 GB/mo free R2 tier, $0 egress)
- **Max Single File Upload:** Up to Cloudflare Workers / R2 multipart limits
- **Daily Record Write Budget:** Bounded only by your Cloudflare account limits (100k req/day on Workers Free)
- **Support:** Community & GitHub
- **Summary:** Full open-source sync server (server/sync, AGPL-3.0-only) on your own Cloudflare account. Zero billing code, zero license keys, and every client feature unlocked.

### This Device Only (Offline)
- **Price:** $0 forever
- **Accounts:** Local encrypted SQLite database on your device
- **Passwords, Items & Devices:** Unlimited local items (no network sync)
- **Owned Vaults:** Unlimited local vaults
- **Vault Sharing:** Not applicable offline (export encrypted .liso backups anytime)
- **Built-in 2FA (TOTP/HOTP) Codes:** Included free (no paywall)
- **Password Health & HIBP Breach Check:** Included free (HIBP check only runs if you explicitly tap Check for Breaches)
- **Emergency Access:** Not applicable offline
- **Encrypted File Storage:** Requires a sync server with R2/blob storage
- **Max Single File Upload:** N/A
- **Daily Record Write Budget:** None (local device storage only)
- **Support:** Community & GitHub
- **Summary:** Zero-network mode: your vault stays strictly on your device in an encrypted Drift/SQLite database with every local feature unlocked for free.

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

### Does Liso have a lifetime password manager plan?

Yes. Liso Cloud Lifetime is a $99 one-time payment for 1 account. It includes built-in 2FA authenticator codes, Password Health and HIBP breach alerts, Emergency Access (up to 5 trusted contacts), 5 GiB of encrypted file storage (up to 800 MiB per file), up to 50 owned vaults, unlimited sharing, and priority support.

### What happens to my files or vaults if I downgrade from Premium or Families to Free?

Nothing is ever deleted. Existing files stay downloadable and deletable, existing vaults keep syncing across unlimited devices, and existing shared-vault memberships remain intact. Only new uploads, new vaults beyond 2, and new invites beyond 1 member per vault pause until you are back within Free limits or re-subscribe.

### How does Liso Cloud billing work if Liso doesn't require an email address?

Liso accounts have no email or username. On iOS, Android, and macOS, purchases are processed by Apple or Google and validated via RevenueCat using only your random Liso account ID. On Web, Windows, and Linux, purchases are processed by Dodo Payments (Merchant of Record), which handles tax and receipts while linking your plan to your Liso account ID.

### Why are 2FA, Password Health, and files free when self-hosting?

Self-hosted servers run on your own Cloudflare infrastructure with your own R2 storage, and local-only vaults use zero server resources. Liso's open-source stance is simple: pay only when you want Stackwares to host and maintain Liso Cloud for you.


## Related Concepts

- [Home](./overview.md)
- [Self-Hosting](./self-host.md)
- [Compare](./compare.md)
