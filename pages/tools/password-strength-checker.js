import { useMemo, useState } from "react";
import Link from "next/link";
import Layout from "../../components/Layout";
import SeoHead from "../../components/SeoHead";
import PageBreadcrumb from "../../components/PageBreadcrumb";
import FaqSection from "../../components/FaqSection";
import { SITE } from "../../lib/siteConfig";
import { LAST_UPDATED } from "../../lib/seoData.mjs";
import { getGithubStats } from "../../lib/githubStats";

const COMMON_WEAK = new Set([
  "password", "123456", "12345678", "123456789", "qwerty", "abc123",
  "letmein", "welcome", "admin", "iloveyou", "monkey", "dragon",
  "football", "baseball", "password1", "qwerty123", "111111", "000000",
]);

const FAQS = [
  {
    q: "Is it safe to type a password into this strength checker?",
    a: "All calculations run strictly in JavaScript inside your browser with zero network requests. Even so, as a best practice, test a structural lookalike rather than your live master password.",
  },
  {
    q: "Why does Argon2id crack time differ from fast-hash crack time?",
    a: "Fast hashes like MD5 or unsalted SHA-1 can be guessed at billions of attempts per second on GPUs. Memory-hard KDFs like Argon2id (used by Liso 2) force attackers down to tens of guesses per second per GPU.",
  },
];

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds <= 0) return "Instant";
  if (seconds < 1) return "Under 1 second";
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  const minutes = seconds / 60;
  if (minutes < 60) return `${Math.round(minutes)} minutes`;
  const hours = minutes / 60;
  if (hours < 24) return `${Math.round(hours)} hours`;
  const days = hours / 24;
  if (days < 365) return `${Math.round(days)} days`;
  const years = days / 365.25;
  if (years < 1_000) return `${Math.round(years)} years`;
  if (years < 1_000_000) return `${(years / 1_000).toFixed(1)} thousand years`;
  if (years < 1_000_000_000) return `${(years / 1_000_000).toFixed(1)} million years`;
  return "Centuries+ (>1B years)";
}

function analyzePassword(pw) {
  if (!pw) {
    return {
      pool: 0,
      entropy: 0,
      score: 0,
      label: "Enter a password",
      warnings: [],
      fastHash: "—",
      argon2id: "—",
    };
  }
  const hasLower = /[a-z]/.test(pw);
  const hasUpper = /[A-Z]/.test(pw);
  const hasDigit = /[0-9]/.test(pw);
  const hasSymbol = /[^a-zA-Z0-9]/.test(pw);

  let pool = 0;
  if (hasLower) pool += 26;
  if (hasUpper) pool += 26;
  if (hasDigit) pool += 10;
  if (hasSymbol) pool += 33;

  const warnings = [];
  const lower = pw.toLowerCase();
  let penalty = 0;

  if (COMMON_WEAK.has(lower)) {
    warnings.push("Matches a top leaked/common password.");
    penalty += 60;
  }
  if (/(.)\1{2,}/.test(pw)) {
    warnings.push("Contains 3+ repeated characters in a row.");
    penalty += 12;
  }
  if (/(0123|1234|2345|3456|4567|5678|6789|abcd|qwer|asdf|zxcv)/i.test(pw)) {
    warnings.push("Contains a predictable keyboard or numeric sequence.");
    penalty += 16;
  }
  if (/(19\d\d|20[0-2]\d)/.test(pw)) {
    warnings.push("Contains a year pattern (easy for targeted wordlists).");
    penalty += 8;
  }
  if (pw.length < 12) {
    warnings.push("Shorter than 12 characters.");
  }

  const rawEntropy = pw.length * Math.log2(Math.max(pool, 1));
  const effectiveEntropy = Math.max(0, Math.round(rawEntropy - penalty));
  const guesses = Math.pow(2, Math.min(effectiveEntropy, 128)) / 2;

  const score =
    effectiveEntropy >= 90 ? 4 : effectiveEntropy >= 70 ? 3 : effectiveEntropy >= 50 ? 2 : effectiveEntropy >= 30 ? 1 : 0;
  const labels = ["Very Weak", "Weak", "Fair", "Strong", "Very Strong"];

  return {
    pool,
    entropy: effectiveEntropy,
    score,
    label: labels[score],
    warnings,
    fastHash: formatDuration(guesses / 1e10), // 10B guesses/sec GPU rig
    argon2id: formatDuration(guesses / 1e3), // 1k guesses/sec multi-GPU Argon2id
  };
}

export default function PasswordStrengthCheckerPage({ githubStats }) {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);

  const analysis = useMemo(() => analyzePassword(password), [password]);

  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Free Password Strength & Entropy Checker — Liso"
        description="Measure password entropy, character-pool size, weakness patterns, and offline Argon2id vs. fast-hash crack time 100% locally in your browser."
        path="/tools/password-strength-checker"
        breadcrumbLabel="Strength Checker"
        faqs={FAQS}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="Strength Checker" parent={{ name: "Free Tools", path: "/tools" }} />

      <article className="mx-auto max-w-4xl px-5 sm:px-8 pt-10 pb-16">
        <header>
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            Zero Network Calls · Local Entropy Analysis
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.1]">
            Password Strength &amp; Entropy Checker
          </h1>
          <p className="aeo-summary mt-4 text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Inspect effective entropy bits, character-set size, and realistic crack-time estimates against both fast GPU hash cracking and memory-hard Argon2id—computed strictly inside your browser.
          </p>
        </header>

        <section className="mt-8 liso-card p-6 sm:p-8">
          <label htmlFor="pw-input" className="block text-sm font-medium text-[#141414] dark:text-white">
            Enter a password or test passphrase
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="pw-input"
              type={visible ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Try e.g. Amber-Canyon-74-Quartz"
              autoComplete="off"
              spellCheck={false}
              className="flex-1 rounded-xl border border-black/15 dark:border-white/15 bg-black/[0.02] dark:bg-black/40 px-4 py-3 font-mono text-base text-[#141414] dark:text-white focus:outline-none focus:border-[#00A465] dark:focus:border-[#02F297]"
            />
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              className="liso-btn-secondary px-4 text-sm"
            >
              {visible ? "Hide" : "Show"}
            </button>
          </div>

          <div className="mt-5 grid grid-cols-5 gap-1.5" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className={`h-2 rounded-full transition-colors ${
                  password && idx <= analysis.score
                    ? analysis.score >= 3
                      ? "bg-[#00A465] dark:bg-[#02F297]"
                      : analysis.score === 2
                      ? "bg-amber-500"
                      : "bg-red-500"
                    : "bg-black/10 dark:bg-white/10"
                }`}
              />
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] p-4">
              <p className="text-xs font-mono text-[#6B7670] dark:text-[#7D8782]">Verdict</p>
              <p className="mt-1 text-lg font-semibold text-[#141414] dark:text-white">{analysis.label}</p>
            </div>
            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] p-4">
              <p className="text-xs font-mono text-[#6B7670] dark:text-[#7D8782]">Effective Entropy</p>
              <p className="mt-1 text-lg font-mono font-semibold text-[#00A465] dark:text-[#02F297]">
                {analysis.entropy} bits
              </p>
            </div>
            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] p-4">
              <p className="text-xs font-mono text-[#6B7670] dark:text-[#7D8782]">Fast Hash (10B/s)</p>
              <p className="mt-1 text-sm font-mono font-medium text-[#141414] dark:text-white">{analysis.fastHash}</p>
            </div>
            <div className="rounded-xl border border-black/[0.08] dark:border-white/[0.08] p-4">
              <p className="text-xs font-mono text-[#6B7670] dark:text-[#7D8782]">Argon2id (1k/s)</p>
              <p className="mt-1 text-sm font-mono font-medium text-[#141414] dark:text-white">{analysis.argon2id}</p>
            </div>
          </div>

          {analysis.warnings.length > 0 && (
            <div className="mt-5 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
              <h2 className="text-sm font-semibold text-amber-700 dark:text-amber-300">Weakness Warnings</h2>
              <ul className="mt-2 space-y-1 text-sm text-amber-800 dark:text-amber-200">
                {analysis.warnings.map((w) => (
                  <li key={w}>• {w}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        <section className="mt-10 liso-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[#141414] dark:text-white">
              Audit your whole vault with Liso Password Health
            </h2>
            <p className="mt-1 text-sm text-[#4B5751] dark:text-[#9FA8A3]">
              Liso flags weak, reused, and breached passwords locally using k-anonymity Have I Been Pwned checks with padding.
            </p>
          </div>
          <a href={SITE.webAppUrl} className="liso-btn-primary shrink-0">
            Try Liso Free
          </a>
        </section>

        <div className="mt-12">
          <FaqSection items={FAQS} title="Password Strength FAQ" subtitle="" />
        </div>

        <nav className="mt-10 flex flex-wrap gap-4 text-sm text-[#00A465] dark:text-[#02F297]" aria-label="Related tools">
          <Link href="/tools/password-generator" className="hover:underline">
            → Generate a Stronger Password
          </Link>
          <Link href="/tools/2fa-qr-viewer" className="hover:underline">
            → Test 2FA / TOTP Codes Locally
          </Link>
        </nav>
      </article>
    </Layout>
  );
}

export async function getStaticProps() {
  const githubStats = await getGithubStats();
  return { props: { githubStats } };
}
