import fs from "fs";
import path from "path";
import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import { renderMarkdown } from "../lib/markdown";
import { SITE } from "../lib/siteConfig";
import { LAST_UPDATED } from "../lib/seoData.mjs";
import { getGithubStats } from "../lib/githubStats";

export default function SecurityPage({ markdown, githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso Security Policy & Vulnerability Disclosure"
        description="Report security vulnerabilities in Liso privately with safe harbor and a 3-business-day response SLA. Includes RFC 9116 security.txt and Vault v2 spec links."
        path="/security"
        markdownPath="/security.md"
        breadcrumbLabel="Security Policy"
        dateModified={LAST_UPDATED}
      />
      <article className="mx-auto max-w-3xl px-5 sm:px-8 py-14 sm:py-20">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center justify-between gap-4 text-xs text-[#6B7670] dark:text-[#8E9993]">
          <ol className="flex items-center gap-2">
            <li><Link href="/" className="hover:text-[#00A465] dark:hover:text-[#02F297]">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li className="text-[#141414] dark:text-white font-medium">Security Policy</li>
          </ol>
          <div className="flex items-center gap-3">
            <time dateTime={LAST_UPDATED}>Updated {LAST_UPDATED}</time>
            <a href="/security.md" className="font-mono hover:text-[#00A465] dark:hover:text-[#02F297]">.md</a>
          </div>
        </nav>

        <div className="mb-8 rounded-2xl p-5 bg-white dark:bg-[#1B1B1B] border border-black/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-medium text-[#141414] dark:text-white">Security references</p>
            <p className="text-xs text-[#6B7670] dark:text-[#8E9993] mt-0.5">
              RFC 9116 security.txt, Vault v2 architecture guide, and byte-level cryptography specification.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-medium">
            <Link
              href="/cryptography"
              className="text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
            >
              Cryptography Architecture
            </Link>
            <a
              href="/.well-known/security.txt"
              className="text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
            >
              /.well-known/security.txt
            </a>
            <a
              href={SITE.specUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
            >
              Vault v2 Crypto Spec
            </a>
          </div>
        </div>
        <div className="aeo-summary">{renderMarkdown(markdown)}</div>
      </article>
    </Layout>
  );
}

export async function getStaticProps() {
  const filePath = path.join(process.cwd(), "content", "legal", "security.md");
  const markdown = fs.readFileSync(filePath, "utf8");
  const githubStats = await getGithubStats();
  return { props: { markdown, githubStats } };
}
