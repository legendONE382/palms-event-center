import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { X } from "lucide-react";
import { venue } from "../venue.config";
import { lockScroll, scrollToId, waLink } from "../lib/contact";
import { courtyardAudio } from "../lib/audio";
import { useDrawer } from "../lib/drawer";
import { PalmMark } from "./ArchitecturalArt";
import { WhatsAppIcon } from "./WhatsAppIcon";

export const SECTIONS = [
  { id: "top", label: "Entrance" },
  { id: "intro", label: "The House" },
  { id: "concept", label: "Philosophy" },
  { id: "hours", label: "Four Hours" },
  { id: "access", label: "Access" },
  { id: "spaces", label: "Spaces" },
  { id: "atelier", label: "Packages" },
  { id: "voices", label: "Notes" },
  { id: "atmosphere", label: "Atmosphere" },
  { id: "contact", label: "Contact" },
];

/** Tone of the innermost [data-tone] region crossing the chrome axis. */
function toneAt(y = 60): "light" | "dark" {
  let t: "light" | "dark" = "dark";
  document.querySelectorAll<HTMLElement>("[data-tone]").forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top <= y && r.bottom > y) t = (el.dataset.tone as "light" | "dark") ?? "dark";
  });
  return t;
}

const pad = (n: number) => String(n).padStart(2, "0");

function Seal() {
  const uid = useId().replace(/:/g, "");
  const { scrollY } = useScroll();
  const rotate = useTransform(scrollY, (v) => v * 0.14);
  const text = `${venue.name.toUpperCase()} · ${venue.area.toUpperCase()} · ${venue.city.toUpperCase()} · `;

  return (
    <button
      type="button"
      onClick={() => scrollToId("top")}
      data-cursor="TOP"
      aria-label={`${venue.name}, back to top`}
      className="pointer-events-auto group relative block h-[3.15rem] w-[3.15rem] shrink-0 md:h-[5.35rem] md:w-[5.35rem]"
    >
      <span className="spin-slow absolute inset-0 block transition-transform duration-700 group-hover:scale-105">
        <motion.svg viewBox="0 0 100 100" className="h-full w-full" style={{ rotate }}>
          <defs>
            <path id={`c${uid}`} d="M50 50 m-39 0 a39 39 0 1 1 78 0 a39 39 0 1 1 -78 0" />
          </defs>
          <text fontSize="5.8" fill="currentColor" style={{ fontFamily: "var(--font-sans)", fontWeight: 500 }}>
            <textPath href={`#c${uid}`} startOffset="0" textLength="243" lengthAdjust="spacing">
              {text}
            </textPath>
          </text>
        </motion.svg>
      </span>
      <span className="absolute inset-[22%] flex items-center justify-center rounded-full border border-current/45">
        <PalmMark className="h-[62%] w-[62%]" />
      </span>
    </button>
  );
}

function useActiveSection() {
  const [active, setActive] = useState(0);
  const [tone, setTone] = useState<"light" | "dark">("light");

  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const vh = window.innerHeight;
      let idx = 0;
      SECTIONS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= vh * 0.45) idx = i;
      });
      setActive(idx);
      setTone(toneAt(56));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    run();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on, { passive: true });
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return { active, tone };
}

export function LeftChrome() {
  const { active, tone } = useActiveSection();
  const [soundOn, setSoundOn] = useState(false);
  const { scrollYProgress } = useScroll();
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    courtyardAudio.setScroll(v);
  });

  const handleSound = async () => {
    const next = await courtyardAudio.toggle();
    setSoundOn(next);
  };

  return (
    <>
      {/* Mobile top hairline scroll progress */}
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-magenta md:hidden"
        style={{ scaleX: fill }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed bottom-0 left-0 top-0 z-40 transition-colors duration-500 md:w-28"
        style={{ color: tone === "light" ? "#F6F4EF" : "#141414" }}
      >
        {/* Mobile horizontal seal + chapter badge; Desktop stacked seal + counter */}
        <div
          className="flex items-center gap-2 pl-3 md:block md:pl-0"
          style={{ paddingTop: "max(0.65rem, env(safe-area-inset-top))" }}
        >
          <div className="md:ml-6 md:mt-2">
            <Seal />
          </div>

          <div
            className={`rounded-full px-2.5 py-1 backdrop-blur-md transition-colors md:mt-3 md:ml-6 md:w-[5.35rem] md:rounded-none md:bg-transparent md:p-0 md:text-center md:backdrop-blur-none ${
              tone === "light" ? "bg-wine-deep/40 md:bg-transparent" : "bg-alabaster/70 md:bg-transparent"
            }`}
          >
            <p className="micro tabular-nums text-[0.6rem] md:text-[0.6875rem]" aria-live="polite">
              <span className="text-[0.76rem] tracking-[0.1em] md:text-[0.88rem] md:tracking-[0.12em]">
                {pad(active + 1)}
              </span>
              <span className="opacity-50"> / {pad(SECTIONS.length)}</span>
            </p>
          </div>
        </div>

        {/* Desktop vertical progress spine with interactive chapter stops */}
        <div className="absolute bottom-[9.8rem] left-[3.65rem] top-[10.6rem] hidden w-px md:block">
          <div className="hairline absolute inset-0" />
          <motion.div className="absolute inset-0 origin-top bg-current" style={{ scaleY: fill }} />
          {SECTIONS.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => scrollToId(s.id)}
              aria-label={`Jump to ${pad(i + 1)} ${s.label}`}
              className="pointer-events-auto group absolute left-1/2 flex h-5 w-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
              style={{ top: `${(i / (SECTIONS.length - 1)) * 100}%` }}
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  i === active
                    ? "h-2.5 w-2.5 bg-magenta ring-4 ring-magenta/20"
                    : "h-1 w-1 bg-current opacity-55 group-hover:scale-150 group-hover:opacity-100"
                }`}
              />
              <span className="micro absolute left-6 whitespace-nowrap text-[0.58rem] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {pad(i + 1)} · {s.label}
              </span>
            </button>
          ))}
        </div>

        {/* Ambient sound toggle (desktop) */}
        <button
          type="button"
          onClick={handleSound}
          aria-pressed={soundOn}
          data-cursor={soundOn ? "MUTE" : "LISTEN"}
          aria-label={soundOn ? "Mute ambient room sound" : "Play soft ambient room sound"}
          className="pointer-events-auto absolute bottom-[6.1rem] left-6 hidden w-[5.35rem] flex-col items-center gap-1.5 opacity-65 transition-opacity hover:opacity-100 md:flex"
        >
          <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
            {[0.45, 0.9, 0.65, 1].map((h, i) => (
              <motion.span
                key={i}
                className="w-[1.5px] bg-current"
                animate={soundOn ? { height: [`${h * 40}%`, `${h * 100}%`, `${h * 35}%`] } : { height: "3px" }}
                transition={soundOn ? { duration: 1.1 + i * 0.25, repeat: Infinity, ease: "easeInOut" } : { duration: 0.25 }}
              />
            ))}
          </span>
          <span className="micro text-[0.52rem] tracking-[0.28em]">{soundOn ? "Sound · On" : "Sound"}</span>
        </button>
      </div>
    </>
  );
}

export function RightChrome() {
  const { openDrawer, state, contextualWaText } = useDrawer();
  const { active, tone } = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(() => courtyardAudio.isOn());

  useEffect(() => {
    if (!menuOpen) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const jumpFromMenu = (id: string) => {
    setMenuOpen(false);
    setTimeout(() => scrollToId(id), 80);
  };

  const openFromMenu = (mode: "tour" | "inquiry") => {
    setMenuOpen(false);
    setTimeout(() => openDrawer(mode), 80);
  };

  const toggleMobileSound = async () => {
    const next = await courtyardAudio.toggle();
    setSoundOn(next);
  };

  const link =
    "micro group relative flex w-full items-center justify-end gap-2 py-1 text-right transition-opacity hover:opacity-70";

  return (
    <>
      <nav
        aria-label="Primary actions"
        className="fixed right-3 z-40 transition-colors duration-500 md:right-8 md:top-7"
        style={{
          top: "max(0.65rem, env(safe-area-inset-top))",
          color: tone === "light" ? "#F6F4EF" : "#141414",
          opacity: state.open || menuOpen ? 0 : 1,
          pointerEvents: state.open || menuOpen ? "none" : "auto",
        }}
      >
        {/* Mobile thumb-sized header controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => openDrawer("tour")}
            className={`micro inline-flex min-h-[42px] items-center gap-2 rounded-full border px-3.5 text-[0.58rem] tracking-[0.2em] backdrop-blur-md transition-transform active:scale-95 ${
              tone === "light"
                ? "border-alabaster/35 bg-wine-deep/45 text-alabaster"
                : "border-ink/20 bg-alabaster/80 text-ink"
            }`}
          >
            <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
              <span
                className="absolute inline-flex h-full w-full rounded-full bg-magenta opacity-75"
                style={{ animation: "pulse-ring 2.6s ease-out infinite" }}
              />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-magenta" />
            </span>
            Tour
          </button>

          <button
            type="button"
            onClick={() => {
              setSoundOn(courtyardAudio.isOn());
              setMenuOpen(true);
            }}
            aria-label="Open chapters and actions menu"
            aria-expanded={menuOpen}
            className={`flex h-[42px] w-[42px] flex-col items-center justify-center gap-[5px] rounded-full border backdrop-blur-md transition-transform active:scale-95 ${
              tone === "light"
                ? "border-alabaster/35 bg-wine-deep/45 text-alabaster"
                : "border-ink/20 bg-alabaster/80 text-ink"
            }`}
          >
            <span className="block h-[1.5px] w-4 bg-current" />
            <span className="block h-[1.5px] w-4 bg-current" />
          </button>
        </div>

        {/* Desktop stacked editorial links */}
        <ul className="hidden text-[0.66rem] md:block">
          <li>
            <button type="button" data-cursor="VISIT" className={link} onClick={() => openDrawer("tour")}>
              <span className="relative flex h-2 w-2 items-center justify-center" aria-hidden="true">
                <span
                  className="absolute inline-flex h-full w-full rounded-full bg-magenta opacity-75"
                  style={{ animation: "pulse-ring 2.6s ease-out infinite" }}
                />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-magenta" />
              </span>
              Book a tour
            </button>
          </li>
          <li>
            <button type="button" className={link} onClick={() => scrollToId("spaces")}>
              Event spaces
            </button>
          </li>
          <li>
            <button type="button" className={link} onClick={() => scrollToId("atelier")}>
              Packages
            </button>
          </li>
          <li>
            <button type="button" data-cursor="HOLD" className={link} onClick={() => openDrawer("inquiry")}>
              Inquire
            </button>
          </li>
        </ul>
      </nav>

      {/* Mobile full-screen chapter & concierge sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            data-lenis-prevent
            initial={{ opacity: 0, y: "-4%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-4%" }}
            transition={{ duration: 0.35, ease: [0.22, 0.8, 0.2, 1] }}
            className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overscroll-contain bg-wine px-6 text-alabaster md:hidden"
            style={{
              paddingTop: "max(1rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="flex items-center justify-between border-b border-alabaster/15 pb-4">
              <div className="flex items-center gap-2.5">
                <PalmMark className="h-6 w-6 text-brass" />
                <span className="micro text-[0.6rem] text-brass">{venue.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMobileSound}
                  aria-pressed={soundOn}
                  className="micro min-h-[40px] rounded-full border border-alabaster/25 px-3.5 text-[0.56rem] text-alabaster/85"
                >
                  {soundOn ? "Sound · On" : "Sound · Off"}
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-alabaster/25"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <ul className="my-6 divide-y divide-alabaster/12">
              {SECTIONS.map((s, i) => {
                const isCurrent = i === active;
                return (
                  <li key={s.id}>
                    <button
                      type="button"
                      onClick={() => jumpFromMenu(s.id)}
                      className="flex w-full items-baseline justify-between py-3 text-left active:opacity-70"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="micro w-6 text-[0.58rem] text-brass/80">{pad(i + 1)}</span>
                        <span className={`serif text-3xl leading-none ${isCurrent ? "text-blush" : "text-alabaster"}`}>
                          {s.label}
                        </span>
                      </span>
                      {isCurrent && <span className="h-2 w-2 rounded-full bg-magenta" />}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="grid grid-cols-2 gap-2.5 border-t border-alabaster/15 pt-5">
              <button
                type="button"
                onClick={() => openFromMenu("tour")}
                className="micro min-h-[46px] rounded-full bg-alabaster px-4 text-[0.6rem] text-wine active:scale-98"
              >
                Book a tour
              </button>
              <button
                type="button"
                onClick={() => openFromMenu("inquiry")}
                className="micro min-h-[46px] rounded-full border border-alabaster/50 px-4 text-[0.6rem] text-alabaster active:scale-98"
              >
                Hold date
              </button>
              <a
                href={waLink(contextualWaText)}
                target="_blank"
                rel="noreferrer"
                className="col-span-2 inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-5 text-xs font-semibold uppercase tracking-[0.16em] text-ink"
              >
                <WhatsAppIcon className="h-4 w-4" /> Enquire on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
