import Link from "next/link";
import Layout from "../../components/Layout";
import SeoHead from "../../components/SeoHead";
import PageBreadcrumb from "../../components/PageBreadcrumb";
import FaqSection from "../../components/FaqSection";
import { SITE } from "../../lib/siteConfig";
import { LAST_UPDATED } from "../../lib/seoData.mjs";
import { DEV_GUIDES } from "../../lib/clusterContent.mjs";
import { getGithubStats } from "../../lib/githubStats";
import { trackCta, trackOutboundConversion } from "../../lib/analytics";

export default function GuidePage({ guide, siblings, githubStats }) {
  const howTo = {
    name: guide.howToName,
    description: guide.howToDescription,
    totalTime: guide.totalTime,
    steps: guide.steps.map((step) => ({
      name: step.name,
      text: step.text,
      anchor: step.id,
    })),
  };

  const isSelfHost = guide.slug.includes("cloudflare");

  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title={guide.title}
        description={guide.description}
        path={guide.path}
        markdownPath={guide.mdPath}
        breadcrumbLabel={guide.shortLabel}
        parentBreadcrumb={guide.parent}
        schemaType="TechArticle"
        ogType="article"
        faqs={guide.faqs}
        howTo={howTo}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label={guide.shortLabel} parent={guide.parent} markdownHref={guide.mdPath} />

      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-12">
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            Verified {LAST_UPDATED} · {guide.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            {guide.h1}
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            {guide.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={isSelfHost ? SITE.selfHostUrl : SITE.cliDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackOutboundConversion({
                  store: "github",
                  placement: `guide_${guide.slug}_hero`,
                  linkUrl: isSelfHost ? SITE.selfHostUrl : SITE.cliDocsUrl,
                  cta: isSelfHost ? "selfhost_github" : "cli_mcp_github",
                })
              }
              className="liso-btn-primary"
            >
              {isSelfHost ? "Open selfhost/ on GitHub" : "Open liso CLI & MCP on GitHub"}
            </a>
            {!isSelfHost ? (
              <a
                href="/SKILL.md"
                onClick={() => trackCta("download_skill_md", `guide_${guide.slug}_hero`, "web")}
                className="liso-btn-secondary"
              >
                Download /SKILL.md
              </a>
            ) : (
              <Link href="/vs/vaultwarden" className="liso-btn-secondary">
                Compare vs Vaultwarden
              </Link>
            )}
          </div>
        </header>

        {/* Step-by-step walkthrough */}
        <section className="mt-14 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Step-by-step setup ({guide.steps.length} steps)
          </h2>

          {guide.steps.map((step, idx) => (
            <div
              key={step.id}
              id={step.id}
              className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#181818] border border-black/10 dark:border-white/10"
            >
              <span className="text-xs font-mono font-semibold text-[#00A465] dark:text-[#02F297]">
                Step {idx + 1}
              </span>
              <h3 className="mt-1.5 text-lg sm:text-xl font-semibold text-[#141414] dark:text-white">
                {step.name}
              </h3>
              <p className="aeo-answer mt-2.5 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed max-w-3xl">
                {step.text}
              </p>
              <pre className="mt-4 rounded-2xl bg-[#141414] text-[#D9FBE9] border border-white/10 p-5 overflow-x-auto text-xs sm:text-[13px] leading-6 font-mono">
                <code className="language-bash">{step.code}</code>
              </pre>
            </div>
          ))}
        </section>

        {/* Security controls table */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Security model &amp; threat defenses
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-5 py-4 font-semibold text-[#141414] dark:text-white w-2/5">Threat / Scenario</th>
                  <th className="px-5 py-4 font-semibold text-[#00A465] dark:text-[#02F297] w-3/5">How Liso 2 mitigates it</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {guide.securityRows.map((row) => (
                  <tr key={row.threat}>
                    <td className="px-5 py-4 font-medium text-[#141414] dark:text-white align-top">
                      {row.threat}
                    </td>
                    <td className="px-5 py-4 text-[#3E4843] dark:text-[#C5D1CA] align-top">
                      {row.defense}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Related guides & hubs */}
        <section className="mt-14">
          <h2 className="text-lg font-semibold text-[#141414] dark:text-white">
            Related guides &amp; documentation
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {siblings.map((sib) => (
              <Link
                key={sib.slug}
                href={sib.path}
                className="liso-btn-secondary !px-4 !py-2 !text-xs"
              >
                {sib.shortLabel}
              </Link>
            ))}
            <Link href="/cli-mcp" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              CLI &amp; 36-Tool MCP Reference
            </Link>
            <Link href="/self-host" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              Self-Hosting Hub
            </Link>
            <Link href="/cryptography" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              Vault v2 Cryptography
            </Link>
          </div>
        </section>
      </article>

      <FaqSection
        items={guide.faqs}
        title={`${guide.shortLabel} FAQ`}
        subtitle="Common setup, security, and compatibility questions."
      />
    </Layout>
  );
}

export async function getStaticPaths() {
  return {
    paths: DEV_GUIDES.map((guide) => ({ params: { slug: guide.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const guide = DEV_GUIDES.find((entry) => entry.slug === params.slug);
  const siblings = DEV_GUIDES.filter((entry) => entry.slug !== params.slug).map(
    ({ slug, shortLabel, path }) => ({ slug, shortLabel, path }),
  );
  const githubStats = await getGithubStats();
  return { props: { guide, siblings, githubStats } };
}
