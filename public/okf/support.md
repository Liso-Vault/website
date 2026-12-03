---
type: WebPage
title: "Liso Support — Recovery, Pairing, MCP & Billing Help"
description: "Troubleshooting hub for recovery phrases, QR device pairing, self-hosted sync setup, Liso Cloud billing, MCP diagnostics, and official support email and GitHub channels."
resource: https://lisovault.com/support
tags: [support, troubleshooting, help, recovery, billing, diagnostics]
timestamp: 2026-12-03T00:00:00Z
---

# Liso Support, Troubleshooting & Contact Channels

> Last updated: 2026-12-03 | Canonical URL: https://lisovault.com/support

## Official Contact Channels

- **General Support & Billing:** hello@lisovault.com
- **Security Vulnerabilities (Private):** security@lisovault.com (acknowledged within 3 business days; see https://lisovault.com/security)
- **Privacy & Data Requests:** privacy@lisovault.com
- **Open-Source Bugs & Feature Requests:** https://github.com/Liso-Vault/liso/issues
- **Community Discussions:** https://github.com/Liso-Vault/liso/discussions

## Quick Fixes

- **Forgot Master Password:** Tap *Forgot Password?* on a synced vault and restore with your 12-word (or 24-word) BIP-39 recovery phrase to set a new master password.
- **Lost Recovery Phrase (while unlocked):** Open **Settings → Security → Rotate Recovery Phrase** to issue a new phrase without changing your Liso ID or shared vaults.
- **MCP Diagnostics:** Run `liso mcp doctor` to verify your session, agent token expiry, profile scope, and approver chain.
- **Self-Hosted Registration Denied:** Default `REGISTRATION_MODE=owner` accepts only the initial setup code; admins mint additional invite codes via `POST /v1/registration-invites`.

## Support FAQ

### How do I pair a new phone, desktop, or browser extension with my vault?

On your new device, choose 'Pair with Existing Device' (or run 'liso login --qr' in the CLI) to display an ephemeral QR code. On an unlocked device, scan the code, confirm with biometrics or your master password, verify the device platform and location, and enter the 6-digit confirmation code on the new device.

### Why is my AI coding agent getting denied by liso mcp?

Run 'liso mcp doctor' in your terminal. Common causes: the agent token expired or was revoked by 'liso lock', the requested item is outside the profile's --vault / --folder / --tag scope, the profile lacks --write / --exec permissions, the desktop app is locked and no native OS dialog is available on a headless host, or the item matches a cryptographic hard block (recovery phrase / master password).

### How do I delete my Liso Cloud account and data?

Open Settings → Account → Delete Account in the app. Liso deletes your AccountDO, owned VaultDOs, encrypted files in R2, and index rows from Liso Cloud and your device. If you purchased a subscription through Apple App Store or Google Play, cancel the recurring subscription in your store account settings.

### How do I contact Liso support or report a bug?

For general help or billing questions email hello@lisovault.com. For bugs or feature requests open an issue on GitHub (https://github.com/Liso-Vault/liso/issues). For security vulnerabilities email security@lisovault.com privately—never open a public GitHub issue.


## Related Concepts

- [Home](./overview.md)
- [CLI & MCP](./cli-mcp.md)
- [Self-Hosting](./self-host.md)
- [Migration Guide](./migrate.md)
- [Security Policy](./security.md)
