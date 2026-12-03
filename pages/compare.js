import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import PageBreadcrumb from "../components/PageBreadcrumb";
import FaqSection from "../components/FaqSection";
import { SITE } from "../lib/siteConfig";
import {
  COMPARE_FAQS,
  COMPETITOR_MATRIX,
  LAST_UPDATED,
} from "../lib/seoData.mjs";
import { getGithubStats } from "../lib/githubStats";
import { trackOutboundConversion } from "../lib/analytics";

const HEAD_TO_HEAD = [
  {
    id: "bitwarden",
    title: "Liso 2 vs Bitwarden (and Vaultwarden)",
    summary:
      "Both Liso and Bitwarden offer open-source zero-knowledge vaults with free unlimited-device sync and optional self-hosting. They differ primarily in account model, cryptography, encrypted file handling, self-host infrastructure, and AI agent MCP controls.",
    chooseLiso: [
      "You want zero-email anonymous accounts secured by a 24-word BIP-39 phrase and post-quantum keys with zero telemetry in every build.",
      "You want an integrated encrypted file vault (10 GiB Premium / 5 GiB Lifetime) with local in-memory previews for PDFs, media, Office docs, and code.",
      "You want serverless self-hosting on Cloudflare Workers Free without maintaining a Linux VPS or Docker stack.",
      "You want built-in 36-tool liso mcp for Claude Code, Cursor, or Codex with desktop biometric approvals and cryptographic hard blocks.",
      "You prefer a $99 one-time Lifetime cloud plan.",
    ],
    chooseOther: [
      "You require an established multi-year independent external audit track record (Bitwarden has annual Cure53 / Insight Risk audits; Liso 2's external audit is scheduled before GA).",
      "You want the lowest possible hosted paid tier ($10/year Bitwarden Premium) or mature enterprise SSO/SCIM/Active Directory tooling.",
      "You already run Docker/Vaultwarden on your own homelab server.",
    ],
  },
  {
    id: "1password",
    title: "Liso 2 vs 1Password",
    summary:
      "1Password is a polished proprietary password manager widely used in enterprises. Liso is fully open source (AGPL-3.0 apps/sync, Apache-2.0 spec/SDKs/CLI), requires no email address, offers a free forever tier and free self-hosting, and includes an encrypted file vault and approval-gated MCP server.",
    chooseLiso: [
      "You want verifiable open-source code and a public byte-level cryptography specification with cross-platform test vectors.",
      "You want a free forever sync tier, a $99 Lifetime option, or free unrestricted self-hosting on Cloudflare.",
      "You want zero analytics or telemetry SDKs compiled into any client.",
      "You want native approval-gated MCP access for AI coding assistants with run_with_secrets output redaction.",
    ],
    chooseOther: [
      "You need SOC 2 Type II compliance, enterprise SCIM/SSO provisioning, Extended Access Management, or mature Travel Mode.",
      "You prefer a commercial closed-source vendor with a decade-plus track record and dedicated enterprise SLAs.",
    ],
  },
  {
    id: "proton-pass",
    title: "Liso 2 vs Proton Pass",
    summary:
      "Proton Pass integrates tightly with the Proton ecosystem (Mail, VPN, Drive) and includes Hide-My-Email aliases and free cloud TOTP. Liso focuses on standalone zero-email identity, serverless self-hosting, declarative packs, and AI agent CLI/MCP workflows.",
    chooseLiso: [
      "You want an account with zero email dependency—not tied to a mail provider.",
      "You want to self-host your own sync server on Cloudflare or run completely offline on-device.",
      "You want built-in liso CLI and 36-tool MCP server for AI agents with native OS and desktop biometric approvals.",
      "You want an encrypted foldered file vault with on-device RAM previews built straight into your password manager.",
    ],
    chooseOther: [
      "You already subscribe to Proton Unlimited and want bundled email aliases (SimpleLogin), Proton Mail, Proton VPN, and Proton Drive.",
      "You want free built-in 2FA TOTP codes on a hosted cloud tier without self-hosting.",
    ],
  },
  {
    id: "keepass",
    title: "Liso 2 vs KeePass / KeePassXC",
    summary:
      "KeePass and KeePassXC are the gold standard for offline single-file (.kdbx) password storage. Liso preserves that local-first, zero-telemetry philosophy while adding realtime multi-device WebSocket sync, encrypted file streaming, QR pairing, Safety Number vault sharing, and an MCP server.",
    chooseLiso: [
      "You want effortless realtime multi-device sync across Web, iOS, Android, macOS, Windows, Linux, and browser extensions without conflict-prone cloud-drive file syncing.",
      "You want shared vaults with role-based permissions, X-Wing post-quantum sealed keys, Safety Numbers, and Emergency Access.",
      "You want large encrypted file storage (64 KiB streaming chunks) that does not bloat a single database file.",
      "You want modern AI agent integration via liso mcp with scoped tokens and audit logs.",
    ],
    chooseOther: [
      "You strictly want the decades-old single-file .kdbx format supported by dozens of independent third-party clients.",
      "You prefer managing database sync manually via Syncthing, WebDAV, or physical USB keys with no server component.",
    ],
  },
];

export default function ComparePage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso vs Bitwarden, 1Password, Proton Pass & KeePass (2026)"
        description="Honest 2026 comparison of Liso 2 vs Bitwarden, 1Password, Proton Pass, and KeePass across encryption, zero-email accounts, self-hosting, MCP, and pricing."
        path="/compare"
        markdownPath="/compare.md"
        breadcrumbLabel="Compare"
        schemaType="TechArticle"
        ogType="article"
        faqs={COMPARE_FAQS}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Compare" markdownHref="/compare.md" />

      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-12">
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            Verified {LAST_UPDATED} · Side-by-Side Technical Comparison
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            Liso vs Bitwarden, 1Password, Proton Pass &amp; KeePass
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            No single password manager fits every threat model. Below is an honest, verifiable comparison of <strong>Liso 2</strong> against <strong>Bitwarden</strong>, <strong>1Password</strong>, <strong>Proton Pass</strong>, and <strong>KeePass / KeePassXC</strong>—covering cryptography, open-source licensing, self-hosting, encrypted file storage, AI agent MCP support, pricing, and current external audit status.
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            <Link href="/vs/bitwarden" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              Liso vs Bitwarden →
            </Link>
            <Link href="/vs/vaultwarden" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              Liso vs Vaultwarden →
            </Link>
            <Link href="/vs/1password" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              Liso vs 1Password →
            </Link>
            <Link href="/vs/keepassxc" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              Liso vs KeePassXC →
            </Link>
            <Link href="/vs/proton-pass" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              Liso vs Proton Pass →
            </Link>
          </div>
        </header>

        {/* Full Matrix Table */}
        <section className="mt-12">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Side-by-side comparison matrix
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[920px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-4 py-4 font-semibold text-[#6B7670] dark:text-[#8E9993] w-[15%]">Criterion</th>
                  <th className="px-4 py-4 font-semibold text-[#00A465] dark:text-[#02F297] w-[21%]">Liso 2</th>
                  <th className="px-4 py-4 font-semibold text-[#141414] dark:text-white w-[16%]">Bitwarden</th>
                  <th className="px-4 py-4 font-semibold text-[#141414] dark:text-white w-[16%]">1Password</th>
                  <th className="px-4 py-4 font-semibold text-[#141414] dark:text-white w-[16%]">Proton Pass</th>
                  <th className="px-4 py-4 font-semibold text-[#141414] dark:text-white w-[16%]">KeePass / XC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {COMPETITOR_MATRIX.map((row) => (
                  <tr key={row.criterion}>
                    <td className="px-4 py-4 font-medium text-[#141414] dark:text-white align-top">{row.criterion}</td>
                    <td className="px-4 py-4 text-[#141414] dark:text-[#E8F5EE] font-medium bg-[#00A465]/[0.04] dark:bg-[#02F297]/[0.04] align-top">{row.liso}</td>
                    <td className="px-4 py-4 text-[#4B5751] dark:text-[#A5B1AA] align-top">{row.bitwarden}</td>
                    <td className="px-4 py-4 text-[#4B5751] dark:text-[#A5B1AA] align-top">{row.onepassword}</td>
                    <td className="px-4 py-4 text-[#4B5751] dark:text-[#A5B1AA] align-top">{row.protonpass}</td>
                    <td className="px-4 py-4 text-[#4B5751] dark:text-[#A5B1AA] align-top">{row.keepass}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#6B7670] dark:text-[#7D8782]">
            Competitor pricing and features reflect publicly published documentation as of December 2026 and may vary by region or promotional period.
          </p>
        </section>

        {/* Balanced Head-to-Head Verdicts */}
        <section className="mt-16 space-y-10">
          {HEAD_TO_HEAD.map((comp) => (
            <div
              key={comp.id}
              id={comp.id}
              className="rounded-3xl p-7 sm:p-9 border border-black/10 dark:border-white/10 bg-white dark:bg-[#181818]"
            >
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141414] dark:text-white">
                {comp.title}
              </h2>
              <p className="aeo-answer mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed max-w-3xl">
                {comp.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="rounded-2xl p-5 bg-[#F7F8F7] dark:bg-[#141414] border border-[#00A465]/30 dark:border-[#02F297]/25">
                  <h3 className="text-sm font-semibold text-[#00A465] dark:text-[#02F297]">
                    Choose Liso 2 if…
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#3E4843] dark:text-[#C5D1CA] list-disc pl-5 marker:text-[#00A465] dark:marker:text-[#02F297]">
                    {comp.chooseLiso.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl p-5 bg-[#F7F8F7] dark:bg-[#141414] border border-black/10 dark:border-white/10">
                  <h3 className="text-sm font-semibold text-[#141414] dark:text-white">
                    Choose the alternative if…
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#4B5751] dark:text-[#9FA8A3] list-disc pl-5">
                    {comp.chooseOther.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </section>

        {/* Bottom CTA */}
        <section className="mt-14 rounded-3xl bg-[#141414] text-white border border-white/10 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              Ready to test Liso 2 alongside your current vault?
            </h2>
            <p className="mt-2 text-sm text-[#A5B1AA]">
              Import from Bitwarden, 1Password, Proton Pass, KeePass, LastPass, or Chrome in under two minutes with preview-before-commit—and export anytime with zero lock-in.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackOutboundConversion({
                  store: "web_app",
                  placement: "compare_cta",
                  linkUrl: SITE.webAppUrl,
                  cta: "open_web_app",
                })
              }
              className="liso-btn-primary"
            >
              Open Web App
            </a>
            <Link
              href="/migrate"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium border border-white/15 bg-white/[0.04] text-white hover:border-[#02F297] transition-colors"
            >
              Migration Guide
            </Link>
          </div>
        </section>
      </article>

      <FaqSection
        items={COMPARE_FAQS}
        title="Comparison FAQ"
        subtitle="Direct answers on switching from Bitwarden, Vaultwarden, 1Password, or KeePassXC."
      />
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
