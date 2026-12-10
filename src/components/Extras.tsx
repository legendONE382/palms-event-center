import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { waLink } from "../lib/contact";
import { useDrawer } from "../lib/drawer";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Dismissible minimal cookie notice card, positioned above the bottom dock on mobile. */
export function CookieNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = !!localStorage.getItem("palms-cookie");
    } catch {
      /* storage unavailable */
    }
    if (seen) return;
    const t = setTimeout(() => setShow(true), 1600);
    return () => clearTimeout(t);
  }, []);

  const dismiss = (v: string) => {
    try {
      localStorage.setItem("palms-cookie", v);
    } catch {
      /* ignore */
    }
    setShow(false);
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          role="dialog"
          aria-label="Cookie notice"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.5, ease: [0.22, 0.8, 0.2, 1] }}
          className="above-dock fixed left-3 right-3 z-40 border border-ink/15 bg-alabaster p-4 text-ink shadow-2xl shadow-wine/30 md:left-auto md:right-6 md:w-[20rem] md:p-5"
        >
          <p className="micro mb-1 text-[0.55rem] text-magenta">Cookies</p>
          <p className="pr-6 text-[0.8rem] leading-relaxed text-ink/75">
            Essential cookies are used to remember your preferences.
          </p>
          <div className="mt-3.5 flex gap-2.5">
            <button
              type="button"
              onClick={() => dismiss("accepted")}
              className="micro min-h-[38px] rounded-full bg-wine px-5 text-[0.58rem] text-alabaster transition-colors hover:bg-magenta"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => dismiss("dismissed")}
              className="micro min-h-[38px] rounded-full border border-ink/30 px-4 text-[0.58rem] transition-colors hover:bg-ink hover:text-alabaster"
            >
              Decline
            </button>
          </div>
          <button
            type="button"
            onClick={() => dismiss("dismissed")}
            aria-label="Dismiss cookie notice"
            className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center text-lg leading-none text-ink/50 hover:text-ink"
          >
            ×
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/**
 * Persistent WhatsApp button on desktop (bottom-left) + thumb-friendly dual action dock
 * on mobile (WhatsApp + Hold Date) with iOS safe-area support.
 */
export function WhatsAppButton() {
  const { state, openDrawer, contextualWaText } = useDrawer();
  const hasDossier = !!state.dossier;

  return (
    <div
      className="dock-bottom fixed inset-x-3 z-40 flex items-center justify-between gap-2.5 transition-opacity duration-300 md:inset-x-auto md:left-6"
      style={{
        opacity: state.open ? 0 : 1,
        pointerEvents: state.open ? "none" : "auto",
      }}
    >
      <a
        href={waLink(contextualWaText)}
        target="_blank"
        rel="noreferrer"
        data-cursor="WHATSAPP"
        aria-label={hasDossier ? "Send your event brief on WhatsApp" : "Enquire on WhatsApp"}
        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-ink shadow-xl shadow-wine-deep/30 ring-1 ring-ink/10 transition-transform active:scale-95 md:flex-none md:px-4 md:py-3 md:hover:-translate-y-0.5"
      >
        <span className="relative flex items-center justify-center">
          <WhatsAppIcon className="h-5 w-5" />
          {hasDossier && (
            <span
              aria-hidden="true"
              className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-wine ring-2 ring-[#25D366]"
            />
          )}
        </span>
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.16em]">
          {hasDossier ? "Send brief" : "WhatsApp"}
        </span>
      </a>

      {/* Mobile-only instant Hold Date thumb button */}
      <button
        type="button"
        onClick={() => openDrawer("inquiry")}
        className="micro inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-alabaster/30 bg-wine px-4 py-2.5 text-[0.62rem] tracking-[0.2em] text-alabaster shadow-xl shadow-wine-deep/30 transition-transform active:scale-95 md:hidden"
      >
        {hasDossier ? "Review brief" : "Inquire"}
      </button>
    </div>
  );
}
