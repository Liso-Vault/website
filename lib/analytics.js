/**
 * Privacy-respecting GA4 marketing analytics for https://lisovault.com ONLY.
 *
 * Strictly scoped to the public marketing website:
 * - Never used in Liso native apps, browser extension, CLI/MCP, or app.lisovault.com.
 * - Only initializes on production hostnames (lisovault.com).
 * - Honors Global Privacy Control (navigator.globalPrivacyControl === true).
 * - Filters automated/headless browsers so synthetic traffic does not pollute funnels.
 * - Disables Google Signals & ad personalization signals.
 * - Loads gtag.js dynamically from bundled JS (no extra inline <script> needed under CSP).
 */

export const MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "G-BGFBXHM31H";

const PRODUCTION_HOSTS = ["lisovault.com"];

const AUTOMATED_USER_AGENT =
  /HeadlessChrome|PhantomJS|Lighthouse|bot\/|bot;|\bbot\b|crawl|spider|slurp/i;
const AUTOMATED_SCREEN_SIZES = ["800x600", "1280x1200", "1600x1600"];

let initialized = false;

export function isAutomatedBrowser() {
  if (typeof navigator === "undefined") return false;
  if (navigator.webdriver === true) return true;
  if (AUTOMATED_USER_AGENT.test(navigator.userAgent || "")) return true;
  if (typeof screen === "undefined") return false;
  return AUTOMATED_SCREEN_SIZES.includes(`${screen.width}x${screen.height}`);
}

export function isGlobalPrivacyControlEnabled() {
  if (typeof navigator === "undefined") return false;
  return navigator.globalPrivacyControl === true;
}

function onProduction() {
  return (
    typeof window !== "undefined" &&
    PRODUCTION_HOSTS.includes(window.location.hostname)
  );
}

function canTrack() {
  return (
    onProduction() &&
    Boolean(MEASUREMENT_ID) &&
    !isAutomatedBrowser() &&
    !isGlobalPrivacyControlEnabled()
  );
}

export function deviceOs() {
  if (typeof navigator === "undefined") return "other";
  const ua = navigator.userAgent || "";
  if (/iPhone|iPad|iPod/i.test(ua)) return "ios";
  if (/Android/i.test(ua)) return "android";
  if (/Mac OS X|Macintosh/i.test(ua)) return "macos";
  if (/Windows/i.test(ua)) return "windows";
  if (/CrOS/i.test(ua)) return "chromeos";
  if (/Linux/i.test(ua)) return "linux";
  return "other";
}

export function ctaStore(store) {
  if (store === "app_store" || store === "mac_app_store") return "ios";
  if (store === "google_play") return "android";
  return "web";
}

export function deviceStore() {
  const os = deviceOs();
  return os === "ios" || os === "android" ? os : "web";
}

export function initAnalytics() {
  if (initialized || !canTrack()) return;
  initialized = true;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // Google's gtag command queue requires Arguments objects, not plain arrays.
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", MEASUREMENT_ID, {
    send_page_view: false,
    anonymize_ip: true,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const existing = document.querySelector(
    `script[src^="https://www.googletagmanager.com/gtag/js?id="]`
  );
  if (!existing) {
    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      MEASUREMENT_ID
    )}`;
    document.head.appendChild(script);
  }
}

export function trackPageView(path) {
  if (!canTrack()) return;
  initAnalytics();
  if (!window.gtag) return;
  const cleanPath = (path || window.location.pathname).split(/[?#]/)[0] || "/";
  window.gtag("event", "page_view", {
    page_path: cleanPath,
    page_location: window.location.origin + cleanPath,
    page_title: typeof document !== "undefined" ? document.title : undefined,
    send_to: MEASUREMENT_ID,
  });
}

/**
 * Primary outbound conversion event (Web App, App Store, Mac App Store, Google Play, GitHub).
 */
export function trackStoreClick(store, placement = "inline", linkUrl) {
  if (!canTrack()) return;
  initAnalytics();
  if (!window.gtag) return;
  const pagePath = window.location.pathname;
  window.gtag("event", "store_click", {
    store,
    placement,
    page_path: pagePath,
    page_location: window.location.origin + pagePath,
    device_os: deviceOs(),
    link_url: linkUrl || window.location.href,
    send_to: MEASUREMENT_ID,
    transport_type: "beacon",
  });
}

/**
 * Shared Stackwares CTA funnel event (`cta_click`).
 */
export function trackCta(cta, placement, store = deviceStore()) {
  if (!canTrack()) return;
  initAnalytics();
  if (!window.gtag) return;
  const page = window.location.pathname;
  window.gtag("event", "cta_click", {
    cta,
    store,
    location: placement,
    placement,
    page,
    page_path: page,
    send_to: MEASUREMENT_ID,
    transport_type: "beacon",
  });
}

/**
 * Convenience helper for store / web-app / GitHub buttons: emits both `store_click` and `cta_click`.
 */
export function trackOutboundConversion({ store, placement, linkUrl, cta }) {
  trackStoreClick(store, placement, linkUrl);
  trackCta(cta || store, placement, ctaStore(store));
}

export function trackPricingCadence(cadence) {
  if (!canTrack()) return;
  initAnalytics();
  if (!window.gtag) return;
  window.gtag("event", "pricing_cadence_toggle", {
    cadence,
    page_path: window.location.pathname,
    send_to: MEASUREMENT_ID,
  });
}

export function trackPricingPlanClick({ plan, cadence, linkUrl, placement = "pricing_card" }) {
  if (!canTrack()) return;
  initAnalytics();
  if (!window.gtag) return;
  const pagePath = window.location.pathname;
  window.gtag("event", "pricing_plan_click", {
    plan,
    cadence,
    placement,
    page_path: pagePath,
    send_to: MEASUREMENT_ID,
    transport_type: "beacon",
  });
  trackStoreClick("web_app", `${placement}_${plan}`, linkUrl);
  trackCta(`pricing_${plan}`, placement, "web");
}

export function trackTourScene(scene) {
  if (!canTrack()) return;
  initAnalytics();
  if (!window.gtag) return;
  window.gtag("event", "tour_scene_select", {
    scene,
    page_path: window.location.pathname,
    send_to: MEASUREMENT_ID,
  });
}

export function trackDevMcpTab(tab) {
  if (!canTrack()) return;
  initAnalytics();
  if (!window.gtag) return;
  window.gtag("event", "dev_mcp_tab_select", {
    tab,
    page_path: window.location.pathname,
    send_to: MEASUREMENT_ID,
  });
}

export function trackFaqOpen(question) {
  if (!canTrack()) return;
  initAnalytics();
  if (!window.gtag) return;
  window.gtag("event", "faq_open", {
    question: String(question || "").slice(0, 100),
    page_path: window.location.pathname,
    send_to: MEASUREMENT_ID,
  });
}

/**
 * The film player (components/film): open, watch progress (25/50/75/100) and the CTAs inside it.
 */
export function trackFilm(action, params = {}) {
  if (!canTrack()) return;
  initAnalytics();
  if (!window.gtag) return;
  window.gtag("event", `film_${action}`, {
    ...params,
    page_path: window.location.pathname,
    send_to: MEASUREMENT_ID,
    transport_type: "beacon",
  });
}
