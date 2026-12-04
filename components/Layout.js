import { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { SITE } from "../lib/siteConfig";
import { formatStarCount } from "../lib/githubStats";
import { trackOutboundConversion } from "../lib/analytics";
import SupportLauncher from "./SupportLauncher";

const NAV_LINKS = [
  { label: "Features", href: "/#features" },
  { label: "Film", href: "/film" },
  { label: "CLI & MCP", href: "/cli-mcp" },
  { label: "Cryptography", href: "/cryptography" },
  { label: "Self-Host", href: "/self-host" },
  { label: "Compare", href: "/compare" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

function SunIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function GitHubIcon({ className = "h-4 w-4" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function StarIcon({ className = "h-3.5 w-3.5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.25l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.14l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.25z" />
    </svg>
  );
}

export default function Layout({ children, githubStats }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const starText = formatStarCount(githubStats?.stars);

  useEffect(() => {
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 border-b border-black/[0.08] dark:border-white/[0.08] bg-[#F7F8F7]/90 dark:bg-[#141414]/90 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#141414] dark:text-white font-semibold tracking-tight text-lg"
          >
            <img
              src="/images/liso-icon.png"
              alt="Liso logo"
              width={28}
              height={28}
              className="h-7 w-7 rounded-md"
            />
            <span>Liso</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm text-[#4B5751] dark:text-[#9FA8A3]" aria-label="Primary">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-[#141414] dark:hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackOutboundConversion({
                  store: "github",
                  placement: "header",
                  linkUrl: SITE.repoUrl,
                  cta: "github_repo",
                })
              }
              aria-label={starText ? `Liso on GitHub (${starText} stars)` : "Liso on GitHub"}
              className="h-9 inline-flex items-center gap-1.5 rounded-full px-3 border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-xs font-medium text-[#141414] dark:text-[#E8F5EE] hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors"
            >
              <GitHubIcon className="h-4 w-4" />
              {starText && (
                <>
                  <span className="hidden sm:inline text-[#6B7670] dark:text-[#7D8782]">·</span>
                  <StarIcon className="h-3.5 w-3.5 text-[#00A465] dark:text-[#02F297]" />
                  <span className="font-mono text-[11px]">{starText}</span>
                </>
              )}
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color theme"
              className="h-9 w-9 inline-flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 text-[#4B5751] dark:text-[#9FA8A3] hover:text-[#141414] dark:hover:text-white hover:border-black/25 dark:hover:border-white/25 transition-colors"
            >
              {mounted ? (resolvedTheme === "dark" ? <SunIcon /> : <MoonIcon />) : <MoonIcon />}
            </button>

            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackOutboundConversion({
                  store: "web_app",
                  placement: "header",
                  linkUrl: SITE.webAppUrl,
                  cta: "open_web_app",
                })
              }
              className="hidden sm:inline-flex liso-btn-primary !px-4 !py-2 !text-xs"
            >
              Open Web App
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              className="lg:hidden h-9 w-9 inline-flex items-center justify-center rounded-full border border-black/10 dark:border-white/10 text-[#141414] dark:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="lg:hidden border-t border-black/[0.08] dark:border-white/[0.08] bg-[#F7F8F7] dark:bg-[#141414] px-5 py-4">
            <nav className="flex flex-col gap-3 text-sm" aria-label="Mobile">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-1 text-[#3E4843] dark:text-[#B5C0BA] hover:text-[#141414] dark:hover:text-white"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/migrate"
                onClick={() => setMenuOpen(false)}
                className="py-1 text-[#3E4843] dark:text-[#B5C0BA] hover:text-[#141414] dark:hover:text-white"
              >
                Migration Guide
              </Link>
              <a
                href={SITE.webAppUrl}
                onClick={() => {
                  setMenuOpen(false);
                  trackOutboundConversion({
                    store: "web_app",
                    placement: "mobile_menu",
                    linkUrl: SITE.webAppUrl,
                    cta: "open_web_app",
                  });
                }}
                className="liso-btn-primary mt-2 text-center"
              >
                Open Web App
              </a>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] mt-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="flex items-center gap-2.5 text-[#141414] dark:text-white font-semibold tracking-tight text-lg">
                <img
                  src="/images/liso-icon.png"
                  alt="Liso logo"
                  width={26}
                  height={26}
                  className="h-6 w-6 rounded-md"
                />
                <span>Liso</span>
              </div>
              <p className="mt-3 text-sm text-[#4B5751] dark:text-[#9FA8A3] max-w-sm leading-relaxed">
                End-to-end encrypted, open-source password manager and file vault. No email sign-in, no ads, and zero tracking in any Liso app, extension, CLI, or web vault.
              </p>
              <p className="mt-4 text-xs text-[#6B7670] dark:text-[#7D8782]">
                Built by Stackwares. Zero tracking in Liso apps or app.lisovault.com; lisovault.com uses privacy-respecting GA4 (honors GPC).
              </p>
            </div>

            <div className="lg:col-span-2">
              <p className="text-sm font-semibold text-[#141414] dark:text-white">Product</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#4B5751] dark:text-[#9FA8A3]">
                <li>
                  <a
                    href={SITE.webAppUrl}
                    onClick={() =>
                      trackOutboundConversion({
                        store: "web_app",
                        placement: "footer",
                        linkUrl: SITE.webAppUrl,
                        cta: "open_web_app",
                      })
                    }
                    className="hover:text-[#00A465] dark:hover:text-[#02F297]"
                  >
                    Web App
                  </a>
                </li>
                <li><Link href="/pricing" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Pricing &amp; Plans</Link></li>
                <li><Link href="/film" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Watch the Film</Link></li>
                <li><Link href="/cli-mcp" className="hover:text-[#00A465] dark:hover:text-[#02F297]">CLI &amp; MCP Server</Link></li>
                <li><Link href="/self-host" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Self-Hosting</Link></li>
                <li><Link href="/tools" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Free Tools</Link></li>
                <li><Link href="/#downloads" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Downloads</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-sm font-semibold text-[#141414] dark:text-white">Guides &amp; Trust</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#4B5751] dark:text-[#9FA8A3]">
                <li><Link href="/blog" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Blog</Link></li>
                <li><Link href="/cryptography" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Cryptography (v2)</Link></li>
                <li><Link href="/compare" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Compare Managers</Link></li>
                <li><Link href="/migrate" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Migration Guide</Link></li>
                <li><Link href="/support" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Support &amp; Help</Link></li>
                <li><Link href="/security" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Security Policy</Link></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-sm font-semibold text-[#141414] dark:text-white">AI &amp; Open Source</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#4B5751] dark:text-[#9FA8A3]">
                <li><a href={SITE.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#00A465] dark:hover:text-[#02F297]">GitHub Repository</a></li>
                <li><a href="/llms.txt" className="font-mono text-xs hover:text-[#00A465] dark:hover:text-[#02F297]">llms.txt</a> · <a href="/llms-full.txt" className="font-mono text-xs hover:text-[#00A465] dark:hover:text-[#02F297]">llms-full.txt</a></li>
                <li><a href="/pricing.md" className="font-mono text-xs hover:text-[#00A465] dark:hover:text-[#02F297]">pricing.md</a> · <a href="/SKILL.md" className="font-mono text-xs hover:text-[#00A465] dark:hover:text-[#02F297]">SKILL.md</a></li>
                <li><a href="/.well-known/ai-catalog.json" className="font-mono text-xs hover:text-[#00A465] dark:hover:text-[#02F297]">ai-catalog.json</a></li>
                <li><a href="/okf/index.md" className="font-mono text-xs hover:text-[#00A465] dark:hover:text-[#02F297]">/okf/index.md</a></li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <p className="text-sm font-semibold text-[#141414] dark:text-white">Legal &amp; Contact</p>
              <ul className="mt-3 space-y-2.5 text-sm text-[#4B5751] dark:text-[#9FA8A3]">
                <li><Link href="/privacy" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Terms of Service</Link></li>
                <li><a href="/.well-known/security.txt" className="hover:text-[#00A465] dark:hover:text-[#02F297]">security.txt</a></li>
                <li><a href={`mailto:${SITE.emails.hello}`} className="hover:text-[#00A465] dark:hover:text-[#02F297]">{SITE.emails.hello}</a></li>
                <li><a href={`mailto:${SITE.emails.security}`} className="hover:text-[#00A465] dark:hover:text-[#02F297]">{SITE.emails.security}</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6B7670] dark:text-[#7D8782]">
            <p>© {new Date().getFullYear()} Stackwares. Liso apps, extension, and sync server are AGPL-3.0; spec, SDKs, CLI, and packs are Apache-2.0.</p>
            <div className="flex items-center gap-4">
              <a href="/sitemap.xml" className="hover:text-[#00A465] dark:hover:text-[#02F297]">sitemap.xml</a>
              <span>lisovault.com</span>
            </div>
          </div>
        </div>
      </footer>
      <SupportLauncher />
    </div>
  );
}
