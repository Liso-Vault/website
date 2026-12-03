# Liso 2 vs KeePassXC

> Last updated: 2026-12-04 | Canonical URL: https://lisovault.com/vs/keepassxc

KeePassXC is the gold standard for single-file (.kdbx) offline password storage with zero telemetry and decades of ecosystem tooling. Liso 2 preserves that local-first, zero-app-telemetry foundation—including an offline This Device Only mode—while eliminating .kdbx sync conflicts through per-record encrypted realtime WebSocket sync (on Liso Cloud or your own Cloudflare Worker), chunked encrypted file previews, QR device pairing, Safety Number vault sharing, and an approval-gated MCP server.

## Side-by-Side Comparison

| Criterion | Liso 2 | KeePassXC |
| --- | --- | --- |
| Storage & sync model | Local encrypted SQLite + per-record CRDT/optimistic-locked WebSocket sync (Cloud, Self-Host, or Offline) | Single encrypted .kdbx database file; DIY sync via Syncthing, WebDAV, iCloud, or Dropbox |
| Multi-device sync conflicts | Record-level sync with 20-version / 90-day revision history—no whole-file merge conflicts | Editing on two devices offline can produce conflicted .kdbx copies requiring manual merge |
| Encryption & KDF | XChaCha20-Poly1305-IETF + Argon2id (64 MiB default) via libsodium | AES-256 / ChaCha20 / Twofish + Argon2id / Argon2d (.kdbx v4) |
| Mobile & web support | First-party iOS, Android, macOS, Web (app.lisovault.com), plus Windows/Linux/Extension rolling out | Desktop-only (Windows/macOS/Linux); mobile relies on third-party apps (KeePassDX, Strongbox, Keepassium) |
| Encrypted file vault | Streaming 64 KiB chunked AEAD files (up to 2 GiB/file) with local RAM previews—doesn't bloat vault DB | Binary attachments embedded directly inside the single .kdbx file (slows sync for large files) |
| Shared vaults & Emergency Access | Role-based shared vaults (X-Wing SealPQ + Safety Numbers) + Emergency Access (up to 5 contacts) | Shared .kdbx files with shared master password/keyfile (no granular per-member revocation or roles) |
| Device onboarding | 24-word BIP-39 phrase OR hardened QR pairing (ephemeral X-Wing + 6-digit HMAC confirmation) | Manually copy .kdbx file + optional keyfile to each device |
| AI Agent MCP & CLI | Built-in liso CLI + 36-tool liso mcp with scoped tokens, biometric/OS approvals, and audit log | keepassxc-cli (no native approval-gated MCP server) |
| Client telemetry | Zero analytics, ads, or crash SDKs in any Liso app, extension, CLI, or web vault | Zero telemetry |
| Price | $0 forever (Offline, Self-Hosted, or Cloud Free) · Optional Cloud Premium $19.99/yr / Lifetime $99 | $0 (open source; some third-party iOS/macOS clients charge separately) |

## Choose Liso 2 If

- You want KeePassXC's zero-telemetry, local-first ethos without managing Syncthing/WebDAV .kdbx sync conflicts across phone and desktop.
- You want first-party apps across Web, iOS, Android, and desktop backed by a single verified libsodium engine.
- You want to store large encrypted files (PDFs, scans, media up to 2 GiB) without bloating a single database file.
- You want shared vaults with Owner/Admin/Editor/Viewer roles, Safety Numbers, and Emergency Access.
- You want a built-in, human-approved MCP server for AI coding agents.

## Choose KeePassXC If

- You strictly want the decades-old open .kdbx file format compatible with dozens of independent clients (KeePassDX, Strongbox, Keepassium).
- You want hardware YubiKey HMAC-SHA1 challenge-response database unlock on an air-gapped desktop with zero server component.
- You already have a Syncthing/Nextcloud workflow that fits your needs.

## Key Architectural Differences

### Record-level encrypted sync vs whole-file .kdbx syncing

Because KeePassXC stores everything in one .kdbx file, editing a login on your phone and desktop simultaneously over Dropbox or Syncthing can create conflict copies. Liso encrypts every item, folder, and 64 KiB file chunk individually with XChaCha20-Poly1305 and syncs deltas in real time with optimistic locking and 20-version history—either on Liso Cloud or your own Cloudflare Worker.

### True role-based vault sharing without sharing master passwords

Sharing passwords with a spouse or teammate in KeePass usually means sharing a single .kdbx database password. Liso seals each shared vault's symmetric key directly to every member's X-Wing post-quantum public key, verifies identities with Safety Numbers, supports Owner/Admin/Editor/Viewer roles, and rotates the vault key automatically when a member is removed.

### Offline This Device Only mode stays 100% free

If you never want a sync server at all, Liso's This Device Only mode keeps your vault strictly inside a local encrypted SQLite database with built-in 2FA codes, Password Health, and encrypted .liso backups unlocked forever at $0.

## Migrating from KeePassXC to Liso 2

Recommended export format: **KeePass / KeePassXC XML 2.x export (recommended — preserves groups, custom attributes, and TOTP) or CSV**.

1. In KeePassXC, open your database and go to Database → Export → XML File (KeePass 2.x format).
2. Open Liso 2 (This Device Only, Self-Hosted, or Liso Cloud) and go to Settings → Import Items.
3. Select the KeePass XML file—Liso auto-detects groups/folders, logins, notes, and TOTP secrets locally and shows a preview before committing.
4. Confirm the import and securely delete the temporary unencrypted XML export.

## Liso vs KeePassXC FAQ

### Can I use Liso completely offline like KeePassXC?

Yes. Choose This Device Only during setup and Liso never connects to a sync server. Every local feature—including 2FA TOTP codes and Password Health—is free with no paywalls, and you can export passphrase-encrypted .liso backups anytime.

### Does Liso import KeePassXC .xml exports with folder hierarchy?

Yes. Liso's KeePass XML importer maps KeePass groups to Liso folders and imports logins, notes, custom fields, and TOTP secrets strictly on your device.

### Why does Liso use a 24-word recovery phrase instead of a .kdbx keyfile?

A standard BIP-39 24-word phrase (256-bit entropy; 12-word phrases are also accepted on recovery) is easy to write down or print on your Emergency Kit PDF and lets you restore your encrypted account across Web, mobile, desktop, and CLI without transferring binary keyfiles.

### Can I leave Liso later without vendor lock-in?

Yes. Export anytime as an encrypted .liso backup or unencrypted JSON/CSV, and Liso's clients, format spec, and sync server are open source.
