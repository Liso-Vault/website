import { useState } from "react";
import Link from "next/link";
import { PRICING, SITE } from "../lib/siteConfig";
import { trackPricingCadence, trackPricingPlanClick } from "../lib/analytics";

const INCLUDED_FREE = [
  "Unlimited passwords & items",
  "Unlimited devices & realtime sync",
  "Password generator",
  "Import & encrypted export",
  "Chrome & Firefox extension",
  "Passkey, PIN & biometric unlock",
  "liso CLI & 36-tool MCP server",
  "Declarative Packs",
  "Encryption Tool",
  "2 vaults (share with 1 other member)",
];

const COMPARISON_ROWS = [
  {
    feature: "Accounts",
    free: "1",
    premium: "1",
    lifetime: "1",
    families: "Up to 6 (organizer + 5)",
  },
  {
    feature: "Passwords, items & synced devices",
    free: "Unlimited",
    premium: "Unlimited",
    lifetime: "Unlimited",
    families: "Unlimited each",
  },
  {
    feature: "Extension, CLI + MCP, Packs & Encryption Tool",
    free: "Included",
    premium: "Included",
    lifetime: "Included",
    families: "Included",
  },
  {
    feature: "Passkey, PIN & biometric unlock",
    free: "Included",
    premium: "Included",
    lifetime: "Included",
    families: "Included",
  },
  {
    feature: "Owned vaults & sharing",
    free: "2 vaults (1 other member / vault)",
    premium: "100 vaults · unlimited sharing",
    lifetime: "50 vaults · unlimited sharing",
    families: "100 vaults each · unlimited sharing",
  },
  {
    feature: "Built-in 2FA authenticator codes",
    free: "Self-host / device-only",
    premium: "Included",
    lifetime: "Included",
    families: "Included",
  },
  {
    feature: "Password Health reports & breach alerts",
    free: "Self-host / device-only",
    premium: "Included",
    lifetime: "Included",
    families: "Included",
  },
  {
    feature: "Emergency Access",
    free: "Self-host only",
    premium: "Up to 5 contacts (1–30 day wait, view-only)",
    lifetime: "Up to 5 contacts (1–30 day wait, view-only)",
    families: "Up to 5 contacts each (1–30 day wait, view-only)",
  },
  {
    feature: "Encrypted file storage",
    free: "Self-host (R2)",
    premium: "10 GiB (up to 2 GiB / file)",
    lifetime: "5 GiB (up to 800 MiB / file)",
    families: "10 GiB each (up to 2 GiB / file)",
  },
  {
    feature: "Daily record write budget (abuse protection)",
    free: "10,000 mutations / 64 MiB",
    premium: "100,000 mutations / 2 GiB",
    lifetime: "100,000 mutations / 2 GiB",
    families: "100,000 mutations / 2 GiB each",
  },
  {
    feature: "Support",
    free: "Community & docs",
    premium: "Priority support",
    lifetime: "Priority support",
    families: "Priority support",
  },
  {
    feature: "Price (USD)",
    free: "$0 forever",
    premium: "$19.99/yr ($1.67/mo) or $2.99/mo",
    lifetime: "$99 one-time",
    families: "$39.99/yr ($3.33/mo) or $3.99/mo",
  },
];

export default function PricingSection({ standalone = false }) {
  const [billing, setBilling] = useState("annual"); // "annual" | "monthly"
  const isAnnual = billing === "annual";
  const HeadingTag = standalone ? "h1" : "h2";

  return (
    <section id="pricing" className={`mx-auto max-w-6xl px-5 sm:px-8 ${standalone ? "pt-10 pb-16" : "py-20 sm:py-24"}`}>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <HeadingTag className={standalone ? "text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#141414] dark:text-white" : "text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white"}>
            Free forever for passwords—Premium &amp; Families for 2FA, files, and Emergency Access
          </HeadingTag>
          <p className="aeo-summary mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
            Every new Liso Cloud account starts with a <strong>{PRICING.trialDays}-day individual Premium trial</strong> (no credit card needed), then moves automatically to Free—your vault never becomes read-only. Self-hosted Cloudflare servers and This Device Only vaults unlock <strong>every feature free</strong>.
          </p>
        </div>

        {/* Billing cadence toggle */}
        <div
          className="inline-flex items-center rounded-full p-1 border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#1B1B1B] self-start md:self-auto shrink-0"
          role="group"
          aria-label="Billing period"
        >
          <button
            type="button"
            onClick={() => {
              setBilling("annual");
              trackPricingCadence("annual");
            }}
            aria-pressed={isAnnual}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors flex items-center gap-1.5 ${
              isAnnual
                ? "bg-[#141414] text-white dark:bg-[#02F297] dark:text-[#0B1410]"
                : "text-[#4B5751] dark:text-[#A5B1AA] hover:text-[#141414] dark:hover:text-white"
            }`}
          >
            <span>Annual</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold ${
                isAnnual
                  ? "bg-[#02F297]/20 text-[#02F297] dark:bg-black/15 dark:text-[#0B1410]"
                  : "bg-[#00A465]/15 text-[#00A465] dark:bg-[#02F297]/15 dark:text-[#02F297]"
              }`}
            >
              Save up to {PRICING.annualSavingsPercent}%
            </span>
          </button>
          <button
            type="button"
            onClick={() => {
              setBilling("monthly");
              trackPricingCadence("monthly");
            }}
            aria-pressed={!isAnnual}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
              !isAnnual
                ? "bg-[#141414] text-white dark:bg-[#02F297] dark:text-[#0B1410]"
                : "text-[#4B5751] dark:text-[#A5B1AA] hover:text-[#141414] dark:hover:text-white"
            }`}
          >
            Monthly
          </button>
        </div>
      </div>

      {/* 4 Plan Cards: Free / Premium / Lifetime / Liso Families */}
      {standalone && <h2 className="sr-only">Liso Cloud plans</h2>}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        {/* Free */}
        <div className="rounded-2xl p-6 flex flex-col justify-between border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#171717]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-[#141414] dark:text-white">Free</h3>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[#4B5751] dark:text-[#B5C0BA]">
                No card needed
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">$0</span>
              <span className="text-sm text-[#6B7670] dark:text-[#8E9993]">forever</span>
            </div>
            <p className="mt-1.5 text-xs text-[#6B7670] dark:text-[#8E9993]">
              Full password manager synced across unlimited devices.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-[#3E4843] dark:text-[#B5C0BA]">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Unlimited passwords, items &amp; synced devices</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>2 owned vaults (share with 1 other member per vault)</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Browser extension, passkey/PIN/biometric unlock, CLI + MCP</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Password generator, import/export, Packs &amp; Encryption Tool</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Includes 14-day individual Premium trial</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackPricingPlanClick({
                  plan: "free",
                  cadence: "free",
                  linkUrl: SITE.webAppUrl,
                  placement: standalone ? "pricing_page_card" : "home_pricing_card",
                })
              }
              className="liso-btn-secondary w-full !px-4"
            >
              Start Free
            </a>
          </div>
        </div>

        {/* Premium (Both annual and monthly prices visible in static HTML) */}
        <div className="rounded-2xl p-6 flex flex-col justify-between border-2 border-[#00A465] dark:border-[#02F297] bg-white dark:bg-[#1B1B1B] shadow-lg">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-[#141414] dark:text-white">Premium</h3>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#00A465]/15 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297]">
                {isAnnual ? "Save 44%" : "Flexible"}
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
                {isAnnual ? PRICING.annualPrice : PRICING.monthlyPrice}
              </span>
              <span className="text-sm text-[#6B7670] dark:text-[#8E9993]">
                {isAnnual ? "per year" : "per month"}
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#6B7670] dark:text-[#8E9993]">
              {isAnnual
                ? `${PRICING.annualMonthlyEquivalent}/mo billed annually (${PRICING.annualPrice}/yr) — or ${PRICING.monthlyPrice}/mo monthly.`
                : `${PRICING.monthlyPrice}/mo billed monthly — or save ${PRICING.annualSavingsPercent}% annually (${PRICING.annualPrice}/yr).`}
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-[#3E4843] dark:text-[#B5C0BA]">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Everything in Free</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span><strong className="text-[#141414] dark:text-white font-medium">Built-in 2FA</strong> authenticator codes</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span><strong className="text-[#141414] dark:text-white font-medium">Password Health</strong> reports &amp; breach alerts</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span><strong className="text-[#141414] dark:text-white font-medium">Emergency Access</strong> — up to 5 trusted contacts, 1–30 day wait, view-only</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span><strong className="text-[#141414] dark:text-white font-medium">10 GiB</strong> encrypted files (up to 2 GiB / file), 100 vaults &amp; unlimited sharing</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Priority support</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackPricingPlanClick({
                  plan: "premium",
                  cadence: billing,
                  linkUrl: SITE.webAppUrl,
                  placement: standalone ? "pricing_page_card" : "home_pricing_card",
                })
              }
              className="liso-btn-primary w-full !px-4"
            >
              Start 14-day Trial
            </a>
          </div>
        </div>

        {/* Lifetime */}
        <div className="rounded-2xl p-6 flex flex-col justify-between border border-black/10 dark:border-white/10 bg-white/80 dark:bg-[#171717]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-[#141414] dark:text-white">Lifetime</h3>
              <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-black/[0.06] dark:bg-white/[0.08] text-[#4B5751] dark:text-[#B5C0BA]">
                Pay once
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">{PRICING.lifetimePrice}</span>
              <span className="text-sm text-[#6B7670] dark:text-[#8E9993]">one-time</span>
            </div>
            <p className="mt-1.5 text-xs text-[#6B7670] dark:text-[#8E9993]">
              Individual Premium features without a recurring subscription.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-[#3E4843] dark:text-[#B5C0BA]">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>All Premium features included</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span><strong className="text-[#141414] dark:text-white font-medium">5 GiB</strong> encrypted file storage (up to 800 MiB / file)</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Built-in 2FA, Password Health &amp; Emergency Access</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Unlimited sharing, up to 50 owned vaults &amp; priority support</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Liso v1 Lifetime Pro purchases carry over (1 GiB cap)</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackPricingPlanClick({
                  plan: "lifetime",
                  cadence: "one_time",
                  linkUrl: SITE.webAppUrl,
                  placement: standalone ? "pricing_page_card" : "home_pricing_card",
                })
              }
              className="liso-btn-secondary w-full !px-4"
            >
              Get Started
            </a>
          </div>
        </div>

        {/* Liso Families (Both annual and monthly prices visible in static HTML) */}
        <div className="rounded-2xl p-6 flex flex-col justify-between border border-[#00A465]/40 dark:border-[#02F297]/35 bg-white/90 dark:bg-[#191B1A]">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-lg font-semibold text-[#141414] dark:text-white">Liso Families</h3>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#00A465]/12 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297]">
                Up to 6 people
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
                {isAnnual ? PRICING.familiesAnnualPrice : PRICING.familiesMonthlyPrice}
              </span>
              <span className="text-sm text-[#6B7670] dark:text-[#8E9993]">
                {isAnnual ? "per year" : "per month"}
              </span>
            </div>
            <p className="mt-1.5 text-xs font-medium text-[#00A465] dark:text-[#02F297]">
              Up to 6 people, each with full Premium
            </p>
            <p className="mt-1 text-xs text-[#6B7670] dark:text-[#8E9993]">
              {isAnnual
                ? `${PRICING.familiesAnnualMonthlyEquivalent}/mo billed annually (${PRICING.familiesAnnualPrice}/yr, Save ${PRICING.familiesSavingsPercent}%) — or ${PRICING.familiesMonthlyPrice}/mo.`
                : `${PRICING.familiesMonthlyPrice}/mo billed monthly — or save ${PRICING.familiesSavingsPercent}% annually (${PRICING.familiesAnnualPrice}/yr).`}
            </p>

            <p className="mt-4 text-xs sm:text-sm text-[#3E4843] dark:text-[#B5C0BA] leading-relaxed">
              One plan for up to 6 people. Everyone gets their own private vault with Premium: 2FA codes, Password Health and breach alerts, 10 GiB of encrypted files each, 100 vaults each, unlimited sharing, priority support, and Emergency Access.
            </p>

            <ul className="mt-4 space-y-2 text-xs text-[#4B5751] dark:text-[#9FA8A3]">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Invite by Liso ID or invite code—no email needed</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#00A465] dark:bg-[#02F297] shrink-0" />
                <span>Subscription only (no lifetime option)</span>
              </li>
            </ul>
          </div>

          <div className="mt-8">
            <a
              href={SITE.webAppUrl}
              onClick={() =>
                trackPricingPlanClick({
                  plan: "families",
                  cadence: billing,
                  linkUrl: SITE.webAppUrl,
                  placement: standalone ? "pricing_page_card" : "home_pricing_card",
                })
              }
              className="liso-btn-secondary w-full !px-4"
            >
              Get Liso Families
            </a>
          </div>
        </div>
      </div>

      {/* Included free on Liso Cloud + Self-hosted note */}
      <div className="mt-8 rounded-2xl p-6 border border-black/[0.08] dark:border-white/[0.08] bg-white/70 dark:bg-[#171717]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-sm font-semibold text-[#141414] dark:text-white">
            Included free on Liso Cloud—and every feature is free when self-hosting or local-only
          </p>
          <div className="flex flex-wrap items-center gap-4 shrink-0 text-xs font-medium">
            <Link
              href="/self-host"
              className="text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
            >
              Self-host for free
            </Link>
            {!standalone && (
              <Link
                href="/pricing"
                className="text-[#4B5751] dark:text-[#A5B1AA] hover:text-[#141414] dark:hover:text-white hover:underline underline-offset-4"
              >
                Full pricing details
              </Link>
            )}
            <a
              href="/pricing.md"
              className="font-mono text-[#6B7670] dark:text-[#8E9993] hover:text-[#00A465] dark:hover:text-[#02F297] hover:underline underline-offset-4"
            >
              /pricing.md
            </a>
          </div>
        </div>
        <div className="mt-3.5 flex flex-wrap gap-2">
          {INCLUDED_FREE.map((item) => (
            <span
              key={item}
              className="rounded-full px-3 py-1 text-xs bg-[#F7F8F7] dark:bg-[#121212] border border-black/[0.08] dark:border-white/[0.08] text-[#3E4843] dark:text-[#C5D1CA]"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Honest comparison table: Free vs Premium vs Lifetime vs Families */}
      <div className="mt-10 overflow-x-auto rounded-2xl border border-black/10 dark:border-white/10 bg-white dark:bg-[#161616]">
        <table className="w-full text-left text-sm border-collapse min-w-[740px]">
          <thead>
            <tr className="border-b border-black/10 dark:border-white/10 bg-[#F4F6F5] dark:bg-[#1B1B1B]">
              <th className="px-5 py-4 font-medium text-[#6B7670] dark:text-[#8E9993] w-[28%]">Compare Liso Cloud plans</th>
              <th className="px-5 py-4 font-semibold text-[#141414] dark:text-white w-[18%]">Free</th>
              <th className="px-5 py-4 font-semibold text-[#00A465] dark:text-[#02F297] w-[18%]">Premium</th>
              <th className="px-5 py-4 font-semibold text-[#141414] dark:text-white w-[18%]">Lifetime</th>
              <th className="px-5 py-4 font-semibold text-[#141414] dark:text-white w-[18%]">Families</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/[0.08] dark:divide-white/[0.08]">
            {COMPARISON_ROWS.map((row) => (
              <tr key={row.feature}>
                <td className="px-5 py-3.5 font-medium text-[#141414] dark:text-white">{row.feature}</td>
                <td className="px-5 py-3.5 text-[#4B5751] dark:text-[#B5C0BA]">{row.free}</td>
                <td className="px-5 py-3.5 text-[#141414] dark:text-white font-medium">{row.premium}</td>
                <td className="px-5 py-3.5 text-[#4B5751] dark:text-[#B5C0BA]">{row.lifetime}</td>
                <td className="px-5 py-3.5 text-[#4B5751] dark:text-[#B5C0BA]">{row.families}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-5 text-xs text-[#6B7670] dark:text-[#7D8782]">
        Prices shown in USD and may vary by region and store (App Store, Google Play, or Dodo Payments web checkout). The 14-day free trial covers individual Premium. Nothing is ever deleted on downgrade. Self-hosted servers and This Device Only setups unlock every feature free with no paywalls.
      </p>
    </section>
  );
}
