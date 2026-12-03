import Link from "next/link";
import Layout from "../../components/Layout";
import SeoHead from "../../components/SeoHead";
import PageBreadcrumb from "../../components/PageBreadcrumb";
import { LAST_UPDATED } from "../../lib/seoData.mjs";
import { BLOG_POSTS } from "../../lib/blogPosts.mjs";
import { getGithubStats } from "../../lib/githubStats";

export default function BlogIndexPage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso Blog — Zero-Knowledge Security, Self-Hosting & MCP"
        description="Engineering deep dives, honest open-source password manager comparisons, zero-email cryptography, Cloudflare self-hosting, and AI agent MCP security."
        path="/blog"
        markdownPath="/blog.md"
        breadcrumbLabel="Blog"
        schemaType="Blog"
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Blog" markdownHref="/blog.md" />

      <section className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-16">
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            Engineering, Security &amp; AI Agent Workflows
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            Liso Engineering &amp; Privacy Blog
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Deep dives into Vault v2 cryptography, honest open-source password manager comparisons, serverless Cloudflare self-hosting, and safe human-approved MCP secrets workflows for AI coding agents.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-mono">
            <a
              href="/rss.xml"
              className="rounded-full px-3.5 py-1.5 border border-black/10 dark:border-white/10 text-[#4B5751] dark:text-[#B5C0BA] hover:border-[#00A465] dark:hover:border-[#02F297] hover:text-[#00A465] dark:hover:text-[#02F297] transition-colors"
            >
              RSS Feed (/rss.xml)
            </a>
            <Link
              href="/compare"
              className="rounded-full px-3.5 py-1.5 border border-black/10 dark:border-white/10 text-[#4B5751] dark:text-[#B5C0BA] hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors"
            >
              Compare Password Managers
            </Link>
            <Link
              href="/cli-mcp"
              className="rounded-full px-3.5 py-1.5 border border-black/10 dark:border-white/10 text-[#4B5751] dark:text-[#B5C0BA] hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors"
            >
              CLI &amp; MCP Docs
            </Link>
          </div>
        </header>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl p-6 sm:p-7 bg-white dark:bg-[#181818] border border-black/10 dark:border-white/10 flex flex-col justify-between gap-6 hover:border-[#00A465]/50 dark:hover:border-[#02F297]/40 transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-medium px-2.5 py-0.5 rounded-full bg-[#00A465]/12 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297]">
                    {post.category}
                  </span>
                  <span className="text-[#6B7670] dark:text-[#8E9993]">
                    <time dateTime={post.datePublished}>{post.datePublished}</time> · {post.readingTime}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-semibold tracking-tight text-[#141414] dark:text-white leading-snug">
                  <Link
                    href={post.path}
                    className="hover:text-[#00A465] dark:hover:text-[#02F297] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                  {post.summary}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-black/[0.08] dark:border-white/[0.08] text-xs font-medium">
                <Link
                  href={post.path}
                  className="text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
                >
                  Read article →
                </Link>
                <a
                  href={post.mdPath}
                  className="font-mono text-[#6B7670] dark:text-[#8E9993] hover:text-[#141414] dark:hover:text-white"
                >
                  .md
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
