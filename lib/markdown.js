import React from "react";

function renderInline(text) {
  if (!text) return null;

  // Tokenize links, inline code, bold, italic, and [TBD]/[UNVERIFIED]/[counsel...] markers
  const pattern =
    /(\[(?:TBD|UNVERIFIED|counsel|for counsel)[^\]]*\]|\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|\*([^*]+)\*)/g;

  const nodes = [];
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    const full = match[0];

    if (
      full.startsWith("[TBD") ||
      full.startsWith("[UNVERIFIED") ||
      full.startsWith("[counsel") ||
      full.startsWith("[for counsel")
    ) {
      nodes.push(
        <span
          key={`marker-${key++}`}
          className="inline-block rounded px-1.5 py-0.5 text-xs font-mono bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 align-baseline"
        >
          {full}
        </span>
      );
    } else if (match[2] && match[3]) {
      let href = match[3];
      if (href === "privacy.md") href = "/privacy";
      if (href === "terms.md") href = "/terms";
      const isExternal = href.startsWith("http://") || href.startsWith("https://");
      nodes.push(
        <a
          key={`link-${key++}`}
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-[#00A465] dark:text-[#02F297] underline underline-offset-4 hover:opacity-80"
        >
          {match[2]}
        </a>
      );
    } else if (match[4]) {
      nodes.push(
        <code
          key={`code-${key++}`}
          className="rounded px-1.5 py-0.5 text-[0.88em] font-mono bg-black/[0.06] dark:bg-white/[0.08] text-[#141414] dark:text-[#E8F5EE]"
        >
          {match[4]}
        </code>
      );
    } else if (match[5]) {
      nodes.push(
        <strong key={`strong-${key++}`} className="font-semibold text-[#141414] dark:text-white">
          {renderInline(match[5])}
        </strong>
      );
    } else if (match[6]) {
      nodes.push(
        <em key={`em-${key++}`} className="italic">
          {renderInline(match[6])}
        </em>
      );
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return nodes;
}

export function renderMarkdown(rawMarkdown) {
  // Strip HTML comments (<!-- ... -->)
  const cleaned = rawMarkdown.replace(/<!--[\s\S]*?-->/g, "").trim();
  const lines = cleaned.split(/\r?\n/);

  const elements = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Skip blank lines
    if (!line.trim()) {
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) {
      elements.push(
        <hr key={`hr-${key++}`} className="my-8 border-black/10 dark:border-white/10" />
      );
      i++;
      continue;
    }

    // Headings
    const headingMatch = line.match(/^(#{1,3})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2].trim();
      if (level === 1) {
        elements.push(
          <h1
            key={`h1-${key++}`}
            className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#141414] dark:text-white mb-4"
          >
            {renderInline(content)}
          </h1>
        );
      } else if (level === 2) {
        elements.push(
          <h2
            key={`h2-${key++}`}
            className="text-xl sm:text-2xl font-semibold tracking-tight text-[#141414] dark:text-white mt-10 mb-4 pt-6 border-t border-black/10 dark:border-white/10"
          >
            {renderInline(content)}
          </h2>
        );
      } else {
        elements.push(
          <h3
            key={`h3-${key++}`}
            className="text-lg font-semibold text-[#141414] dark:text-white mt-6 mb-3"
          >
            {renderInline(content)}
          </h3>
        );
      }
      i++;
      continue;
    }

    // Tables
    if (line.trim().startsWith("|") && i + 1 < lines.length && /^\|[\s-:|]+\|$/.test(lines[i + 1].trim())) {
      const parseRow = (row) =>
        row
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((cell) => cell.trim());

      const headers = parseRow(line);
      i += 2; // skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(parseRow(lines[i]));
        i++;
      }

      elements.push(
        <div key={`table-${key++}`} className="my-6 overflow-x-auto rounded-xl border border-black/10 dark:border-white/10">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-black/[0.03] dark:bg-white/[0.04] border-b border-black/10 dark:border-white/10">
                {headers.map((h, idx) => (
                  <th key={idx} className="px-4 py-3 font-semibold text-[#141414] dark:text-white">
                    {renderInline(h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/10 dark:divide-white/10">
              {rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <td key={cIdx} className="px-4 py-3 text-[#3E4843] dark:text-[#B5C0BA] align-top">
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Unordered list
    if (/^\s*-\s+/.test(line)) {
      const items = [];
      while (i < lines.length && (/^\s*-\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length > 0))) {
        if (/^\s*-\s+/.test(lines[i])) {
          items.push(lines[i].replace(/^\s*-\s+/, "").trim());
        } else {
          items[items.length - 1] += " " + lines[i].trim();
        }
        i++;
      }
      elements.push(
        <ul key={`ul-${key++}`} className="my-4 space-y-2.5 pl-5 list-disc marker:text-[#00A465] dark:marker:text-[#02F297]">
          {items.map((item, idx) => (
            <li key={idx} className="text-[#3E4843] dark:text-[#B5C0BA] leading-relaxed">
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Paragraph (join wrapped lines)
    const paraLines = [];
    while (
      i < lines.length &&
      lines[i].trim() !== "" &&
      !/^#{1,3}\s+/.test(lines[i]) &&
      !/^\s*-\s+/.test(lines[i]) &&
      !/^---+$/.test(lines[i].trim()) &&
      !lines[i].trim().startsWith("|")
    ) {
      paraLines.push(lines[i].trim());
      i++;
    }
    if (paraLines.length > 0) {
      elements.push(
        <p key={`p-${key++}`} className="my-4 text-[#3E4843] dark:text-[#B5C0BA] leading-relaxed">
          {renderInline(paraLines.join(" "))}
        </p>
      );
    }
  }

  return elements;
}
