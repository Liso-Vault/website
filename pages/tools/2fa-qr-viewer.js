import { useEffect, useState } from "react";
import Link from "next/link";
import Layout from "../../components/Layout";
import SeoHead from "../../components/SeoHead";
import PageBreadcrumb from "../../components/PageBreadcrumb";
import FaqSection from "../../components/FaqSection";
import { SITE } from "../../lib/siteConfig";
import { LAST_UPDATED } from "../../lib/seoData.mjs";
import { getGithubStats } from "../../lib/githubStats";

const DEMO_URI =
  "otpauth://totp/Liso:alex@example.com?secret=JBSWY3DPEHPK3PXP&issuer=Liso&algorithm=SHA1&digits=6&period=30";

const FAQS = [
  {
    q: "Does this 2FA tester send my Base32 secret to a server?",
    a: "Never. TOTP codes are computed strictly inside your browser using the native Web Crypto API (crypto.subtle.importKey and crypto.subtle.sign) per RFC 6238.",
  },
  {
    q: "What formats are supported?",
    a: "Paste either a full otpauth://totp/... URI or a raw Base32 secret (e.g. JBSWY3DPEHPK3PXP). SHA-1, SHA-256, and SHA-512 algorithms with 6 or 8 digits are supported.",
  },
];

function decodeBase32(input) {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  const cleaned = input.toUpperCase().replace(/[^A-Z2-7]/g, "");
  let bits = 0;
  let value = 0;
  const out = [];
  for (const ch of cleaned) {
    const idx = alphabet.indexOf(ch);
    if (idx === -1) continue;
    value = (value << 5) | idx;
    bits += 5;
    if (bits >= 8) {
      out.push((value >>> (bits - 8)) & 0xff);
      bits -= 8;
    }
  }
  return new Uint8Array(out);
}

function parseInput(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.toLowerCase().startsWith("otpauth://")) {
    try {
      const url = new URL(trimmed);
      const type = url.hostname.toLowerCase();
      const label = decodeURIComponent(url.pathname.replace(/^\//, ""));
      const secret = url.searchParams.get("secret") || "";
      const issuer = url.searchParams.get("issuer") || (label.includes(":") ? label.split(":")[0] : "");
      const algorithm = (url.searchParams.get("algorithm") || "SHA1").toUpperCase();
      const digits = Number(url.searchParams.get("digits") || 6);
      const period = Number(url.searchParams.get("period") || 30);
      return { type, label, issuer, secret, algorithm, digits, period };
    } catch {
      return { error: "Invalid otpauth:// URI format." };
    }
  }
  return {
    type: "totp",
    label: "Raw Base32 Secret",
    issuer: "Custom",
    secret: trimmed,
    algorithm: "SHA1",
    digits: 6,
    period: 30,
  };
}

async function computeTotp({ secret, algorithm = "SHA1", digits = 6, period = 30 }) {
  const keyBytes = decodeBase32(secret);
  if (!keyBytes.length) throw new Error("Empty or invalid Base32 secret.");
  const algoMap = { SHA1: "SHA-1", "SHA-1": "SHA-1", SHA256: "SHA-256", "SHA-256": "SHA-256", SHA512: "SHA-512", "SHA-512": "SHA-512" };
  const hashName = algoMap[algorithm] || "SHA-1";
  const counter = Math.floor(Date.now() / 1000 / period);
  const counterBuf = new ArrayBuffer(8);
  const view = new DataView(counterBuf);
  view.setUint32(0, Math.floor(counter / 0x100000000));
  view.setUint32(4, counter >>> 0);

  const cryptoKey = await window.crypto.subtle.importKey(
    "raw",
    keyBytes,
    { name: "HMAC", hash: { name: hashName } },
    false,
    ["sign"]
  );
  const sig = new Uint8Array(await window.crypto.subtle.sign("HMAC", cryptoKey, counterBuf));
  const offset = sig[sig.length - 1] & 0x0f;
  const bin =
    ((sig[offset] & 0x7f) << 24) |
    ((sig[offset + 1] & 0xff) << 16) |
    ((sig[offset + 2] & 0xff) << 8) |
    (sig[offset + 3] & 0xff);
  const mod = Math.pow(10, digits);
  return String(bin % mod).padStart(digits, "0");
}

export default function TwoFaQrViewerPage({ githubStats }) {
  const [input, setInput] = useState(DEMO_URI);
  const [code, setCode] = useState("------");
  const [remaining, setRemaining] = useState(30);
  const [error, setError] = useState("");
  const [parsed, setParsed] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let active = true;
    const tick = async () => {
      const info = parseInput(input);
      if (!info) {
        if (active) {
          setParsed(null);
          setCode("------");
          setError("");
        }
        return;
      }
      if (info.error) {
        if (active) {
          setParsed(null);
          setCode("------");
          setError(info.error);
        }
        return;
      }
      if (active) setParsed(info);
      const period = info.period > 0 ? info.period : 30;
      const nowSec = Math.floor(Date.now() / 1000);
      if (active) setRemaining(period - (nowSec % period));
      try {
        const nextCode = await computeTotp(info);
        if (active) {
          setCode(nextCode);
          setError("");
        }
      } catch (err) {
        if (active) {
          setCode("------");
          setError(err.message || "Could not compute TOTP.");
        }
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => {
      active = false;
      clearInterval(id);
    };
  }, [input]);

  const handleCopy = async () => {
    if (!code || code.includes("-")) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <Layout githubStats={githubStats}>
      <SeoHead
        title="Free Local 2FA / TOTP Tester & otpauth:// Parser — Liso"
        description="Inspect otpauth:// URIs and verify live RFC 6238 TOTP authenticator codes locally in your browser using Web Crypto HMAC. Zero network requests."
        path="/tools/2fa-qr-viewer"
        breadcrumbLabel="2FA TOTP Tester"
        faqs={FAQS}
        dateModified={LAST_UPDATED}
      />

      <PageBreadcrumb label="2FA TOTP Tester" parent={{ name: "Free Tools", path: "/tools" }} />

      <article className="mx-auto max-w-4xl px-5 sm:px-8 pt-10 pb-16">
        <header>
          <p className="text-xs font-mono uppercase tracking-wider text-[#00A465] dark:text-[#02F297]">
            RFC 6238 · Web Crypto HMAC · 100% Local
          </p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-white leading-[1.1]">
            2FA / TOTP Code Tester &amp; otpauth:// Inspector
          </h1>
          <p className="aeo-summary mt-4 text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Paste an <code className="font-mono">otpauth://totp/...</code> URI or Base32 secret to inspect its parameters and generate live codes directly in your browser using Web Crypto—never touching a server.
          </p>
        </header>

        <section className="mt-8 liso-card p-6 sm:p-8">
          <label htmlFor="otp-input" className="block text-sm font-medium text-[#141414] dark:text-white">
            otpauth:// URI or Base32 secret
          </label>
          <textarea
            id="otp-input"
            rows={3}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            spellCheck={false}
            className="mt-2 w-full rounded-xl border border-black/15 dark:border-white/15 bg-black/[0.02] dark:bg-black/40 p-3.5 font-mono text-sm text-[#141414] dark:text-white focus:outline-none focus:border-[#00A465] dark:focus:border-[#02F297]"
          />

          {error && (
            <p className="mt-3 text-sm text-red-600 dark:text-red-400 font-mono">{error}</p>
          )}

          <div className="mt-6 rounded-xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-black/40 p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#6B7670] dark:text-[#7D8782]">
                Live TOTP Code · refreshes in {remaining}s
              </p>
              <p className="mt-1 font-mono text-3xl sm:text-4xl tracking-[0.22em] font-semibold text-[#00A465] dark:text-[#02F297]">
                {code.length === 6 ? `${code.slice(0, 3)} ${code.slice(3)}` : code}
              </p>
            </div>
            <button type="button" onClick={handleCopy} className="liso-btn-primary text-sm px-5 py-2.5">
              {copied ? "Copied!" : "Copy Code"}
            </button>
          </div>

          {parsed && !parsed.error && (
            <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] p-3">
                <dt className="text-[#6B7670] dark:text-[#7D8782]">Issuer</dt>
                <dd className="mt-1 text-[#141414] dark:text-white truncate">{parsed.issuer || "—"}</dd>
              </div>
              <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] p-3">
                <dt className="text-[#6B7670] dark:text-[#7D8782]">Algorithm</dt>
                <dd className="mt-1 text-[#141414] dark:text-white">{parsed.algorithm}</dd>
              </div>
              <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] p-3">
                <dt className="text-[#6B7670] dark:text-[#7D8782]">Digits</dt>
                <dd className="mt-1 text-[#141414] dark:text-white">{parsed.digits}</dd>
              </div>
              <div className="rounded-lg border border-black/[0.08] dark:border-white/[0.08] p-3">
                <dt className="text-[#6B7670] dark:text-[#7D8782]">Period</dt>
                <dd className="mt-1 text-[#141414] dark:text-white">{parsed.period}s</dd>
              </div>
            </dl>
          )}
        </section>

        <section className="mt-10 liso-card p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[#141414] dark:text-white">
              Sync your 2FA codes end-to-end encrypted with Liso
            </h2>
            <p className="mt-1 text-sm text-[#4B5751] dark:text-[#9FA8A3]">
              Liso 2 includes a built-in TOTP &amp; HOTP authenticator with QR setup, autofill, and zero-knowledge sync across all your devices.
            </p>
          </div>
          <a href={SITE.webAppUrl} className="liso-btn-primary shrink-0">
            Open Liso Web Vault
          </a>
        </section>

        <div className="mt-12">
          <FaqSection items={FAQS} title="2FA / TOTP Tester FAQ" subtitle="" />
        </div>

        <nav className="mt-10 flex flex-wrap gap-4 text-sm text-[#00A465] dark:text-[#02F297]" aria-label="Related tools">
          <Link href="/tools/password-generator" className="hover:underline">
            → Cryptographic Password Generator
          </Link>
          <Link href="/tools/password-strength-checker" className="hover:underline">
            → Password Strength &amp; Entropy Checker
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
