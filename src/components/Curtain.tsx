import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { venue } from "../venue.config";
import { reducedMotion } from "../lib/contact";
import { PalmMark } from "./ArchitecturalArt";

/** Brief theatrical velvet curtain on first arrival. Non-blocking; skips on reduced motion. */
export function Curtain() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") return false;
    if (reducedMotion()) return false;
    try {
      return !sessionStorage.getItem("palms-entered");
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem("palms-entered", "1");
      } catch {
        /* ignore */
      }
    }, 720);
    return () => clearTimeout(t);
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    try {
      sessionStorage.setItem("palms-entered", "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="presentation"
          onClick={dismiss}
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-wine-deep text-alabaster"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.55, ease: [0.22, 0.8, 0.2, 1] }}
            className="flex flex-col items-center"
          >
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-brass/50 text-brass">
              <PalmMark className="h-9 w-9" />
            </div>
            <p className="display text-4xl tracking-[0.04em] md:text-5xl">{venue.short}</p>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.76, 0, 0.24, 1] }}
              className="my-4 block h-px w-24 origin-center bg-brass/70"
            />
            <p className="micro text-[0.6rem] text-blush/85">
              {venue.area} · {venue.city}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
