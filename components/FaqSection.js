import { HOME_FAQS } from "../lib/seoData.mjs";
import { trackFaqOpen } from "../lib/analytics";

export default function FaqSection({
  items = HOME_FAQS,
  id = "faq",
  title = "Frequently asked questions",
  subtitle = "Straight answers about recovery phrases, zero-knowledge sync, self-hosting, AI agent MCP access, and upgrading from Liso v1.",
}) {
  return (
    <section id={id} className="mx-auto max-w-4xl px-5 sm:px-8 py-20 sm:py-24">
      <div className="max-w-2xl">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#141414] dark:text-white">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-sm sm:text-base text-[#4B5751] dark:text-[#9FA8A3]">
            {subtitle}
          </p>
        )}
      </div>

      {/* Native <details>/<summary> keeps 100% of every Q&A answer in the initial static HTML */}
      <div className="mt-10 divide-y divide-black/10 dark:divide-white/10 border-y border-black/10 dark:border-white/10">
        {items.map((item, idx) => (
          <details
            key={item.q}
            open={idx === 0}
            onToggle={(e) => {
              if (e.currentTarget.open) {
                trackFaqOpen(item.q);
              }
            }}
            className="group"
          >
            <summary className="w-full py-5 flex items-center justify-between gap-6 text-left text-base font-medium text-[#141414] dark:text-white hover:text-[#00A465] dark:hover:text-[#02F297] transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-medium leading-snug">{item.q}</h3>
              <span
                className="shrink-0 h-6 w-6 rounded-full border border-black/15 dark:border-white/15 inline-flex items-center justify-center text-sm"
                aria-hidden="true"
              >
                <span className="group-open:hidden">+</span>
                <span className="hidden group-open:inline">−</span>
              </span>
            </summary>
            <div className="aeo-answer pb-6 pr-8 text-sm sm:text-base text-[#4B5751] dark:text-[#A5B1AA] leading-relaxed">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
