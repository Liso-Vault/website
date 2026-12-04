import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import LisoVaultOrb from "../components/LisoVaultOrb";
import InteractiveShowcase from "../components/InteractiveShowcase";
import DevMcpSection from "../components/DevMcpSection";
import PricingSection from "../components/PricingSection";
import FaqSection from "../components/FaqSection";
import ScreenshotPlaceholder from "../components/ScreenshotPlaceholder";
import { FilmFacade, WatchFilmButton } from "../components/film/FilmPlayer";
import { DOWNLOADS, SCREENSHOT_SLOTS, SITE } from "../lib/siteConfig";
import { HOME_FAQS, LAST_UPDATED } from "../lib/seoData.mjs";
import { formatStarCount, getGithubStats } from "../lib/githubStats";
import { trackOutboundConversion } from "../lib/analytics";

const DOWNLOAD_STORE_MAP = {
  web: "web_app",
  ios: "app_store",
  android: "google_play",
  macos: "mac_app_store",
  windows: "github",
  linux: "github",
  extension: "github",
  cli: "github",
};

const FLAGSHIP_FEATURES = [
  {
    title: "Passwords, templates, and built-in 2FA",
    body: "Store logins, payment cards, secure notes, identities, Wi-Fi networks, software licenses, or custom templates you design yourself. Scan QR codes or paste setup keys for live TOTP codes, and move codes to another authenticator anytime.",
  },
  {
    title: "Encrypted files with on-device previews",
    body: "Organize documents in nested folders shared with your vault items. Files are split into 64 KiB encrypted chunks on your device and previewed locally in memory—PDFs, images, audio/video, Office sheets, archives, Markdown, JSON, and code—without sending content to any server.",
  },
  {
    title: "Shared vaults, Safety Numbers & Emergency Access",
    body: "Invite others by their public Liso ID with Owner, Admin, Editor, or Viewer roles and verify keys with Safety Numbers. For peace of mind, pick up to 5 trusted Emergency Access contacts with a 1–30 day wait—they can request view-only vault access that you can reject during the wait, with no account takeover.",
  },
  {
    title: "Quick unlock and OS-level hardening",
    body: "Unlock with hardware-backed biometrics (Face ID, Touch ID, Android Keystore), device screen lock, a device-local 6–12 digit PIN, or passkey unlock where supported. Auto-lock, protected items, screenshot blocking, and native clipboard auto-clear keep secrets off-screen.",
  },
];

const MORE_CAPABILITIES = [
  {
    title: "Password Health & Breach Scanner",
    body: "Spot weak, reused, or old passwords, missing 2FA, and plain-HTTP logins. On-demand breach checks send only the first 5 characters of a SHA-1 hash to Have I Been Pwned (k-anonymity with padding).",
  },
  {
    title: "Browser extension (Chrome & Firefox)",
    body: "Autofill with Cmd/Ctrl+Shift+L, generate strong passwords, copy 2FA codes, and sync in realtime. Matches exact registrable domains using the full Public Suffix List and refuses hidden or cross-origin fields.",
  },
  {
    title: "Declarative, data-only Packs",
    body: "Extend Liso with item templates, importers, password policies, health audits, wordlists, and themes. Packs are schema-validated data and never execute third-party code inside the vault.",
  },
  {
    title: "34 languages, zero app tracking",
    body: "Follows your device language across 34 locales. Zero ads, analytics, crash-reporting SDKs, or session replay in any Liso app, browser extension, CLI, or app.lisovault.com.",
  },
];

const CRYPTO_TABLE = [
  { layer: "Records & key wraps", primitive: "XChaCha20-Poly1305-IETF (24-byte random nonce, bound AAD)" },
  { layer: "Encrypted files", primitive: "Chunked 64 KiB streaming AEAD, per-file random 256-bit DEK" },
  { layer: "Master password KDF", primitive: "Argon2id v1.3 via libsodium (64 MiB memory, 3 passes default)" },
  { layer: "Recovery phrase", primitive: "Standard BIP-39 (24 words default / 12 accepted) + HKDF-SHA256" },
  { layer: "Post-quantum sharing & auth", primitive: "X-Wing (X25519 + ML-KEM-768) SealPQ, hybrid Ed25519 + ML-DSA-65, Safety Numbers v2" },
  { layer: "Implementations", primitive: "Shared libsodium C library + ML-DSA-65 across Dart (liso_crypto) and TypeScript (@liso/crypto-ts)" },
];

const SYNC_ROWS = [
  {
    label: "Encryption",
    cloud: "End-to-end encrypted on device",
    selfHost: "End-to-end encrypted on device",
    local: "Encrypted on device only",
  },
  {
    label: "Realtime multi-device sync",
    cloud: "Included (Cloudflare global edge)",
    selfHost: "Included (your Cloudflare account)",
    local: "Offline only (no network)",
  },
  {
    label: "Encrypted file storage",
    cloud: "10 GiB Premium (or each on Families) · 5 GiB Lifetime",
    selfHost: "Optional (enable Cloudflare R2)",
    local: "Requires a sync server with storage",
  },
  {
    label: "Shared vaults & QR pairing",
    cloud: "2 vaults (1 other member) Free · 100 vaults & unlimited sharing on Premium / Families",
    selfHost: "Included (unlimited)",
    local: "Not available offline",
  },
  {
    label: "Who runs the server",
    cloud: "Stackwares (api.lisovault.com)",
    selfHost: "You (open-source AGPL-3.0 Worker)",
    local: "No server",
  },
  {
    label: "Cost",
    cloud: "Free · Premium $19.99/yr · Families $39.99/yr (6 accounts)",
    selfHost: "Free (every feature unlocked)",
    local: "Free forever (every feature unlocked)",
  },
];

const IMPORTERS = [
  "Bitwarden",
  "1Password",
  "LastPass",
  "KeePass",
  "Apple Passwords",
  "Chrome",
  "Firefox",
  "Dashlane",
  "NordPass",
  "Proton Pass",
  "Generic CSV",
  "Liso .liso Backups",
];

function PlatformIcon({ id }) {
  const cls = "h-4 w-4 shrink-0";
  switch (id) {
    case "web":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      );
    case "ios":
    case "macos":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.33c.64-.78 1.08-1.86.96-2.94-.93.04-2.06.62-2.72 1.4-.59.68-1.11 1.79-.97 2.84 1.04.08 2.09-.52 2.73-1.3z" />
        </svg>
      );
    case "android":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z" />
        </svg>
      );
    case "windows":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 5.55L10.35 4.5v7.05H3V5.55zm8.25-1.18L21 3v8.55h-9.75V4.37zM3 12.45h7.35v7.05L3 18.45v-6zm8.25 0H21V21l-9.75-1.37v-7.18z" />
        </svg>
      );
    case "linux":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="14" rx="2" />
          <path d="M7 9l3 3-3 3M13 15h4M8 21h8" />
        </svg>
      );
    case "extension":
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    default:
      return (
        <svg className={cls} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );
  }
}

export default function HomePage({ githubStats }) {
  const starText = formatStarCount(githubStats?.stars);
  const forkText = formatStarCount(githubStats?.forks);

  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        path="/"
        markdownPath="/index.md"
        includeSoftware
        includeVideo
        faqs={HOME_FAQS}
        dateModified={LAST_UPDATED}
      />

      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-14 pb-14 sm:pt-20 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6">
            <WatchFilmButton placement="hero" className="mb-6" />
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-[-0.03em] leading-[1.06] text-[#141414] dark:text-white">
              Your passwords and files, encrypted before they ever leave your device.
            </h1>

            <p className="aeo-summary mt-6 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed max-w-xl">
              Liso 2 is an open-source, zero-knowledge password manager and encrypted file vault. No email sign-in, no tracking, built-in CLI &amp; MCP server for AI agents, and realtime sync on Liso Cloud, your own Cloudflare server, or your device alone.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={SITE.webAppUrl}
                onClick={() =>
                  trackOutboundConversion({
                    store: "web_app",
                    placement: "hero",
                    linkUrl: SITE.webAppUrl,
                    cta: "open_web_app",
                  })
                }
                className="liso-btn-primary"
              >
                Open Web App
              </a>
              <a href="#downloads" className="liso-btn-secondary">
                Downloads
              </a>
              <a
                href={SITE.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackOutboundConversion({
                    store: "github",
                    placement: "hero",
                    linkUrl: SITE.repoUrl,
                    cta: "github_repo",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium border border-black/10 dark:border-white/10 bg-white/60 dark:bg-white/[0.03] text-[#141414] dark:text-[#E8F5EE] hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
                <span>GitHub</span>
                {starText && (
                  <span className="inline-flex items-center gap-1 pl-2 border-l border-black/10 dark:border-white/15 font-mono text-xs text-[#00A465] dark:text-[#02F297]">
                    ★ {starText}
                  </span>
                )}
              </a>
            </div>

            <dl className="mt-10 pt-6 border-t border-black/10 dark:border-white/10 grid grid-cols-3 gap-4 max-w-lg text-xs sm:text-sm">
              <div>
                <dt className="text-[#6B7670] dark:text-[#7D8782]">Cryptography</dt>
                <dd className="mt-1 font-medium text-[#141414] dark:text-white">Post-quantum &amp; libsodium</dd>
              </div>
              <div>
                <dt className="text-[#6B7670] dark:text-[#7D8782]">Account model</dt>
                <dd className="mt-1 font-medium text-[#141414] dark:text-white">24-word phrase, no email</dd>
              </div>
              <div>
                <dt className="text-[#6B7670] dark:text-[#7D8782]">App telemetry</dt>
                <dd className="mt-1 font-medium text-[#141414] dark:text-white">Zero in apps &amp; vault</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-6">
            <LisoVaultOrb />
          </div>
        </div>
      </section>

      {/* The film: click-to-play poster; no video bytes until a click */}
      <section id="film" aria-labelledby="film-heading" className="mx-auto max-w-6xl px-5 sm:px-8 pb-20 sm:pb-24 scroll-mt-20">
        <div className="mb-6 sm:mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#00A465] dark:text-[#02F297]">
              The film · 1:42
            </p>
            <h2 id="film-heading" className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
              See Liso in 102 seconds
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
              Encrypted on your device, synced to all of them in real time, and opened only by your key.
            </p>
          </div>
          <Link
            href="/film"
            className="text-sm font-medium text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
          >
            Transcript &amp; downloads →
          </Link>
        </div>
        <FilmFacade placement="home_film" />
      </section>

      {/* Interactive Product Tour ("See Liso at work.") */}
      <InteractiveShowcase />

      {/* Why Zero-Knowledge */}
      <section className="border-y border-black/[0.08] dark:border-white/[0.08] bg-white/70 dark:bg-[#181818]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
                Why zero-knowledge matters
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                Most password managers tie your vault to an email address and can verify your password on their servers. Liso doesn&apos;t ask for an email, a username, or a phone number.
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                When you create a vault, your device generates a random 256-bit Account Master Key wrapped by your master password and a 24-word recovery phrase. Everything—item titles, passwords, notes, 2FA secrets, and files—is encrypted locally before a single byte is synced. Even if a server were compromised, there is nothing readable to steal.
              </p>
              <p className="mt-4 text-sm text-[#6B7670] dark:text-[#8E9993]">
                The trade-off is honest: Liso cannot reset your master password or recover a lost phrase. Print or save your Emergency Kit PDF during setup.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#141414] border border-[#00A465]/30 dark:border-[#02F297]/25">
                <h3 className="text-base font-semibold text-[#141414] dark:text-white">
                  Stays on your devices
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#3E4843] dark:text-[#B5C0BA]">
                  <li>24-word BIP-39 recovery phrase</li>
                  <li>Master password &amp; device-local PIN</li>
                  <li>Hardware-bound biometric keys</li>
                  <li>Plaintext passwords, notes, item titles &amp; 2FA secrets</li>
                  <li>Decrypted files &amp; local file previews</li>
                  <li>Local MCP agent audit logs</li>
                </ul>
              </div>

              <div className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#141414] border border-black/10 dark:border-white/10">
                <h3 className="text-base font-semibold text-[#141414] dark:text-white">
                  All the sync server sees
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#4B5751] dark:text-[#9FA8A3]">
                  <li>Encrypted ciphertext blobs &amp; encrypted file chunks</li>
                  <li>Random account, vault, and record IDs</li>
                  <li>Public identity, sharing, and device keys</li>
                  <li>Record types, byte sizes, revision counts, timestamps</li>
                  <li>Device names, platforms, and shared-vault membership</li>
                  <li>Zero personal contact details or analytics</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            One vault for logins, 2FA, and encrypted files
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Rebuilt from the ground up in Liso 2 with a unified folder tree across items and files, fast local search, and thoughtful desktop and phone layouts.
          </p>
        </div>

        {/* Swappable App Screenshots */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8">
            <ScreenshotPlaceholder slot={SCREENSHOT_SLOTS.desktopVault} aspect="aspect-[16/10]" />
          </div>
          <div className="lg:col-span-4">
            <ScreenshotPlaceholder slot={SCREENSHOT_SLOTS.mobileVault} aspect="aspect-[16/10] lg:aspect-auto lg:h-full" />
          </div>
        </div>

        {/* 4 Flagship Capabilities */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
          {FLAGSHIP_FEATURES.map((feat) => (
            <div key={feat.title} className="border-t border-black/10 dark:border-white/10 pt-6">
              <h3 className="text-lg font-semibold text-[#141414] dark:text-white">
                {feat.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                {feat.body}
              </p>
            </div>
          ))}
        </div>

        {/* Secondary Capabilities */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MORE_CAPABILITIES.map((cap) => (
            <div
              key={cap.title}
              className="rounded-2xl p-6 bg-white dark:bg-[#1B1B1B] border border-black/[0.08] dark:border-white/[0.08]"
            >
              <h3 className="text-sm font-semibold text-[#141414] dark:text-white">
                {cap.title}
              </h3>
              <p className="mt-2 text-sm text-[#4B5751] dark:text-[#9FA8A3] leading-relaxed">
                {cap.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Developers & AI Agents */}
      <DevMcpSection />

      {/* Security & Open Source */}
      <section id="security" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
              Published cryptography, verifiable open source
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
              Liso uses only standard, published algorithms via libsodium—no custom ciphers. Both the Dart client library and TypeScript SDK pass the exact same cross-platform cryptographic test vectors.
            </p>
            <p className="mt-4 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
              The Flutter apps, MV3 browser extension, and Cloudflare sync server are licensed under <strong className="text-[#141414] dark:text-white font-medium">AGPL-3.0</strong>. The Vault v2 crypto specification, SDKs, CLI, packs, and self-host tooling are licensed under <strong className="text-[#141414] dark:text-white font-medium">Apache-2.0</strong>.
            </p>

            <div className="mt-7 rounded-2xl p-5 border border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <a
                  href={SITE.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm font-semibold text-[#141414] dark:text-white hover:text-[#00A465] dark:hover:text-[#02F297] transition-colors"
                >
                  <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                  <span>Liso-Vault/liso</span>
                </a>
                <p className="mt-1 text-xs text-[#6B7670] dark:text-[#8E9993]">
                  AGPL-3.0 apps &amp; sync server · Apache-2.0 spec, CLI &amp; SDKs
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                {starText && (
                  <a
                    href={SITE.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium bg-[#00A465]/12 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297] border border-[#00A465]/30 dark:border-[#02F297]/30 hover:opacity-85 transition-opacity"
                  >
                    <span>★ {starText} stars</span>
                    {forkText && <span className="opacity-70">· {forkText} forks</span>}
                  </a>
                )}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/cryptography"
                className="liso-btn-secondary !px-5 !py-2.5 !text-xs"
              >
                Vault v2 Architecture &amp; Spec
              </Link>
              <a
                href={SITE.specUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-3 py-2 text-xs font-medium text-[#4B5751] dark:text-[#A5B1AA] hover:text-[#141414] dark:hover:text-white hover:underline underline-offset-4"
              >
                Raw SPEC.md on GitHub
              </a>
              <Link
                href="/security"
                className="inline-flex items-center px-3 py-2 text-xs font-medium text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
              >
                Security Policy &amp; Disclosure
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#141414] mb-6">
              <img
                src="/images/security-prism-light.webp"
                alt="Layered translucent emerald glass and alabaster shields representing zero-knowledge encryption"
                width={1200}
                height={750}
                loading="lazy"
                className="w-full h-auto block dark:hidden aspect-[16/9] object-cover"
              />
              <img
                src="/images/security-prism.webp"
                alt="Layered translucent emerald glass and dark obsidian shields representing zero-knowledge encryption"
                width={1200}
                height={750}
                loading="lazy"
                className="w-full h-auto hidden dark:block aspect-[16/9] object-cover"
              />
            </div>

            <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] overflow-hidden">
              <dl className="divide-y divide-black/[0.08] dark:divide-white/[0.08] text-sm">
                {CRYPTO_TABLE.map((row) => (
                  <div key={row.layer} className="grid grid-cols-1 sm:grid-cols-12 px-5 py-3.5 gap-1 sm:gap-4">
                    <dt className="sm:col-span-4 font-medium text-[#141414] dark:text-white">
                      {row.layer}
                    </dt>
                    <dd className="sm:col-span-8 font-mono text-xs sm:text-[13px] text-[#4B5751] dark:text-[#B5C0BA]">
                      {row.primitive}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Sync Options Compared */}
      <section id="sync" className="border-y border-black/[0.08] dark:border-white/[0.08] bg-white/70 dark:bg-[#181818]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
              Choose where your encrypted vault lives
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA]">
              Every sync mode uses the exact same device-side encryption. Pick hosted convenience, full server ownership, or completely offline storage.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-[#F7F8F7] dark:bg-[#141414]">
            <table className="w-full text-left text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10">
                  <th className="px-5 py-4 font-medium text-[#6B7670] dark:text-[#7D8782] w-1/4">Capability</th>
                  <th className="px-5 py-4 font-semibold text-[#141414] dark:text-white w-1/4">
                    Liso Cloud
                  </th>
                  <th className="px-5 py-4 font-semibold text-[#141414] dark:text-white w-1/4">
                    Self-Hosted
                  </th>
                  <th className="px-5 py-4 font-semibold text-[#141414] dark:text-white w-1/4">
                    This Device Only
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {SYNC_ROWS.map((row) => (
                  <tr key={row.label}>
                    <td className="px-5 py-4 font-medium text-[#141414] dark:text-white">{row.label}</td>
                    <td className="px-5 py-4 text-[#3E4843] dark:text-[#C5D1CA]">{row.cloud}</td>
                    <td className="px-5 py-4 text-[#3E4843] dark:text-[#C5D1CA]">{row.selfHost}</td>
                    <td className="px-5 py-4 text-[#4B5751] dark:text-[#9FA8A3]">{row.local}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[#4B5751] dark:text-[#9FA8A3]">
            <p>
              Want to run your own server? Deploy the open-source sync Worker to your Cloudflare account in minutes.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <Link
                href="/self-host"
                className="font-medium text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
              >
                Step-by-step self-hosting guide
              </Link>
              <Link
                href="/compare"
                className="font-medium text-[#4B5751] dark:text-[#A5B1AA] hover:text-[#141414] dark:hover:text-white hover:underline underline-offset-4"
              >
                Compare Liso vs Bitwarden &amp; 1Password
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <PricingSection />

      {/* Migration */}
      <section className="border-y border-black/[0.08] dark:border-white/[0.08] bg-white/70 dark:bg-[#181818]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
                Upgrading from Liso v1
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                Liso 2 is a complete cryptographic rewrite, so every migrating user receives a fresh v2 recovery phrase. Your original v1 data is copied without being modified, and you preview item counts before anything is written.
              </p>
              <ul className="mt-5 space-y-2.5 text-sm text-[#3E4843] dark:text-[#B5C0BA]">
                <li>Import directly from Liso v1 on the same device, or import a v1 <code className="font-mono">.liso</code> backup or JSON export offline.</li>
                <li>Your legacy v1 wallet and phrase are preserved safely inside a protected item called <strong className="text-[#141414] dark:text-white font-medium">Liso v1 wallet (legacy)</strong>.</li>
                <li>Active App Store and Google Play v1 Pro and Lifetime purchases carry over via Restore Purchases.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
                Switching from another manager
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                Open Settings → Import Items and let Liso detect your export format automatically, or pick an importer directly. You always see a preview of items before confirming.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {IMPORTERS.map((name) => (
                  <span
                    key={name}
                    className="rounded-full px-3.5 py-1.5 text-xs font-medium bg-[#F7F8F7] dark:bg-[#141414] border border-black/10 dark:border-white/10 text-[#3E4843] dark:text-[#C5D1CA]"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-xs text-[#6B7670] dark:text-[#8E9993]">
                Leaving is just as open: export anytime as an encrypted <code className="font-mono">.liso</code> backup, or unencrypted CSV / JSON.{" "}
                <Link href="/migrate" className="font-medium text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4">
                  Read the full migration guide →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section id="downloads" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Get Liso on every device
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA]">
            Available now on the Web, iOS, Android, and macOS—with Windows, Linux, Chrome &amp; Firefox extension, and the <code className="font-mono text-xs">liso</code> CLI rolling out next.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DOWNLOADS.map((item) => {
            const isExternal = item.href.startsWith("https://") && item.id !== "web";
            return (
              <div
                key={item.id}
                className={`rounded-2xl p-6 bg-white dark:bg-[#1B1B1B] border flex flex-col justify-between gap-6 ${
                  item.available
                    ? "border-black/15 dark:border-white/15"
                    : "border-black/[0.08] dark:border-white/[0.08]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-semibold text-[#141414] dark:text-white">{item.name}</h3>
                    {item.available ? (
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#00A465]/12 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297]">
                        Available
                      </span>
                    ) : (
                      <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[#5C6862] dark:text-[#9FA8A3]">
                        Coming soon
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-[#6B7670] dark:text-[#7D8782]">{item.platform}</p>
                  <p className="mt-3 text-sm text-[#4B5751] dark:text-[#9FA8A3] leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                <div>
                  {item.available ? (
                    <a
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      onClick={() =>
                        trackOutboundConversion({
                          store: DOWNLOAD_STORE_MAP[item.id] || "web_app",
                          placement: "downloads_grid",
                          linkUrl: item.href,
                          cta: `download_${item.id}`,
                        })
                      }
                      className="liso-btn-primary w-full !px-4 !py-3 text-sm"
                    >
                      <PlatformIcon id={item.id} />
                      <span>{item.ctaLabel}</span>
                    </a>
                  ) : (
                    <span className="inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-medium border border-black/10 dark:border-white/10 text-[#6B7670] dark:text-[#7D8782] cursor-default">
                      <PlatformIcon id={item.id} />
                      <span>Coming soon</span>
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* Final CTA */}
      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-6 pb-8">
        <div className="rounded-3xl bg-[#141414] text-white border border-white/10 p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
              Take back control of your passwords and files.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#A5B1AA]">
              Open the web app to create a zero-knowledge vault in under a minute, or self-host the open-source sync server on your own Cloudflare account.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackOutboundConversion({
                  store: "web_app",
                  placement: "final_cta",
                  linkUrl: SITE.webAppUrl,
                  cta: "open_web_app",
                })
              }
              className="liso-btn-primary"
            >
              Open Web App
            </a>
            <a
              href={SITE.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackOutboundConversion({
                  store: "github",
                  placement: "final_cta",
                  linkUrl: SITE.repoUrl,
                  cta: "github_star",
                })
              }
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium border border-white/15 bg-white/[0.04] text-white hover:border-[#02F297] transition-colors"
            >
              <span>Star on GitHub</span>
              {starText && <span className="font-mono text-xs text-[#02F297]">★ {starText}</span>}
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
