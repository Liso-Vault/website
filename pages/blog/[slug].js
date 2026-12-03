import Link from "next/link";
import Layout from "../../components/Layout";
import SeoHead from "../../components/SeoHead";
import PageBreadcrumb from "../../components/PageBreadcrumb";
import FaqSection from "../../components/FaqSection";
import { SITE } from "../../lib/siteConfig";
import { BLOG_POSTS } from "../../lib/blogPosts.mjs";
import { getGithubStats } from "../../lib/githubStats";
import { trackOutboundConversion } from "../../lib/analytics";

export default function BlogPostPage({ post, otherPosts, githubStats }) {
  const parent = { name: "Blog", path: "/blog" };

  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title={post.title}
        description={post.description}
        path={post.path}
        markdownPath={post.mdPath}
        breadcrumbLabel={post.shortTitle}
        parentBreadcrumb={parent}
        schemaType="BlogPosting"
        ogType="article"
        faqs={post.faqs}
        datePublished={post.datePublished}
        dateModified={post.dateModified}
      />

      <PageBreadcrumb
        label={post.shortTitle}
        parent={parent}
        markdownHref={post.mdPath}
        updated={post.dateModified}
      />

      <article className="mx-auto max-w-4xl px-5 sm:px-8 pt-10 pb-12">
        <header>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="font-mono font-medium px-2.5 py-0.5 rounded-full bg-[#00A465]/12 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297]">
              {post.category}
            </span>
            <span className="text-[#6B7670] dark:text-[#8E9993]">
              By {post.author} · <time dateTime={post.datePublished}>{post.datePublished}</time> · {post.readingTime}
            </span>
          </div>

          <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.1]">
            {post.title}
          </h1>

          <div className="mt-6 rounded-2xl p-5 sm:p-6 bg-[#F4F6F5] dark:bg-[#181818] border border-black/10 dark:border-white/10">
            <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
              Key Takeaway
            </p>
            <p className="aeo-summary mt-2 text-sm sm:text-base text-[#2D3631] dark:text-[#CFD8D3] leading-relaxed">
              {post.summary}
            </p>
          </div>
        </header>

        {post.quickTable && (
          <section className="mt-10">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141414] dark:text-white">
              Quick Comparison Table (2026)
            </h2>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse min-w-[680px]">
                <thead>
                  <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                    {post.quickTable.headers.map((header) => (
                      <th key={header} className="px-4 py-3.5 font-semibold text-[#141414] dark:text-white">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                  {post.quickTable.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, idx) => (
                        <td
                          key={`${row[0]}-${idx}`}
                          className={`px-4 py-3.5 align-top ${
                            idx === 0
                              ? "font-semibold text-[#141414] dark:text-white"
                              : "text-[#4B5751] dark:text-[#A5B1AA]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        <div className="mt-10 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141414] dark:text-white">
                {section.heading}
              </h2>
              <div className="mt-3.5 space-y-4">
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="aeo-answer text-sm sm:text-base text-[#3E4843] dark:text-[#B5C0BA] leading-relaxed"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Related docs & CTA */}
        <section className="mt-14 pt-8 border-t border-black/10 dark:border-white/10">
          <h2 className="text-lg font-semibold text-[#141414] dark:text-white">
            Explore further
          </h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {post.relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="liso-btn-secondary !px-4 !py-2 !text-xs"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-[#141414] text-white border border-white/10 p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-lg">
              <h2 className="text-xl font-semibold tracking-tight">
                Try Liso 2 free in your browser or self-host on Cloudflare
              </h2>
              <p className="mt-2 text-sm text-[#A5B1AA]">
                No email address required. Start free with unlimited passwords and a 14-day Premium trial, or deploy your own AGPL-3.0 Worker free.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={SITE.webAppUrl}
                onClick={() =>
                  trackOutboundConversion({
                    store: "web_app",
                    placement: `blog_${post.slug}_cta`,
                    linkUrl: SITE.webAppUrl,
                    cta: "open_web_app",
                  })
                }
                className="liso-btn-primary"
              >
                Open Web App
              </a>
              <a
                href={SITE.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackOutboundConversion({
                    store: "github",
                    placement: `blog_${post.slug}_cta`,
                    linkUrl: SITE.repoUrl,
                    cta: "github_repo",
                  })
                }
                className="inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium border border-white/15 bg-white/[0.04] text-white hover:border-[#02F297] transition-colors"
              >
                View on GitHub
              </a>
            </div>
          </div>
        </section>

        {/* Other articles */}
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-[#141414] dark:text-white">
            More from the Liso Blog
          </h2>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={other.path}
                className="rounded-2xl p-4 bg-white dark:bg-[#181818] border border-black/10 dark:border-white/10 hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors"
              >
                <p className="text-[11px] font-mono text-[#00A465] dark:text-[#02F297]">
                  {other.category}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-[#141414] dark:text-white leading-snug">
                  {other.shortTitle}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </article>

      <FaqSection
        items={post.faqs}
        title="Article FAQ"
        subtitle="Direct answers to common questions raised in this post."
      />
    </Layout>
  );
}

export async function getStaticPaths() {
  return {
    paths: BLOG_POSTS.map((post) => ({ params: { slug: post.slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const post = BLOG_POSTS.find((entry) => entry.slug === params.slug);
  const otherPosts = BLOG_POSTS.filter((entry) => entry.slug !== params.slug).map(
    ({ slug, shortTitle, path, category }) => ({ slug, shortTitle, path, category }),
  );
  const githubStats = await getGithubStats();
  return { props: { post, otherPosts, githubStats } };
}
