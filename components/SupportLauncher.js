import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/router";

const SupportChat = dynamic(() => import("./SupportChat"), {
  ssr: false,
  loading: () => null,
});

export default function SupportLauncher() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [hiddenOnHero, setHiddenOnHero] = useState(false);

  const isSupportPage = router.pathname === "/support";
  const isHomePage = router.pathname === "/";

  // Hide the floating launcher while the homepage hero is visible (Casama Help UX)
  useEffect(() => {
    if (!isHomePage) {
      setHiddenOnHero(false);
      return undefined;
    }

    const hero = document.querySelector("main section");
    if (!hero || typeof IntersectionObserver === "undefined") {
      setHiddenOnHero(false);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setHiddenOnHero(entry.isIntersecting);
        }
      },
      { threshold: 0.2 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHomePage]);

  // Close floating panel when navigating to /support (where chat is inline)
  useEffect(() => {
    if (isSupportPage && open) {
      setOpen(false);
    }
  }, [isSupportPage, open]);

  if (isSupportPage) return null;

  if (open) {
    return <SupportChat onClose={() => setOpen(false)} />;
  }

  return (
    <button
      type="button"
      onClick={() => setOpen(true)}
      aria-label="Open Liso Help chat"
      aria-haspopup="dialog"
      className={`fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium shadow-lg border border-black/15 dark:border-white/15 bg-white/95 dark:bg-[#1B1B1B]/95 backdrop-blur-md text-[#141414] dark:text-white hover:border-[#00A465] dark:hover:border-[#02F297] transition-all duration-200 ${
        hiddenOnHero ? "opacity-0 pointer-events-none translate-y-2" : "opacity-100 translate-y-0"
      }`}
    >
      <span
        aria-hidden="true"
        className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#00A465]/15 dark:bg-[#02F297]/15 text-[#00A465] dark:text-[#02F297] text-xs font-bold"
      >
        ?
      </span>
      <span>Ask Liso</span>
    </button>
  );
}
