import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import manifest from "../../lib/filmManifest.json";
import { FILM } from "../../lib/film.mjs";
import { SITE } from "../../lib/siteConfig";
import { trackFilm, trackOutboundConversion } from "../../lib/analytics";

// One film player per page: a native <dialog> holding an empty <video>. Nothing is fetched until a
// click: the click handler picks the cut, adds the <source>s, opens the dialog and calls play() in the
// same gesture, so sound is on and iOS Safari allows it. Upright phones (≤600 px wide) get the 9:16 cut.

const FilmContext = createContext({ open: () => {} });
export const useFilm = () => useContext(FilmContext);

const PORTRAIT_QUERY = "(max-width: 600px) and (orientation: portrait)";
const MILESTONES = [25, 50, 75, 100];

function PlayGlyph({ className = "h-5 w-5" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l10.6-6.86a1 1 0 0 0 0-1.7L9.52 4.29A1 1 0 0 0 8 5.14z" />
    </svg>
  );
}

function CloseGlyph() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

export function FilmProvider({ children }) {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const session = useRef({ placement: "", cut: "landscape", seen: new Set() });
  const [cut, setCut] = useState("landscape");
  const [ended, setEnded] = useState(false);
  const [failed, setFailed] = useState(false);

  const stop = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    // Drop the sources and reload so the browser aborts any download in flight.
    v.querySelectorAll("source").forEach((s) => s.remove());
    v.removeAttribute("src");
    v.removeAttribute("poster");
    v.load();
  }, []);

  const open = useCallback((placement = "unknown", startAt = 0) => {
    const d = dialogRef.current;
    const v = videoRef.current;
    if (!d || !v) return;
    const next = window.matchMedia(PORTRAIT_QUERY).matches ? "portrait" : "landscape";
    const media = manifest[next];
    session.current = { placement, cut: next, seen: new Set() };
    setCut(next);
    setEnded(false);
    setFailed(false);

    v.querySelectorAll("source").forEach((s) => s.remove());
    for (const s of media.sources) {
      const el = document.createElement("source");
      el.src = s.url;
      el.type = s.codecs ? `${s.type}; codecs="${s.codecs}"` : s.type;
      v.insertBefore(el, v.querySelector("track"));
    }
    v.poster = media.posterWebp;
    v.load();
    if (startAt > 0) {
      const seek = () => {
        v.currentTime = startAt;
        v.removeEventListener("loadedmetadata", seek);
      };
      v.addEventListener("loadedmetadata", seek);
    }
    if (!d.open) d.showModal();
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
    trackFilm("open", { placement, cut: next, start_at: Math.round(startAt) });
  }, []);

  const close = useCallback(() => {
    const d = dialogRef.current;
    if (d && d.open) d.close();
  }, []);

  useEffect(() => {
    const d = dialogRef.current;
    const v = videoRef.current;
    if (!d || !v) return undefined;
    const onClose = () => {
      stop();
      setEnded(false);
    };
    const onTime = () => {
      if (!v.duration) return;
      const pct = (v.currentTime / v.duration) * 100;
      for (const m of MILESTONES) {
        if (pct >= (m === 100 ? 99 : m) && !session.current.seen.has(m)) {
          session.current.seen.add(m);
          trackFilm("progress", { percent: m, placement: session.current.placement, cut: session.current.cut });
        }
      }
    };
    const onEnded = () => setEnded(true);
    const onPlay = () => setEnded(false);
    // An error on the last <source> means no format could play.
    const lastSourceError = (e) => {
      const sources = v.querySelectorAll("source");
      if (e.target && e.target === sources[sources.length - 1]) setFailed(true);
    };
    d.addEventListener("close", onClose);
    v.addEventListener("timeupdate", onTime);
    v.addEventListener("ended", onEnded);
    v.addEventListener("play", onPlay);
    v.addEventListener("error", lastSourceError, true);
    return () => {
      d.removeEventListener("close", onClose);
      v.removeEventListener("timeupdate", onTime);
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("play", onPlay);
      v.removeEventListener("error", lastSourceError, true);
    };
  }, [stop]);

  const replay = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    setEnded(false);
    v.play().catch(() => {});
    trackFilm("replay", { placement: session.current.placement, cut: session.current.cut });
  };

  const openWebApp = (where) => {
    trackFilm("cta", { cta: "open_web_app", where, cut: session.current.cut });
    trackOutboundConversion({ store: "web_app", placement: `film_${where}`, linkUrl: SITE.webAppUrl, cta: "open_web_app" });
  };

  const portrait = cut === "portrait";
  const fallbackMp4 = manifest[cut].mp4;

  return (
    <FilmContext.Provider value={{ open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-label={`${FILM.title} (${FILM.durationLabel})`}
        className="film-dialog"
        onClick={(e) => {
          // A click on the dim area around the player closes it.
          if (e.target === e.currentTarget || e.target.dataset?.filmBackdrop !== undefined) close();
        }}
      >
        <div data-film-backdrop="" className="film-stage">
          <div className={`film-frame ${portrait ? "film-frame--portrait" : "film-frame--landscape"}`}>
            <div className="film-bar">
              <p className="min-w-0 truncate text-sm font-medium text-white">
                {FILM.title}
                <span className="ml-2 font-mono text-xs text-white/55">{FILM.durationLabel}</span>
              </p>
              <button type="button" onClick={close} className="film-close" aria-label="Close the film">
                <CloseGlyph />
              </button>
            </div>

            <div className="film-screen">
              {/* No sources until a click: an empty <video> fetches nothing. */}
              <video
                ref={videoRef}
                controls
                playsInline
                preload="none"
                className="h-full w-full bg-black object-contain"
              >
                <track kind="captions" src={manifest.vtt} srcLang="en" label="English" />
              </video>

              {ended && (
                <div className="film-end">
                  <p className="text-lg sm:text-xl font-semibold text-white">Only you hold the key.</p>
                  <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                    <a href={SITE.webAppUrl} onClick={() => openWebApp("end")} className="liso-btn-primary">
                      Open Web App
                    </a>
                    <button type="button" onClick={replay} className="film-ghost-btn">
                      Watch again
                    </button>
                  </div>
                </div>
              )}

              {failed && (
                <div className="film-end">
                  <p className="text-sm text-white/80">The film couldn&apos;t play here.</p>
                  <a href={fallbackMp4} className="mt-4 film-ghost-btn" target="_blank" rel="noopener noreferrer">
                    Open the MP4
                  </a>
                </div>
              )}
            </div>

            <div className="film-cta">
              <p className="hidden sm:block text-xs text-white/55">Free to start · Open source · No email needed</p>
              <div className="flex w-full sm:w-auto items-center justify-center gap-2">
                <a href={SITE.webAppUrl} onClick={() => openWebApp("bar")} className="liso-btn-primary !px-5 !py-2.5 !text-xs">
                  Open Web App
                </a>
                <a href="/#downloads" onClick={close} className="film-ghost-btn !px-5 !py-2.5 !text-xs">
                  Get the apps
                </a>
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </FilmContext.Provider>
  );
}

// The click-to-play poster. Only a lazy poster image loads with the page; the video loads on click.
export function FilmFacade({ placement, className = "", sizes = "(min-width: 1152px) 1088px, 100vw" }) {
  const { open } = useFilm();
  const l = manifest.landscape;
  return (
    <button
      type="button"
      onClick={() => open(placement)}
      aria-label={`Play ${FILM.title}, ${FILM.durationLabel}, with sound`}
      className={`film-facade group ${className}`}
    >
      <picture>
        <source type="image/webp" srcSet={`${l.posterWebpSmall.url} ${l.posterWebpSmall.width}w, ${l.posterWebp} ${l.width}w`} sizes={sizes} />
        <img
          src={l.posterJpg}
          width={l.width}
          height={l.height}
          loading="lazy"
          decoding="async"
          alt="Liso logo and the line “Only you hold the key.” on an emerald labyrinth: the end card of the Liso film"
          className="block h-auto w-full aspect-video object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transform-none"
        />
      </picture>
      <span aria-hidden="true" className="film-facade-scrim" />
      <span className="absolute left-4 bottom-4 sm:left-7 sm:bottom-7 flex items-center gap-3 sm:gap-4 text-left">
        <span className="film-play">
          <PlayGlyph className="h-5 w-5 sm:h-6 sm:w-6 translate-x-[1px]" />
        </span>
        <span className="flex flex-col">
          <span className="text-sm sm:text-base font-semibold text-white">Watch the film</span>
          <span className="mt-0.5 font-mono text-[11px] sm:text-xs text-white/65">
            {FILM.durationLabel} · sound on
          </span>
        </span>
      </span>
    </button>
  );
}

// A small "▶ Watch the film · 1:42" pill for heroes and nav-adjacent spots.
export function WatchFilmButton({ placement, className = "" }) {
  const { open } = useFilm();
  return (
    <button
      type="button"
      onClick={() => open(placement)}
      className={`group inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-xs font-medium border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/[0.04] text-[#141414] dark:text-[#E8F5EE] hover:border-[#00A465] dark:hover:border-[#02F297] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02F297] ${className}`}
    >
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full liso-gradient text-[#0B1410]">
        <PlayGlyph className="h-3 w-3 translate-x-[0.5px]" />
      </span>
      <span>Watch the film</span>
      <span className="font-mono text-[11px] text-[#6B7670] dark:text-[#8E9993]">{FILM.durationLabel}</span>
    </button>
  );
}

// "0:12"-style timestamp buttons for the transcript; they open the player at that moment.
export function FilmTimestamp({ seconds, placement = "transcript" }) {
  const { open } = useFilm();
  const s = Math.floor(seconds);
  const label = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
  return (
    <button
      type="button"
      onClick={() => open(placement, Math.max(0, seconds - 0.3))}
      className="font-mono text-xs tabular-nums text-[#00A465] dark:text-[#02F297] hover:underline underline-offset-4"
      aria-label={`Play from ${label}`}
    >
      {label}
    </button>
  );
}
