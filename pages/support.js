import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import PageBreadcrumb from "../components/PageBreadcrumb";
import FaqSection from "../components/FaqSection";
import SupportChat from "../components/SupportChat";
import { SITE } from "../lib/siteConfig";
import { LAST_UPDATED, SUPPORT_FAQS } from "../lib/seoData.mjs";
import { getGithubStats } from "../lib/githubStats";

const CHANNELS = [
  {
    title: "General Support & Billing",
    contact: SITE.emails.hello,
    href: `mailto:${SITE.emails.hello}`,
    detail: "Account questions, Liso Cloud trials, Liso Families seats, Dodo Payments or store receipts, and v1 Pro carry-over.",
  },
  {
    title: "Security Vulnerabilities (Private)",
    contact: SITE.emails.security,
    href: `mailto:${SITE.emails.security}`,
    detail: "Cryptographic, sync server, browser extension, or MCP isolation reports. Acknowledged within 3 business days.",
  },
  {
    title: "Privacy & Data Requests",
    contact: SITE.emails.privacy,
    href: `mailto:${SITE.emails.privacy}`,
    detail: "Questions regarding Liso Cloud metadata, account deletion, GDPR/privacy rights, and data processing.",
  },
  {
    title: "Open-Source Bugs & Discussions",
    contact: "github.com/Liso-Vault/liso",
    href: SITE.issuesUrl,
    external: true,
    detail: "Bug reports, feature requests, self-hosting tips, pack validation, and community Q&A.",
  },
];

const QUICK_SOLUTIONS = [
  {
    problem: "Forgot master password",
    solution:
      "On a synced vault, tap 'Forgot Password?' on the unlock screen, enter your 24-word (or 12-word) BIP-39 recovery phrase, and set a new master password. Your existing items and files decrypt seamlessly because the phrase re-wraps your random Account Master Key.",
  },
  {
    problem: "Lost recovery phrase while still signed in",
    solution:
      "Open Settings → Security → Rotate Recovery Phrase on any unlocked device. Liso generates a brand-new 24-word phrase and re-wraps your Account Master Key without changing your Liso ID, shared vaults, or Safety Numbers.",
  },
  {
    problem: "AI agent denied or disconnected in liso mcp",
    solution:
      "Run 'liso mcp doctor' to check your session, agent token expiry, profile scope, and approver connectivity. If you ran 'liso lock', all agent tokens were revoked—create a fresh token with 'liso mcp token create --profile <name>'.",
  },
  {
    problem: "Self-hosted Cloudflare server refuses registration",
    solution:
      "By default REGISTRATION_MODE is 'owner', which accepts only the one-time setup code printed by selfhost/deploy.sh for the first admin account. After that, the admin mints invite codes via POST /v1/registration-invites.",
  },
];

export default function SupportPage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso Support — Recovery, Pairing, MCP & Billing Help"
        description="Troubleshoot Liso 2 recovery phrases, QR device pairing, self-hosted Cloudflare sync, Liso Cloud trials, and liso mcp doctor diagnostics, or contact support."
        path="/support"
        markdownPath="/support.md"
        breadcrumbLabel="Support"
        faqs={SUPPORT_FAQS}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Support" markdownHref="/support.md" />

      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-12">
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            Help Center · Zero-Telemetry Diagnostics
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            Liso Support &amp; Troubleshooting
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Because Liso contains zero analytics or crash-reporting SDKs and never asks for an email address, support starts with clear documentation, local diagnostic checks (<code className="font-mono">liso mcp doctor</code> and local diagnostic exports), and direct human contact channels below.
          </p>
        </header>

        {/* Inline AI Support Chat */}
        <section className="mt-10 max-w-3xl" aria-label="Ask Liso Help">
          <SupportChat inline />
        </section>

        {/* Contact Channels */}
        <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
          {CHANNELS.map((ch) => (
            <div
              key={ch.title}
              className="rounded-2xl p-6 bg-white dark:bg-[#1B1B1B] border border-black/10 dark:border-white/10 flex flex-col justify-between gap-4"
            >
              <div>
                <h2 className="text-base font-semibold text-[#141414] dark:text-white">{ch.title}</h2>
                <p className="mt-2 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">{ch.detail}</p>
              </div>
              <a
                href={ch.href}
                target={ch.external ? "_blank" : undefined}
                rel={ch.external ? "noopener noreferrer" : undefined}
                className="font-mono text-sm font-medium text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
              >
                {ch.contact}
              </a>
            </div>
          ))}
        </section>

        {/* Common Troubleshooting */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Quick troubleshooting solutions
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {QUICK_SOLUTIONS.map((item) => (
              <div
                key={item.problem}
                className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#161616] border border-black/10 dark:border-white/10"
              >
                <h3 className="text-base font-semibold text-[#141414] dark:text-white">{item.problem}</h3>
                <p className="aeo-answer mt-2.5 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                  {item.solution}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3 text-xs">
            <Link href="/pricing" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">Pricing &amp; Trials</Link>
            <Link href="/self-host" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">Self-Hosting Guide</Link>
            <Link href="/cli-mcp" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">CLI &amp; MCP Docs</Link>
            <Link href="/migrate" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">Migration &amp; v1 Upgrade</Link>
            <Link href="/security" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">Security Policy</Link>
          </div>
        </section>
      </article>

      <FaqSection
        items={SUPPORT_FAQS}
        title="Support FAQ"
        subtitle="Quick answers on QR pairing, MCP troubleshooting, account deletion, and reporting issues."
      />
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
