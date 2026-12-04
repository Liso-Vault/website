---
title: "Inside Liso 2: Libsodium, Cloudflare Durable Objects Sync & 36-Tool MCP"
published: true
description: "Technical deep dive into Liso 2's rewrite: XChaCha20-Poly1305 & Argon2id cross-platform test vectors, Cloudflare Durable Objects sync, 64 KiB chunked files, and liso mcp."
tags: cryptography, cloudflare, opensource, security
canonical_url: https://lisovault.com/blog/inside-liso-2-architecture-libsodium-cloudflare-mcp
cover_image: https://lisovault.com/og/blog-inside-liso-2-architecture-libsodium-cloudflare-mcp.png
---

*Originally published at [lisovault.com/blog/inside-liso-2-architecture-libsodium-cloudflare-mcp](https://lisovault.com/blog/inside-liso-2-architecture-libsodium-cloudflare-mcp).*

When we set out to rewrite **Liso** ([lisovault.com](https://lisovault.com)) from scratch for v2, we had three non-negotiable engineering goals:

1. **Zero-email accounts** backed by a single C libsodium cryptographic core verified identically in Dart and TypeScript.
2. **Serverless self-hosting** on Cloudflare Workers Free so users don't have to babysit a Linux VPS or Docker stack.
3. **Human-approved AI agent secrets access** via a native 36-tool MCP server (`liso mcp`).

Here is how the architecture fits together.

## 1. One Spec, One Libsodium Core, Zero Custom Ciphers

Our normative Vault v2 spec ([`packages/crypto-spec/SPEC.md`](https://github.com/Liso-Vault/liso/blob/main/packages/crypto-spec/SPEC.md), Apache-2.0) restricts every client and SDK to published libsodium constructions:

- **Vault records & key wraps:** `XChaCha20-Poly1305-IETF` (24-byte random nonces, canonical length-prefixed AAD binding domain label, `vault_id`, `record_id`, `record_type`, `key_epoch`, and `rev`).
- **Master password KDF:** `Argon2id v1.3` (`m=65536 KiB`, `t=3`, `p=1` default) stored with per-slot parameters so future upgrades never break existing slots.
- **Rotatable BIP-39 recovery phrases:** Your 24-word (12-word also accepted on recovery) phrase derives a Recovery KEK and hybrid Recovery Auth keys (Ed25519 + ML-DSA-65) via PBKDF2-HMAC-SHA512 + HKDF-SHA256, wrapping a **random 256-bit Account Master Key (AMK)**. Because identity keys (Ed25519 + ML-DSA-65) and sharing X-Wing keys are also random rather than seed-derived, you can rotate an exposed recovery phrase without changing your Liso ID, breaking shared vaults, or resetting Safety Numbers.

Both Dart (`dart/liso_crypto`) and TypeScript (`packages/liso-crypto-ts`) pass 100% of the exact same JSON test vectors—including AAD tamper, truncation, chunk reordering, and quarantined read-only Liso v1 migration vectors.

## 2. 64 KiB Chunked Streaming AEAD for Encrypted Files

Instead of bloating a single vault database with binary attachments, Liso 2 encrypts every file with a random 256-bit DEK and a binary header (`LISO2F\x00\x01 || file_id || chunk_size`), splitting payloads into **64 KiB authenticated chunks**. Each chunk's AAD cryptographically binds `('liso/v2/file', file_id, chunk_idx_u64, is_final_u8, SHA256(header))`, preventing truncation, reordering, or cross-file chunk swapping while enabling local in-RAM previews for PDFs, photos, audio/video, Office sheets, Markdown, and code.

## 3. Serverless Edge Sync on Cloudflare Durable Objects

The open-source sync server (`server/sync`, AGPL-3.0-only) shards zero-knowledge state across Cloudflare primitives:

- **`AccountDO` (1 per account):** Wrapped key slots, hybrid Ed25519 + ML-DSA-65 device registry, 5-minute HMAC access tokens, invites inbox, and 1 hibernated WebSocket per device (zero idle duration charges).
- **`VaultDO` (1 per vault):** SQLite ciphertext records with 20-version / 90-day revision history, memberships, key epochs, and atomic optimistic locking.
- **`PairingDO` (ephemeral):** 120-second X-Wing post-quantum QR device pairing channel with 6-digit HMAC confirmation (3 attempts max).
- **Cloudflare D1:** Global lookup indexes only—never on the hot sync path.
- **Cloudflare R2 (optional):** Streams encrypted file chunks (10 GB/mo free, $0 egress).

Deploy your own personal or family server in 4 commands (`selfhost/deploy.sh`) on Cloudflare Workers Free with `REGISTRATION_MODE=owner` and every Liso feature unlocked free.

## 4. Honest Status & Security Transparency

Liso 2 has completed an internal security self-audit covering cryptography, QR pairing, autofill clickjacking, MCP isolation, server authorization, and client hardening. An independent third-party audit of `packages/crypto-spec` and `server/sync` is scheduled before GA and will be published publicly.

- **Cryptography Deep Dive:** [lisovault.com/cryptography](https://lisovault.com/cryptography)
- **Self-Host on Cloudflare Free:** [lisovault.com/guides/cloudflare-workers-password-manager](https://lisovault.com/guides/cloudflare-workers-password-manager)
- **Compare vs Bitwarden, Vaultwarden, 1Password, KeePassXC & Proton Pass:** [lisovault.com/compare](https://lisovault.com/compare)
- **GitHub Repository:** [github.com/Liso-Vault/liso](https://github.com/Liso-Vault/liso)
