import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import { getGithubStats } from "../lib/githubStats";

export default function NotFoundPage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Page Not Found — Liso"
        description="The page you requested on lisovault.com could not be found."
        path="/404"
        noindex
      />
      <section className="mx-auto max-w-2xl px-5 sm:px-8 py-28 text-center">
        <p className="text-sm font-mono text-[#00A465] dark:text-[#02F297]">404</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-white">
          This page doesn&apos;t exist.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA]">
          The link may have moved when we launched Liso 2. Explore our guides below, head back to the home page, or open the web app.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="liso-btn-primary">
            Back to Home
          </Link>
          <a href="https://app.lisovault.com" className="liso-btn-secondary">
            Open Web App
          </a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-5 text-sm text-[#00A465] dark:text-[#02F297]">
          <Link href="/pricing" className="hover:underline underline-offset-4">Pricing</Link>
          <Link href="/cli-mcp" className="hover:underline underline-offset-4">CLI &amp; MCP</Link>
          <Link href="/self-host" className="hover:underline underline-offset-4">Self-Hosting</Link>
          <Link href="/cryptography" className="hover:underline underline-offset-4">Cryptography</Link>
          <Link href="/compare" className="hover:underline underline-offset-4">Compare</Link>
          <Link href="/support" className="hover:underline underline-offset-4">Support</Link>
        </div>
      </section>
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
