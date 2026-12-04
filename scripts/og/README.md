# Liso Open Graph cards

Regenerate every 1200×630 card from the definitions in `cards.json` with:

```sh
npm install --prefix scripts/og && npm run --prefix scripts/og generate
```

The generator uses locally installed `sharp` and the bundled Liso app icon in `assets/`. It does
not make network requests while rendering. Text uses the host system sans and monospace font
fallbacks (SF Pro / Segoe UI / Arial and SF Mono / Menlo / Consolas); no external font files are
required. Card copy is kept in `cards.json` and follows the marketing pages and their source data.

Other card sets reuse this renderer: `node scripts/og/generate.mjs --cards <file.json> --out <dir>`.
A card may set `file` (output path relative to `--out`), `domain` (pill text) and `brand`
(wordmark). The Liso app and docs cards live in `liso-flutter/scripts/og/cards.json`.
