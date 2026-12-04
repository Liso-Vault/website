/**
 * Single source of truth for Liso SEO, AEO, GEO, JSON-LD, llms.txt, pricing.md,
 * SKILL.md, ai-catalog.json, OKF bundle, and Markdown page mirrors.
 *
 * Every fact here is verified against the Liso v2 codebase:
 * - packages/crypto-spec/SPEC.md
 * - cloud/quotas/src/plans.ts
 * - dart/cli/README.md
 * - selfhost/README.md
 */

import { DEV_GUIDES, VS_COMPARISONS } from "./clusterContent.mjs";
import { BLOG_POSTS } from "./blogPosts.mjs";

export const LAST_UPDATED = "2026-12-04";
export const DATE_PUBLISHED = "2026-12-02";

export const SITE_META = {
  name: "Liso",
  fullName: "Liso — Zero-Knowledge Password Manager & Encrypted File Vault",
  organization: "Stackwares",
  url: "https://lisovault.com",
  webAppUrl: "https://app.lisovault.com",
  apiUrl: "https://api.lisovault.com",
  repoUrl: "https://github.com/Liso-Vault/liso",
  orgGithubUrl: "https://github.com/Liso-Vault",
  discussionsUrl: "https://github.com/Liso-Vault/liso/discussions",
  issuesUrl: "https://github.com/Liso-Vault/liso/issues",
  releasesUrl: "https://github.com/Liso-Vault/liso/releases",
  appStoreUrl: "https://apps.apple.com/app/id1621225567",
  googlePlayUrl: "https://play.google.com/store/apps/details?id=com.liso.app",
  specUrl: "https://github.com/Liso-Vault/liso/blob/main/packages/crypto-spec/SPEC.md",
  vectorsUrl: "https://github.com/Liso-Vault/liso/tree/main/packages/crypto-spec/vectors",
  selfHostRepoUrl: "https://github.com/Liso-Vault/liso/tree/main/selfhost",
  cliRepoUrl: "https://github.com/Liso-Vault/liso/tree/main/dart/cli",
  packsRepoUrl: "https://github.com/Liso-Vault/liso/tree/main/packs",
  licenseUrl: "https://github.com/Liso-Vault/liso/blob/main/LICENSING.md",
  emails: {
    hello: "hello@lisovault.com",
    security: "security@lisovault.com",
    privacy: "privacy@lisovault.com",
  },
  sameAs: [
    "https://github.com/Liso-Vault/liso",
    "https://github.com/Liso-Vault",
    "https://apps.apple.com/app/id1621225567",
    "https://play.google.com/store/apps/details?id=com.liso.app",
    "https://app.lisovault.com/",
  ],
  knowsAbout: [
    "Zero-Knowledge Cryptography",
    "Post-Quantum Cryptography (ML-KEM-768, X-Wing, ML-DSA-65)",
    "End-to-End Encrypted Password Management",
    "Encrypted File Vaults",
    "XChaCha20-Poly1305 Authenticated Encryption",
    "Argon2id Key Derivation",
    "Model Context Protocol (MCP) for AI Agents",
    "Human-in-the-Loop AI Agent Secrets Management",
    "Self-Hosted Cloudflare Workers Sync Servers",
    "WebAuthn PRF Passkey Unlock",
    "Two-Factor Authentication (TOTP and HOTP)",
    "Safety Numbers Key Verification",
  ],
  featureList: [
    "Post-quantum zero-knowledge encryption with XChaCha20-Poly1305-IETF, Argon2id, X-Wing (X25519 + ML-KEM-768), and hybrid Ed25519 + ML-DSA-65",
    "No email address, username, or phone number required; 24-word BIP-39 recovery phrase (12-word phrases also accepted on recovery)",
    "Three first-class sync modes: Liso Cloud, free unrestricted Cloudflare self-hosting, or fully offline local-only",
    "Encrypted file vault with 64 KiB chunked AEAD and in-memory local previews (PDF, media, Office, Markdown, code)",
    "Built-in 2FA authenticator (TOTP/HOTP) with QR code setup and migration",
    "liso CLI, liso ssh-agent, and 36-tool MCP server (liso mcp) for Claude Code, Cursor, VS Code, Windsurf, and Codex with scoped tokens, human approvals, and hash-chained local audit logs",
    "Shared vaults with Owner, Admin, Editor, and Viewer roles, X-Wing (SealPQ) post-quantum sealed keys, Safety Numbers, and key rotation on member removal",
    "Emergency Access for up to 5 trusted contacts with a 1-30 day waiting period and view-only access",
    "Password Health reports and k-anonymity Have I Been Pwned breach checks with padding",
    "Hardware-bound biometric unlock, device passcode, PIN unlock, and WebAuthn PRF passkey unlock",
    "Chrome 116+ and Firefox 128+ browser extension with Public Suffix List domain matching and anti-clickjacking protection",
    "Declarative, schema-validated data-only Packs (templates, importers, audits, wordlists, themes) with zero third-party code execution",
    "Direct import from Bitwarden, 1Password, LastPass, KeePass, Apple Passwords, Chrome, Firefox, Dashlane, NordPass, Proton Pass, CSV/JSON, and Liso v1",
    "Zero ads, zero analytics, and zero crash-reporting SDKs in any Liso app, extension, CLI, or web vault; 34 supported languages",
  ],
};

export const PAGE_CATALOG = [
  {
    path: "/",
    mdPath: "/index.md",
    okfPath: "/okf/overview.md",
    title: "Liso — Zero-Knowledge Password Manager & Encrypted Vault",
    shortTitle: "Home",
    description:
      "Open-source, zero-knowledge password manager and encrypted file vault with XChaCha20-Poly1305, no email sign-in, built-in CLI & MCP, and free self-hosting.",
    section: "Product & Docs",
    priority: "1.0",
    lastmod: LAST_UPDATED,
    tags: ["password-manager", "zero-knowledge", "encrypted-files", "open-source", "mcp"],
    schemaType: "WebPage",
    llmsDescription:
      "Product overview of Liso 2: zero-knowledge password manager, encrypted file vault, 2FA authenticator, CLI/MCP server, sync modes, pricing summary, and downloads.",
  },
  {
    path: "/film",
    mdPath: "/film.md",
    okfPath: null,
    title: "Liso: the film — a 102-second tour of the password manager",
    shortTitle: "The Film",
    description:
      "Watch Liso in 1:42: your vault encrypted on your device with post-quantum encryption, real-time sync, 2FA, encrypted files, sharing, and approvals for AI agents.",
    section: "Product & Docs",
    priority: "0.9",
    lastmod: "2026-12-04",
    tags: ["video", "film", "product-tour", "password-manager"],
    schemaType: "WebPage",
    llmsDescription:
      "The 102-second Liso film (16:9 and 9:16 MP4 downloads) with its full narration transcript: on-device post-quantum encryption, real-time sync, QR pairing, 2FA, breach checks, encrypted files, sharing, autofill, and AI agent approvals.",
  },
  {
    path: "/pricing",
    mdPath: "/pricing.md",
    okfPath: "/okf/pricing.md",
    title: "Liso Pricing — Free Forever, Premium, Lifetime & Families",
    shortTitle: "Pricing",
    description:
      "Liso Cloud Free ($0 forever), Premium ($19.99/yr), Lifetime ($99 once), and Families ($39.99/yr for 6). Self-hosting and device-only unlock every feature free.",
    section: "Product & Docs",
    priority: "0.95",
    lastmod: LAST_UPDATED,
    tags: ["pricing", "plans", "free-tier", "lifetime", "families", "self-hosted"],
    schemaType: "WebPage",
    llmsDescription:
      "Complete pricing and exact quota limits for Liso Cloud (Free, Premium, Lifetime, Families), 14-day trial rules, downgrade policy, and free unrestricted self-hosting.",
  },
  {
    path: "/cli-mcp",
    mdPath: "/cli-mcp.md",
    okfPath: "/okf/cli-mcp.md",
    title: "Liso CLI & MCP Server — Scoped Secrets for AI Agents",
    shortTitle: "CLI & MCP",
    description:
      "Connect Claude Code, Cursor, VS Code, Windsurf, or Codex to your encrypted vault with liso mcp: 36 tools, scoped la1 tokens, biometric approvals, and audit log.",
    section: "Product & Docs",
    priority: "0.95",
    lastmod: LAST_UPDATED,
    tags: ["cli", "mcp", "ai-agents", "claude-code", "cursor", "codex", "secrets-management"],
    schemaType: "TechArticle",
    llmsDescription:
      "Technical documentation for the liso native CLI and 36-tool MCP server: one-command setup for 6 AI coding clients, scoped agent tokens, 4 approval modes, and cryptographic hard blocks.",
  },
  {
    path: "/self-host",
    mdPath: "/self-host.md",
    okfPath: "/okf/self-host.md",
    title: "Self-Host Liso on Cloudflare Workers — Free Sync Server",
    shortTitle: "Self-Hosting",
    description:
      "Deploy the AGPL-3.0 Liso sync server on Cloudflare Workers Free with Durable Objects, D1, and optional R2 files. Every feature unlocked with zero paywalls.",
    section: "Product & Docs",
    priority: "0.9",
    lastmod: LAST_UPDATED,
    tags: ["self-hosted", "cloudflare-workers", "durable-objects", "d1", "r2", "agpl"],
    schemaType: "TechArticle",
    llmsDescription:
      "Step-by-step guide to self-hosting Liso's AGPL-3.0 sync server on Cloudflare Workers, Durable Objects, D1, and optional R2, including registration modes and free-tier limits.",
  },
  {
    path: "/cryptography",
    mdPath: "/cryptography.md",
    okfPath: "/okf/cryptography.md",
    title: "Liso Vault v2 Cryptography & Zero-Knowledge Architecture",
    shortTitle: "Cryptography",
    description:
      "Inside Liso Vault v2.2 post-quantum cryptography: XChaCha20-Poly1305-IETF, Argon2id (64 MiB), X-Wing (ML-KEM-768), Ed25519 + ML-DSA-65, 24-word BIP-39 recovery, and metadata bounds.",
    section: "Product & Docs",
    priority: "0.9",
    lastmod: LAST_UPDATED,
    tags: ["cryptography", "xchacha20-poly1305", "argon2id", "libsodium", "zero-knowledge", "threat-model"],
    schemaType: "TechArticle",
    llmsDescription:
      "Deep technical specification of Vault v2 encryption, key hierarchy, chunked file AEAD, hardened QR pairing, exact server-visible metadata disclosure, and cross-platform test vectors.",
  },
  {
    path: "/compare",
    mdPath: "/compare.md",
    okfPath: "/okf/compare.md",
    title: "Liso vs Bitwarden, 1Password, Proton Pass & KeePass (2026)",
    shortTitle: "Compare",
    description:
      "Honest 2026 comparison of Liso 2 vs Bitwarden, 1Password, Proton Pass, and KeePass across encryption, zero-email accounts, self-hosting, MCP, and pricing.",
    section: "Comparisons & Guides",
    priority: "0.9",
    lastmod: LAST_UPDATED,
    tags: ["comparison", "bitwarden", "1password", "proton-pass", "keepass", "alternatives"],
    schemaType: "TechArticle",
    llmsDescription:
      "Balanced, verifiable technical and pricing comparison of Liso 2 against Bitwarden, 1Password, Proton Pass, and KeePass, including honest guidance on when to pick each tool.",
  },
  {
    path: "/migrate",
    mdPath: "/migrate.md",
    okfPath: "/okf/migrate.md",
    title: "Migrate to Liso — Import from Bitwarden, 1Password & v1",
    shortTitle: "Migration Guide",
    description:
      "Import passwords locally from Bitwarden, 1Password, LastPass, KeePass, Chrome, Apple Passwords, Proton Pass, or Liso v1 with preview and zero lock-in exports.",
    section: "Comparisons & Guides",
    priority: "0.85",
    lastmod: LAST_UPDATED,
    tags: ["migration", "import", "bitwarden", "1password", "lastpass", "keepass", "liso-v1"],
    schemaType: "TechArticle",
    llmsDescription:
      "Instructions for importing vaults from 12 password managers and browsers with preview-before-commit, exporting without lock-in, and safely upgrading from Liso v1 to Liso 2.",
  },
  {
    path: "/support",
    mdPath: "/support.md",
    okfPath: "/okf/support.md",
    title: "Liso Support — Recovery, Pairing, MCP & Billing Help",
    shortTitle: "Support",
    description:
      "Troubleshoot Liso 2 recovery phrases, QR device pairing, self-hosted Cloudflare sync, Liso Cloud trials, and liso mcp doctor diagnostics, or contact support.",
    section: "Comparisons & Guides",
    priority: "0.8",
    lastmod: LAST_UPDATED,
    tags: ["support", "troubleshooting", "help", "recovery", "billing", "diagnostics"],
    schemaType: "WebPage",
    llmsDescription:
      "Troubleshooting hub for recovery phrases, QR device pairing, self-hosted sync setup, Liso Cloud billing, MCP diagnostics, and official support email and GitHub channels.",
  },
  {
    path: "/security",
    mdPath: "/security.md",
    okfPath: "/okf/security.md",
    title: "Liso Security Policy & Vulnerability Disclosure",
    shortTitle: "Security Policy",
    description:
      "Report security vulnerabilities in Liso privately with safe harbor and a 3-business-day response SLA. Includes RFC 9116 security.txt and Vault v2 spec links.",
    section: "Legal & Policy",
    priority: "0.8",
    lastmod: LAST_UPDATED,
    tags: ["security", "vulnerability-disclosure", "safe-harbor", "security-txt"],
    schemaType: "WebPage",
    llmsDescription:
      "Responsible vulnerability disclosure policy, response SLA (3 business days acknowledgment), in-scope cryptographic and sync components, and researcher safe harbor.",
  },
  {
    path: "/privacy",
    mdPath: "/privacy.md",
    okfPath: null,
    title: "Liso Privacy Policy — Zero-Knowledge Vault & Analytics",
    shortTitle: "Privacy Policy",
    description:
      "Liso Privacy Policy: zero-knowledge encryption, zero tracking in Liso apps, extension, CLI, or app.lisovault.com, Cloud metadata, and lisovault.com GA4.",
    section: "Legal & Policy",
    priority: "0.5",
    lastmod: "2026-12-03",
    tags: ["privacy", "policy", "zero-tracking", "gdpr"],
    schemaType: "WebPage",
    llmsDescription:
      "Complete disclosure of Liso's zero-knowledge data handling, zero client telemetry policy, operational metadata stored by Liso Cloud, marketing-site-only GA4 on lisovault.com, and payment processors.",
  },
  {
    path: "/terms",
    mdPath: "/terms.md",
    okfPath: null,
    title: "Liso Terms of Service — Open Source & Liso Cloud",
    shortTitle: "Terms of Service",
    description:
      "Liso Terms of Service covering the AGPL-3.0 apps, browser extension, and sync server, Apache-2.0 CLI and SDKs, free self-hosting, and Liso Cloud.",
    section: "Legal & Policy",
    priority: "0.5",
    lastmod: "2026-12-02",
    tags: ["terms", "legal", "agpl-3.0", "apache-2.0"],
    schemaType: "WebPage",
    llmsDescription:
      "Terms governing the open-source Liso apps, extension, CLI, self-hosted sync server, and hosted Liso Cloud service.",
  },
  ...VS_COMPARISONS.map((v) => ({
    path: v.path,
    mdPath: v.mdPath,
    okfPath: null,
    title: v.title,
    shortTitle: v.shortLabel,
    description: v.description,
    section: "Comparisons & Guides",
    priority: "0.85",
    lastmod: LAST_UPDATED,
    tags: ["comparison", "alternative", v.slug, "password-manager"],
    schemaType: "TechArticle",
    llmsDescription: v.description,
  })),
  ...DEV_GUIDES.map((g) => ({
    path: g.path,
    mdPath: g.mdPath,
    okfPath: null,
    title: g.title,
    shortTitle: g.shortLabel,
    description: g.description,
    section: "Comparisons & Guides",
    priority: "0.85",
    lastmod: LAST_UPDATED,
    tags: ["guide", g.slug, "liso-mcp", "self-hosted"],
    schemaType: "TechArticle",
    llmsDescription: g.description,
  })),
  {
    path: "/blog",
    mdPath: "/blog.md",
    okfPath: null,
    title: "Liso Blog — Zero-Knowledge Security, Self-Hosting & MCP",
    shortTitle: "Blog",
    description:
      "Engineering deep dives, honest open-source password manager comparisons, zero-email cryptography, Cloudflare self-hosting, and AI agent MCP security.",
    section: "Comparisons & Guides",
    priority: "0.85",
    lastmod: LAST_UPDATED,
    tags: ["blog", "engineering", "security", "password-manager", "mcp"],
    schemaType: "Blog",
    llmsDescription:
      "Liso engineering and security blog covering open-source password manager comparisons, zero-email vaults, AI agent MCP security, and Vault v2 architecture.",
  },
  ...BLOG_POSTS.map((post) => ({
    path: post.path,
    mdPath: post.mdPath,
    okfPath: null,
    title: post.title,
    shortTitle: post.shortTitle,
    description: post.description,
    section: "Comparisons & Guides",
    priority: "0.8",
    lastmod: post.dateModified,
    tags: post.keywords,
    schemaType: "BlogPosting",
    llmsDescription: post.description,
  })),
  {
    path: "/tools",
    mdPath: null,
    okfPath: null,
    title: "Free Zero-Knowledge Security Tools — Liso",
    shortTitle: "Free Tools",
    description:
      "Free browser-only security tools from Liso: cryptographic password generator, password strength & entropy checker, and local 2FA TOTP tester.",
    section: "Free Tools",
    priority: "0.85",
    lastmod: LAST_UPDATED,
    tags: ["tools", "password-generator", "entropy", "totp", "2fa"],
    schemaType: "WebPage",
    llmsDescription:
      "Hub of 100% browser-side, zero-network security utilities from Liso: cryptographic password/passphrase generator, entropy strength checker, and local TOTP code tester.",
  },
  {
    path: "/tools/password-generator",
    mdPath: null,
    okfPath: null,
    title: "Free Password & Passphrase Generator — Liso",
    shortTitle: "Password Generator",
    description:
      "Generate cryptographically random passwords and Diceware passphrases locally using Web Crypto (crypto.getRandomValues). Zero tracking, zero server calls.",
    section: "Free Tools",
    priority: "0.85",
    lastmod: LAST_UPDATED,
    tags: ["password-generator", "passphrase", "web-crypto", "offline"],
    schemaType: "WebApplication",
    llmsDescription:
      "Client-side cryptographic password and Diceware passphrase generator using window.crypto.getRandomValues() with zero network requests.",
  },
  {
    path: "/tools/password-strength-checker",
    mdPath: null,
    okfPath: null,
    title: "Free Password Strength & Entropy Checker — Liso",
    shortTitle: "Strength Checker",
    description:
      "Measure password entropy, character-pool size, weakness patterns, and offline Argon2id vs. fast-hash crack time 100% locally in your browser.",
    section: "Free Tools",
    priority: "0.8",
    lastmod: LAST_UPDATED,
    tags: ["password-strength", "entropy", "argon2id", "security"],
    schemaType: "WebApplication",
    llmsDescription:
      "Client-side password entropy calculator and crack-time estimator comparing fast GPU hashing against memory-hard Argon2id.",
  },
  {
    path: "/tools/2fa-qr-viewer",
    mdPath: null,
    okfPath: null,
    title: "Free Local 2FA / TOTP Tester & otpauth:// Parser — Liso",
    shortTitle: "2FA TOTP Tester",
    description:
      "Inspect otpauth:// URIs and verify live RFC 6238 TOTP authenticator codes locally in your browser using Web Crypto HMAC. Zero network requests.",
    section: "Free Tools",
    priority: "0.8",
    lastmod: LAST_UPDATED,
    tags: ["2fa", "totp", "otpauth", "authenticator", "web-crypto"],
    schemaType: "WebApplication",
    llmsDescription:
      "Local browser-only RFC 6238 TOTP code generator and otpauth:// URI parser using Web Crypto HMAC-SHA1/SHA256/SHA512.",
  },
];

export const PLANS = [
  {
    id: "free",
    name: "Liso Cloud Free",
    shortName: "Free",
    badge: "No card needed",
    priceMonthlyUsd: 0,
    priceAnnualUsd: 0,
    priceOneTimeUsd: null,
    priceSummary: "$0 forever",
    accounts: "1 account",
    itemsAndDevices: "Unlimited passwords, items & synced devices",
    vaults: "2 owned vaults",
    sharing: "1 other member per owned vault (join unlimited vaults shared by others)",
    twoFaCodes: "Secrets stored; live codes locked on Cloud Free (free on Self-Hosted / Device-Only)",
    passwordHealth: "Locked on Cloud Free (free on Self-Hosted / Device-Only)",
    emergencyAccess: "Not included on Cloud Free (free on Self-Hosted)",
    fileStorage: "0 GiB (no cloud file uploads)",
    maxUpload: "N/A",
    dailyBudgets: "10,000 mutations / 64 MiB record writes per UTC day",
    support: "Community & documentation",
    includesCore:
      "Unlimited items, unlimited devices, realtime WebSocket sync, password generator, 12+ importers, encrypted export, Chrome & Firefox extension, passkey/PIN/biometric unlock, liso CLI & MCP server (36 tools), declarative Packs, Encryption Tool, and a 14-day individual Premium trial.",
  },
  {
    id: "pro",
    name: "Liso Cloud Premium",
    shortName: "Premium",
    badge: "Save 44% annually",
    priceMonthlyUsd: 2.99,
    priceAnnualUsd: 19.99,
    priceOneTimeUsd: null,
    priceSummary: "$19.99/year ($1.67/month) or $2.99/month",
    accounts: "1 account",
    itemsAndDevices: "Unlimited passwords, items & synced devices",
    vaults: "100 owned vaults",
    sharing: "Unlimited members per shared vault",
    twoFaCodes: "Included (apps, browser extension, desktop quick panel, CLI/MCP)",
    passwordHealth: "Included (weak, reused, old, missing 2FA, HTTP, HIBP breach check)",
    emergencyAccess: "Up to 5 trusted contacts (1–30 day wait, view-only)",
    fileStorage: "10 GiB encrypted file storage",
    maxUpload: "2 GiB per file",
    dailyBudgets: "100,000 mutations / 2 GiB record writes per UTC day",
    support: "Priority email support",
    includesCore:
      "Everything in Free plus built-in 2FA authenticator codes, Password Health & HIBP breach alerts, Emergency Access, 10 GiB encrypted file vault with local RAM previews, up to 100 vaults, unlimited sharing, and priority support.",
  },
  {
    id: "lifetime",
    name: "Liso Cloud Lifetime",
    shortName: "Lifetime",
    badge: "Pay once",
    priceMonthlyUsd: null,
    priceAnnualUsd: null,
    priceOneTimeUsd: 99,
    priceSummary: "$99 one-time payment",
    accounts: "1 account",
    itemsAndDevices: "Unlimited passwords, items & synced devices",
    vaults: "50 owned vaults",
    sharing: "Unlimited members per shared vault",
    twoFaCodes: "Included (apps, browser extension, desktop quick panel, CLI/MCP)",
    passwordHealth: "Included (weak, reused, old, missing 2FA, HTTP, HIBP breach check)",
    emergencyAccess: "Up to 5 trusted contacts (1–30 day wait, view-only)",
    fileStorage: "5 GiB encrypted file storage (Liso v1 Lifetime carry-over rows: 1 GiB cap)",
    maxUpload: "800 MiB per file",
    dailyBudgets: "100,000 mutations / 2 GiB record writes per UTC day",
    support: "Priority email support",
    includesCore:
      "Individual Premium capabilities without a recurring subscription: built-in 2FA codes, Password Health, Emergency Access, 5 GiB encrypted file storage (800 MiB/file), 50 owned vaults, unlimited sharing, and priority support.",
  },
  {
    id: "families",
    name: "Liso Families",
    shortName: "Liso Families",
    badge: "Up to 6 people",
    priceMonthlyUsd: 3.99,
    priceAnnualUsd: 39.99,
    priceOneTimeUsd: null,
    priceSummary: "$39.99/year ($3.33/month, save 16%) or $3.99/month",
    accounts: "Up to 6 accounts (organizer + 5 members)",
    itemsAndDevices: "Unlimited passwords, items & synced devices for every member",
    vaults: "100 owned vaults per member",
    sharing: "Unlimited members per shared vault",
    twoFaCodes: "Included for all 6 members",
    passwordHealth: "Included for all 6 members",
    emergencyAccess: "Up to 5 trusted contacts per member (1–30 day wait, view-only)",
    fileStorage: "10 GiB encrypted file storage per member (60 GiB total across 6 accounts)",
    maxUpload: "2 GiB per file",
    dailyBudgets: "100,000 mutations / 2 GiB record writes per UTC day per member",
    support: "Priority email support",
    includesCore:
      "One subscription for up to 6 private zero-knowledge accounts. Each member has their own recovery phrase and full Premium limits (10 GiB files each, 100 vaults each, 2FA, Health, Emergency Access). Invite by Liso ID or invite code—no email required. Subscription only (no lifetime tier).",
  },
  {
    id: "selfhost",
    name: "Self-Hosted (AGPL-3.0)",
    shortName: "Self-Hosted",
    badge: "100% Free & Unrestricted",
    priceMonthlyUsd: 0,
    priceAnnualUsd: 0,
    priceOneTimeUsd: 0,
    priceSummary: "$0 from Liso (runs on Cloudflare Workers Free tier)",
    accounts: "Unlimited (controlled by REGISTRATION_MODE: owner, invite, or open)",
    itemsAndDevices: "Unlimited passwords, items & synced devices",
    vaults: "Unlimited",
    sharing: "Unlimited members per shared vault",
    twoFaCodes: "Included free (no paywall)",
    passwordHealth: "Included free (no paywall)",
    emergencyAccess: "Included free (no paywall)",
    fileStorage: "Your own Cloudflare R2 bucket (10 GB/mo free R2 tier, $0 egress)",
    maxUpload: "Up to Cloudflare Workers / R2 multipart limits",
    dailyBudgets: "Bounded only by your Cloudflare account limits (100k req/day on Workers Free)",
    support: "Community & GitHub",
    includesCore:
      "Full open-source sync server (server/sync, AGPL-3.0-only) on your own Cloudflare account. Zero billing code, zero license keys, and every client feature unlocked.",
  },
  {
    id: "local",
    name: "This Device Only (Offline)",
    shortName: "This Device Only",
    badge: "Offline & Free Forever",
    priceMonthlyUsd: 0,
    priceAnnualUsd: 0,
    priceOneTimeUsd: 0,
    priceSummary: "$0 forever",
    accounts: "Local encrypted SQLite database on your device",
    itemsAndDevices: "Unlimited local items (no network sync)",
    vaults: "Unlimited local vaults",
    sharing: "Not applicable offline (export encrypted .liso backups anytime)",
    twoFaCodes: "Included free (no paywall)",
    passwordHealth: "Included free (HIBP check only runs if you explicitly tap Check for Breaches)",
    emergencyAccess: "Not applicable offline",
    fileStorage: "Requires a sync server with R2/blob storage",
    maxUpload: "N/A",
    dailyBudgets: "None (local device storage only)",
    support: "Community & GitHub",
    includesCore:
      "Zero-network mode: your vault stays strictly on your device in an encrypted Drift/SQLite database with every local feature unlocked for free.",
  },
];

export const CRYPTO_SPECS = [
  {
    layer: "Vault records & key wraps",
    primitive: "XChaCha20-Poly1305-IETF (libsodium crypto_aead_xchacha20poly1305_ietf)",
    details:
      "256-bit key, 24-byte random nonce per encryption, 16-byte Poly1305 tag, canonical length-prefixed AAD binding (domain label, vault_id, record_id, record_type, key_epoch, rev). Max record ciphertext 256 KiB.",
  },
  {
    layer: "Encrypted file storage",
    primitive: "Chunked 64 KiB streaming XChaCha20-Poly1305 AEAD",
    details:
      "Per-file random 256-bit DEK wrapped by HKDF('liso/v2/file-wrap'). Binary header LISO2F\\x00\\x01 || file_id(16) || chunk_size_u32 bound into every chunk's AAD with chunk_idx_u64 and is_final_u8 to detect truncation, reordering, or splicing.",
  },
  {
    layer: "Master password KDF",
    primitive: "Argon2id v1.3 via libsodium crypto_pwhash",
    details:
      "Default 64 MiB memory (m=65536 KiB), t=3 passes, p=1 parallelism, 16-byte random salt, 32-byte Password KEK stored with per-slot parameters so parameters can upgrade without breaking older slots.",
  },
  {
    layer: "Recovery phrase & key hierarchy",
    primitive: "BIP-39 (24 words default / 12 accepted) → PBKDF2-HMAC-SHA512 (2048) → HKDF-SHA256",
    details:
      "Derives Recovery KEK ('liso/v2/recovery-kek') and hybrid Recovery Auth keys (Ed25519 + ML-DSA-65). Account Master Key (AMK), Identity keys (Ed25519 + ML-DSA-65), and Sharing X-Wing keypair are random so recovery phrases can be rotated without changing your Liso ID, shared vaults, or Safety Numbers.",
  },
  {
    layer: "Device enrollment & sessions",
    primitive: "Per-device hybrid Ed25519 + ML-DSA-65 keypairs + signed challenge → 5-minute HMAC token",
    details:
      "Enrollment statement signed by account Identity keys (Ed25519 + ML-DSA-65) and verified by AccountDO. Classical-only requests are refused. Short-lived 5-minute tokens with no refresh tokens; revoking a device closes its WebSocket with code 4001 and blocks all writes immediately.",
  },
  {
    layer: "Shared vaults & Safety Numbers",
    primitive: "X-Wing (X25519 + ML-KEM-768) SealPQ + Ed25519/ML-DSA-65 invites + Safety Numbers v2",
    details:
      "Vault keys are sealed using X-Wing hybrid KEM (NIST FIPS 203) to protect against harvest-now-decrypt-later attacks. Clients verify dual identity key bindings and refuse new keys if a member's key changes until re-verified. Removing a member increments key_epoch and rotates the vault key.",
  },
  {
    layer: "Quick unlock (device-local, never synced)",
    primitive: "Hardware Keychain/Keystore biometrics, Argon2id PIN (6–12 digits), WebAuthn PRF passkeys",
    details:
      "iOS/macOS kSecAccessControlBiometryCurrentSet, Android Keystore BiometricPrompt CryptoObject, 5-attempt wiping PIN slot, and WebAuthn PRF HKDF ('liso/v2/passkey-kek'). Master password required every 14 days for PIN/passcode.",
  },
  {
    layer: "Hardened QR device pairing",
    primitive: "Ephemeral X-Wing post-quantum channel (PairingDO, 120s TTL) + 6-digit HMAC confirmation",
    details:
      "Existing device re-authenticates, inspects new device platform and approximate location, shows a 6-digit code typed on the new device, and verifies HMAC(code, transcript) (3 attempts max) before sealing the AMK with X-Wing.",
  },
  {
    layer: "Cross-platform verification & PQ transport",
    primitive: "libsodium 1.0.22 + ML-DSA-65 (FIPS 204) across Dart and TypeScript + TLS X25519MLKEM768",
    details:
      "Both implementations pass 100% of shared JSON test vectors in packages/crypto-spec/vectors/ and NIST ACVP FIPS 204 ML-DSA-65 vectors, backed by hybrid post-quantum TLS (X25519MLKEM768) on api.lisovault.com and app.lisovault.com.",
  },
];

export const HOME_FAQS = [
  {
    q: "Why doesn't Liso ask for an email address or username?",
    a: "Your Liso account is identified by random UUIDv7 IDs and post-quantum public cryptographic keys, not personal contact details. When you create a vault, you receive a 24-word BIP-39 recovery phrase shown once (12-word phrases are also accepted when recovering). That phrase (or QR pairing with a device you already trust) is how new devices join your vault—so there is no email inbox to hijack and no password-reset backdoor.",
  },
  {
    q: "What happens if I forget my master password or lose my recovery phrase?",
    a: "If you forget your master password on a synced vault, tap 'Forgot Password?' and restore using your 24-word (or 12-word) recovery phrase to set a new master password. If you lose your recovery phrase while another device is still unlocked, you can rotate to a new phrase in Settings → Security without changing your Liso ID or shared vaults. If you lose both your recovery phrase and every signed-in device, nobody—including the Liso team—can recover your vault. Save or print your Emergency Kit PDF during setup.",
  },
  {
    q: "What can Liso Cloud see if I use hosted sync?",
    a: "Liso Cloud only stores ciphertext it cannot decrypt—your passwords, notes, item titles, 2FA secrets, files, and keys are encrypted on your device before upload. To route sync and enforce quotas, the server sees operational metadata: random account and vault IDs, record IDs and types, byte sizes, revision numbers, timestamps, device names and platforms, and shared-vault membership.",
  },
  {
    q: "What happens when my 14-day free trial ends?",
    a: "Every new Liso Cloud account starts with 14 days of individual Premium with no credit card needed. When your trial ends, you automatically move to Liso Cloud Free and keep all your data—your vault never becomes read-only. Premium features (built-in 2FA codes, Password Health, new file uploads beyond Free limits) simply pause until you upgrade or switch to a free self-hosted server.",
  },
  {
    q: "Why are 2FA codes Premium on Liso Cloud?",
    a: "Liso has no ads, no analytics, and no data monetization—Premium features like built-in 2FA authenticator codes, Password Health breach alerts, Emergency Access, 10 GiB encrypted file storage, and up to 100 vaults fund ongoing development and zero-knowledge cloud hosting. If you prefer every feature free, self-hosting the open-source AGPL-3.0 sync server or using This Device Only unlocks everything with no paywalls.",
  },
  {
    q: "Can the Liso Families organizer see my passwords?",
    a: "No. Every member of Liso Families gets their own private, end-to-end encrypted vault with their own recovery phrase and master password. The organizer manages the family subscription and invites—never your vault keys or items.",
  },
  {
    q: "I already pay for Premium—what if I join Liso Families?",
    a: "You keep the better plan automatically, so your individual Premium access stays uninterrupted.",
  },
  {
    q: "What happens if a Liso Families plan ends?",
    a: "Every member drops back to their own existing plan or Liso Cloud Free, and nothing is ever deleted. Existing files stay downloadable and deletable, and vaults keep syncing.",
  },
  {
    q: "How do I invite people to Liso Families?",
    a: "Invite up to 5 other people (6 accounts total) using their public Liso ID or a one-time invite code—no email address is required.",
  },
  {
    q: "Is self-hosting really free and unrestricted?",
    a: "Yes. The sync server (server/sync) is open source under AGPL-3.0-only and deploys directly to your own Cloudflare account—a personal or family server fits on Cloudflare's Workers Free plan (100,000 requests/day). Self-hosted servers have no Liso Cloud billing or paywalls, and adding Cloudflare R2 enables encrypted file storage.",
  },
  {
    q: "How does the Breach Scanner work without sending my passwords?",
    a: "When you tap 'Check for Breaches' in Password Health, Liso sends only the first 5 hex characters of each password's SHA-1 hash to the Have I Been Pwned range API using k-anonymity with Add-Padding enabled. Your passwords and full hashes never leave your device, and the check only runs when you initiate it.",
  },
  {
    q: "Can AI agents read my entire vault through liso mcp?",
    a: "No. liso mcp requires a dedicated scoped agent token (la1.<id>.<key>) cryptographically bound to a profile that restricts vaults, folders, tags, and permissions (--read, --write, --delete, --files, --share, --exec). By default, secret reads and changes require human confirmation via the Liso desktop app (biometric/password) or a native OS dialog, recovery phrases and master passwords are hard-blocked at the cryptographic layer, and every request is recorded in a hash-chained local audit log.",
  },
  {
    q: "How do I move from Liso v1 to Liso 2?",
    a: "Liso 2 is a complete cryptographic rewrite, so every migrating user receives a fresh v2 recovery phrase. Your v1 data can be imported directly on the same device or offline from a v1 .liso backup or JSON export—Liso copies your v1 database without modifying the original file and keeps your legacy v1 wallet inside a protected item called 'Liso v1 wallet (legacy)'. Active App Store and Google Play v1 Pro and Lifetime purchases carry over via Restore Purchases.",
  },
];

export const PRICING_FAQS = [
  {
    q: "Does Liso have a lifetime password manager plan?",
    a: "Yes. Liso Cloud Lifetime is a $99 one-time payment for 1 account. It includes built-in 2FA authenticator codes, Password Health and HIBP breach alerts, Emergency Access (up to 5 trusted contacts), 5 GiB of encrypted file storage (up to 800 MiB per file), up to 50 owned vaults, unlimited sharing, and priority support.",
  },
  {
    q: "What happens to my files or vaults if I downgrade from Premium or Families to Free?",
    a: "Nothing is ever deleted. Existing files stay downloadable and deletable, existing vaults keep syncing across unlimited devices, and existing shared-vault memberships remain intact. Only new uploads, new vaults beyond 2, and new invites beyond 1 member per vault pause until you are back within Free limits or re-subscribe.",
  },
  {
    q: "How does Liso Cloud billing work if Liso doesn't require an email address?",
    a: "Liso accounts have no email or username. On iOS, Android, and macOS, purchases are processed by Apple or Google and validated via RevenueCat using only your random Liso account ID. On Web, Windows, and Linux, purchases are processed by Dodo Payments (Merchant of Record), which handles tax and receipts while linking your plan to your Liso account ID.",
  },
  {
    q: "Why are 2FA, Password Health, and files free when self-hosting?",
    a: "Self-hosted servers run on your own Cloudflare infrastructure with your own R2 storage, and local-only vaults use zero server resources. Liso's open-source stance is simple: pay only when you want Stackwares to host and maintain Liso Cloud for you.",
  },
];

export const MCP_CLIENTS = [
  {
    id: "claude-code",
    name: "Claude Code",
    configPath: "~/.claude.json",
    setupCmd: "liso mcp setup --client claude-code --create-token --write",
  },
  {
    id: "claude-desktop",
    name: "Claude Desktop",
    configPath: "claude_desktop_config.json",
    setupCmd: "liso mcp setup --client claude-desktop --create-token --write",
  },
  {
    id: "cursor",
    name: "Cursor",
    configPath: "~/.cursor/mcp.json",
    setupCmd: "liso mcp setup --client cursor --create-token --write",
  },
  {
    id: "vscode",
    name: "VS Code",
    configPath: "User/mcp.json (servers key)",
    setupCmd: "liso mcp setup --client vscode --create-token --write",
  },
  {
    id: "windsurf",
    name: "Windsurf",
    configPath: "~/.codeium/windsurf/mcp_config.json",
    setupCmd: "liso mcp setup --client windsurf --create-token --write",
  },
  {
    id: "codex",
    name: "OpenAI Codex CLI",
    configPath: "~/.codex/config.toml",
    setupCmd: "liso mcp setup --client codex --create-token --write",
  },
];

export const MCP_APPROVAL_MODES = [
  {
    mode: "first-use (default)",
    asksFor:
      "First read of each item per session, first modification of each item, first health report; creates, destructive actions, sharing, and breach checks ask every time.",
    bestFor: "Day-to-day coding with Claude Code, Cursor, or Codex.",
  },
  {
    mode: "each",
    asksFor: "Every single secret read, write, create, delete, file access, share, and command execution.",
    bestFor: "High-security production environments and strict per-access review.",
  },
  {
    mode: "writes",
    asksFor: "Mutations only (create, update, delete, share, external breach lookups); scoped reads run without prompts.",
    bestFor: "Read-heavy local automation on a narrow dev/staging vault or tag.",
  },
  {
    mode: "none",
    asksFor: "No interactive prompts (prints warning). Vault/folder/tag scope, permission flags, audit logs, and cryptographic hard blocks still apply.",
    bestFor: "Trusted, sandboxed CI pipelines with narrowly scoped non-production vaults.",
  },
];

export const CLI_MCP_FAQS = [
  {
    q: "How many MCP tools does liso mcp expose?",
    a: "liso mcp exposes 36 MCP tools covering status and sync, item listing/search/secrets/TOTP/templates/CRUD/trash/restore/move, folders, vaults, encrypted files, shared-vault members, device listing, Password Health reports, k-anonymity HIBP breach checks, run_with_secrets command execution with output redaction, password generation, and pack inspection.",
  },
  {
    q: "How does run_with_secrets prevent an AI agent from reading raw API keys?",
    a: "With --exec enabled on a profile, the agent invokes run_with_secrets with liso:// secret references mapped to environment variables. Liso injects the decrypted values directly into the child process (argv, no shell), never exposes LISO_* variables, and scrubs every secret—along with its base64, URL-encoded, JSON-escaped, and hex encodings—from stdout and stderr before returning output to the agent.",
  },
  {
    q: "Can a prompt-injected AI agent steal my recovery phrase or master password?",
    a: "No. Regardless of profile flags or approval mode (even --approval none), liso mcp enforces multi-layer hard blocks: tool arguments naming recovery phrases or keys are rejected, field labels and titles are screened, and candidate output values are folded, BIP-39 checksum-checked against your account's Recovery Auth key, tested against your Argon2id password slot, and scanned for hex/base64 encodings of in-memory keys.",
  },
  {
    q: "Does liso mcp work over Streamable HTTP as well as stdio?",
    a: "Yes. liso mcp runs over standard MCP stdio by default and also supports Streamable HTTP bound to 127.0.0.1 (--http) with bearer agent-token authentication and strict Host and Origin verification.",
  },
];

export const SELFHOST_FAQS = [
  {
    q: "How much does it cost to self-host Liso on Cloudflare?",
    a: "A personal or family Liso sync server fits inside Cloudflare's Workers Free plan (100,000 requests/day, D1 up to 500 MB for global indexes, and Durable Object hibernation so idle WebSocket connections incur no duration charges). If you enable Cloudflare R2 for encrypted file storage, R2 includes 10 GB/month free storage with $0 egress.",
  },
  {
    q: "How do I stop strangers from registering on my self-hosted Liso server?",
    a: "Set REGISTRATION_MODE in wrangler.selfhost.jsonc. The default mode is 'owner': deployment prints a one-time setup code that creates your admin account, and after that nobody else can register unless you mint an invite code. You can also choose 'invite' (any member can mint invites) or 'open'.",
  },
  {
    q: "Do I need Cloudflare R2 to self-host Liso?",
    a: "No. R2 is completely optional. Without an R2 binding, the server reports files: false and all password, 2FA, sharing, CLI, MCP, and sync features work normally. Bind an R2 bucket whenever you want encrypted file storage.",
  },
  {
    q: "Are any features paywalled when self-hosting Liso?",
    a: "None. Self-hosted servers use the open-source AGPL-3.0 PolicyHook default (unrestricted). Built-in 2FA codes, Password Health, breach checks, Emergency Access, unlimited vaults, unlimited sharing, and R2 file storage are all unlocked with zero license keys.",
  },
];

export const CRYPTO_FAQS = [
  {
    q: "Why does Liso use XChaCha20-Poly1305 instead of AES-GCM?",
    a: "XChaCha20-Poly1305-IETF uses 192-bit (24-byte) random nonces instead of AES-GCM's 96-bit (12-byte) nonces, eliminating practical nonce-collision risk during distributed multi-device sync, avoiding software AES timing side channels on devices without AES-NI, and shipping consistently across every platform via libsodium.",
  },
  {
    q: "Can I rotate my recovery phrase without breaking shared vaults or changing my Liso ID?",
    a: "Yes. Unlike architectures that deterministically derive identity keys from a seed phrase, Liso generates a random 256-bit Account Master Key (AMK), random Ed25519 + ML-DSA-65 identity keys, and a random X-Wing sharing keypair. The BIP-39 recovery phrase only wraps the AMK and derives Recovery Auth keys—so rotating an exposed phrase re-wraps the AMK without altering your Liso ID, shared vaults, or Safety Numbers.",
  },
  {
    q: "Has Liso 2 undergone an independent external security audit?",
    a: "Not yet. Liso 2 has completed a thorough internal security self-audit covering cryptography, QR pairing, autofill clickjacking, MCP isolation, server authorization, and client hardening (all High findings fixed). An independent external review of packages/crypto-spec and server/sync is planned before general availability, and its full report will be published publicly.",
  },
  {
    q: "How are encrypted files protected against server truncation or chunk swapping?",
    a: "Every file receives a random 256-bit DEK and a binary header (LISO2F\\x00\\x01 || file_id || chunk_size). Files are split into 64 KiB chunks encrypted with XChaCha20-Poly1305 where each chunk's AAD cryptographically binds ('liso/v2/file', file_id, chunk_idx_u64, is_final_u8, SHA256(header)). Reordering, duplicating, swapping across files, or truncating before the final chunk fails AEAD verification immediately.",
  },
];

export const COMPETITOR_MATRIX = [
  {
    criterion: "Open-source license",
    liso: "AGPL-3.0 (apps, extension, sync server) + Apache-2.0 (spec, SDKs, CLI/MCP, packs)",
    bitwarden: "GPL-3.0 (clients/server) + source-available server features",
    onepassword: "Proprietary (closed source)",
    protonpass: "GPL-3.0 (clients)",
    keepass: "GPL-2.0 / MIT (varies by client: KeePass, KeePassXC, Strongbox)",
  },
  {
    criterion: "Account identity",
    liso: "No email or username (random UUIDv7 + 24-word BIP-39 phrase)",
    bitwarden: "Email address + master password",
    onepassword: "Email + Secret Key + account password",
    protonpass: "Proton email account",
    keepass: "Local .kdbx file (no account)",
  },
  {
    criterion: "Primary encryption & KDF",
    liso: "XChaCha20-Poly1305-IETF + Argon2id (64 MiB) + X-Wing (ML-KEM-768) + ML-DSA-65",
    bitwarden: "AES-256-CBC + HMAC-SHA256; PBKDF2 or Argon2id",
    onepassword: "AES-256-GCM + 2SKD (PBKDF2-HMAC-SHA256 + Secret Key)",
    protonpass: "AES-256-GCM + OpenPGP (Argon2/bcrypt)",
    keepass: "AES-256 / ChaCha20 / Twofish + Argon2id / Argon2d",
  },
  {
    criterion: "Encrypted file vault + local preview",
    liso: "Built-in foldered file vault (64 KiB chunked AEAD, in-RAM previews for PDF/media/Office/code)",
    bitwarden: "Item attachments (1 GB Premium)",
    onepassword: "Item attachments (1 GB Individual)",
    protonpass: "File attachments (10 GB Plus)",
    keepass: "Binary attachments inside .kdbx file",
  },
  {
    criterion: "Self-hosting & sync modes",
    liso: "Liso Cloud, free unrestricted Cloudflare Workers self-host (fits free tier), or offline device-only",
    bitwarden: "Cloud or self-hosted (Docker / Vaultwarden community server)",
    onepassword: "Cloud only (no self-hosting)",
    protonpass: "Proton Cloud only (no self-hosting)",
    keepass: "Local-first; DIY sync via Syncthing, WebDAV, iCloud, or Dropbox",
  },
  {
    criterion: "AI Agent MCP server & CLI",
    liso: "Built-in liso CLI + 36-tool liso mcp with scoped la1 tokens, biometric/OS approvals, hard blocks, audit log",
    bitwarden: "Official CLI + @bitwarden/mcp-server (no native desktop biometric approval IPC)",
    onepassword: "Official CLI (op) + Service Accounts / community MCP wrappers",
    protonpass: "CLI beta; no built-in approval-gated MCP server",
    keepass: "keepassxc-cli; no native MCP server",
  },
  {
    criterion: "Built-in 2FA (TOTP) codes",
    liso: "Free on Self-Hosted & Device-Only; Premium on Liso Cloud",
    bitwarden: "Premium ($10/yr) on Cloud; free on Vaultwarden",
    onepassword: "Included in paid plans",
    protonpass: "Included in Free & Plus",
    keepass: "Included free",
  },
  {
    criterion: "Individual pricing (USD)",
    liso: "Free ($0) · Premium $19.99/yr ($2.99/mo) · Lifetime $99 once",
    bitwarden: "Free ($0) · Premium ~$10/yr",
    onepassword: "No free tier · Individual ~$35.88/yr ($2.99/mo billed annually)",
    protonpass: "Free ($0) · Pass Plus ~$35.88/yr (promos vary) · Lifetime occasional promos",
    keepass: "Free (open source); some paid iOS/macOS clients",
  },
  {
    criterion: "Family pricing (USD)",
    liso: "Liso Families $39.99/yr ($3.99/mo) for 6 accounts (10 GiB files each)",
    bitwarden: "Families ~$40/yr for 6 users",
    onepassword: "Families ~$59.88/yr for 5 users",
    protonpass: "Family ~$59.88/yr for 6 users",
    keepass: "Free (manual shared .kdbx syncing)",
  },
  {
    criterion: "Analytics & telemetry",
    liso: "Zero analytics, ads, crash SDKs, or tracking in any Liso app, extension, CLI, or web vault (marketing site lisovault.com uses GPC-respecting GA4)",
    bitwarden: "Minimal telemetry (opt-out available in settings)",
    onepassword: "Opt-out diagnostic telemetry",
    protonpass: "Opt-out crash/telemetry",
    keepass: "Zero telemetry",
  },
  {
    criterion: "Independent external audit",
    liso: "Internal self-audit complete; external crypto + sync audit planned before GA",
    bitwarden: "Multiple annual third-party audits (Cure53, Insight Risk)",
    onepassword: "Multiple annual third-party audits & SOC 2 Type II",
    protonpass: "Third-party audited by Cure53",
    keepass: "EU-FOSSA & community audits (varies by client)",
  },
];

export const COMPARE_FAQS = [
  {
    q: "How is Liso different from Bitwarden and Vaultwarden?",
    a: "Liso shares Bitwarden's open-source ethos and free unlimited-device sync tier, but differs in five key ways: (1) zero-email accounts identified by a 24-word BIP-39 phrase instead of an email login; (2) post-quantum encryption (XChaCha20-Poly1305 + Argon2id + X-Wing + ML-DSA-65) with a unified encrypted file vault and in-RAM previews; (3) serverless self-hosting on Cloudflare Workers Free without running a VPS or Docker host; (4) built-in 36-tool liso mcp with desktop biometric approvals for AI agents; and (5) a $99 Lifetime option. Bitwarden remains stronger today if you need an established multi-year external audit history or enterprise SSO/SCIM.",
  },
  {
    q: "When should I choose 1Password instead of Liso?",
    a: "Choose 1Password if you want a mature, proprietary enterprise suite with SOC 2 Type II compliance, SCIM/SSO directory provisioning, Travel Mode, Watchtower business dashboards, and years of external audits—and you do not need open-source code, self-hosting, or a free tier.",
  },
  {
    q: "When should I choose KeePass or KeePassXC instead of Liso?",
    a: "Choose KeePassXC if you want the classic single-file .kdbx standard with decades of ecosystem tooling and prefer managing sync manually across Syncthing, WebDAV, or USB drives. Choose Liso if you want that same local-first zero-tracking privacy plus realtime WebSocket sync, encrypted file previews, QR device pairing, shared vaults with Safety Numbers, and an approval-gated MCP server for AI agents.",
  },
];

export const IMPORTERS_LIST = [
  { name: "Bitwarden", formats: "JSON (unencrypted) or CSV export", notes: "Preserves logins, cards, identities, notes, folders, TOTP secrets, and URIs." },
  { name: "1Password", formats: "1PUX (recommended) or CSV export", notes: "1PUX preserves custom fields, tags, TOTP codes, and section layout." },
  { name: "LastPass", formats: "CSV export", notes: "Imports logins, folders, TOTP secrets, favorites, and secure notes." },
  { name: "KeePass / KeePassXC", formats: "XML (2.x) or CSV export", notes: "Preserves group hierarchy, TOTP URIs, custom attributes, and notes." },
  { name: "Apple Passwords (iCloud Keychain)", formats: "CSV export (macOS Passwords / Safari)", notes: "Imports logins, URLs, notes, and TOTP verification codes." },
  { name: "Chrome / Edge / Brave", formats: "CSV export from Password Manager", notes: "Imports site URLs, usernames, passwords, and notes." },
  { name: "Firefox", formats: "CSV export from about:logins", notes: "Imports origins, usernames, and passwords." },
  { name: "Dashlane", formats: "CSV / JSON export", notes: "Imports logins, notes, payment items, and TOTP fields." },
  { name: "NordPass", formats: "CSV export", notes: "Imports logins, folders, and notes." },
  { name: "Proton Pass", formats: "JSON / ZIP or CSV export", notes: "Imports logins, TOTP secrets, aliases/notes, and vault structure." },
  { name: "Generic CSV / JSON", formats: "Standard CSV or Liso JSON", notes: "Column auto-detection with full preview before writing." },
  { name: "Liso v1 (1.x)", formats: "In-place device upgrade, .liso encrypted backup, .wallet.json, or JSON", notes: "Non-destructive copy-first migration; issues a fresh v2 recovery phrase and preserves legacy wallet inside a protected item." },
];

export const MIGRATE_FAQS = [
  {
    q: "Does importing overwrite my existing Liso vault items?",
    a: "No. Liso's pack-driven importer engine always parses your file locally on-device and displays a full preview of item counts, folders, and detected categories before committing anything atomically to your vault.",
  },
  {
    q: "Why does upgrading from Liso v1 give me a new recovery phrase?",
    a: "Liso 2 is a complete cryptographic rewrite moving from legacy v1 AES-CTR / Ethereum wallet derivation to Vault v2 XChaCha20-Poly1305 + Argon2id + BIP-39 HKDF. Every migrating user receives a fresh v2 recovery phrase, while your original v1 phrase and address are safely preserved inside a protected item named 'Liso v1 wallet (legacy)'.",
  },
  {
    q: "Can I export my vault later if I decide to leave Liso?",
    a: "Yes—zero lock-in. Open Settings → Export Vault anytime to export a passphrase-encrypted portable .liso backup, or unencrypted JSON / CSV files that you control completely.",
  },
];

export const SUPPORT_FAQS = [
  {
    q: "How do I pair a new phone, desktop, or browser extension with my vault?",
    a: "On your new device, choose 'Pair with Existing Device' (or run 'liso login --qr' in the CLI) to display an ephemeral QR code. On an unlocked device, scan the code, confirm with biometrics or your master password, verify the device platform and location, and enter the 6-digit confirmation code on the new device.",
  },
  {
    q: "Why is my AI coding agent getting denied by liso mcp?",
    a: "Run 'liso mcp doctor' in your terminal. Common causes: the agent token expired or was revoked by 'liso lock', the requested item is outside the profile's --vault / --folder / --tag scope, the profile lacks --write / --exec permissions, the desktop app is locked and no native OS dialog is available on a headless host, or the item matches a cryptographic hard block (recovery phrase / master password).",
  },
  {
    q: "How do I delete my Liso Cloud account and data?",
    a: "Open Settings → Account → Delete Account in the app. Liso deletes your AccountDO, owned VaultDOs, encrypted files in R2, and index rows from Liso Cloud and your device. If you purchased a subscription through Apple App Store or Google Play, cancel the recurring subscription in your store account settings.",
  },
  {
    q: "How do I contact Liso support or report a bug?",
    a: "For general help or billing questions email hello@lisovault.com. For bugs or feature requests open an issue on GitHub (https://github.com/Liso-Vault/liso/issues). For security vulnerabilities email security@lisovault.com privately—never open a public GitHub issue.",
  },
];
