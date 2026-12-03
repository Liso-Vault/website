---
type: WebPage
title: "Liso Security Policy & Vulnerability Disclosure"
description: "Responsible vulnerability disclosure policy, response SLA (3 business days acknowledgment), in-scope cryptographic and sync components, and researcher safe harbor."
resource: https://lisovault.com/security
tags: [security, vulnerability-disclosure, safe-harbor, security-txt]
timestamp: 2026-12-04T00:00:00Z
---

# Security Policy

Liso protects people's passwords, recovery phrases, TOTP secrets, and encrypted files, so we take
security reports seriously and treat every cryptographic or isolation report as top priority.

## Reporting a vulnerability

Email **security@lisovault.com**, or use GitHub's
[private vulnerability reporting](https://github.com/Liso-Vault/liso/security/advisories/new) on
this repository. Please do not open public issues or discussions for security vulnerabilities.

Include:

- what the issue is and its security impact,
- steps to reproduce or a minimal proof of concept,
- the affected version or commit SHA.

## What to expect

- We acknowledge your report within 3 business days.
- We keep you updated during investigation and coordinate a responsible disclosure timeline.
- We aim to ship fixes for high- and critical-severity issues within 14–30 days.
- We credit reporters in release notes and advisories unless anonymity is requested.

## Scope

In scope:

- Vault v2 cryptography (`packages/crypto-spec`, `dart/liso_crypto`, `packages/liso-crypto-ts`)
- Flutter app (`client/`), MV3 browser extension (`apps/extension`), CLI & `liso mcp` (`dart/cli`)
- Sync server (`server/sync`) and Liso Cloud (`api.lisovault.com`)
- Declarative Pack validator (`packages/pack-check`, `dart/liso_packs`) and SVG/importer sandboxing

We especially care about:

- key recovery, nonce reuse, AAD bypass, or plaintext leakage to disk/logs/network,
- cross-vault or cross-account authorization bypasses in `VaultDO` or `PairingDO`,
- pack validation bypasses allowing script execution, network exfiltration, or secret leakage,
- agent MCP scope or approval bypasses,
- authentication, device revocation, and session flaws.

Out of scope: physical device compromise, denial of service by raw volume, and missing headers
without demonstrated security impact.

## Safe harbor

We will not pursue legal action against good-faith security research that follows this policy: test
only against accounts and self-hosted instances you own, do not access other users' data, do not
degrade availability for others, and give us reasonable time to patch before public disclosure.

## Related Concepts

- [Cryptography](./cryptography.md)
- [Support](./support.md)
- [Home](./overview.md)
