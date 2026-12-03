export default function ScreenshotPlaceholder({ slot, aspect = "aspect-[16/10]" }) {
  if (slot && slot.src) {
    return (
      <figure className={`relative w-full ${aspect} rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-[#141414]`}>
        <img
          src={slot.src}
          alt={slot.alt}
          width={slot.width}
          height={slot.height}
          className="h-full w-full object-cover object-top"
          loading="lazy"
        />
      </figure>
    );
  }

  return (
    <div
      className={`relative w-full ${aspect} rounded-2xl overflow-hidden border border-black/10 dark:border-white/10 bg-white dark:bg-[#1A1A1A] flex flex-col justify-between p-5 sm:p-6`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/15 dark:bg-white/15" />
        </div>
        <span className="text-[11px] font-mono text-[#00A465] dark:text-[#02F297]">
          Liso 2 Interface
        </span>
      </div>

      <div className="my-auto py-4 text-center">
        <p className="text-sm font-semibold text-[#141414] dark:text-white">
          {slot?.label || "Liso 2 App Preview"}
        </p>
        <p className="mt-2 text-xs sm:text-sm text-[#4B5751] dark:text-[#9FA8A3] max-w-sm mx-auto leading-relaxed">
          {slot?.summary ||
            "Unified local-first vault for passwords, 2FA authenticator codes, and end-to-end encrypted files across desktop, mobile, and web."}
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 opacity-60" aria-hidden="true">
        <div className="h-2 rounded-full bg-[#00A465]/40 dark:bg-[#02F297]/30" />
        <div className="h-2 rounded-full bg-black/10 dark:bg-white/10" />
        <div className="h-2 rounded-full bg-black/10 dark:bg-white/10" />
      </div>
    </div>
  );
}
