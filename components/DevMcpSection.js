import { useState } from "react";
import Link from "next/link";
import { SITE } from "../lib/siteConfig";
import { trackDevMcpTab, trackOutboundConversion } from "../lib/analytics";

const TABS = [
  {
    id: "mcp",
    label: "MCP for AI Agents",
    description:
      "Connect Claude Code, Claude Desktop, Cursor, VS Code, Windsurf, or Codex in one command using a scoped agent token (la1.<id>.<key>)—never your main session key. 36 MCP tools with desktop biometric or native OS approvals, run_with_secrets output redaction, and a hash-chained local audit log.",
    code: `# 1. One-step setup for Claude Code, Cursor, Codex, VS Code, or Windsurf
$ liso mcp setup --client claude-code --create-token --write

# 2. Or create a scoped profile and mint a dedicated agent token
$ liso mcp profile add claude-dev --vault work --folder Staging --write
$ liso mcp token create --profile claude-dev --ttl 30d
la1.8f3a2c91.********************************

# 3. Verify approvers and tail the hash-chained local audit log
$ liso mcp doctor
$ liso mcp audit tail
2026-12-03T11:42:08Z  APPROVED  get_secret  vault=work  item="staging-db"
2026-12-03T11:44:19Z  DENIED    get_secret  vault=work  item="prod-stripe"`,
  },
  {
    id: "cli",
    label: "liso CLI",
    description:
      "Manage the exact same end-to-end encrypted vault from macOS, Linux, or Windows terminals. Inject secrets directly into child processes via liso run without writing plaintext .env files to disk.",
    code: `# Pair with an existing device by QR or sign in with your recovery phrase
$ liso login --qr

# Unlock and export a time-limited session key (12h max / 2h idle default)
$ export LISO_SESSION="$(liso unlock --raw)"

# Search items, read secrets, or inject env vars without .env files
$ liso list items --search cloudflare
$ liso get password "Cloudflare API"
$ liso run -- npm run deploy

# Immediately revoke every active session key and agent token on this machine
$ liso lock`,
  },
];

export default function DevMcpSection() {
  const [activeTab, setActiveTab] = useState("mcp");

  return (
    <section id="developers" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
      <div className="rounded-3xl bg-[#141414] text-[#F4F6F5] border border-white/10 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
                Built for developers and AI agents
              </h2>
              <p className="aeo-answer mt-4 text-sm sm:text-base text-[#A5B1AA] leading-relaxed">
                The Apache-2.0 <code className="font-mono text-[#02F297]">liso</code> CLI and 36-tool <code className="font-mono text-[#02F297]">liso mcp</code> server let scripts and AI coding assistants use vault secrets without ever seeing your master password, recovery phrase, or vault keys.
              </p>

              <ul className="mt-7 space-y-3.5 text-sm text-[#CFD8D3]">
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#02F297] shrink-0" />
                  <span><strong className="text-white font-medium">Scoped agent tokens:</strong> Cryptographically bound <code className="font-mono text-[#02F297]">la1</code> tokens lock each MCP profile to specific vaults, folders, tags, and permissions. Recovery phrases and master passwords are hard-blocked in every mode.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#02F297] shrink-0" />
                  <span><strong className="text-white font-medium">Human-in-the-loop approvals:</strong> Approve or deny requests in the Liso desktop app (biometric/password IPC) or a native OS dialog, with configurable <code className="font-mono text-[#02F297]">first-use</code>, <code className="font-mono text-[#02F297]">each</code>, or <code className="font-mono text-[#02F297]">writes</code> modes.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#02F297] shrink-0" />
                  <span><strong className="text-white font-medium">Zero-exposure execution &amp; local audit log:</strong> Run commands with <code className="font-mono text-[#02F297]">run_with_secrets</code> (automatic secret redaction) and inspect every call locally via <code className="font-mono text-[#02F297]">liso mcp audit tail</code>.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-5 text-sm">
              <Link
                href="/cli-mcp"
                className="text-[#02F297] font-medium hover:underline underline-offset-4"
              >
                Full CLI &amp; MCP guide
              </Link>
              <a
                href={SITE.cliDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackOutboundConversion({
                    store: "github",
                    placement: "dev_mcp_section",
                    linkUrl: SITE.cliDocsUrl,
                    cta: "cli_mcp_github",
                  })
                }
                className="text-[#A5B1AA] hover:text-white hover:underline underline-offset-4"
              >
                Source on GitHub
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 sm:p-10 bg-[#0E0E0E] flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
                <div className="inline-flex rounded-full bg-white/[0.06] p-1" role="tablist" aria-label="Developer tool mode">
                  {TABS.map((tab) => {
                    const selected = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        id={`dev-tab-${tab.id}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-controls={`dev-panel-${tab.id}`}
                        onClick={() => {
                          setActiveTab(tab.id);
                          trackDevMcpTab(tab.id);
                        }}
                        className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                          selected
                            ? "bg-[#02F297] text-[#0B1410]"
                            : "text-[#A5B1AA] hover:text-white"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
                <span className="text-xs font-mono text-[#7E8A83]">macOS · Linux · Windows</span>
              </div>

              {/* Render ALL tab panels in static HTML so non-JS crawlers & coding agents read both MCP and CLI commands */}
              {TABS.map((tab) => {
                const selected = tab.id === activeTab;
                return (
                  <div
                    key={tab.id}
                    id={`dev-panel-${tab.id}`}
                    role="tabpanel"
                    aria-labelledby={`dev-tab-${tab.id}`}
                    hidden={!selected}
                  >
                    <p className="mt-5 text-sm text-[#A5B1AA] leading-relaxed">
                      {tab.description}
                    </p>

                    <pre className="mt-5 rounded-2xl bg-[#141414] border border-white/10 p-5 overflow-x-auto text-xs sm:text-[13px] leading-6 font-mono text-[#D9FBE9]">
                      <code className="language-bash">{tab.code}</code>
                    </pre>
                  </div>
                );
              })}
            </div>

            <p className="mt-5 text-xs text-[#7E8A83]">
              Normal <code className="font-mono text-[#A5B1AA]">liso</code> commands refuse agent tokens (exit 8), and <code className="font-mono text-[#A5B1AA]">liso lock</code> revokes every active session key and agent token on the machine immediately.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
