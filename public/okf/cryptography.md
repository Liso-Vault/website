---
type: TechArticle
title: "Liso Vault v2 Cryptography & Zero-Knowledge Architecture"
description: "Deep technical specification of Vault v2 encryption, key hierarchy, chunked file AEAD, hardened QR pairing, exact server-visible metadata disclosure, and cross-platform test vectors."
resource: https://lisovault.com/cryptography
tags: [cryptography, xchacha20-poly1305, argon2id, libsodium, zero-knowledge, threat-model]
timestamp: 2026-12-04T00:00:00Z
---

# Liso Vault v2 Cryptography & Zero-Knowledge Security Architecture

> Last updated: 2026-12-04 | Canonical URL: https://lisovault.com/cryptography | Spec: https://github.com/Liso-Vault/liso/blob/main/packages/crypto-spec/SPEC.md

Liso Vault v2 (`liso-crypto-v2`, v2.2 post-quantum, Apache-2.0) uses exclusively standard, published cryptographic primitives via **libsodium 1.0.22** and NIST post-quantum standards (**ML-KEM-768** via X-Wing and **ML-DSA-65**) across both Dart (`liso_crypto`) and TypeScript (`@liso/crypto-ts`), verified byte-for-byte against shared JSON test vectors.

## Primitives & Parameters

| Layer | Primitive | Specification |
| --- | --- | --- |
| Vault records & key wraps | XChaCha20-Poly1305-IETF (libsodium crypto_aead_xchacha20poly1305_ietf) | 256-bit key, 24-byte random nonce per encryption, 16-byte Poly1305 tag, canonical length-prefixed AAD binding (domain label, vault_id, record_id, record_type, key_epoch, rev). Max record ciphertext 256 KiB. |
| Encrypted file storage | Chunked 64 KiB streaming XChaCha20-Poly1305 AEAD | Per-file random 256-bit DEK wrapped by HKDF('liso/v2/file-wrap'). Binary header LISO2F\x00\x01 || file_id(16) || chunk_size_u32 bound into every chunk's AAD with chunk_idx_u64 and is_final_u8 to detect truncation, reordering, or splicing. |
| Master password KDF | Argon2id v1.3 via libsodium crypto_pwhash | Default 64 MiB memory (m=65536 KiB), t=3 passes, p=1 parallelism, 16-byte random salt, 32-byte Password KEK stored with per-slot parameters so parameters can upgrade without breaking older slots. |
| Recovery phrase & key hierarchy | BIP-39 (24 words default / 12 accepted) → PBKDF2-HMAC-SHA512 (2048) → HKDF-SHA256 | Derives Recovery KEK ('liso/v2/recovery-kek') and hybrid Recovery Auth keys (Ed25519 + ML-DSA-65). Account Master Key (AMK), Identity keys (Ed25519 + ML-DSA-65), and Sharing X-Wing keypair are random so recovery phrases can be rotated without changing your Liso ID, shared vaults, or Safety Numbers. |
| Device enrollment & sessions | Per-device hybrid Ed25519 + ML-DSA-65 keypairs + signed challenge → 5-minute HMAC token | Enrollment statement signed by account Identity keys (Ed25519 + ML-DSA-65) and verified by AccountDO. Classical-only requests are refused. Short-lived 5-minute tokens with no refresh tokens; revoking a device closes its WebSocket with code 4001 and blocks all writes immediately. |
| Shared vaults & Safety Numbers | X-Wing (X25519 + ML-KEM-768) SealPQ + Ed25519/ML-DSA-65 invites + Safety Numbers v2 | Vault keys are sealed using X-Wing hybrid KEM (NIST FIPS 203) to protect against harvest-now-decrypt-later attacks. Clients verify dual identity key bindings and refuse new keys if a member's key changes until re-verified. Removing a member increments key_epoch and rotates the vault key. |
| Quick unlock (device-local, never synced) | Hardware Keychain/Keystore biometrics, Argon2id PIN (6–12 digits), WebAuthn PRF passkeys | iOS/macOS kSecAccessControlBiometryCurrentSet, Android Keystore BiometricPrompt CryptoObject, 5-attempt wiping PIN slot, and WebAuthn PRF HKDF ('liso/v2/passkey-kek'). Master password required every 14 days for PIN/passcode. |
| Hardened QR device pairing | Ephemeral X-Wing post-quantum channel (PairingDO, 120s TTL) + 6-digit HMAC confirmation | Existing device re-authenticates, inspects new device platform and approximate location, shows a 6-digit code typed on the new device, and verifies HMAC(code, transcript) (3 attempts max) before sealing the AMK with X-Wing. |
| Cross-platform verification & PQ transport | libsodium 1.0.22 + ML-DSA-65 (FIPS 204) across Dart and TypeScript + TLS X25519MLKEM768 | Both implementations pass 100% of shared JSON test vectors in packages/crypto-spec/vectors/ and NIST ACVP FIPS 204 ML-DSA-65 vectors, backed by hybrid post-quantum TLS (X25519MLKEM768) on api.lisovault.com and app.lisovault.com. |

## Threat Model & Metadata Disclosure

- **Never visible to the server:** master password, BIP-39 recovery phrase, PINs, biometric keys, AMK, vault keys, file DEKs, item titles, passwords, URLs, notes, tags, 2FA secrets, file names, file contents, local RAM previews, local MCP audit logs, or email addresses.
- **Visible operational metadata:** random UUIDv7 account/vault/record IDs, public Liso ID, public Ed25519/ML-DSA-65/X-Wing keys, record types, ciphertext byte sizes, revision counts and timestamps, device names/platforms/last-seen/revocation, shared-vault membership graph, and transient pairing city/country hint (held max 2 minutes, never persisted).
- **Audit Status:** Internal security self-audit completed with all High issues fixed. An independent external cryptographic and protocol audit of `packages/crypto-spec` and `server/sync` is scheduled before general availability, and the report will be published publicly.

## Cryptography FAQ

### Why does Liso use XChaCha20-Poly1305 instead of AES-GCM?

XChaCha20-Poly1305-IETF uses 192-bit (24-byte) random nonces instead of AES-GCM's 96-bit (12-byte) nonces, eliminating practical nonce-collision risk during distributed multi-device sync, avoiding software AES timing side channels on devices without AES-NI, and shipping consistently across every platform via libsodium.

### Can I rotate my recovery phrase without breaking shared vaults or changing my Liso ID?

Yes. Unlike architectures that deterministically derive identity keys from a seed phrase, Liso generates a random 256-bit Account Master Key (AMK), random Ed25519 + ML-DSA-65 identity keys, and a random X-Wing sharing keypair. The BIP-39 recovery phrase only wraps the AMK and derives Recovery Auth keys—so rotating an exposed phrase re-wraps the AMK without altering your Liso ID, shared vaults, or Safety Numbers.

### Has Liso 2 undergone an independent external security audit?

Not yet. Liso 2 has completed a thorough internal security self-audit covering cryptography, QR pairing, autofill clickjacking, MCP isolation, server authorization, and client hardening (all High findings fixed). An independent external review of packages/crypto-spec and server/sync is planned before general availability, and its full report will be published publicly.

### How are encrypted files protected against server truncation or chunk swapping?

Every file receives a random 256-bit DEK and a binary header (LISO2F\x00\x01 || file_id || chunk_size). Files are split into 64 KiB chunks encrypted with XChaCha20-Poly1305 where each chunk's AAD cryptographically binds ('liso/v2/file', file_id, chunk_idx_u64, is_final_u8, SHA256(header)). Reordering, duplicating, swapping across files, or truncating before the final chunk fails AEAD verification immediately.


## Related Concepts

- [Home](./overview.md)
- [Security Policy](./security.md)
- [Self-Hosting](./self-host.md)
- [CLI & MCP](./cli-mcp.md)
