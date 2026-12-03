import fs from "fs";
import path from "path";
import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import { renderMarkdown } from "../lib/markdown";
import { getGithubStats } from "../lib/githubStats";

export default function TermsPage({ markdown, githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso Terms of Service — Open Source & Liso Cloud"
        description="Liso Terms of Service covering the AGPL-3.0 apps, browser extension, and sync server, Apache-2.0 CLI and SDKs, free self-hosting, and Liso Cloud."
        path="/terms"
        markdownPath="/terms.md"
        breadcrumbLabel="Terms of Service"
        dateModified="2026-12-02"
      />
      <article className="mx-auto max-w-3xl px-5 sm:px-8 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-between gap-4 text-xs text-[#6B7670] dark:text-[#8E9993]">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[#141414] dark:text-white font-medium">Terms of Service</li>
          </ol>
          <div className="flex items-center gap-3">
            <time dateTime="2026-12-02">Updated 2026-12-02</time>
            <a href="/terms.md" className="font-mono hover:text-[#00A465] dark:hover:text-[#02F297]">.md</a>
          </div>
        </nav>

        <div
          role="note"
          className="mb-8 rounded-2xl p-4 sm:p-5 border border-amber-500/35 bg-amber-500/10 text-amber-900 dark:text-amber-200 text-sm leading-relaxed"
        >
          <p className="font-semibold">Draft — pending final legal review</p>
          <p className="mt-1 text-xs sm:text-sm opacity-90">
            These terms are a working pre-launch draft. Placeholders marked{" "}
            <code className="font-mono">[TBD]</code> or{" "}
            <code className="font-mono">[counsel: ...]</code> remain visible until legal entity, pricing, and governing-law details are finalized.
          </p>
        </div>
        <div className="aeo-summary">{renderMarkdown(markdown)}</div>
      </article>
    </Layout>
  );
}

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), "content", "legal", "terms.md");
  const markdown = fs.readFileSync(filePath, "utf8");
  const githubStats = await getGithubStats();
  return { props: { markdown, githubStats } };
}
