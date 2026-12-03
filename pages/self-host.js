import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import PageBreadcrumb from "../components/PageBreadcrumb";
import FaqSection from "../components/FaqSection";
import { SITE } from "../lib/siteConfig";
import { LAST_UPDATED, SELFHOST_FAQS } from "../lib/seoData.mjs";
import { getGithubStats } from "../lib/githubStats";
import { trackOutboundConversion } from "../lib/analytics";

const ARCH_COMPONENTS = [
  {
    component: "Cloudflare Worker (Hono)",
    role: "HTTPS & WebSocket router, CORS allowlist, Workers Rate Limiting, and AGPL-3.0 PolicyHook (unrestricted default).",
    freeTier: "100,000 requests/day included on Workers Free",
  },
  {
    component: "AccountDO (Durable Object, 1 per account)",
    role: "Wrapped key slots, hybrid Ed25519 + ML-DSA-65 device registry, 5-minute sessions, invites inbox, and 1 hibernated WebSocket per device.",
    freeTier: "Hibernation = zero idle duration charges",
  },
  {
    component: "VaultDO (Durable Object, 1 per vault)",
    role: "SQLite ciphertext records, 20-version / 90-day revision history, memberships, key epochs, and atomic optimistic locking.",
    freeTier: "SQLite-backed DOs on Cloudflare Free",
  },
  {
    component: "PairingDO (Ephemeral Durable Object)",
    role: "120-second ephemeral X-Wing post-quantum QR device pairing channel with 3-attempt HMAC confirmation.",
    freeTier: "Ephemeral; self-cleaning TTL",
  },
  {
    component: "Cloudflare D1",
    role: "Global lookup indexes only (recovery_auth_pubkey → account_id, liso_id → account_id, vault list). Never on the hot sync path.",
    freeTier: "Up to 500 MB per database on Free",
  },
  {
    component: "Cloudflare R2 (Optional)",
    role: "Encrypted 64 KiB file chunks streamed in 8 MiB multipart parts through the Worker. Omit to run passwords/2FA without files.",
    freeTier: "10 GB/month free storage, $0 egress",
  },
];

const REG_MODES = [
  {
    mode: "owner (default)",
    behavior:
      "Deploy prints a one-time setup code. The first account registered with it becomes the server admin, who can mint invite codes via POST /v1/registration-invites.",
    recommendedFor: "Personal and family self-hosted servers.",
  },
  {
    mode: "invite",
    behavior: "Every existing member on the server can mint invite codes for new users.",
    recommendedFor: "Small trusted teams or friend groups.",
  },
  {
    mode: "open",
    behavior: "Anyone who knows your Worker URL can register an account without an invite code.",
    recommendedFor: "Public test instances only (not recommended for personal use).",
  },
];

const HOW_TO = {
  name: "How to self-host the Liso zero-knowledge sync server on Cloudflare Workers",
  description:
    "Deploy the open-source AGPL-3.0 Liso sync server to your own Cloudflare account in under 5 minutes with zero VPS maintenance.",
  totalTime: "PT5M",
  steps: [
    {
      name: "Clone Liso and install dependencies",
      text: "Ensure Node.js 24+ and pnpm 12 are installed, clone https://github.com/Liso-Vault/liso.git, and run pnpm install.",
      anchor: "deploy",
    },
    {
      name: "Authenticate Wrangler with your Cloudflare account",
      text: "Run pnpm --dir server/sync exec wrangler login to connect your free or paid Cloudflare account.",
      anchor: "deploy",
    },
    {
      name: "Run the automated selfhost/deploy.sh script",
      text: "Run selfhost/deploy.sh to provision the D1 database, apply SQL migrations, deploy the Worker + Durable Objects, and generate a one-time setup code and QR code.",
      anchor: "deploy",
    },
    {
      name: "Connect the Liso app, extension, or CLI",
      text: "Open Liso, choose Self-Hosted Server, scan the printed QR code (or enter your Worker URL and setup code), and create your admin account.",
      anchor: "deploy",
    },
  ],
};

export default function SelfHostPage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Self-Host Liso on Cloudflare Workers — Free Sync Server"
        description="Deploy the AGPL-3.0 Liso sync server on Cloudflare Workers Free with Durable Objects, D1, and optional R2 files. Every feature unlocked with zero paywalls."
        path="/self-host"
        markdownPath="/self-host.md"
        breadcrumbLabel="Self-Hosting"
        schemaType="TechArticle"
        ogType="article"
        faqs={SELFHOST_FAQS}
        howTo={HOW_TO}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Self-Hosting" markdownHref="/self-host.md" />

      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-12">
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            AGPL-3.0-only · Cloudflare Workers · Zero Paywalls
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            Self-Host Liso for Free on Cloudflare Workers
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            The Liso sync server (<code className="font-mono text-[#141414] dark:text-white">server/sync</code>) is a zero-knowledge, AGPL-3.0 Cloudflare Worker powered by Durable Objects, D1, and optional R2 storage. A personal or family server fits inside Cloudflare&apos;s free tier with no VPS to patch, no license keys, and every Liso feature unlocked free.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={SITE.selfHostUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackOutboundConversion({
                  store: "github",
                  placement: "self_host_hero",
                  linkUrl: SITE.selfHostUrl,
                  cta: "selfhost_github",
                })
              }
              className="liso-btn-primary"
            >
              Open selfhost/ on GitHub
            </a>
            <Link href="/pricing" className="liso-btn-secondary">
              Compare vs Liso Cloud
            </Link>
          </div>
        </header>

        {/* Step-by-step deploy */}
        <section id="deploy" className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Deploy in 4 commands (under 5 minutes)
          </h2>
          <p className="aeo-answer mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] max-w-3xl leading-relaxed">
            Prerequisites: Node.js 24+, pnpm 12, and a free Cloudflare account. Run <code className="font-mono">selfhost/deploy.sh</code> from the public repository to create D1, run migrations, deploy your Worker, and print your server URL, setup code, and scannable QR code.
          </p>

          <pre className="mt-6 rounded-2xl bg-[#141414] text-[#D9FBE9] border border-white/10 p-5 overflow-x-auto text-xs sm:text-[13px] leading-6 font-mono">
            <code className="language-bash">{`# 1. Clone the open-source Liso repository
git clone https://github.com/Liso-Vault/liso.git && cd liso
pnpm install

# 2. Authenticate Wrangler with your Cloudflare account
pnpm --dir server/sync exec wrangler login

# 3. Provision D1, apply migrations, deploy Worker, and print setup QR
selfhost/deploy.sh
# Optional flags: selfhost/deploy.sh --name my-liso --dry-run

# 4. Run locally for testing or development
cp server/sync/.dev.vars.example server/sync/.dev.vars
pnpm --dir server/sync migrate:local
pnpm --dir server/sync dev    # http://localhost:8787/v1/meta`}</code>
          </pre>
        </section>

        {/* Architecture & Cloudflare Free Tier fit */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Serverless architecture &amp; Cloudflare free-tier fit
          </h2>
          <p className="aeo-answer mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] max-w-3xl leading-relaxed">
            Unlike Docker-based password manager servers that require an always-on Linux VPS, reverse proxy, TLS certificate renewal, and database backups, Liso runs natively on Cloudflare&apos;s edge with per-account and per-vault SQLite Durable Objects.
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-56">Component</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">Role in zero-knowledge sync</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-60">Cloudflare tier fit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {ARCH_COMPONENTS.map((row) => (
                  <tr key={row.component}>
                    <td className="px-5 py-3.5 font-medium text-[#141414] dark:text-white align-top">{row.component}</td>
                    <td className="px-5 py-3.5 text-[#3E4843] dark:text-[#C5D1CA] align-top">{row.role}</td>
                    <td className="px-5 py-3.5 text-xs font-mono text-[#00A465] dark:text-[#02F297] align-top">{row.freeTier}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Registration lock-down */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            Locking down sign-ups with REGISTRATION_MODE
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] max-w-3xl leading-relaxed">
            A personal sync server should never accept arbitrary strangers. Configure <code className="font-mono">REGISTRATION_MODE</code> in <code className="font-mono">selfhost/wrangler.selfhost.jsonc</code>:
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-44">Mode</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">Who can register</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-60">Recommended for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {REG_MODES.map((row) => (
                  <tr key={row.mode}>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#00A465] dark:text-[#02F297]">{row.mode}</td>
                    <td className="px-5 py-3.5 text-[#3E4843] dark:text-[#C5D1CA]">{row.behavior}</td>
                    <td className="px-5 py-3.5 text-[#4B5751] dark:text-[#9FA8A3]">{row.recommendedFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <Link href="/guides/cloudflare-workers-password-manager" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Full Cloudflare Free-Tier Tutorial
            </Link>
            <Link href="/vs/vaultwarden" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Liso Self-Hosted vs Vaultwarden
            </Link>
            <Link href="/cryptography" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Inspect Zero-Knowledge Threat Model
            </Link>
            <Link href="/cli-mcp" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Point liso CLI &amp; MCP to Your Server
            </Link>
          </div>
        </section>
      </article>

      <FaqSection
        items={SELFHOST_FAQS}
        title="Self-hosting FAQ"
        subtitle="Answers about Cloudflare free limits, optional R2 file storage, registration security, and unlocked features."
      />
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
