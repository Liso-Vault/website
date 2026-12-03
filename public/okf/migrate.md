---
type: TechArticle
title: "Migrate to Liso — Import from Bitwarden, 1Password & v1"
description: "Instructions for importing vaults from 12 password managers and browsers with preview-before-commit, exporting without lock-in, and safely upgrading from Liso v1 to Liso 2."
resource: https://lisovault.com/migrate
tags: [migration, import, bitwarden, 1password, lastpass, keepass, liso-v1]
timestamp: 2026-12-03T00:00:00Z
---

# Migrate to Liso 2 — Importers, Zero Lock-In Exports & Liso v1 Upgrade

> Last updated: 2026-12-03 | Canonical URL: https://lisovault.com/migrate

Liso 2 imports locally on your device from 12+ password managers and browsers with automatic format detection and a full preview before writing a single record.

## Supported Import Sources

| Source | Accepted Formats | Notes |
| --- | --- | --- |
| Bitwarden | JSON (unencrypted) or CSV export | Preserves logins, cards, identities, notes, folders, TOTP secrets, and URIs. |
| 1Password | 1PUX (recommended) or CSV export | 1PUX preserves custom fields, tags, TOTP codes, and section layout. |
| LastPass | CSV export | Imports logins, folders, TOTP secrets, favorites, and secure notes. |
| KeePass / KeePassXC | XML (2.x) or CSV export | Preserves group hierarchy, TOTP URIs, custom attributes, and notes. |
| Apple Passwords (iCloud Keychain) | CSV export (macOS Passwords / Safari) | Imports logins, URLs, notes, and TOTP verification codes. |
| Chrome / Edge / Brave | CSV export from Password Manager | Imports site URLs, usernames, passwords, and notes. |
| Firefox | CSV export from about:logins | Imports origins, usernames, and passwords. |
| Dashlane | CSV / JSON export | Imports logins, notes, payment items, and TOTP fields. |
| NordPass | CSV export | Imports logins, folders, and notes. |
| Proton Pass | JSON / ZIP or CSV export | Imports logins, TOTP secrets, aliases/notes, and vault structure. |
| Generic CSV / JSON | Standard CSV or Liso JSON | Column auto-detection with full preview before writing. |
| Liso v1 (1.x) | In-place device upgrade, .liso encrypted backup, .wallet.json, or JSON | Non-destructive copy-first migration; issues a fresh v2 recovery phrase and preserves legacy wallet inside a protected item. |

## Upgrading from Liso v1 (1.x)

- Liso v2 is a complete cryptographic rewrite; `dart/liso_legacy_v1` is read-only and copies original `.hive` files before opening.
- Every migrating user gets a fresh v2 BIP-39 recovery phrase. Your v1 phrase and Ethereum wallet are preserved safely inside a protected item named **Liso v1 wallet (legacy)**.
- Active App Store and Google Play v1 Pro and Lifetime purchases carry over via Restore Purchases (v1 Lifetime carries over with a 1 GiB file storage cap).

## Zero Lock-In Exports

Export anytime from **Settings → Export Vault** as a passphrase-encrypted portable `.liso` backup, or unencrypted JSON / CSV.

## Migration FAQ

### Does importing overwrite my existing Liso vault items?

No. Liso's pack-driven importer engine always parses your file locally on-device and displays a full preview of item counts, folders, and detected categories before committing anything atomically to your vault.

### Why does upgrading from Liso v1 give me a new recovery phrase?

Liso 2 is a complete cryptographic rewrite moving from legacy v1 AES-CTR / Ethereum wallet derivation to Vault v2 XChaCha20-Poly1305 + Argon2id + BIP-39 HKDF. Every migrating user receives a fresh v2 recovery phrase, while your original v1 phrase and address are safely preserved inside a protected item named 'Liso v1 wallet (legacy)'.

### Can I export my vault later if I decide to leave Liso?

Yes—zero lock-in. Open Settings → Export Vault anytime to export a passphrase-encrypted portable .liso backup, or unencrypted JSON / CSV files that you control completely.


## Related Concepts

- [Home](./overview.md)
- [Compare](./compare.md)
- [Support](./support.md)
