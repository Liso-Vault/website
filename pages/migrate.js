import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import PageBreadcrumb from "../components/PageBreadcrumb";
import FaqSection from "../components/FaqSection";
import { SITE } from "../lib/siteConfig";
import { IMPORTERS_LIST, LAST_UPDATED, MIGRATE_FAQS } from "../lib/seoData.mjs";
import { getGithubStats } from "../lib/githubStats";
import { trackOutboundConversion } from "../lib/analytics";

const HOW_TO = {
  name: "How to import passwords from another password manager into Liso 2",
  description:
    "Export your existing credentials from Bitwarden, 1Password, LastPass, KeePass, Apple Passwords, Chrome, Firefox, Dashlane, NordPass, or Proton Pass and import them locally on-device into Liso 2.",
  totalTime: "PT3M",
  steps: [
    {
      name: "Export from your current password manager",
      text: "Export your vault in its recommended format (Bitwarden JSON, 1Password 1PUX, KeePass XML, Proton Pass JSON/ZIP, or CSV for Chrome, Firefox, Apple Passwords, LastPass, Dashlane, or NordPass).",
      anchor: "steps",
    },
    {
      name: "Open Settings → Import Items in Liso 2",
      text: "Open Liso on Web, Desktop, Mobile, or run 'liso import' in the CLI and select your exported file. Liso auto-detects the format locally on your device.",
      anchor: "steps",
    },
    {
      name: "Review the pre-import preview",
      text: "Verify item counts, folders, templates, and TOTP codes in the preview screen before anything is written to your vault, then commit atomically.",
      anchor: "steps",
    },
    {
      name: "Securely delete the temporary export file",
      text: "Once your imported items are verified and synced, permanently delete the unencrypted export file from your device and trash.",
      anchor: "steps",
    },
  ],
};

export default function MigratePage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Migrate to Liso — Import from Bitwarden, 1Password & v1"
        description="Import passwords locally from Bitwarden, 1Password, LastPass, KeePass, Chrome, Apple Passwords, Proton Pass, or Liso v1 with preview and zero lock-in exports."
        path="/migrate"
        markdownPath="/migrate.md"
        breadcrumbLabel="Migration Guide"
        schemaType="TechArticle"
        ogType="article"
        faqs={MIGRATE_FAQS}
        howTo={HOW_TO}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Migration Guide" markdownHref="/migrate.md" />

      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-12">
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            12+ Supported Importers · Zero Lock-In Exports
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            Migrate to Liso 2 in Minutes
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Liso 2 includes declarative, on-device importers for <strong>Bitwarden, 1Password, LastPass, KeePass, Apple Passwords, Chrome, Edge, Brave, Firefox, Dashlane, NordPass, Proton Pass, generic CSV/JSON, and Liso v1</strong>. Imports run strictly on your device with automatic format detection and a full preview before writing a single record—and you can export anytime in encrypted <code className="font-mono">.liso</code>, JSON, or CSV formats.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackOutboundConversion({
                  store: "web_app",
                  placement: "migrate_hero",
                  linkUrl: SITE.webAppUrl,
                  cta: "open_web_app_import",
                })
              }
              className="liso-btn-primary"
            >
              Open Web App to Import
            </a>
            <Link href="/compare" className="liso-btn-secondary">
              Compare Password Managers
            </Link>
          </div>
        </header>

        {/* Step-by-step */}
        <section id="steps" className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            How to import from another password manager
          </h2>
          <ol className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            {HOW_TO.steps.map((step, idx) => (
              <li
                key={step.name}
                className="rounded-2xl p-6 bg-white dark:bg-[#1B1B1B] border border-black/10 dark:border-white/10"
              >
                <span className="text-xs font-mono font-semibold text-[#00A465] dark:text-[#02F297]">
                  Step {idx + 1}
                </span>
                <h3 className="mt-1.5 text-base font-semibold text-[#141414] dark:text-white">
                  {step.name}
                </h3>
                <p className="aeo-answer mt-2 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* Supported importers table */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Supported import formats
          </h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-52">Source</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-64">Accepted formats</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">What migrates</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {IMPORTERS_LIST.map((item) => (
                  <tr key={item.name}>
                    <td className="px-5 py-3.5 font-medium text-[#141414] dark:text-white align-top">{item.name}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#00A465] dark:text-[#02F297] align-top">{item.formats}</td>
                    <td className="px-5 py-3.5 text-[#4B5751] dark:text-[#A5B1AA] align-top">{item.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Liso v1 -> Liso 2 dedicated section */}
        <section id="liso-v1" className="mt-16 rounded-3xl p-7 sm:p-10 border border-black/10 dark:border-white/10 bg-white dark:bg-[#181818]">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Upgrading from Liso v1 (1.x) to Liso 2
          </h2>
          <p className="aeo-answer mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed max-w-3xl">
            Liso 2 is a ground-up cryptographic rewrite (<code className="font-mono">dart/liso_legacy_v1</code> is read-only and quarantined). Your original v1 <code className="font-mono">.hive</code> files are always copied before reading so a wrong key can never damage original data.
          </p>

          <ul className="mt-5 space-y-2.5 text-sm text-[#3E4843] dark:text-[#C5D1CA] list-disc pl-5 marker:text-[#00A465] dark:marker:text-[#02F297]">
            <li><strong>Fresh v2 recovery phrase:</strong> Every migrating user receives a brand-new BIP-39 v2 recovery phrase and master password.</li>
            <li><strong>Legacy wallet preserved safely:</strong> Your v1 seed phrase, Ethereum private key, and address are kept inside a protected item named <strong>Liso v1 wallet (legacy)</strong> with a reminder to move any remaining crypto funds.</li>
            <li><strong>All 25 v1 categories &amp; 24 field types mapped:</strong> Groups become Folders, Categories map to <code className="font-mono">packs/core-vault</code> templates, and rich text Quill Delta notes convert to Markdown while retaining the original Delta payload.</li>
            <li><strong>v1 Pro &amp; Lifetime carry-over:</strong> Active App Store and Google Play subscriptions transfer automatically via Restore Purchases; v1 Lifetime Pro accounts carry over to Liso Cloud Lifetime (1 GiB file storage cap).</li>
          </ul>
        </section>
      </article>

      <FaqSection
        items={MIGRATE_FAQS}
        title="Migration & export FAQ"
        subtitle="Answers about safe on-device imports, Liso v1 upgrades, and zero-lock-in vault exports."
      />
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
