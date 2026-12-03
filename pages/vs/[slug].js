import Link from "next/link";
import Layout from "../../components/Layout";
import SeoHead from "../../components/SeoHead";
import PageBreadcrumb from "../../components/PageBreadcrumb";
import FaqSection from "../../components/FaqSection";
import { SITE } from "../../lib/siteConfig";
import { LAST_UPDATED } from "../../lib/seoData.mjs";
import { VS_COMPARISONS } from "../../lib/clusterContent.mjs";
import { getGithubStats } from "../../lib/githubStats";
import { trackOutboundConversion } from "../../lib/analytics";

export default function VsComparisonPage({ item, siblings, githubStats }) {
  const parent = { name: "Compare", path: "/compare" };
  const howTo = {
    name: `How to migrate from ${item.competitor} to Liso 2`,
    description: `Export from ${item.competitor} (${item.migrateExportFormat}) and import locally into Liso 2 with preview-before-commit.`,
    totalTime: "PT3M",
    steps: item.migrateSteps.map((text, idx) => ({
      name: `Step ${idx + 1}`,
      text,
      anchor: "migrate",
    })),
  };

  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title={item.title}
        description={item.description}
        path={item.path}
        markdownPath={item.mdPath}
        breadcrumbLabel={item.shortLabel}
        parentBreadcrumb={parent}
        schemaType="TechArticle"
        ogType="article"
        faqs={item.faqs}
        howTo={howTo}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label={item.shortLabel} parent={parent} markdownHref={item.mdPath} />

      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-12">
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            Verified {LAST_UPDATED} · {item.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            {item.h1}
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            {item.summary}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackOutboundConversion({
                  store: "web_app",
                  placement: `vs_${item.slug}_hero`,
                  linkUrl: SITE.webAppUrl,
                  cta: "open_web_app",
                })
              }
              className="liso-btn-primary"
            >
              Try Liso 2 Web App Free
            </a>
            <Link href="/migrate" className="liso-btn-secondary">
              Import from {item.competitor}
            </Link>
          </div>
        </header>

        {/* Side-by-side matrix */}
        <section className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Side-by-side comparison: Liso 2 vs {item.competitor}
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-5 py-4 font-semibold text-[#6B7670] dark:text-[#8E9993] w-1/4">Criterion</th>
                  <th className="px-5 py-4 font-semibold text-[#00A465] dark:text-[#02F297] w-[37.5%]">Liso 2</th>
                  <th className="px-5 py-4 font-semibold text-[#141414] dark:text-white w-[37.5%]">{item.competitor}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {item.rows.map((row) => (
                  <tr key={row.criterion}>
                    <td className="px-5 py-4 font-medium text-[#141414] dark:text-white align-top">
                      {row.criterion}
                    </td>
                    <td className="px-5 py-4 text-[#141414] dark:text-[#E8F5EE] font-medium bg-[#00A465]/[0.04] dark:bg-[#02F297]/[0.04] align-top">
                      {row.liso}
                    </td>
                    <td className="px-5 py-4 text-[#4B5751] dark:text-[#A5B1AA] align-top">
                      {row.other}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-[#6B7670] dark:text-[#7D8782]">
            Information reflects publicly documented features and USD pricing as of December 2026.
          </p>
        </section>

        {/* Honest Verdict */}
        <section className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Which one should you choose?
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#141414] border border-[#00A465]/30 dark:border-[#02F297]/25">
              <h3 className="text-base font-semibold text-[#00A465] dark:text-[#02F297]">
                Choose Liso 2 if…
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#3E4843] dark:text-[#C5D1CA] list-disc pl-5 marker:text-[#00A465] dark:marker:text-[#02F297]">
                {item.chooseLiso.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#141414] border border-black/10 dark:border-white/10">
              <h3 className="text-base font-semibold text-[#141414] dark:text-white">
                Choose {item.competitor} if…
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5751] dark:text-[#9FA8A3] list-disc pl-5">
                {item.chooseOther.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Deep Dives */}
        <section className="mt-14">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Key architectural differences
          </h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {item.deepDives.map((section) => (
              <div
                key={section.heading}
                className="rounded-2xl p-6 bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10"
              >
                <h3 className="text-base font-semibold text-[#141414] dark:text-white">
                  {section.heading}
                </h3>
                <p className="aeo-answer mt-3 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                  {section.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Tailored Migration Steps */}
        <section id="migrate" className="mt-14 rounded-3xl p-7 sm:p-10 bg-white dark:bg-[#181818] border border-black/10 dark:border-white/10">
          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141414] dark:text-white">
            How to migrate from {item.competitor} to Liso 2
          </h2>
          <p className="mt-2 text-sm text-[#4B5751] dark:text-[#A5B1AA]">
            Recommended export format: <strong className="text-[#141414] dark:text-white font-medium">{item.migrateExportFormat}</strong>.
          </p>
          <ol className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            {item.migrateSteps.map((step, idx) => (
              <li
                key={step}
                className="rounded-2xl p-5 bg-[#F7F8F7] dark:bg-[#141414] border border-black/[0.08] dark:border-white/[0.08] text-sm text-[#3E4843] dark:text-[#C5D1CA]"
              >
                <span className="text-xs font-mono font-semibold text-[#00A465] dark:text-[#02F297]">
                  Step {idx + 1}
                </span>
                <p className="mt-1.5 leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Sibling comparisons */}
        <section className="mt-14">
          <h2 className="text-lg font-semibold text-[#141414] dark:text-white">
            More password manager comparisons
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
            <Link href="/compare" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              Full 5-Way Matrix
            </Link>
            <Link href="/pricing" className="liso-btn-secondary !px-4 !py-2 !text-xs">
              Liso Pricing
            </Link>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mt-14 rounded-3xl bg-[#141414] text-white border border-white/10 p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight">
              Test Liso 2 free alongside {item.competitor}
            </h2>
            <p className="mt-2 text-sm text-[#A5B1AA]">
              Start free with unlimited passwords and a 14-day Premium trial (no card required), or deploy your own free Cloudflare sync server.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackOutboundConversion({
                  store: "web_app",
                  placement: `vs_${item.slug}_footer_cta`,
                  linkUrl: SITE.webAppUrl,
                  cta: "open_web_app",
                })
              }
              className="liso-btn-primary"
            >
              Open Web App
            </a>
            <Link
              href="/self-host"
              className="inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium border border-white/15 bg-white/[0.04] text-white hover:border-[#02F297] transition-colors"
            >
              Self-Host Free
            </Link>
          </div>
        </section>
      </article>

      <FaqSection
        items={item.faqs}
        title={`${item.shortLabel} FAQ`}
        subtitle={`Straight answers on switching from ${item.competitor} to Liso 2.`}
      />
    </Layout>
  );
}

export async function getStaticPaths() {
  return {
    paths: VS_COMPARISONS.map((item) => ({ params: { slug: item.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const item = VS_COMPARISONS.find((entry) => entry.slug === params.slug);
  const siblings = VS_COMPARISONS.filter((entry) => entry.slug !== params.slug).map(
    ({ slug, shortLabel, path }) => ({ slug, shortLabel, path }),
  );
  const githubStats = await getGithubStats();
  return { props: { item, siblings, githubStats } };
}
