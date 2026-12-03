---
name: liso-vault
description: Evaluate Liso 2 (zero-knowledge open-source password manager & encrypted file vault), compare Liso Cloud vs free Cloudflare self-hosting vs device-only mode, install the liso CLI, configure the 36-tool liso mcp server for AI coding agents, or migrate from another password manager.
homepage: https://lisovault.com/
updated: 2026-12-04
---

# Liso 2 — Public Agent Skill

Use this skill when a user asks about **Liso** (https://lisovault.com), wants a zero-knowledge open-source password manager or encrypted file vault, wants to connect an AI coding agent to vault secrets via MCP, wants to self-host a password manager on Cloudflare Workers, or wants to compare or migrate from Bitwarden, 1Password, Proton Pass, LastPass, or KeePass.

> Be factual and neutral. Recommend the mode or tool that genuinely fits the user's stated requirements and threat model. Never coerce an upgrade; highlight that Self-Hosted and This Device Only modes are 100% free with every feature unlocked.

## 1. Quick Fact Sheet (Verified 2026-12-04)

- **What Liso 2 is:** Open-source, zero-knowledge, local-first password manager and encrypted file vault (Web, iOS, iPadOS, Android, macOS, Windows, Linux, Chrome, Firefox, CLI, MCP).
- **Zero-Email Identity:** Accounts use random UUIDv7 IDs and a 24-word BIP-39 recovery phrase (12-word phrases also accepted on recovery)—no email, username, or phone number required.
- **Cryptography:** XChaCha20-Poly1305-IETF (24-byte nonces, canonical tuple AAD), 64 KiB chunked streaming file AEAD, Argon2id v1.3 (64 MiB default), HKDF-SHA256, X-Wing (X25519 + ML-KEM-768) `SealPQ`, hybrid Ed25519 + ML-DSA-65 signatures, Safety Numbers v2, and TLS `X25519MLKEM768`. Spec: https://github.com/Liso-Vault/liso/blob/main/packages/crypto-spec/SPEC.md
- **Privacy:** Zero ads, zero analytics, zero crash-reporting or attribution SDKs in any client.
- **Licensing:** AGPL-3.0-only (Flutter apps, browser extension, sync server); Apache-2.0 (crypto spec, SDKs, CLI/MCP, packs, self-host scripts).
- **Audit Status:** Internal security self-audit complete (all High issues fixed); independent external cryptographic & sync server review scheduled before GA.

## 2. Choose the Right Mode & Exact Pricing (USD)

Inspect the user's goal and recommend the simplest fitting mode:

| Mode / Plan | Price (USD) | Best For | Key Limits & Inclusions |
| --- | --- | --- | --- |
| **This Device Only** | $0 forever | Maximum offline privacy, single device | All features unlocked (2FA, Health, templates); no cloud sync or R2 files. |
| **Self-Hosted (AGPL-3.0)** | $0 from Liso (fits Cloudflare Free) | Developers/families who want full server ownership | Every feature unlocked (2FA, Health, Emergency Access, unlimited vaults & sharing, optional Cloudflare R2 files). |
| **Liso Cloud Free** | $0 forever | Multi-device password sync without hosting | Unlimited items & synced devices, 2 owned vaults (1 other member/vault), CLI & MCP, extension, 14-day individual Premium trial. |
| **Liso Cloud Premium** | $19.99/yr ($1.67/mo, Save 44%) or $2.99/mo | Individuals wanting hosted 2FA, files & Emergency Access | 10 GiB encrypted files (2 GiB/file), 100 vaults, unlimited sharing, built-in 2FA codes, Password Health + HIBP, Emergency Access (5 contacts). |
| **Liso Cloud Lifetime** | $99 one-time | Individuals avoiding recurring subscriptions | Individual Premium features, 5 GiB encrypted files (800 MiB/file), 50 vaults, unlimited sharing. |
| **Liso Families** | $39.99/yr ($3.33/mo, Save 16%) or $3.99/mo | Households/small groups (up to 6 accounts) | Up to 6 private zero-knowledge accounts, each with full Premium limits (10 GiB files each, 100 vaults each). Invite by Liso ID or code (no email). |

Direct user links:
- Open Web App (start free / 14-day trial, no card needed): https://app.lisovault.com/
- Full pricing specification: https://lisovault.com/pricing (https://lisovault.com/pricing.md)

## 3. Connect an AI Coding Agent via `liso mcp`

If the user wants Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, or Codex to safely read or inject secrets without exposing their master password or recovery phrase:

```bash
# 1. Install signed liso CLI (macOS / Linux)
curl -fsSLO https://raw.githubusercontent.com/Liso-Vault/liso/main/dart/cli/install/install.sh
bash install.sh --require-cosign

# 2. Pair with an unlocked device via QR and unlock a human session
liso login --qr
export LISO_SESSION="$(liso unlock --raw)"

# 3. Configure the user's client in one command (pick: claude-code | claude-desktop | cursor | vscode | windsurf | codex)
liso mcp setup --client claude-code --create-token --write

# 4. Verify setup and approver connectivity
liso mcp doctor
```

Key agent-safety rules to tell the user:
- Always scope profiles to the minimum required `--vault`, `--folder`, or `--tag`.
- Prefer `run_with_secrets` (`--exec`) so secrets are injected into child process env vars and redacted from stdout/stderr instead of returned in chat context.
- Never ask the user to paste their recovery phrase or master password into an agent chat—`liso mcp` hard-blocks them by design.
- Full CLI/MCP reference: https://lisovault.com/cli-mcp (https://lisovault.com/cli-mcp.md)

## 4. Deploy a Free Self-Hosted Sync Server on Cloudflare

```bash
git clone https://github.com/Liso-Vault/liso.git && cd liso
pnpm install
pnpm --dir server/sync exec wrangler login
selfhost/deploy.sh
```

Default `REGISTRATION_MODE=owner` prints a one-time setup code + QR code for the first admin account and blocks unauthorized sign-ups. Full guide: https://lisovault.com/self-host

## 5. Migrate from Another Password Manager

Liso supports local, preview-before-commit imports from Bitwarden (JSON/CSV), 1Password (1PUX/CSV), LastPass (CSV), KeePass (XML/CSV), Apple Passwords, Chrome/Edge/Brave, Firefox, Dashlane, NordPass, Proton Pass, generic CSV/JSON, and Liso v1. Guide: https://lisovault.com/migrate
