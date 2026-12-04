import { useEffect } from "react";
import { useRouter } from "next/router";
import { ThemeProvider } from "next-themes";
import { initAnalytics, trackPageView } from "../lib/analytics";
import { FilmProvider } from "../components/film/FilmPlayer";
import "../styles/globals.css";

function MyApp({ Component, pageProps }) {
  const router = useRouter();

  useEffect(() => {
    initAnalytics();
    trackPageView(window.location.pathname);

    const handleRouteChange = (url) => {
      trackPageView(url);
    };
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <FilmProvider>
        <Component {...pageProps} />
      </FilmProvider>
    </ThemeProvider>
  );
}

export default MyApp;
