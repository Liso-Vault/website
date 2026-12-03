export const LAST_UPDATED = "2026-12-04";

export const SITE = {
  name: "Liso",
  brandFullName: "Liso Password Manager & Encrypted File Vault",
  organization: "Stackwares",
  tagline: "Zero-knowledge password manager and encrypted file vault",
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
  selfHostUrl: "https://github.com/Liso-Vault/liso/tree/main/selfhost",
  cliDocsUrl: "https://github.com/Liso-Vault/liso/tree/main/dart/cli",
  packsUrl: "https://github.com/Liso-Vault/liso/tree/main/packs",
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
};

/**
 * Toggle store badges from "Coming soon" to live download links by setting
 * `available: true` and updating `href`.
 */
export const DOWNLOADS = [
  {
    id: "web",
    name: "Web App",
    platform: "Browser",
    detail: "Run Liso directly in your browser with client-side encryption.",
    available: true,
    ctaLabel: "Open Web App",
    href: "https://app.lisovault.com",
  },
  {
    id: "ios",
    name: "iOS & iPadOS",
    platform: "App Store",
    detail: "iPhone and iPad with Face ID / Touch ID and hardware Keychain.",
    available: true,
    ctaLabel: "App Store",
    href: "https://apps.apple.com/app/id1621225567",
  },
  {
    id: "android",
    name: "Android",
    platform: "Google Play",
    detail: "BiometricPrompt hardware keystore and background clipboard auto-clear.",
    available: true,
    ctaLabel: "Google Play",
    href: "https://play.google.com/store/apps/details?id=com.liso.app",
  },
  {
    id: "macos",
    name: "macOS",
    platform: "Mac App Store",
    detail: "Native desktop sidebar, Cmd+K command palette, and Touch ID.",
    available: true,
    ctaLabel: "Mac App Store",
    href: "https://apps.apple.com/app/id1621225567",
  },
  {
    id: "windows",
    name: "Windows",
    platform: "Desktop",
    detail: "Full desktop vault with PIN unlock, encrypted files, and local sync.",
    available: false,
    ctaLabel: "Download for Windows",
    href: "https://github.com/Liso-Vault/liso/releases",
  },
  {
    id: "linux",
    name: "Linux",
    platform: "Desktop",
    detail: "Native Linux desktop build alongside the liso CLI and MCP server.",
    available: false,
    ctaLabel: "Download for Linux",
    href: "https://github.com/Liso-Vault/liso/releases",
  },
  {
    id: "extension",
    name: "Browser Extension",
    platform: "Chrome 116+ & Firefox 128+",
    detail: "Autofill, 2FA codes, password generator, and realtime sync.",
    available: false,
    ctaLabel: "Chrome & Firefox",
    href: "https://github.com/Liso-Vault/liso/tree/main/apps/extension",
  },
  {
    id: "cli",
    name: "liso CLI & MCP",
    platform: "macOS, Linux, Windows",
    detail: "Inject secrets into commands and connect AI agents with approvals.",
    available: false,
    ctaLabel: "Install CLI",
    href: "https://github.com/Liso-Vault/liso/tree/main/dart/cli",
  },
];

/**
 * Liso Cloud pricing (source of truth: cloud/quotas/src/plans.ts).
 */
export const PRICING = {
  trialDays: 14,
  monthlyPrice: "$2.99",
  annualPrice: "$19.99",
  annualMonthlyEquivalent: "$1.67",
  annualSavingsPercent: 44,
  lifetimePrice: "$99",
  lifetimeVaults: 50,
  lifetimeStorage: "5 GiB",
  lifetimeMaxUpload: "800 MiB",
  premiumVaults: 100,
  premiumStorage: "10 GiB",
  premiumMaxUpload: "2 GiB",
  familiesMonthlyPrice: "$3.99",
  familiesAnnualPrice: "$39.99",
  familiesAnnualMonthlyEquivalent: "$3.33",
  familiesSavingsPercent: 16,
  familiesSeats: 6,
};

/**
 * Swappable product screenshot slots. Replace `src` with real captures from
 * `../Marketing/liso/` once available (copy into `public/images/screenshots/`).
 */
export const SCREENSHOT_SLOTS = {
  desktopVault: {
    src: "/images/screenshots/desktop-vault.webp",
    width: 1600,
    height: 1000,
    alt: "Liso 2 desktop vault interface showing All Items, 2FA, Files, Password Health, folders, and an encrypted login item",
    label: "Desktop Vault — All Items, 2FA, Files & Health",
    summary: "Three-pane desktop layout with Cmd/Ctrl+K command palette, live TOTP codes, and in-memory encrypted file previews.",
  },
  mobileVault: {
    src: "/images/screenshots/mobile-vault.webp",
    width: 720,
    height: 1564,
    alt: "Liso 2 mobile app showing the dark encrypted vault list with floating Vault, 2FA, and Files navigation",
    label: "Mobile App — Vault, 2FA & Encrypted Files",
    summary: "Native iOS and Android vault with Face ID, Touch ID, and Android Keystore hardware-bound unlock.",
  },
  desktopSharing: {
    src: "/images/screenshots/desktop-sharing.webp",
    width: 1600,
    height: 1000,
    alt: "Liso 2 shared vault invite showing role assignment and verifiable Safety Number digits",
    label: "Shared Vaults & Safety Numbers",
    summary: "Invite family or teammates by Liso ID with X-Wing post-quantum sealed keys and out-of-band Safety Number verification.",
  },
};
