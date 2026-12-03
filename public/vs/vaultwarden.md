# Liso Self-Hosted vs Vaultwarden

> Last updated: 2026-12-04 | Canonical URL: https://lisovault.com/vs/vaultwarden

Vaultwarden is the gold-standard community Rust server for self-hosting Bitwarden clients via Docker on a VPS or homelab. Liso's official AGPL-3.0 sync server takes a serverless edge approach: deploy directly to Cloudflare Workers Free (Durable Objects + D1 + optional R2) with no Linux VPS to patch, no reverse proxy or TLS renewals, zero license paywalls, native Safety Numbers vault sharing, and built-in liso mcp AI agent approvals.

## Side-by-Side Comparison

| Criterion | Liso 2 | Vaultwarden |
| --- | --- | --- |
| Hosting model | Serverless Cloudflare Worker (Durable Objects + D1 + optional R2) | Docker container / Rust binary on your Linux VPS, NAS, or homelab |
| Monthly infrastructure cost | $0/mo on Cloudflare Workers Free (100k req/day) + 10 GB/mo free R2 ($0 egress) | $4–$10/mo VPS or existing homelab hardware + electricity/backups |
| TLS, reverse proxy & OS patching | Handled automatically by Cloudflare edge (zero server OS maintenance) | You manage Caddy/Nginx/Traefik, TLS certificates, Linux updates, and firewall |
| Official vs third-party server | First-party official sync server (server/sync, AGPL-3.0) tested with every client release | Unofficial community Rust reimplementation of the Bitwarden API |
| Registration lockdown | REGISTRATION_MODE: owner (default, one-time setup QR), invite, or open | SIGNUPS_ALLOWED=false + Admin panel invitations |
| Offline & air-gapped homelab | Runs locally via wrangler dev or This Device Only offline mode; production sync targets Cloudflare | Runs 100% inside a private LAN / Tailscale network with zero cloud dependency |
| Encrypted file storage | Optional Cloudflare R2 binding (64 KiB chunked streaming AEAD, local RAM previews) | Local disk volume attachments inside Docker container |
| Feature paywalls | None — 2FA, Password Health, Emergency Access, unlimited vaults & sharing all unlocked free | None — Bitwarden Premium/Organization features unlocked free |
| Shared vault verification | X-Wing (ML-KEM-768) sealed keys + out-of-band Safety Numbers + key rotation on removal | Bitwarden Organizations & Collections |
| AI Agent MCP & CLI | Native liso CLI + 36-tool approval-gated liso mcp server included | Bitwarden CLI + community/official MCP wrappers |

## Choose Liso 2 If

- You want $0 self-hosting without maintaining a Linux VPS, Docker daemon, reverse proxy, or SSL certificates.
- You want a first-party, officially supported AGPL-3.0 sync server guaranteed to stay in sync with mobile, desktop, web, and CLI releases.
- You want built-in encrypted file previews backed by Cloudflare R2 (10 GB free, zero egress fees).
- You want zero-email accounts, Safety Numbers for family sharing, and native approval-gated MCP for AI coding agents.

## Choose Vaultwarden If

- You want 100% on-premise LAN-only hosting on a Raspberry Pi, Synology NAS, or home server with zero Cloudflare dependency.
- You already have a mature Docker/Proxmox homelab stack with automated local SQLite/Postgres backups.
- You specifically want to use Bitwarden's existing desktop/mobile/browser ecosystem.

## Key Architectural Differences

### Zero-ops Cloudflare Workers Free vs VPS operations

Running Vaultwarden safely requires a VPS or home server with reverse proxy (Caddy/Nginx), automated backups, fail2ban/firewall rules, and OS security updates. Liso's sync server runs on per-account and per-vault SQLite Durable Objects with WebSocket hibernation, so idle connections cost nothing and a personal or family server fits cleanly inside Cloudflare's free tier.

### First-party protocol parity & zero-knowledge guarantees

Because Liso's server/sync is the exact same open-source codebase that powers Liso Cloud (minus the closed billing/quota PolicyHook), self-hosters never face API drift or broken client updates. Even though your Worker runs on Cloudflare's edge, every vault record, title, 2FA secret, and 64 KiB file chunk is encrypted on your device with XChaCha20-Poly1305 before transmission.

### Locking down sign-ups with one-time setup QR codes

Running selfhost/deploy.sh provisions D1, applies SQL migrations, deploys your Worker in REGISTRATION_MODE=owner by default, and prints a one-time setup code and QR code. Once you enroll your admin account, nobody else can register without an explicit invite code you mint.

## Migrating from Vaultwarden to Liso 2

Recommended export format: **Bitwarden / Vaultwarden JSON export**.

1. Deploy your own Liso server in under 5 minutes with selfhost/deploy.sh (or start on Liso Cloud / This Device Only).
2. In your Vaultwarden Web Vault, go to Tools → Export Vault and save as .json.
3. Open Liso 2, connect to your self-hosted Worker URL, and go to Settings → Import Items.
4. Select the Vaultwarden JSON export, review the preview (items, folders, 2FA secrets), commit, and securely erase the export file.

## Liso vs Vaultwarden FAQ

### Does Cloudflare ever see my passwords if I self-host Liso on Cloudflare Workers?

No. Everything—passwords, notes, item titles, TOTP secrets, and 64 KiB file chunks—is encrypted on your device using XChaCha20-Poly1305 before leaving the client. Your Cloudflare Worker and Durable Objects only store authenticated ciphertext and operational sync metadata.

### Can I self-host Liso on Docker without Cloudflare?

Today Liso's production sync server is built natively for Cloudflare Workers, Durable Objects, D1, and optional R2 (you can also run it locally with wrangler dev or use completely offline This Device Only mode). If strict LAN-only Docker hosting without Cloudflare is a hard requirement, Vaultwarden is a better fit today.

### How much traffic does Cloudflare Workers Free allow for a family Liso server?

Cloudflare Workers Free includes 100,000 requests/day and D1 databases up to 500 MB, while Durable Object WebSocket hibernation avoids idle duration charges. For typical personal or 6-person family vault syncing, usage stays well within the free tier.

### Are 2FA codes, Password Health, and Emergency Access unlocked on self-hosted Liso?

Yes. Self-hosted Liso uses the open-source AGPL-3.0 PolicyHook default with zero paywalls, zero license keys, and every client capability enabled free.
