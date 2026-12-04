import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
// Usage: node generate.mjs [--cards <file.json>] [--out <dir>]
// Defaults render this site's cards.json into public/og. A card may set
// "file" (path relative to --out), "domain" (pill text) and "brand" (wordmark).
const arg = (name) => {
  const i = process.argv.indexOf(name);
  return i > -1 ? process.argv[i + 1] : null;
};
const cardsFile = arg("--cards") ? path.resolve(arg("--cards")) : path.join(here, "cards.json");
const output = arg("--out") ? path.resolve(arg("--out")) : path.join(root, "public/og");
const cards = JSON.parse(await readFile(cardsFile, "utf8"));
const icon = (await readFile(path.join(here, "assets/liso-icon.png"))).toString("base64");

const C = {
  bg: "#0b100d", panel: "#101713", panel2: "#151f19", stroke: "#26362e",
  white: "#f4f7f5", muted: "#a6b2ab", dim: "#718078", green: "#02f297",
  greenDark: "#14372a", rule: "#1d2a23",
};
const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const text = (x, y, value, size, fill, extra = "") => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${extra}>${esc(value)}</text>`;
const mono = `font-family="SFMono-Regular,Menlo,Monaco,Consolas,monospace"`;
const sans = `font-family="SF Pro Display,SF Pro Text,Segoe UI,Arial,sans-serif"`;

function wrap(value, width, size, monoFont = false) {
  const max = Math.max(8, Math.floor(width / (size * (monoFont ? 0.61 : 0.54))));
  const words = String(value).split(/\s+/).flatMap((w) => (w.length > max && w.includes("-") ? w.replace(/-/g, "-\u0000").split("\u0000") : [w]));
  const lines = [];
  let line = "";
  for (const word of words) {
    const next = line ? (line.endsWith("-") ? `${line}${word}` : `${line} ${word}`) : word;
    if (next.length > max && line) { lines.push(line); line = word; }
    else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function wrappedText(x, y, value, size, fill, width, leading = 1.25, monoFont = false) {
  const lines = wrap(value, width, size, monoFont);
  const family = monoFont ? mono : sans;
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" ${family}>${lines.map((line, i) => `<tspan x="${x}" dy="${i ? size * leading : 0}">${esc(line)}</tspan>`).join("")}</text>`;
}

function pill(x, y, label) {
  const w = Math.max(88, label.length * 8.1 + 30);
  return { w, svg: `<rect x="${x}" y="${y}" width="${w}" height="34" rx="17" fill="#0e1712" stroke="${C.stroke}"/>${text(x + w / 2, y + 22.5, label, 12.5, C.green, `text-anchor="middle" ${mono} font-weight="600" letter-spacing=".15"`)}` };
}

function panelRows(rows, top, left, width, bottom) {
  const gap = 6;
  const rowH = (bottom - top - (rows.length - 1) * gap) / rows.length;
  let svg = "";
  rows.forEach(([label, value], i) => {
    const y = top + i * (rowH + gap);
    svg += `<rect x="${left}" y="${y}" width="${width}" height="${rowH}" rx="13" fill="${i % 2 ? C.panel : C.panel2}" stroke="${C.stroke}"/>`;
    svg += text(left + 16, y + 24, label, 12.5, C.green, `${mono} letter-spacing=".25" font-weight="600"`);
    svg += wrappedText(left + 16, y + 49, value, 20, C.white, width - 32, 1.12);
  });
  return svg;
}

function compareRows(rows, top, left, width, bottom, otherLabel = "OTHER") {
  const gap = 6;
  const rowH = (bottom - top - (rows.length - 1) * gap) / rows.length;
  const colW = (width - 44) / 2;
  let svg = "";
  rows.forEach(([criterion, liso, other], i) => {
    const y = top + i * (rowH + gap);
    svg += `<rect x="${left}" y="${y}" width="${width}" height="${rowH}" rx="12" fill="${i % 2 ? C.panel : C.panel2}" stroke="${C.stroke}"/>`;
    svg += text(left + 14, y + 20, criterion, 11.5, C.dim, `${mono} letter-spacing=".3" font-weight="600"`);
    svg += text(left + 14, y + 42, "LISO 2", 11.5, C.green, `${mono} letter-spacing=".25"`);
    svg += wrappedText(left + 14, y + 63, liso, 20, C.white, colW - 10, 1.08);
    const ox = left + colW + 30;
    svg += text(ox, y + 42, otherLabel, 11.5, C.muted, `${mono} letter-spacing=".25"`);
    svg += wrappedText(ox, y + 63, other, 20, C.white, colW - 12, 1.08);
    svg += `<path d="M${left + colW + 14} ${y + 39}v${rowH - 50}" stroke="${C.stroke}"/>`;
  });
  return svg;
}

function entropyMeter() {
  const x = 726, y = 177, w = 392, h = 92;
  const thresholds = ["0", "30", "50", "70", "90+"];
  const segmentW = 68;
  const gap = 5;
  const colors = ["#20372d", "#234a37", "#236b43", "#178a50", C.green];
  let svg = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="13" fill="${C.panel2}" stroke="${C.stroke}"/>`;
  svg += text(x + 16, y + 22, "EFFECTIVE ENTROPY BITS", 12.5, C.green, `${mono} letter-spacing=".25" font-weight="600"`);
  thresholds.forEach((value, i) => {
    const sx = x + 16 + i * (segmentW + gap);
    svg += `<rect x="${sx}" y="${y + 34}" width="${segmentW}" height="11" rx="5.5" fill="${colors[i]}"/>`;
    svg += text(sx + segmentW / 2, y + 66, value, 11.5, C.muted, `text-anchor="middle" ${mono}`);
  });
  return svg;
}

function render(card) {
  const x0 = 66;
  const brand = card.brand || "Liso";
  const domain = card.domain || "lisovault.com";
  const domainW = Math.max(160, domain.length * 7.6 + 60);
  const domainX = brand === "Liso" ? 216 : Math.round(120 + brand.length * 14.6 + 26);
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${C.bg}"/>
  <path d="M600 0v630" stroke="#17221c" stroke-width="1"/>
  <image href="data:image/png;base64,${icon}" x="64" y="54" width="44" height="44" preserveAspectRatio="xMidYMid meet"/>
  ${text(120, 85, brand, 27, C.white, `${sans} font-weight="650" letter-spacing="-.5"`)}
  <rect x="${domainX}" y="59" width="${domainW}" height="32" rx="16" fill="#101813" stroke="${C.stroke}"/>
  ${text(domainX + domainW / 2, 79.5, domain, 12, C.muted, `text-anchor="middle" ${mono} letter-spacing=".25"`)}
  ${text(x0, 167, card.eyebrow, 13.5, C.green, `${mono} font-weight="600" letter-spacing=".3"`)}
  ${text(x0, 220, card.lines[0], 42, C.white, `${sans} font-weight="620" letter-spacing="-1.1"`)}
  ${text(x0, 267, card.lines[1], 42, C.green, `${sans} font-weight="620" letter-spacing="-1.1"`)}
  ${wrappedText(x0, 317, card.body, 21, C.muted, 482, 1.3)}
  `;
  let px = 64;
  for (const label of card.pills) {
    const p = pill(px, 443, label);
    svg += p.svg;
    px += p.w + 10;
  }
  svg += `<rect x="708" y="104" width="428" height="426" rx="24" fill="${C.panel}" stroke="${C.stroke}" stroke-width="1.2"/>`;
  svg += `<rect x="726" y="122" width="392" height="42" rx="12" fill="${C.panel2}"/>`;
  svg += `<circle cx="744" cy="143" r="4.5" fill="${C.green}"/>`;
  svg += text(759, 147, card.panelTitle, 13.2, C.white, `${mono} letter-spacing=".25" font-weight="600"`);
  svg += text(1100, 147, card.panelTag, 10.8, C.muted, `text-anchor="end" ${mono} letter-spacing=".2"`);
  svg += card.compare
    ? compareRows(card.compare, 177, 726, 392, 516, card.versus)
    : card.meter
      ? `${entropyMeter()}${panelRows(card.rows, 277, 726, 392, 516)}`
      : panelRows(card.rows, 177, 726, 392, 516);
  svg += `<path d="M64 548.5H1136" stroke="${C.rule}" stroke-width="1.2"/>`;
  svg += text(66, 576, "LISO   /   PRIVATE BY DESIGN", 12.5, C.muted, `${mono} letter-spacing=".3"`);
  svg += text(1104, 576, "V2", 12.5, C.muted, `text-anchor="end" ${mono} letter-spacing=".3"`);
  svg += `</svg>`;
  return svg;
}

await mkdir(output, { recursive: true });
for (const card of cards) {
  const destination = path.join(output, card.file || `${card.key}.png`);
  await mkdir(path.dirname(destination), { recursive: true });
  await sharp(Buffer.from(render(card)))
    .png({ compressionLevel: 9, adaptiveFiltering: true, palette: true, quality: 96 })
    .toFile(destination);
  console.log(path.relative(output, destination));
}
console.log(`Rendered ${cards.length} cards to ${output}`);
