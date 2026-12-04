// The Liso film ("the film"): hand-written facts and the narration transcript.
//
// The media itself (encodes, posters) lives in the liso-site-media R2 bucket behind
// https://media.lisovault.com. scripts/film-publish.mjs encodes the masters, uploads them under
// content-hashed keys, and writes the generated files:
//   - lib/filmManifest.json   (what the site renders: URLs, sizes, codec strings)
//   - public/app/film.json    (the remote config the Liso apps read; its schema is a contract)
//   - public/film/<version>.en.vtt (caption track built from TRANSCRIPT below)
//
// Narration timing comes from the film project (Marketing/liso/showreel: vo-lines.json for the
// words, src/film/words.json for word timing, src/film/grid.ts for where each line sits).

export const FILM = {
  version: "v5",
  durationS: 102,
  durationIso: "PT1M42S",
  durationLabel: "1:42",
  updated: "2026-12-04",
  uploadDate: "2026-12-04T12:00:00+00:00",
  title: "Liso: the film",
  // One sentence for cards, JSON-LD and the gallery.
  description:
    "A 102-second tour of Liso: a password manager that encrypts your vault on your device with post-quantum encryption, syncs it to all your devices in real time, and keeps the key with you.",
  // Masters (H.264 60 fps, AAC, -14 LUFS) rendered by the film project.
  masters: {
    dir: "~/Desktop/Projects/Marketing/liso/out/review",
    landscape: "liso-film-v5-1920x1080",
    portrait: "liso-film-v5-1080x1920",
  },
};

// The narration, line by line. start/end are seconds from 0:00 (first word start, last word end).
// The film burns these same words in as on-screen captions.
export const TRANSCRIPT = [
  { start: 0.3, end: 2.74, text: "One password, used everywhere." },
  { start: 4.34, end: 7.02, text: "One leak, and it opens everything." },
  { start: 10.46, end: 11.44, text: "Meet Liso." },
  { start: 12.41, end: 15.94, text: "Every password, card and note, in one vault." },
  { start: 18.31, end: 21.82, text: "Bring everything over from your old password manager in minutes." },
  { start: 22.31, end: 26.82, text: "It's encrypted on your device, post-quantum, so our server only sees noise." },
  { start: 28.33, end: 31.14, text: "Then it syncs to all your devices, in real time." },
  { start: 34.32, end: 37.34, text: "No email, no username. Just scan." },
  { start: 38.31, end: 42.36, text: "Two-factor codes, built in. Strong passwords, in one tap." },
  { start: 44.31, end: 46.68, text: "Breach checks never send your passwords." },
  { start: 48.31, end: 50.1, text: "Your files are encrypted too." },
  { start: 52.2, end: 56.28, text: "Keep your crypto seed phrases safe, and check addresses before you send." },
  { start: 56.38, end: 58.38, text: "Share vaults with the people you trust," },
  { start: 60.02, end: 61.48, text: "even in an emergency." },
  { start: 62.31, end: 64.6, text: "On your desktop, it's one shortcut away." },
  { start: 66.31, end: 68.82, text: "In your browser, it fills your logins." },
  { start: 70.32, end: 73.34, text: "On your phone, it fills your logins with a glance." },
  { start: 74.3, end: 78.42, text: "When an AI agent or your terminal needs a secret, you approve it." },
  { start: 80.31, end: 84.86, text: "Use our cloud, your own server, or no cloud at all." },
  { start: 86.33, end: 88.94, text: "It's open source, with no tracking. Ever." },
  { start: 90.3, end: 91.78, text: "On every device you own." },
  { start: 94.82, end: 97.28, text: "Liso. Only you hold the key." },
];

export function transcriptText() {
  return TRANSCRIPT.map((c) => c.text).join(" ");
}

function vttTime(s) {
  const ms = Math.round(s * 1000);
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const sec = Math.floor((ms % 60000) / 1000);
  const rest = ms % 1000;
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(h)}:${p(m)}:${p(sec)}.${p(rest, 3)}`;
}

// WebVTT: each cue holds a little past the last word (up to 0.6 s, never into the next cue) so short
// lines stay readable.
export function buildVtt() {
  const cues = TRANSCRIPT.map((c, i) => {
    const next = TRANSCRIPT[i + 1];
    const end = Math.min(c.end + 0.6, next ? next.start - 0.05 : FILM.durationS);
    return `${i + 1}\n${vttTime(c.start)} --> ${vttTime(end)}\n${c.text}`;
  });
  return `WEBVTT - ${FILM.title} (${FILM.version}), English narration\n\n${cues.join("\n\n")}\n`;
}
