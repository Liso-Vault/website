/**
 * Verified editorial blog posts for https://lisovault.com/blog.
 *
 * Every Liso claim is verified against Liso v2 code:
 * - packages/crypto-spec/SPEC.md
 * - cloud/quotas/src/plans.ts
 * - dart/cli/README.md
 * - selfhost/README.md
 *
 * Strictly honest, technically concrete, zero fabricated claims or AI filler.
 */

export const BLOG_POSTS = [
  {
    slug: "best-open-source-password-managers-2026",
    path: "/blog/best-open-source-password-managers-2026",
    mdPath: "/blog/best-open-source-password-managers-2026.md",
    title: "Best Open-Source Password Managers in 2026 (Honest Guide)",
    shortTitle: "Best Open-Source Password Managers (2026)",
    description:
      "Honest 2026 guide to open-source password managers: Liso 2, Bitwarden, Vaultwarden, KeePassXC, and Proton Pass compared on crypto, files, self-hosting, MCP.",
    category: "Comparisons",
    readingTime: "8 min read",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    author: "Stackwares Engineering",
    keywords: [
      "open-source password manager",
      "zero-knowledge password manager",
      "Liso vs Bitwarden",
      "Vaultwarden alternative",
      "KeePassXC alternative",
      "self-hosted password manager",
    ],
    summary:
      "The best open-source password manager in 2026 depends on your threat model and workflow: choose Liso 2 for zero-email accounts, an integrated encrypted file vault, $0 Cloudflare Workers self-hosting, and approval-gated MCP for AI agents; Bitwarden for multi-year external audit history and $10/yr cloud TOTP; Vaultwarden for LAN-only Docker homelabs; KeePassXC for classic offline .kdbx files; and Proton Pass if you already live inside Proton Unlimited.",
    quickTable: {
      headers: ["Manager", "Best For", "License", "Self-Hosting", "Pricing (USD)"],
      rows: [
        [
          "Liso 2",
          "Zero-email vaults, encrypted file previews, Cloudflare self-host, AI agent MCP",
          "AGPL-3.0 + Apache-2.0",
          "Official Cloudflare Workers Free (no VPS)",
          "Free · $19.99/yr · $99 Lifetime · $39.99/yr Families (6)",
        ],
        [
          "Bitwarden",
          "Proven audit track record, lowest cloud Premium price, enterprise SSO/SCIM",
          "GPL-3.0 + source-available server parts",
          "Docker stack (VPS + SQL DB)",
          "Free · ~$10/yr Premium · ~$40/yr Families (6)",
        ],
        [
          "Vaultwarden",
          "Air-gapped / LAN homelab running Bitwarden clients on Docker",
          "GPL-3.0",
          "Docker / Rust binary on VPS or NAS",
          "$0 software (you host VPS/homelab)",
        ],
        [
          "KeePassXC",
          "Offline single-file .kdbx vaults with zero server dependency",
          "GPL-2.0 / GPL-3.0",
          "DIY sync (Syncthing, WebDAV, USB)",
          "$0 (some paid mobile third-party apps)",
        ],
        [
          "Proton Pass",
          "Proton Mail/VPN users wanting bundled SimpleLogin email aliases",
          "GPL-3.0 (clients)",
          "None (Proton Cloud only)",
          "Free · ~$35.88/yr Plus · ~$59.88/yr Family (6)",
        ],
      ],
    },
    sections: [
      {
        heading: "1. What actually separates open-source password managers in 2026",
        paragraphs: [
          "Every serious password manager claims zero-knowledge encryption. In 2026, five concrete engineering differences separate them: whether the sync server is open source alongside the clients, whether your account requires an email address, how large encrypted files are stored and previewed, how painful self-hosting is, and whether developers can safely connect AI coding agents without pasting raw secrets into .env files.",
          "Below we evaluate five leading open-source options—including our own, Liso 2—using verifiable specs, licenses, and honest trade-offs so you can pick the one that genuinely fits your setup.",
        ],
      },
      {
        heading: "2. Liso 2: Best for zero-email privacy, encrypted files, Cloudflare self-hosting & AI agents",
        paragraphs: [
          "Liso 2 encrypts every item, title, 2FA TOTP secret, and 64 KiB file chunk on-device using XChaCha20-Poly1305-IETF and Argon2id (64 MiB default), plus X-Wing (ML-KEM-768) and hybrid Ed25519 + ML-DSA-65 post-quantum keys, backed by a public specification and shared Dart/TypeScript test vectors. Accounts never ask for an email address—identity is a random UUIDv7 ID and a rotatable 24-word BIP-39 recovery phrase.",
          "Where Liso 2 stands out: (1) a dedicated foldered encrypted file vault with local in-memory previews for PDFs, photos, audio/video, Office sheets, and code (10 GiB on Premium and per Families member; 5 GiB on $99 Lifetime); (2) serverless self-hosting on Cloudflare Workers Free (Durable Objects + D1 + optional R2) with every feature unlocked free; and (3) an Apache-2.0 CLI and 36-tool MCP server (liso mcp) with scoped la1 tokens and biometric/OS confirmation prompts for Claude Code, Cursor, VS Code, Windsurf, and Codex.",
          "Honest trade-off: Liso 2 has completed an internal security self-audit, but its independent third-party external audit is still scheduled before GA—so if your organization requires multi-year historical audit reports today, Bitwarden or Proton Pass is the safer choice right now.",
        ],
      },
      {
        heading: "3. Bitwarden & Vaultwarden: Best audit track record and Docker homelab option",
        paragraphs: [
          "Bitwarden earned its reputation through years of independent Cure53 and Insight Risk audits, broad platform maturity, an affordable ~$10/year hosted Premium tier with TOTP, and enterprise SSO/SCIM support. Its official self-hosted server is heavier to operate (Docker + SQL database), which is why many self-hosters pair Bitwarden clients with Vaultwarden—a lightweight community Rust implementation ideal for Raspberry Pi, Synology NAS, or Tailscale LAN homelabs.",
          "Choose Liso 2 over Bitwarden/Vaultwarden if you want zero-email accounts, don't want to manage a VPS or Docker container, want 10 GiB foldered encrypted file storage with local previews, or want approval-gated MCP secrets access for AI coding tools.",
        ],
      },
      {
        heading: "4. KeePassXC: Best for strictly offline single-file (.kdbx) ownership",
        paragraphs: [
          "KeePassXC remains the gold standard for users who want a decades-old open file format (.kdbx) stored strictly on local disks, USB keys, or synced manually via Syncthing or WebDAV. It ships with zero telemetry and strong desktop polish.",
          "The main friction is multi-device sync conflicts when editing a single .kdbx file on phone and desktop simultaneously, plus relying on third-party mobile apps and lacking granular role-based shared vaults. Liso 2 keeps an offline This Device Only mode for $0 while offering record-level realtime WebSocket sync and Safety Number sharing whenever you want multi-device sync.",
        ],
      },
      {
        heading: "5. Proton Pass: Best if you want bundled email aliases and Proton Unlimited",
        paragraphs: [
          "Proton Pass has open-source clients audited by Cure53, generous free cloud TOTP, and built-in SimpleLogin Hide-My-Email aliases. If you already subscribe to Proton Unlimited for Mail, VPN, and Drive, it integrates smoothly.",
          "Its trade-offs are ecosystem coupling (you must log in with a Proton account), no self-hosting option, higher standalone annual pricing (~$35.88/yr individual, ~$59.88/yr family), and no approval-gated MCP server for coding agents.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Full 5-Way Comparison Matrix", href: "/compare" },
      { label: "Liso vs Bitwarden", href: "/vs/bitwarden" },
      { label: "Liso vs Vaultwarden", href: "/vs/vaultwarden" },
      { label: "Liso vs KeePassXC", href: "/vs/keepassxc" },
    ],
    faqs: [
      {
        q: "Which open-source password manager is free to self-host with 2FA included?",
        a: "Both Liso 2 (on Cloudflare Workers Free, zero VPS needed) and Vaultwarden (on your own Docker VPS or homelab) unlock built-in 2FA TOTP codes and sharing for $0 with no license paywalls.",
      },
      {
        q: "Which open-source password manager works best with Claude Code and Cursor?",
        a: "Liso 2 ships a built-in Apache-2.0 CLI and 36-tool MCP server (liso mcp) with one-command setup for Claude Code, Cursor, VS Code, Windsurf, and Codex, scoped la1 agent tokens, desktop biometric/OS confirmation prompts, and stdout/stderr secret redaction.",
      },
      {
        q: "Can I switch between these open-source password managers without lock-in?",
        a: "Yes. Bitwarden, KeePassXC, Proton Pass, and Liso 2 all support standard JSON/XML/CSV exports, and Liso 2 imports from all of them locally on your device with a full preview before committing.",
      },
    ],
  },
  {
    slug: "why-password-managers-should-not-require-email",
    path: "/blog/why-password-managers-should-not-require-email",
    mdPath: "/blog/why-password-managers-should-not-require-email.md",
    title: "Why Your Password Manager Shouldn't Require an Email",
    shortTitle: "Why Password Managers Shouldn't Require Email",
    description:
      "Email logins add phishing, inbox-takeover, and metadata risks. See how Liso 2 replaces emails with UUIDv7 IDs and rotatable 24-word BIP-39 recovery phrases.",
    category: "Security & Privacy",
    readingTime: "6 min read",
    datePublished: "2026-12-03",
    dateModified: "2026-12-04",
    author: "Stackwares Engineering",
    keywords: [
      "password manager without email",
      "anonymous password manager",
      "BIP-39 recovery phrase",
      "zero-knowledge authentication",
      "Safety Numbers",
    ],
    summary:
      "Tying your password vault to an email address creates a circular dependency (your email password lives inside the vault), exposes a high-value phishing target, and leaks a permanent personal identifier into server databases and breach lists. Liso 2 eliminates email addresses entirely using random UUIDv7 account IDs, a random 256-bit Account Master Key (AMK), and a rotatable 24-word BIP-39 recovery phrase.",
    sections: [
      {
        heading: "1. The hidden fragility of email-based vault accounts",
        paragraphs: [
          "Almost every mainstream password manager starts by asking for your email address. That single design decision introduces three unnecessary attack surfaces: first, a server database breach immediately links a real human identity to an encrypted vault blob; second, phishing attackers know exactly which inbox to target for fake 'suspicious login' or 'export your vault' emails; and third, your email account often becomes a single point of failure when switching devices or managing 2FA.",
          "Worse, several architectures mix your email string directly into the KDF salt—meaning changing your email address requires re-deriving keys or re-encrypting vault material.",
        ],
      },
      {
        heading: "2. How Liso 2 identifies accounts without collecting an email",
        paragraphs: [
          "When you create a Liso 2 account, your device generates a random UUIDv7 account_id, a random 256-bit Account Master Key (AMK), hybrid Ed25519 + ML-DSA-65 identity keys, an X-Wing post-quantum sharing keypair, and a human-readable public Liso ID for sharing vaults.",
          "The server never asks for your email, name, or phone number. Even when you share a vault with a family member or teammate, you invite them by their public Liso ID or a one-time invite code—and verify their identity key out-of-band using Safety Numbers.",
        ],
      },
      {
        heading: "3. Why Liso wraps a random AMK instead of deriving identity from your seed phrase",
        paragraphs: [
          "In naive seed-phrase designs, every key is deterministically derived from the recovery words. If someone ever glimpses your recovery phrase on paper, you have to abandon your entire account and recreate every shared vault.",
          "Liso 2 separates key custody from account identity: your BIP-39 phrase (24 words default, 12-word also accepted on recovery) derives only a Recovery KEK (via PBKDF2-HMAC-SHA512 + HKDF-SHA256) that wraps your random AMK, plus hybrid Recovery Auth keys. If you suspect your paper phrase was seen while another device is still unlocked, you simply open Settings → Security → Rotate Recovery Phrase. Liso re-wraps the AMK under a brand-new phrase and updates the recovery slot—without changing your Liso ID, breaking shared vaults, or altering Safety Numbers.",
        ],
      },
      {
        heading: "4. The honest trade-off: zero backdoors means real key responsibility",
        paragraphs: [
          "Removing email accounts eliminates email-based account recovery. If you forget your master password on a synced vault, your 24-word (or 12-word) recovery phrase restores access cleanly. If you lose your recovery phrase while still signed in on another device, you can rotate to a new phrase immediately. But if you lose BOTH your recovery phrase and every signed-in device, nobody—including Stackwares—can unlock your vault.",
          "That is why Liso 2 guides you to print or safely store your Emergency Kit PDF during setup, and supports Emergency Access (up to 5 trusted contacts with a 1–30 day waiting period and view-only access) so a trusted family member can recover your vault if something happens to you.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Vault v2 Cryptography Architecture", href: "/cryptography" },
      { label: "Liso Privacy Policy", href: "/privacy" },
      { label: "Liso vs Proton Pass", href: "/vs/proton-pass" },
      { label: "Support & Recovery Help", href: "/support" },
    ],
    faqs: [
      {
        q: "How do I add a second device without an email sign-in link?",
        a: "Either scan a hardened QR pairing code from an already-unlocked device (ephemeral X-Wing post-quantum channel with 6-digit HMAC confirmation and 120s TTL) or enter your 24-word (or 12-word) BIP-39 recovery phrase.",
      },
      {
        q: "How does Liso Cloud billing work if Liso doesn't store my email?",
        a: "On iOS, Android, and macOS, Apple or Google handles billing and RevenueCat validates your entitlement against your random Liso account ID. On Web, Windows, and Linux, Dodo Payments acts as Merchant of Record for tax receipts while linking your plan strictly to your random Liso account ID.",
      },
      {
        q: "Are 12-word recovery phrases from earlier setups still supported?",
        a: "Yes. Liso 2.1+ generates 24-word BIP-39 phrases (256 bits of entropy) by default and continues to accept 12-word BIP-39 phrases during recovery.",
      },
    ],
  },
  {
    slug: "stop-putting-api-keys-in-env-files-for-ai-agents",
    path: "/blog/stop-putting-api-keys-in-env-files-for-ai-agents",
    mdPath: "/blog/stop-putting-api-keys-in-env-files-for-ai-agents.md",
    title: "Stop Putting API Keys in .env Files for AI Coding Agents",
    shortTitle: "Stop Putting API Keys in .env for AI Agents",
    description:
      "Plaintext .env files leak to AI IDE indexes, logs, and prompt injection. Use scoped la1 tokens, biometric approvals, and run_with_secrets via liso mcp instead.",
    category: "Developer & AI Security",
    readingTime: "6 min read",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    author: "Stackwares Engineering",
    keywords: [
      "AI coding agent secrets",
      "MCP server password manager",
      "Claude Code MCP secrets",
      "Cursor MCP secrets",
      "stop using .env files",
      "run_with_secrets",
    ],
    summary:
      "AI coding tools like Claude Code, Cursor, VS Code Copilot, Windsurf, and Codex routinely read workspace files, run terminal commands, and send context to remote LLMs. Leaving plaintext API keys in .env files turns a single prompt injection or accidental tool call into a credential leak. Liso's Apache-2.0 liso mcp server fixes this with scoped la1 agent tokens, human biometric/OS approvals, run_with_secrets output redaction, and cryptographic hard blocks on master keys.",
    sections: [
      {
        heading: "1. Why plaintext .env files break down in the AI coding era",
        paragraphs: [
          "For years, local .env files were a tolerable convenience because only your own scripts read them. With AI coding agents running inside your repo, workspace files are indexed, grepped, summarized, and passed to shell tools automatically. Even when .env is in .gitignore, a single agent command like `cat .env` or `env` during debugging dumps production Stripe, Cloudflare, or database tokens straight into the LLM conversation transcript.",
          "Worse, giving an AI agent a broad password-manager CLI session key (or an unscoped service token) lets a prompt-injected dependency read every personal login, 2FA seed, and production credential in your vault.",
        ],
      },
      {
        heading: "2. Three guardrails every AI agent secret workflow needs",
        paragraphs: [
          "Safe agent access requires three layered defenses working together: (1) **Cryptographic scoping** so the agent token can only see a narrow non-production vault, folder, or tag and cannot run general CLI export commands; (2) **Human-in-the-loop confirmation** outside the LLM context (biometric app prompt or native OS dialog) so a hijacked agent cannot silently approve its own reads; and (3) **Zero-exposure execution** so deploy and test scripts receive secrets via environment variables without the agent ever seeing the raw token string.",
        ],
      },
      {
        heading: "3. How liso mcp implements zero-exposure secrets in one command",
        paragraphs: [
          "Liso builds a 36-tool Model Context Protocol server directly into the Apache-2.0 `liso` CLI. Running `liso mcp setup --client claude-code --create-token --write` (also supporting `cursor`, `claude-desktop`, `vscode`, `windsurf`, and `codex`) creates a scoped profile, mints a dedicated `la1.<id>.<key>` token wrapped with XChaCha20-Poly1305 whose authenticated `kid` hashes the token ID, TTL, and profile policy, and writes your client config with 0600 permissions.",
          "When the agent needs to run a command with secrets, it invokes `run_with_secrets` passing `liso://` references. Liso decrypts the values locally, spawns the binary directly via `argv` (never through a shell), strips `LISO_*` variables, and scrubs raw, base64, URL-encoded, JSON-escaped, and hex forms of every injected secret from stdout and stderr before returning output to the agent.",
        ],
      },
      {
        heading: "4. Hard blocks & instant local revocation",
        paragraphs: [
          "Even if a developer explicitly sets `--approval none` for sandboxed CI automation, `liso mcp` enforces multi-layer cryptographic hard blocks: tool inputs and outputs are screened for BIP-39 phrases matching your Recovery Auth key, Argon2id password slot matches, and encoded in-memory keys so your recovery phrase and master password can never leave the vault.",
          "Every approved, denied, or blocked call is appended to a hash-chained local audit log (`liso mcp audit tail`) that never leaves your machine—and `liso lock` revokes every active session key and agent token immediately.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Full CLI & 36-Tool MCP Reference", href: "/cli-mcp" },
      { label: "Guide: Claude Code MCP Secrets", href: "/guides/claude-code-mcp-secrets" },
      { label: "Guide: Cursor MCP Secrets", href: "/guides/cursor-mcp-secrets" },
      { label: "Download /SKILL.md for AI Agents", href: "/SKILL.md" },
    ],
    faqs: [
      {
        q: "Does liso mcp require a paid Liso Cloud plan?",
        a: "No. Both the liso CLI and the 36-tool liso mcp server are Apache-2.0 open source and included free on Liso Cloud Free, Self-Hosted, and This Device Only.",
      },
      {
        q: "Can a malicious prompt run liso export using my agent token?",
        a: "No. Standard CLI commands (liso get, liso export, liso run) reject la1.<id>.<key> agent tokens with exit code 8, and editing the profile policy file on disk invalidates the token's authenticated XChaCha20 kid.",
      },
      {
        q: "What if the agent tries to base64-encode a secret and echo it back?",
        a: "run_with_secrets automatically scans stdout and stderr for raw, base64, URL-encoded, JSON-escaped, and hex encodings of every injected secret and replaces them with [redacted] before the agent sees command output.",
      },
    ],
  },
  {
    slug: "inside-liso-2-architecture-libsodium-cloudflare-mcp",
    path: "/blog/inside-liso-2-architecture-libsodium-cloudflare-mcp",
    mdPath: "/blog/inside-liso-2-architecture-libsodium-cloudflare-mcp.md",
    title: "Inside Liso 2: Libsodium, Cloudflare Edge Sync & MCP",
    shortTitle: "Inside Liso 2 Architecture",
    description:
      "How we built Liso 2: XChaCha20-Poly1305 & Argon2id cross-platform vectors, Cloudflare Durable Objects sync, 64 KiB chunked files, and 36-tool liso mcp.",
    category: "Engineering",
    readingTime: "7 min read",
    datePublished: "2026-12-03",
    dateModified: "2026-12-03",
    author: "Stackwares Engineering",
    keywords: [
      "Liso 2 architecture",
      "XChaCha20-Poly1305",
      "Cloudflare Durable Objects password manager",
      "64 KiB chunked AEAD",
      "libsodium Flutter TypeScript",
    ],
    summary:
      "Liso 2 is a complete cryptographic and architectural rewrite designed around three engineering invariants: one C libsodium core verified identically across Dart and TypeScript test vectors, a serverless zero-knowledge sync protocol built on Cloudflare SQLite Durable Objects that self-hosts on the free tier, and native developer tooling (CLI, declarative data-only Packs, and a 36-tool approval-gated MCP server).",
    sections: [
      {
        heading: "1. One cryptographic spec, one C libsodium core, zero custom ciphers",
        paragraphs: [
          "Cross-platform password managers often accumulate subtle drift between mobile, browser extension, and CLI crypto implementations. In Liso 2, `packages/crypto-spec/SPEC.md` is normative: every record and key wrap uses XChaCha20-Poly1305-IETF (192-bit random nonces, canonical length-prefixed tuple AAD binding domain label, vault_id, record_id, record_type, key_epoch, and rev) and Argon2id v1.3 (64 MiB default, t=3, p=1) via libsodium.",
          "Both Dart (`dart/liso_crypto` via `sodium`) and TypeScript (`packages/liso-crypto-ts` via `libsodium-wrappers-sumo`) run the exact same JSON test vectors—including tamper, AAD mismatch, chunk truncation, chunk reordering, and quarantined read-only Liso v1 migration vectors.",
        ],
      },
      {
        heading: "2. 64 KiB chunked streaming AEAD for encrypted files with in-RAM previews",
        paragraphs: [
          "Storing large PDFs or videos inside a monolithic vault database slows down every sync. Liso 2 gives each encrypted file a random 256-bit DEK and a binary header (`LISO2F\\x00\\x01 || file_id || chunk_size`), splitting files into 64 KiB authenticated chunks where every chunk's AAD binds `('liso/v2/file', file_id, chunk_idx_u64, is_final_u8, SHA256(header))`.",
          "That prevents a compromised server from truncating a file, swapping chunks across files, or reordering bytes—while allowing apps to decrypt and preview PDFs, images, Office docs, archives, Markdown, and code locally in memory.",
        ],
      },
      {
        heading: "3. Serverless edge sync on Cloudflare Durable Objects + D1 + optional R2",
        paragraphs: [
          "Instead of running a central Postgres cluster or asking self-hosters to patch a Linux VPS, `server/sync` (AGPL-3.0-only) shards state cleanly onto Cloudflare's edge: `AccountDO` holds wrapped key slots, hybrid Ed25519 + ML-DSA-65 device keys, 5-minute HMAC access tokens, and 1 hibernated WebSocket per device; `VaultDO` holds SQLite ciphertext records with 20-version / 90-day revisions and optimistic locking; `PairingDO` runs an ephemeral 120-second X-Wing post-quantum QR pairing channel; D1 stores only global lookup indexes; and R2 optionally streams encrypted file chunks.",
          "Because WebSocket hibernation incurs zero idle duration charges and personal/family traffic fits inside 100,000 requests/day, anyone can deploy the exact same open-source sync server on Cloudflare Workers Free with zero billing code and every Liso feature unlocked.",
        ],
      },
      {
        heading: "4. Declarative Packs, hardened autofill & zero client telemetry",
        paragraphs: [
          "Third-party plugin ecosystems inside password managers are a dangerous code-execution surface. Liso 2's Packs (`packs/`) are strictly schema-validated, data-only JSON/YAML definitions for item templates, 12+ password importers, password policies, health audits, wordlists, and themes—zero third-party code ever runs inside your vault.",
          "Across all native Flutter apps, the Chrome/Firefox MV3 extension (using exact Public Suffix List matching and cross-origin/hidden-field refusal), `app.lisovault.com`, and the `liso` CLI/MCP binary, zero analytics, advertising, or crash-reporting SDKs are compiled in.",
        ],
      },
    ],
    relatedLinks: [
      { label: "Vault v2 Cryptography Spec Summary", href: "/cryptography" },
      { label: "Self-Host on Cloudflare Workers Free", href: "/guides/cloudflare-workers-password-manager" },
      { label: "CLI & 36-Tool MCP Server", href: "/cli-mcp" },
      { label: "Security Policy & Audit Roadmap", href: "/security" },
    ],
    faqs: [
      {
        q: "Where can I inspect Liso 2's cryptography specification and test vectors?",
        a: "The full Apache-2.0 specification is public at github.com/Liso-Vault/liso/blob/main/packages/crypto-spec/SPEC.md alongside cross-platform JSON test vectors under packages/crypto-spec/vectors/.",
      },
      {
        q: "How is Liso 2 licensed between open source and Liso Cloud?",
        a: "All Flutter apps, the MV3 browser extension, and the server/sync Cloudflare Worker are AGPL-3.0-only. The crypto spec, Dart & TypeScript SDKs, liso CLI/MCP server, packs, and selfhost deployment scripts are Apache-2.0. Only Liso Cloud's hosted billing/quota PolicyHook lives outside the public export.",
      },
      {
        q: "When will the independent external security audit be published?",
        a: "An independent third-party audit of packages/crypto-spec and server/sync is scheduled before general availability, and the complete report will be published publicly on lisovault.com/security and GitHub.",
      },
    ],
  },
];
