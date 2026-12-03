import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import PageBreadcrumb from "../components/PageBreadcrumb";
import PricingSection from "../components/PricingSection";
import FaqSection from "../components/FaqSection";
import { LAST_UPDATED, PRICING_FAQS } from "../lib/seoData.mjs";
import { getGithubStats } from "../lib/githubStats";

export default function PricingPage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso Pricing — Free Forever, Premium, Lifetime & Families"
        description="Liso Cloud Free ($0 forever), Premium ($19.99/yr), Lifetime ($99 once), and Families ($39.99/yr for 6). Self-hosting and device-only unlock every feature free."
        path="/pricing"
        markdownPath="/pricing.md"
        breadcrumbLabel="Pricing"
        includeSoftware
        faqs={PRICING_FAQS}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Pricing" markdownHref="/pricing.md" />

      <PricingSection standalone />

      {/* Plain-text policy guarantees (AEO/GEO extractable blocks) */}
      <section className="border-y border-black/[0.08] dark:border-white/[0.08] bg-white/70 dark:bg-[#181818]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-16 sm:py-20">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Billing policies, trial rules, and downgrade guarantees
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#141414] border border-black/10 dark:border-white/10">
              <h3 className="text-base font-semibold text-[#141414] dark:text-white">
                14-day individual Premium trial
              </h3>
              <p className="aeo-answer mt-2.5 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                Every new Liso Cloud account receives 14 days of individual Premium limits automatically—no credit card or email required. When the trial ends, your account moves to Liso Cloud Free and stays fully writable for passwords and items.
              </p>
            </div>

            <div className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#141414] border border-black/10 dark:border-white/10">
              <h3 className="text-base font-semibold text-[#141414] dark:text-white">
                Zero deletion on downgrade
              </h3>
              <p className="aeo-answer mt-2.5 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                If a paid subscription lapses or a Families plan ends, Liso never deletes your data. Existing encrypted files stay downloadable and deletable, vaults keep syncing across devices, and existing shared memberships stay intact while only new uploads and invites pause.
              </p>
            </div>

            <div className="rounded-2xl p-6 bg-[#F7F8F7] dark:bg-[#141414] border border-black/10 dark:border-white/10">
              <h3 className="text-base font-semibold text-[#141414] dark:text-white">
                Self-host or offline: $0 forever
              </h3>
              <p className="aeo-answer mt-2.5 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                Liso Cloud plans apply only when connecting to Stackwares&apos; hosted server (api.lisovault.com). Running the open-source AGPL-3.0 sync server on your own Cloudflare account—or using This Device Only—unlocks 2FA codes, Password Health, Emergency Access, and R2 files with zero paywalls.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4 text-sm">
            <Link href="/self-host" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Self-host for free on Cloudflare
            </Link>
            <Link href="/compare" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Compare vs Bitwarden &amp; 1Password
            </Link>
            <a href="/pricing.md" className="inline-flex items-center px-3 py-2 text-xs font-mono text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4">
              Download machine-readable /pricing.md
            </a>
          </div>
        </div>
      </section>

      <FaqSection
        items={PRICING_FAQS}
        title="Pricing & billing FAQ"
        subtitle="Answers about lifetime access, downgrades, anonymous billing, and free self-hosting."
      />
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
