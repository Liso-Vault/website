import fs from "fs";
import path from "path";
import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import { renderMarkdown } from "../lib/markdown";
import { getGithubStats } from "../lib/githubStats";

export default function PrivacyPage({ markdown, githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso Privacy Policy — Zero Tracking & Cloud Metadata"
        description="Liso Privacy Policy: client-side zero-knowledge encryption, zero ads or analytics SDKs, no email sign-in, and transparent Liso Cloud sync metadata disclosure."
        path="/privacy"
        markdownPath="/privacy.md"
        breadcrumbLabel="Privacy Policy"
        dateModified="2026-12-02"
      />
      <article className="mx-auto max-w-3xl px-5 sm:px-8 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-between gap-4 text-xs text-[#6B7670] dark:text-[#8E9993]">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[#141414] dark:text-white font-medium">Privacy Policy</li>
          </ol>
          <div className="flex items-center gap-3">
            <time dateTime="2026-12-02">Updated 2026-12-02</time>
            <a href="/privacy.md" className="font-mono hover:text-[#00A465] dark:hover:text-[#02F297]">.md</a>
          </div>
        </nav>

        <div
          role="note"
          className="mb-8 rounded-2xl p-4 sm:p-5 border border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-200 text-sm leading-relaxed"
        >
          <p className="font-semibold">Draft — pending final legal review</p>
          <p className="mt-1 text-xs sm:text-sm opacity-90">
            This policy reflects Liso 2&apos;s actual data flows, but items marked{" "}
            <code className="font-mono">[TBD]</code> or{" "}
            <code className="font-mono">[UNVERIFIED]</code> are still awaiting final legal entity details and counsel sign-off before general launch.
          </p>
        </div>
        <div className="aeo-summary">{renderMarkdown(markdown)}</div>
      </article>
    </Layout>
  );
}

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), "content", "legal", "privacy.md");
  const markdown = fs.readFileSync(filePath, "utf8");
  const githubStats = await getGithubStats();
  return { props: { markdown, githubStats } };
}
