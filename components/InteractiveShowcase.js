import { useEffect, useMemo, useState } from "react";
import { trackTourScene } from "../lib/analytics";

const SCENES = [
  {
    id: "vault",
    title: "Vault & 2FA",
    summary: "Search items, copy live 2FA codes with auto-clear, and unlock protected entries.",
  },
  {
    id: "zk",
    title: "Zero-Knowledge Inspector",
    summary: "Edit a secret on your device and watch the exact Vault v2 ciphertext sent to sync.",
  },
  {
    id: "mcp",
    title: "AI Agent MCP Approval",
    summary: "Approve or deny a scoped agent secret request with a live local audit trail.",
  },
  {
    id: "sharing",
    title: "Shared Vault Safety Numbers",
    summary: "Verify member keys out-of-band and see how Liso reacts if a key ever changes.",
  },
];

const DEMO_ITEMS = [
  {
    id: "cloudflare",
    name: "Cloudflare",
    category: "Login",
    folder: "Infrastructure",
    username: "ops@lisovault.com",
    website: "dash.cloudflare.com",
    password: "v9!kQ4#mL2@xR8$pN6",
    has2fa: true,
    totpSeed: 482913,
    protectedItem: false,
    modified: "Modified 5 minutes ago",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Login",
    folder: "Infrastructure",
    username: "nemory-dev",
    website: "github.com",
    password: "T4#wP9!zB2&mK7@cH5",
    has2fa: true,
    totpSeed: 731604,
    protectedItem: false,
    modified: "Modified yesterday",
  },
  {
    id: "stripe",
    name: "Stripe Production",
    category: "Login",
    folder: "Finance",
    username: "billing@lisovault.com",
    website: "dashboard.stripe.com",
    password: "X8$nR3!qV6#jM2%wD9",
    has2fa: true,
    totpSeed: 195482,
    protectedItem: true,
    modified: "Modified 2 days ago",
  },
  {
    id: "passport",
    name: "Passport Scan.pdf",
    category: "Encrypted File",
    folder: "Personal",
    username: "2.4 MB · 39 encrypted chunks (64 KiB)",
    website: "Previewed locally in RAM — never uploaded plaintext",
    password: null,
    has2fa: false,
    protectedItem: true,
    modified: "Modified Nov 28",
  },
];

const B64URL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_";

function avalancheBytes(input, length) {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  let out = "";
  for (let i = 0; i < length; i++) {
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ i, 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 13), 3266489909) ^ Math.imul(h1 ^ (i * 31), 2246822507);
    const val = (h1 ^ h2) >>> 0;
    out += B64URL[val % 64];
  }
  return out;
}

function VaultScene() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("cloudflare");
  const [showPassword, setShowPassword] = useState(false);
  const [unlockedProtected, setUnlockedProtected] = useState({});
  const [toast, setToast] = useState("");
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEMO_ITEMS;
    return DEMO_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.folder.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q)
    );
  }, [query]);

  const selected = DEMO_ITEMS.find((i) => i.id === selectedId) || DEMO_ITEMS[0];
  const secondsLeft = 30 - (tick % 30);
  const epoch = Math.floor(tick / 30);
  const totpRaw = String(((selected.totpSeed || 123456) + epoch * 7919) % 1000000).padStart(6, "0");
  const totpFormatted = `${totpRaw.slice(0, 3)} ${totpRaw.slice(3)}`;
  const isLocked = selected.protectedItem && !unlockedProtected[selected.id];

  const triggerCopy = (label) => {
    setToast(`${label} copied — clipboard clears in 30s`);
    setTimeout(() => setToast(""), 2600);
  };

  const selectItem = (id) => {
    setSelectedId(id);
    setShowPassword(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
      {/* Sidebar + List */}
      <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 p-4 sm:p-5 bg-[#F4F6F5] dark:bg-[#111111]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2 text-xs font-medium text-[#141414] dark:text-white">
            <span className="h-2 w-2 rounded-full bg-[#00A465] dark:bg-[#02F297]" />
            <span>Personal Vault</span>
          </div>
          <span className="text-[11px] font-mono text-[#6B7670] dark:text-[#7D8782]">⌘K</span>
        </div>

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search items or folders..."
          aria-label="Search demo vault items"
          className="w-full rounded-xl px-3.5 py-2 text-xs sm:text-sm bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[#141414] dark:text-white placeholder:text-[#7D8782] focus:outline-none focus:border-[#00A465] dark:focus:border-[#02F297]"
        />

        <div className="mt-3 space-y-1.5">
          {filtered.map((item) => {
            const active = item.id === selected.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectItem(item.id)}
                className={`w-full text-left rounded-xl px-3.5 py-2.5 transition-colors flex items-center justify-between gap-3 ${
                  active
                    ? "bg-[#00A465]/12 dark:bg-[#02F297]/15 border border-[#00A465]/35 dark:border-[#02F297]/30"
                    : "hover:bg-black/[0.04] dark:hover:bg-white/[0.04] border border-transparent"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-[#141414] dark:text-white truncate">
                      {item.name}
                    </span>
                    {item.protectedItem && (
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-black/[0.07] dark:bg-white/10 text-[#4B5751] dark:text-[#B5C0BA]">
                        Protected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#6B7670] dark:text-[#8E9993] truncate mt-0.5">
                    {item.folder} · {item.category}
                  </p>
                </div>
                {item.has2fa && (
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#00A465]/15 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297] shrink-0">
                    2FA
                  </span>
                )}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <p className="text-xs text-[#6B7670] dark:text-[#8E9993] py-6 text-center">
              No items match &ldquo;{query}&rdquo;
            </p>
          )}
        </div>
      </div>

      {/* Detail Pane */}
      <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between bg-white dark:bg-[#171717]">
        {isLocked ? (
          <div className="my-auto py-8 text-center max-w-sm mx-auto">
            <div className="mx-auto h-11 w-11 rounded-2xl bg-[#00A465]/12 dark:bg-[#02F297]/15 flex items-center justify-center text-[#00A465] dark:text-[#02F297] mb-4">
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
            </div>
            <h3 className="text-base font-semibold text-[#141414] dark:text-white">
              {selected.name} is protected
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#4B5751] dark:text-[#9FA8A3]">
              Protected items require fresh authentication every time they are opened, and hide again as soon as you leave or lock.
            </p>
            <button
              type="button"
              onClick={() => setUnlockedProtected((prev) => ({ ...prev, [selected.id]: true }))}
              className="mt-5 liso-btn-primary !py-2 !px-5 !text-xs"
            >
              Simulate Biometric Unlock
            </button>
          </div>
        ) : (
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-black/10 dark:border-white/10">
              <div>
                <h3 className="text-lg font-semibold text-[#141414] dark:text-white">{selected.name}</h3>
                <p className="text-xs text-[#6B7670] dark:text-[#8E9993] mt-0.5">
                  {selected.folder} · {selected.modified}
                </p>
              </div>
              {selected.protectedItem && (
                <button
                  type="button"
                  onClick={() => setUnlockedProtected((prev) => ({ ...prev, [selected.id]: false }))}
                  className="text-xs font-medium text-[#4B5751] dark:text-[#9FA8A3] hover:text-[#141414] dark:hover:text-white underline underline-offset-4"
                >
                  Re-lock item
                </button>
              )}
            </div>

            <div className="mt-5 space-y-4">
              <div className="rounded-xl p-3.5 bg-[#F7F8F7] dark:bg-[#121212] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] text-[#6B7670] dark:text-[#7D8782]">
                    {selected.password ? "Username" : "File details"}
                  </p>
                  <p className="text-sm font-medium text-[#141414] dark:text-white truncate mt-0.5">
                    {selected.username}
                  </p>
                </div>
                {selected.password && (
                  <button
                    type="button"
                    onClick={() => triggerCopy("Username")}
                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-black/[0.06] dark:bg-white/[0.08] text-[#141414] dark:text-white hover:bg-[#00A465]/20 dark:hover:bg-[#02F297]/20 transition-colors shrink-0"
                  >
                    Copy
                  </button>
                )}
              </div>

              {selected.password && (
                <div className="rounded-xl p-3.5 bg-[#F7F8F7] dark:bg-[#121212] border border-black/[0.06] dark:border-white/[0.08] flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#6B7670] dark:text-[#7D8782]">Password</p>
                    <p className="text-sm font-mono text-[#141414] dark:text-white truncate mt-0.5">
                      {showPassword ? selected.password : "••••••••••••••••••"}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-black/10 dark:border-white/10 text-[#4B5751] dark:text-[#B5C0BA] hover:text-[#141414] dark:hover:text-white"
                    >
                      {showPassword ? "Hide" : "Reveal"}
                    </button>
                    <button
                      type="button"
                      onClick={() => triggerCopy("Password")}
                      className="text-xs font-medium px-3 py-1.5 rounded-lg bg-black/[0.06] dark:bg-white/[0.08] text-[#141414] dark:text-white hover:bg-[#00A465]/20 dark:hover:bg-[#02F297]/20 transition-colors"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              )}

              {selected.has2fa && (
                <div className="rounded-xl p-3.5 bg-[#00A465]/[0.08] dark:bg-[#02F297]/[0.08] border border-[#00A465]/25 dark:border-[#02F297]/25 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-9 w-9 flex items-center justify-center shrink-0">
                      <svg className="h-9 w-9 -rotate-90" viewBox="0 0 36 36" aria-hidden="true">
                        <circle cx="18" cy="18" r="15" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-black/10 dark:text-white/10" />
                        <circle
                          cx="18"
                          cy="18"
                          r="15"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeDasharray="94.2"
                          strokeDashoffset={94.2 * (1 - secondsLeft / 30)}
                          className="text-[#00A465] dark:text-[#02F297] transition-all duration-500"
                        />
                      </svg>
                      <span className="absolute text-[10px] font-mono text-[#141414] dark:text-white">{secondsLeft}</span>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#4B5751] dark:text-[#9FA8A3]">Live 2FA Code (TOTP)</p>
                      <p className="text-lg font-mono font-semibold tracking-wider text-[#141414] dark:text-white">
                        {totpFormatted}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerCopy("2FA code")}
                    className="liso-btn-primary !py-1.5 !px-4 !text-xs"
                  >
                    Copy Code
                  </button>
                </div>
              )}

              <div className="rounded-xl p-3.5 bg-[#F7F8F7] dark:bg-[#121212] border border-black/[0.06] dark:border-white/[0.08]">
                <p className="text-[11px] text-[#6B7670] dark:text-[#7D8782]">
                  {selected.password ? "Website (autofill domain)" : "On-device preview"}
                </p>
                <p className="text-xs sm:text-sm text-[#4B5751] dark:text-[#B5C0BA] mt-0.5">
                  {selected.website}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 pt-3 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-xs min-h-[28px]" aria-live="polite">
          <span className="text-[#6B7670] dark:text-[#7D8782]">Interactive preview — sample data only</span>
          {toast && (
            <span className="font-medium text-[#00A465] dark:text-[#02F297]">{toast}</span>
          )}
        </div>
      </div>
    </div>
  );
}

function ZkInspectorScene() {
  const [title, setTitle] = useState("Cloudflare");
  const [username, setUsername] = useState("ops@lisovault.com");
  const [password, setPassword] = useState("v9!kQ4#mL2@xR8");

  const payload = JSON.stringify({ title, username, password });
  const nonce = avalancheBytes(`nonce:${payload}`, 32);
  const ciphertext = avalancheBytes(`ct:${payload}`, 88);
  const tag = avalancheBytes(`tag:${payload}`, 22);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
      <div className="lg:col-span-5 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#111111]">
        <h3 className="text-sm font-semibold text-[#141414] dark:text-white">
          1. On your device (plaintext)
        </h3>
        <p className="mt-1 text-xs text-[#6B7670] dark:text-[#8E9993]">
          Type anything below. Notice even the item title is encrypted before leaving your device.
        </p>

        <div className="mt-5 space-y-3.5">
          <label className="block">
            <span className="text-xs font-medium text-[#4B5751] dark:text-[#A5B1AA]">Item title</span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full rounded-xl px-3.5 py-2 text-sm bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[#141414] dark:text-white focus:outline-none focus:border-[#00A465] dark:focus:border-[#02F297]"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-[#4B5751] dark:text-[#A5B1AA]">Username</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-1 w-full rounded-xl px-3.5 py-2 text-sm bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[#141414] dark:text-white focus:outline-none focus:border-[#00A465] dark:focus:border-[#02F297]"
            />
          </label>
          <label className="block">
            <span className="text-xs font-medium text-[#4B5751] dark:text-[#A5B1AA]">Password</span>
            <input
              type="text"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-xl px-3.5 py-2 text-sm font-mono bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-[#141414] dark:text-white focus:outline-none focus:border-[#00A465] dark:focus:border-[#02F297]"
            />
          </label>
        </div>
      </div>

      <div className="lg:col-span-7 p-5 sm:p-7 bg-white dark:bg-[#171717] flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#141414] dark:text-white">
              2. Sent to sync server (Vault v2 record)
            </h3>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#00A465]/12 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297]">
              XChaCha20-Poly1305-IETF
            </span>
          </div>
          <p className="mt-1 text-xs text-[#6B7670] dark:text-[#8E9993]">
            Bound with canonical AAD so a record cannot be swapped across vaults, IDs, or revisions.
          </p>

          <pre className="mt-4 rounded-2xl bg-[#141414] text-[#D9FBE9] border border-black/10 dark:border-white/10 p-4 sm:p-5 text-xs leading-6 font-mono overflow-x-auto">
{`{
  "vault_id": "0194e1a2-8c4f-7b10-9a21-6c8e4d2f019a",
  "record_id": "0194e1b9-3a11-7d42-8f03-9b7a2c1e5504",
  "record_type": "item",
  "key_epoch": 1,
  "rev": 4,
  "aad": "T('liso/v2/record', vault_id, record_id, 'item', 1, 4)",
  "nonce_24b": "${nonce}",
  "ciphertext": "${ciphertext.slice(0, 44)}
                 ${ciphertext.slice(44)}",
  "poly1305_tag_16b": "${tag}"
}`}
          </pre>
        </div>

        <p className="mt-4 text-xs text-[#6B7670] dark:text-[#8E9993]">
          Illustration of the Vault v2 wire format: changing a single character completely alters the ciphertext and authentication tag.
        </p>
      </div>
    </div>
  );
}

function McpApprovalScene() {
  const [status, setStatus] = useState("pending");
  const [logs, setLogs] = useState([
    { time: "11:41:02", action: "BLOCKED (out of scope)", item: "prod-stripe", detail: "vault=finance" },
  ]);

  const handleDecision = (decision) => {
    setStatus(decision);
    const now = new Date().toTimeString().slice(0, 8);
    setLogs((prev) => [
      {
        time: now,
        action: decision === "approved" ? "APPROVED" : "DENIED",
        item: "staging-db",
        detail: "vault=work · profile=claude-dev",
      },
      ...prev.slice(0, 3),
    ]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
      <div className="lg:col-span-6 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#111111] flex flex-col justify-between">
        <div>
          <span className="text-[11px] font-mono text-[#00A465] dark:text-[#02F297]">
            MCP Client · LISO_AGENT_TOKEN=la1.7f9a…
          </span>
          <h3 className="mt-2 text-base font-semibold text-[#141414] dark:text-white">
            AI agent requests a scoped secret
          </h3>

          <div className="mt-4 rounded-2xl p-4 bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#141414] dark:text-white">Liso Native OS Approval</span>
              <span className="font-mono text-[#6B7670] dark:text-[#7D8782]">profile: claude-dev</span>
            </div>
            <p className="text-xs sm:text-sm text-[#3E4843] dark:text-[#B5C0BA] leading-relaxed">
              <strong>Claude Code</strong> wants to read <code className="font-mono text-[#00A465] dark:text-[#02F297]">staging-db</code> from vault <strong>work</strong>.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => handleDecision("approved")}
                className="liso-btn-primary !py-1.5 !px-4 !text-xs"
              >
                Approve Once
              </button>
              <button
                type="button"
                onClick={() => handleDecision("denied")}
                className="liso-btn-secondary !py-1.5 !px-4 !text-xs"
              >
                Deny
              </button>
            </div>
          </div>
        </div>

        <div className="mt-5 rounded-xl p-3.5 bg-white/80 dark:bg-[#171717] border border-black/[0.08] dark:border-white/[0.08] text-xs" aria-live="polite">
          {status === "pending" && (
            <span className="text-[#4B5751] dark:text-[#9FA8A3]">
              Waiting for your confirmation in the OS dialog…
            </span>
          )}
          {status === "approved" && (
            <span className="text-[#00A465] dark:text-[#02F297] font-mono">
              ✓ Returned scoped secret to agent (recovery phrase &amp; master password never exposed)
            </span>
          )}
          {status === "denied" && (
            <span className="text-amber-600 dark:text-amber-300 font-mono">
              ✕ Request denied — agent received E_USER_DENIED
            </span>
          )}
        </div>
      </div>

      <div className="lg:col-span-6 p-5 sm:p-7 bg-[#141414] text-[#F4F6F5] flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
            <span className="text-xs font-mono text-[#02F297]">$ liso mcp audit tail</span>
            <span className="text-[11px] text-[#7D8782]">Stored locally only</span>
          </div>

          <div className="mt-4 space-y-2.5 font-mono text-xs">
            {logs.map((entry, idx) => (
              <div
                key={`${entry.time}-${idx}`}
                className="rounded-xl p-3 bg-white/[0.04] border border-white/10 flex flex-col gap-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#8E9993]">{entry.time}</span>
                  <span
                    className={
                      entry.action === "APPROVED"
                        ? "text-[#02F297]"
                        : "text-amber-300"
                    }
                  >
                    {entry.action}
                  </span>
                </div>
                <span className="text-white">
                  item=&quot;{entry.item}&quot; <span className="text-[#8E9993]">({entry.detail})</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-5 text-xs text-[#8E9993]">
          Try clicking Approve or Deny on the left. Run <code className="font-mono text-[#D9FBE9]">liso lock</code> at any time to revoke every agent token immediately.
        </p>
      </div>
    </div>
  );
}

function SafetyNumbersScene() {
  const [state, setState] = useState("verified"); // verified | changed

  const safetyNumber =
    state === "verified"
      ? "48219  70341  19504  88216  34092  61587"
      : "91402  33817  62059  14783  50941  27634";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
      <div className="lg:col-span-5 p-5 sm:p-7 border-b lg:border-b-0 lg:border-r border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#111111]">
        <h3 className="text-sm font-semibold text-[#141414] dark:text-white">
          Shared Vault: Family &amp; Ops
        </h3>
        <p className="mt-1 text-xs text-[#6B7670] dark:text-[#8E9993]">
          Keys are sealed with X-Wing post-quantum KEM directly to each member&apos;s public key.
        </p>

        <div className="mt-5 space-y-2.5">
          <div className="rounded-xl p-3.5 bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#141414] dark:text-white">You</p>
              <p className="text-xs text-[#6B7670] dark:text-[#8E9993]">Owner · Liso ID 7K2M-9Q4P</p>
            </div>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/10 text-[#4B5751] dark:text-[#B5C0BA]">
              This device
            </span>
          </div>

          <div className="rounded-xl p-3.5 bg-white dark:bg-[#1A1A1A] border border-[#00A465]/40 dark:border-[#02F297]/35 flex items-center justify-between gap-2">
            <div>
              <p className="text-sm font-medium text-[#141414] dark:text-white">Maya</p>
              <p className="text-xs text-[#6B7670] dark:text-[#8E9993]">Editor · Liso ID 4R8W-2N6J</p>
            </div>
            {state === "verified" ? (
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#00A465]/15 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297]">
                Verified
              </span>
            ) : (
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300">
                Key changed
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="lg:col-span-7 p-5 sm:p-7 bg-white dark:bg-[#171717] flex flex-col justify-between">
        <div>
          <h3 className="text-base font-semibold text-[#141414] dark:text-white">
            Safety Number with Maya
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-[#4B5751] dark:text-[#9FA8A3]">
            Compare these digits in person or on a call. A match proves no server is substituting keys in the middle.
          </p>

          <div className="mt-5 rounded-2xl p-5 bg-[#F7F8F7] dark:bg-[#121212] border border-black/10 dark:border-white/10 text-center">
            <p className="font-mono text-base sm:text-lg tracking-widest text-[#141414] dark:text-[#02F297]">
              {safetyNumber}
            </p>
          </div>

          {state === "changed" ? (
            <div className="mt-4 rounded-xl p-4 bg-amber-500/10 border border-amber-500/30 text-xs sm:text-sm text-amber-800 dark:text-amber-200 leading-relaxed">
              <strong>Safety Number changed.</strong> Maya&apos;s security key changed (for example after restoring an account). Liso pauses accepting new shared vault keys from Maya until you compare the new number and mark it verified.
            </div>
          ) : (
            <div className="mt-4 rounded-xl p-4 bg-[#00A465]/[0.08] dark:bg-[#02F297]/[0.08] border border-[#00A465]/25 dark:border-[#02F297]/25 text-xs sm:text-sm text-[#141414] dark:text-[#D9FBE9]">
              Verified. Shared vault keys with Maya are authenticated end-to-end.
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          {state === "verified" ? (
            <button
              type="button"
              onClick={() => setState("changed")}
              className="liso-btn-secondary !py-2 !px-4 !text-xs"
            >
              Simulate Key Change
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setState("verified")}
              className="liso-btn-primary !py-2 !px-4 !text-xs"
            >
              Mark as Verified
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function InteractiveShowcase() {
  const [activeScene, setActiveScene] = useState("vault");
  const current = SCENES.find((s) => s.id === activeScene) || SCENES[0];

  return (
    <section id="tour" className="mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-24">
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
          See Liso at work.
        </h2>
        <p className="mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
          Try four core workflows directly in your browser—live 2FA codes, zero-knowledge record encryption, AI agent approvals, and shared-vault Safety Numbers.
        </p>
      </div>

      {/* Scene selector pills */}
      <div
        className="mt-8 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Interactive Liso product tour"
      >
        {SCENES.map((scene) => {
          const selected = scene.id === activeScene;
          return (
            <button
              key={scene.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setActiveScene(scene.id);
                trackTourScene(scene.id);
              }}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                selected
                  ? "bg-[#141414] text-white border-[#141414] dark:bg-[#02F297] dark:text-[#0B1410] dark:border-[#02F297]"
                  : "bg-white/80 dark:bg-white/[0.04] text-[#4B5751] dark:text-[#B5C0BA] border-black/10 dark:border-white/10 hover:border-[#00A465] dark:hover:border-[#02F297]"
              }`}
            >
              {scene.title}
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs sm:text-sm text-[#6B7670] dark:text-[#8E9993]">
        {current.summary}
      </p>

      {/* Interactive Window */}
      <div className="mt-5 rounded-3xl overflow-hidden border border-black/12 dark:border-white/12 shadow-xl bg-white dark:bg-[#171717]">
        {/* Window Chrome */}
        <div className="h-10 px-4 border-b border-black/10 dark:border-white/10 bg-[#ECEFED] dark:bg-[#1D1D1D] flex items-center justify-between">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/15" />
          </div>
          <span className="text-[11px] font-mono text-[#6B7670] dark:text-[#8E9993]">
            Liso 2 — {current.title}
          </span>
          <span className="w-10" aria-hidden="true" />
        </div>

        {activeScene === "vault" && <VaultScene />}
        {activeScene === "zk" && <ZkInspectorScene />}
        {activeScene === "mcp" && <McpApprovalScene />}
        {activeScene === "sharing" && <SafetyNumbersScene />}
      </div>
    </section>
  );
}
