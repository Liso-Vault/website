const FALLBACK_STATS = {
  stars: 105,
  forks: 10,
};

let cachedPromise = null;

export function formatStarCount(count) {
  if (typeof count !== "number" || !Number.isFinite(count) || count <= 0) {
    return null;
  }
  if (count >= 1000) {
    const k = count / 1000;
    return `${k >= 10 ? Math.round(k) : k.toFixed(1).replace(/\.0$/, "")}k`;
  }
  return String(count);
}

/**
 * Fetches public repository stats for Liso-Vault/liso at build time only.
 * Visitors' browsers never contact GitHub, keeping zero third-party requests
 * and preserving our strict connect-src 'self' CSP.
 */
export async function getGithubStats() {
  if (!cachedPromise) {
    cachedPromise = (async () => {
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4000);
        const headers = {
          Accept: "application/vnd.github+json",
          "User-Agent": "lisovault-website-build",
        };
        if (process.env.GITHUB_TOKEN) {
          headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
        }
        const res = await fetch("https://api.github.com/repos/Liso-Vault/liso", {
          headers,
          signal: controller.signal,
        });
        clearTimeout(timer);
        if (!res.ok) return FALLBACK_STATS;
        const data = await res.json();
        const stars =
          typeof data.stargazers_count === "number"
            ? data.stargazers_count
            : FALLBACK_STATS.stars;
        const forks =
          typeof data.forks_count === "number"
            ? data.forks_count
            : FALLBACK_STATS.forks;
        return { stars, forks };
      } catch {
        return FALLBACK_STATS;
      }
    })();
  }
  return cachedPromise;
}
