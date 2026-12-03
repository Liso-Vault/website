import Link from "next/link";
import Layout from "../components/Layout";
import SeoHead from "../components/SeoHead";
import PageBreadcrumb from "../components/PageBreadcrumb";
import FaqSection from "../components/FaqSection";
import { SITE } from "../lib/siteConfig";
import {
  CLI_MCP_FAQS,
  LAST_UPDATED,
  MCP_APPROVAL_MODES,
  MCP_CLIENTS,
} from "../lib/seoData.mjs";
import { getGithubStats } from "../lib/githubStats";
import { trackCta, trackOutboundConversion } from "../lib/analytics";

const TOOL_GROUPS = [
  {
    group: "Status & sync",
    tools: "status, sync",
    purpose: "Check active session, profile scope, and pull or push encrypted vault deltas.",
  },
  {
    group: "Items, secrets & 2FA",
    tools: "list_items, get_item, get_secret, get_totp, list_templates, get_template, create_item, update_item, trash_item, restore_item, delete_item, move_item",
    purpose: "Inspect non-secret metadata first; request approval before reading secret fields or TOTP codes.",
  },
  {
    group: "Folders, vaults & members",
    tools: "list_folders, create_folder, rename_folder, delete_folder, list_vaults, list_members, invite_member, update_member_role, remove_member",
    purpose: "Organize scoped vaults and manage shared-vault roles when --write / --share are granted.",
  },
  {
    group: "Encrypted files",
    tools: "list_files, get_file, upload_file, rename_file, move_file, delete_file",
    purpose: "Confined strictly to the profile's --file-dir directory when --files is enabled.",
  },
  {
    group: "Zero-exposure command execution",
    tools: "run_with_secrets",
    purpose: "Inject liso:// references into child process env vars (argv, no shell) and redact every secret + base64/URL/JSON/hex form from stdout/stderr.",
  },
  {
    group: "Security, devices, generator & packs",
    tools: "list_devices, health_report, check_breach, generate_password, list_packs, check_pack",
    purpose: "Audit password hygiene, run k-anonymity HIBP checks, generate credentials, and validate declarative packs.",
  },
];

const HOW_TO = {
  name: "How to connect Claude Code, Cursor, or Codex to Liso via MCP",
  description:
    "Set up the liso CLI and approval-gated liso mcp server so AI coding agents can use scoped vault secrets without exposing your master password or recovery phrase.",
  totalTime: "PT5M",
  steps: [
    {
      name: "Install the liso CLI",
      text: "Download a signed release binary for macOS, Linux, or Windows from GitHub Releases (verified with Sigstore cosign and SHA256SUMS), or build from dart/cli with dart build cli.",
      anchor: "install",
    },
    {
      name: "Sign in and unlock your vault",
      text: "Run liso login --qr (or liso login with your 24-word recovery phrase), then unlock with export LISO_SESSION=\"$(liso unlock --raw)\".",
      anchor: "install",
    },
    {
      name: "Configure your MCP client in one command",
      text: "Run liso mcp setup --client claude-code --create-token --write (or cursor, claude-desktop, vscode, windsurf, codex) to create a scoped profile, mint a cryptographically bound la1 agent token, and merge the MCP entry with 0600 permissions.",
      anchor: "setup",
    },
    {
      name: "Link desktop biometric approvals and run doctor",
      text: "Optional: run liso mcp link-app to route approvals to the Liso desktop app's AI Agents screen over HMAC-signed local IPC, then verify everything with liso mcp doctor.",
      anchor: "approvals",
    },
  ],
};

export default function CliMcpPage({ githubStats }) {
  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Liso CLI & MCP Server — Scoped Secrets for AI Agents"
        description="Connect Claude Code, Cursor, VS Code, Windsurf, or Codex to your encrypted vault with liso mcp: 36 tools, scoped la1 tokens, biometric approvals, and audit log."
        path="/cli-mcp"
        markdownPath="/cli-mcp.md"
        breadcrumbLabel="CLI & MCP"
        schemaType="TechArticle"
        ogType="article"
        faqs={CLI_MCP_FAQS}
        howTo={HOW_TO}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="CLI & MCP" markdownHref="/cli-mcp.md" />

      <article className="mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-12">
        {/* Hero / AEO Definition Block */}
        <header className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            Apache-2.0 · macOS · Linux · Windows
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.08]">
            Liso CLI &amp; MCP Server for AI Agents
          </h1>
          <p className="aeo-summary mt-5 text-base sm:text-lg text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            <strong>liso mcp</strong> is a built-in Model Context Protocol server inside the open-source <code className="font-mono text-[#141414] dark:text-white">liso</code> CLI that gives AI coding agents (Claude Code, Cursor, VS Code, Windsurf, Codex) scoped, human-approved access to your end-to-end encrypted vault—with 36 tools, zero-exposure command execution, cryptographic hard blocks on master keys, and a hash-chained local audit log.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={SITE.cliDocsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackOutboundConversion({
                  store: "github",
                  placement: "cli_mcp_hero",
                  linkUrl: SITE.cliDocsUrl,
                  cta: "cli_mcp_github",
                })
              }
              className="liso-btn-primary"
            >
              Read CLI &amp; MCP Source on GitHub
            </a>
            <a
              href="/SKILL.md"
              onClick={() => trackCta("download_skill_md", "cli_mcp_hero", "web")}
              className="liso-btn-secondary"
            >
              Download /SKILL.md for AI Agents
            </a>
          </div>
        </header>

        {/* Quick facts strip */}
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-black/10 dark:border-white/10 py-6 text-sm">
          <div>
            <dt className="text-xs text-[#6B7670] dark:text-[#8E9993]">MCP Tools</dt>
            <dd className="mt-1 font-semibold text-[#141414] dark:text-white">36 tools (stdio &amp; 127.0.0.1 HTTP)</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6B7670] dark:text-[#8E9993]">Supported Clients</dt>
            <dd className="mt-1 font-semibold text-[#141414] dark:text-white">Claude, Cursor, VS Code, Windsurf, Codex</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6B7670] dark:text-[#8E9993]">Token Binding</dt>
            <dd className="mt-1 font-semibold text-[#141414] dark:text-white">Scoped la1.&lt;id&gt;.&lt;key&gt; (refused by CLI)</dd>
          </div>
          <div>
            <dt className="text-xs text-[#6B7670] dark:text-[#8E9993]">Hard Blocks</dt>
            <dd className="mt-1 font-semibold text-[#141414] dark:text-white">Never exposes phrase, password, or keys</dd>
          </div>
        </dl>

        {/* Step 1 & 2: Install and Quickstart */}
        <section id="install" className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            1. Install the liso CLI and sign in
          </h2>
          <p className="aeo-answer mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] max-w-3xl leading-relaxed">
            The native <code className="font-mono">liso</code> binary shares the exact <code className="font-mono">dart/liso_sdk</code> engine and libsodium cryptography as the Liso apps. Release archives include <code className="font-mono">SHA256SUMS</code>, Sigstore keyless bundles, macOS Apple notarization, and Windows Authenticode signatures.
          </p>

          <pre className="mt-6 rounded-2xl bg-[#141414] text-[#D9FBE9] border border-white/10 p-5 overflow-x-auto text-xs sm:text-[13px] leading-6 font-mono">
            <code className="language-bash">{`# macOS & Linux install script (verifies SHA-256 and optional Sigstore cosign)
curl -fsSLO https://raw.githubusercontent.com/Liso-Vault/liso/main/dart/cli/install/install.sh
bash install.sh --require-cosign

# Or build from source (requires Dart 3.14+ and a C toolchain)
cd dart/cli && dart build cli -o build/liso

# Pair with an unlocked device via QR (or use liso login with recovery phrase)
liso login --qr
export LISO_SESSION="$(liso unlock --raw)"

# Use in scripts without writing plaintext .env files
liso list items --search github
liso run -- gh repo list`}</code>
          </pre>
        </section>

        {/* Step 3: One-step MCP setup */}
        <section id="setup" className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            2. One-command MCP setup for 6 AI coding clients
          </h2>
          <p className="aeo-answer mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] max-w-3xl leading-relaxed">
            Run <code className="font-mono">liso mcp setup</code> to create a scoped profile, mint a dedicated <code className="font-mono">la1.&lt;id&gt;.&lt;key&gt;</code> agent token, back up your existing config, and merge the Liso MCP server cleanly with private file permissions (0600 on Unix / user-only ACL on Windows).
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">AI Client</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">Config Path</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">Setup Command</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {MCP_CLIENTS.map((client) => (
                  <tr key={client.id}>
                    <td className="px-5 py-3.5 font-medium text-[#141414] dark:text-white">{client.name}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#4B5751] dark:text-[#9FA8A3]">{client.configPath}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#00A465] dark:text-[#02F297]">{client.setupCmd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <pre className="mt-6 rounded-2xl bg-[#141414] text-[#D9FBE9] border border-white/10 p-5 overflow-x-auto text-xs sm:text-[13px] leading-6 font-mono">
            <code className="language-bash">{`# Create custom scoped profiles with least-privilege permissions
liso mcp profile add dev --folder Development --tag agent --write --ttl 8h
liso mcp profile add ops --vault Staging --write --exec --files --file-dir ~/agent-files

# Verify account, token validity, approver availability, and client configs
liso mcp doctor

# Inspect every approved, denied, or blocked call locally (hash-chained log)
liso mcp audit tail`}</code>
          </pre>
        </section>

        {/* Security & Approval architecture */}
        <section id="approvals" className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            3. Human-in-the-loop approvals and cryptographic isolation
          </h2>
          <p className="aeo-answer mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] max-w-3xl leading-relaxed">
            Every agent token is a separate XChaCha20-Poly1305 wrapped key whose authenticated <code className="font-mono">kid</code> hashes the token ID, expiry, and profile policy. Editing the profile on disk invalidates the token, normal CLI commands (<code className="font-mono">liso get</code>, <code className="font-mono">liso export</code>) refuse agent tokens with exit code 8, and <code className="font-mono">liso lock</code> revokes every agent token immediately.
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl p-6 bg-white dark:bg-[#1B1B1B] border border-black/10 dark:border-white/10">
              <p className="text-xs font-mono text-[#00A465] dark:text-[#02F297]">Approver Priority 1</p>
              <h3 className="mt-2 text-base font-semibold text-[#141414] dark:text-white">Liso Desktop App IPC</h3>
              <p className="mt-2 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                HMAC-SHA256 authenticated local IPC (0600 Unix socket on macOS/Linux; private endpoint + key-proof hello on Windows). Prompts biometric or password confirmation with Allow once, Allow for 15 min, or Deny.
              </p>
            </div>
            <div className="rounded-2xl p-6 bg-white dark:bg-[#1B1B1B] border border-black/10 dark:border-white/10">
              <p className="text-xs font-mono text-[#00A465] dark:text-[#02F297]">Approver Priority 2</p>
              <h3 className="mt-2 text-base font-semibold text-[#141414] dark:text-white">Native OS Dialog</h3>
              <p className="mt-2 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                Uses <code className="font-mono text-xs">osascript</code> on macOS, <code className="font-mono text-xs">zenity</code>/<code className="font-mono text-xs">kdialog</code> on Linux, and <code className="font-mono text-xs">MessageBoxTimeoutW</code> via FFI on Windows. Defaults to Deny after 60 seconds; untrusted text is never spliced into scripts.
              </p>
            </div>
            <div className="rounded-2xl p-6 bg-white dark:bg-[#1B1B1B] border border-black/10 dark:border-white/10">
              <p className="text-xs font-mono text-[#00A465] dark:text-[#02F297]">Approver Priority 3 (Opt-in)</p>
              <h3 className="mt-2 text-base font-semibold text-[#141414] dark:text-white">MCP Elicitation</h3>
              <p className="mt-2 text-sm text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
                Off by default (requires explicit <code className="font-mono text-xs">--elicitation</code> on the profile) so a compromised or headless MCP client cannot auto-approve its own requests. Fails closed when no approver is reachable.
              </p>
            </div>
          </div>

          <h3 className="mt-10 text-xl font-semibold text-[#141414] dark:text-white">Approval modes</h3>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-sm border-collapse min-w-[640px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-44">Mode</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">When it asks for approval</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {MCP_APPROVAL_MODES.map((row) => (
                  <tr key={row.mode}>
                    <td className="px-5 py-3.5 font-mono text-xs font-semibold text-[#00A465] dark:text-[#02F297]">{row.mode}</td>
                    <td className="px-5 py-3.5 text-[#3E4843] dark:text-[#C5D1CA]">{row.asksFor}</td>
                    <td className="px-5 py-3.5 text-[#4B5751] dark:text-[#9FA8A3]">{row.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 36 MCP Tools table */}
        <section className="mt-16">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
            4. Complete 36-tool MCP surface
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] max-w-3xl leading-relaxed">
            Every tool respects vault, folder, and tag scopes. Items outside scope are reported identically to non-existent items so an agent cannot probe for titles in restricted vaults.
          </p>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
            <table className="w-full text-left text-sm border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white w-52">Category</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">Tools</th>
                  <th className="px-5 py-3.5 font-semibold text-[#141414] dark:text-white">Security behavior</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
                {TOOL_GROUPS.map((row) => (
                  <tr key={row.group}>
                    <td className="px-5 py-3.5 font-medium text-[#141414] dark:text-white align-top">{row.group}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#00A465] dark:text-[#02F297] align-top">{row.tools}</td>
                    <td className="px-5 py-3.5 text-[#4B5751] dark:text-[#A5B1AA] align-top">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap gap-4 text-sm">
            <Link href="/guides/claude-code-mcp-secrets" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Guide: Claude Code MCP Secrets
            </Link>
            <Link href="/guides/cursor-mcp-secrets" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Guide: Cursor MCP Secrets
            </Link>
            <Link href="/cryptography" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Read Vault v2 Cryptography
            </Link>
            <Link href="/self-host" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Self-Host Sync Server
            </Link>
            <Link href="/compare" className="liso-btn-secondary !px-5 !py-2.5 !text-xs">
              Compare vs Bitwarden &amp; 1Password
            </Link>
          </div>
        </section>
      </article>

      <FaqSection
        items={CLI_MCP_FAQS}
        title="CLI & MCP FAQ"
        subtitle="Common questions about liso mcp tools, run_with_secrets redaction, hard blocks, and Streamable HTTP."
      />
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
