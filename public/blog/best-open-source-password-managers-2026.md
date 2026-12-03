# Best Open-Source Password Managers in 2026 (Honest Guide)

> Published: 2026-12-03 | Updated: 2026-12-03 | Author: Stackwares Engineering | Canonical URL: https://lisovault.com/blog/best-open-source-password-managers-2026

The best open-source password manager in 2026 depends on your threat model and workflow: choose Liso 2 for zero-email accounts, an integrated encrypted file vault, $0 Cloudflare Workers self-hosting, and approval-gated MCP for AI agents; Bitwarden for multi-year external audit history and $10/yr cloud TOTP; Vaultwarden for LAN-only Docker homelabs; KeePassXC for classic offline .kdbx files; and Proton Pass if you already live inside Proton Unlimited.

## Quick Comparison Table (2026)

| Manager | Best For | License | Self-Hosting | Pricing (USD) |
| --- | --- | --- | --- | --- |
| Liso 2 | Zero-email vaults, encrypted file previews, Cloudflare self-host, AI agent MCP | AGPL-3.0 + Apache-2.0 | Official Cloudflare Workers Free (no VPS) | Free · $19.99/yr · $99 Lifetime · $39.99/yr Families (6) |
| Bitwarden | Proven audit track record, lowest cloud Premium price, enterprise SSO/SCIM | GPL-3.0 + source-available server parts | Docker stack (VPS + SQL DB) | Free · ~$10/yr Premium · ~$40/yr Families (6) |
| Vaultwarden | Air-gapped / LAN homelab running Bitwarden clients on Docker | GPL-3.0 | Docker / Rust binary on VPS or NAS | $0 software (you host VPS/homelab) |
| KeePassXC | Offline single-file .kdbx vaults with zero server dependency | GPL-2.0 / GPL-3.0 | DIY sync (Syncthing, WebDAV, USB) | $0 (some paid mobile third-party apps) |
| Proton Pass | Proton Mail/VPN users wanting bundled SimpleLogin email aliases | GPL-3.0 (clients) | None (Proton Cloud only) | Free · ~$35.88/yr Plus · ~$59.88/yr Family (6) |

## 1. What actually separates open-source password managers in 2026

Every serious password manager claims zero-knowledge encryption. In 2026, five concrete engineering differences separate them: whether the sync server is open source alongside the clients, whether your account requires an email address, how large encrypted files are stored and previewed, how painful self-hosting is, and whether developers can safely connect AI coding agents without pasting raw secrets into .env files.

Below we evaluate five leading open-source options—including our own, Liso 2—using verifiable specs, licenses, and honest trade-offs so you can pick the one that genuinely fits your setup.

## 2. Liso 2: Best for zero-email privacy, encrypted files, Cloudflare self-hosting & AI agents

Liso 2 encrypts every item, title, 2FA TOTP secret, and 64 KiB file chunk on-device using XChaCha20-Poly1305-IETF and Argon2id (64 MiB default), plus X-Wing (ML-KEM-768) and hybrid Ed25519 + ML-DSA-65 post-quantum keys, backed by a public specification and shared Dart/TypeScript test vectors. Accounts never ask for an email address—identity is a random UUIDv7 ID and a rotatable 24-word BIP-39 recovery phrase.

Where Liso 2 stands out: (1) a dedicated foldered encrypted file vault with local in-memory previews for PDFs, photos, audio/video, Office sheets, and code (10 GiB on Premium and per Families member; 5 GiB on $99 Lifetime); (2) serverless self-hosting on Cloudflare Workers Free (Durable Objects + D1 + optional R2) with every feature unlocked free; and (3) an Apache-2.0 CLI and 36-tool MCP server (liso mcp) with scoped la1 tokens and biometric/OS confirmation prompts for Claude Code, Cursor, VS Code, Windsurf, and Codex.

Honest trade-off: Liso 2 has completed an internal security self-audit, but its independent third-party external audit is still scheduled before GA—so if your organization requires multi-year historical audit reports today, Bitwarden or Proton Pass is the safer choice right now.

## 3. Bitwarden & Vaultwarden: Best audit track record and Docker homelab option

Bitwarden earned its reputation through years of independent Cure53 and Insight Risk audits, broad platform maturity, an affordable ~$10/year hosted Premium tier with TOTP, and enterprise SSO/SCIM support. Its official self-hosted server is heavier to operate (Docker + SQL database), which is why many self-hosters pair Bitwarden clients with Vaultwarden—a lightweight community Rust implementation ideal for Raspberry Pi, Synology NAS, or Tailscale LAN homelabs.

Choose Liso 2 over Bitwarden/Vaultwarden if you want zero-email accounts, don't want to manage a VPS or Docker container, want 10 GiB foldered encrypted file storage with local previews, or want approval-gated MCP secrets access for AI coding tools.

## 4. KeePassXC: Best for strictly offline single-file (.kdbx) ownership

KeePassXC remains the gold standard for users who want a decades-old open file format (.kdbx) stored strictly on local disks, USB keys, or synced manually via Syncthing or WebDAV. It ships with zero telemetry and strong desktop polish.

The main friction is multi-device sync conflicts when editing a single .kdbx file on phone and desktop simultaneously, plus relying on third-party mobile apps and lacking granular role-based shared vaults. Liso 2 keeps an offline This Device Only mode for $0 while offering record-level realtime WebSocket sync and Safety Number sharing whenever you want multi-device sync.

## 5. Proton Pass: Best if you want bundled email aliases and Proton Unlimited

Proton Pass has open-source clients audited by Cure53, generous free cloud TOTP, and built-in SimpleLogin Hide-My-Email aliases. If you already subscribe to Proton Unlimited for Mail, VPN, and Drive, it integrates smoothly.

Its trade-offs are ecosystem coupling (you must log in with a Proton account), no self-hosting option, higher standalone annual pricing (~$35.88/yr individual, ~$59.88/yr family), and no approval-gated MCP server for coding agents.

## Article FAQ

### Which open-source password manager is free to self-host with 2FA included?

Both Liso 2 (on Cloudflare Workers Free, zero VPS needed) and Vaultwarden (on your own Docker VPS or homelab) unlock built-in 2FA TOTP codes and sharing for $0 with no license paywalls.

### Which open-source password manager works best with Claude Code and Cursor?

Liso 2 ships a built-in Apache-2.0 CLI and 36-tool MCP server (liso mcp) with one-command setup for Claude Code, Cursor, VS Code, Windsurf, and Codex, scoped la1 agent tokens, desktop biometric/OS confirmation prompts, and stdout/stderr secret redaction.

### Can I switch between these open-source password managers without lock-in?

Yes. Bitwarden, KeePassXC, Proton Pass, and Liso 2 all support standard JSON/XML/CSV exports, and Liso 2 imports from all of them locally on your device with a full preview before committing.
