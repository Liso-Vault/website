import Link from "next/link";
import Layout from "../../components/Layout";
import SeoHead from "../../components/SeoHead";
import PageBreadcrumb from "../../components/PageBreadcrumb";
import { SITE } from "../../lib/siteConfig";
import { LAST_UPDATED } from "../../lib/seoData.mjs";
import { getGithubStats } from "../../lib/githubStats";

const TOOLS = [
  {
    href: "/tools/password-generator",
    badge: "CSPRNG · Offline",
    title: "Password & Passphrase Generator",
    description:
      "Generate cryptographically random passwords and Diceware-style passphrases using your browser's Web Crypto API. Nothing ever leaves your device.",
    highlights: ["crypto.getRandomValues()", "Passwords & passphrases", "Live entropy in bits"],
  },
  {
    href: "/tools/password-strength-checker",
    badge: "Zero Network",
    title: "Password Strength & Entropy Checker",
    description:
      "Measure real password entropy, character-pool size, common weakness patterns, and estimated offline Argon2id vs. fast-hash crack times locally.",
    highlights: ["100% in-browser", "Offline & online crack times", "Pattern warnings"],
  },
  {
    href: "/tools/2fa-qr-viewer",
    badge: "Web Crypto TOTP",
    title: "2FA / TOTP Code Tester & URI Parser",
    description:
      "Inspect otpauth:// URIs and test live 6- or 8-digit TOTP authenticator codes locally with Web Crypto HMAC-SHA1/SHA256/SHA512.",
    highlights: ["otpauth:// inspector", "Live 30s countdown", "Zero server calls"],
  },
];

export default function ToolsIndexPage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Free Zero-Knowledge Security Tools — Liso"
        description="Free browser-only security tools from Liso: cryptographic password generator, password strength & entropy checker, and local 2FA TOTP tester."
        path="/tools"
        breadcrumbLabel="Free Tools"
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Free Tools" />

      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-16">
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            100% Client-Side · Zero Network Calls
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            Free Zero-Knowledge Security Tools
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Every tool below runs strictly inside your browser using native Web Crypto APIs. Your passwords, passphrases, and 2FA secrets are never transmitted, logged, or stored on any server.
          </p>
        </header>

        <section className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {TOOLS.map((tool) => (
            <Link
              key={tool.href}
              href={tool.href}
              className="liso-card group flex flex-col justify-between p-6 hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors"
            >
              <div>
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#00A465]/10 text-[#00A465] dark:bg-[#02F297]/10 dark:text-[#02F297]">
                  {tool.badge}
                </span>
                <h2 className="mt-4 text-xl font-semibold text-[#141414] dark:text-white group-hover:text-[#00A465] dark:group-hover:text-[#02F297] transition-colors">
                  {tool.title}
                </h2>
                <p className="mt-2.5 text-sm text-[#4B5751] dark:text-[#9FA8A3] leading-relaxed">
                  {tool.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-black/[0.06] dark:border-white/[0.06]">
                <ul className="space-y-1 text-xs font-mono text-[#6B7670] dark:text-[#7D8782]">
                  {tool.highlights.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
                <p className="mt-4 text-sm font-medium text-[#00A465] dark:text-[#02F297]">
                  Open tool →
                </p>
              </div>
            </Link>
          ))}
        </section>

        <section className="mt-16 liso-card p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold text-[#141414] dark:text-white">
              Need an encrypted vault to store what you generate?
            </h2>
            <p className="mt-2 text-sm text-[#4B5751] dark:text-[#9FA8A3] leading-relaxed">
              Liso 2 includes a built-in generator, 2FA authenticator, Password Health, and encrypted file vault—powered by libsodium XChaCha20-Poly1305 and Argon2id, with no email required.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a href={SITE.webAppUrl} className="liso-btn-primary">
              Open Web Vault
            </a>
            <Link href="/#downloads" className="liso-btn-secondary">
              Download Apps
            </Link>
          </div>
        </section>
      </article>
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
