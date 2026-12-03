import Link from "next/link";
import { LAST_UPDATED } from "../lib/seoData.mjs";

export default function PageBreadcrumb({
  label,
  parent = null,
  markdownHref,
  updated = LAST_UPDATED,
}) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="mx-auto max-w-6xl px-5 sm:px-8 pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B7670] dark:text-[#8E9993]"
    >
      <ol className="flex items-center gap-2">
        <li>
          <Link href="/" className="hover:text-[#00A465] dark:hover:text-[#02F297]">
            Home
          </Link>
        </li>
        {parent && (
          <>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={parent.path} className="hover:text-[#00A465] dark:hover:text-[#02F297]">
                {parent.name}
              </Link>
            </li>
          </>
        )}
        <li aria-hidden="true">/</li>
        <li className="text-[#141414] dark:text-white font-medium">{label}</li>
      </ol>
      <div className="flex items-center gap-4">
        <time dateTime={updated}>Last updated {updated}</time>
        {markdownHref && (
          <a
            href={markdownHref}
            className="font-mono hover:text-[#00A465] dark:hover:text-[#02F297] underline underline-offset-4"
            title="Plain-text Markdown version for AI agents and developers"
          >
            {markdownHref}
          </a>
        )}
      </div>
    </nav>
  );
}
