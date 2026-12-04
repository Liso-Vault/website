// Per-page Open Graph cards in public/og/<key>.png (1200x630), made by
// scripts/og. A page without its own card falls back to the home card.
const OG_KEYS = new Set([
  "home",
  "film",
  "pricing",
  "security",
  "cryptography",
  "cli-mcp",
  "self-host",
  "compare",
  "migrate",
  "support",
  "tools",
  "tools-password-generator",
  "tools-password-strength-checker",
  "tools-2fa-qr-viewer",
  "blog",
  "blog-best-open-source-password-managers-2026",
  "blog-why-password-managers-should-not-require-email",
  "blog-stop-putting-api-keys-in-env-files-for-ai-agents",
  "blog-inside-liso-2-architecture-libsodium-cloudflare-mcp",
  "guides-claude-code-mcp-secrets",
  "guides-cursor-mcp-secrets",
  "guides-cloudflare-workers-password-manager",
  "vs-bitwarden",
  "vs-vaultwarden",
  "vs-1password",
  "vs-keepassxc",
  "vs-proton-pass",
]);

export function ogKeyForPath(path = "/") {
  const key = path.replace(/^\/+|\/+$/g, "").replace(/\//g, "-") || "home";
  return OG_KEYS.has(key) ? key : "home";
}

export function ogImagePath(path = "/") {
  return `/og/${ogKeyForPath(path)}.png`;
}

export { OG_KEYS };
