import { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { legalDocs, venue } from "../venue.config";
import { mapsDirections, scrollToId, telLink, waLink } from "../lib/contact";
import { useViewport } from "../lib/useViewport";
import { useDrawer } from "../lib/drawer";
import { Bougainvillea } from "./Bougainvillea";
import { Magnetic } from "./Magnetic";
import { SunMotes } from "./SunMotes";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const { w } = useViewport();
  const mobile = w < 768;
  const { openDrawer, contextualWaText } = useDrawer();
  const [legalKey, setLegalKey] = useState<string | null>(null);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const fy = useTransform(scrollYProgress, [0, 1], [-65, 0]);
  const phoneX = useTransform(scrollYProgress, [0, 1], [mobile ? -18 : -50, 0]);

  const activeDoc = legalKey ? legalDocs[legalKey] : null;

  return (
    <footer
      id="contact"
      ref={ref}
      data-tone="light"
      className="footer-above-dock relative overflow-hidden bg-wine pt-24 text-alabaster md:pl-32 md:pr-20 md:pt-40"
    >
      <SunMotes count={22} className="absolute inset-0 opacity-60" />
      <motion.div
        style={{ y: fy }}
        className="absolute -right-6 -top-6 w-[50vw] max-w-[240px] -scale-x-100 opacity-90 sm:max-w-[380px] md:-right-8 md:-top-8 md:w-[56vw] md:max-w-[540px]"
      >
        <Bougainvillea seed={11} />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[88rem] px-5 sm:px-6 md:px-0">
        <p className="micro mb-5 text-brass md:mb-10">10 — Contact</p>
        <h2 className="serif max-w-3xl text-[2.45rem] leading-[1.02] sm:text-5xl md:text-[5.5rem]">
          Let's make your date{" "}
          <span className="script text-[1.18em] text-blush">unforgettable</span>.
        </h2>

        <motion.a
          href={telLink}
          style={{ x: phoneX }}
          data-cursor="CALL"
          className="display mt-10 block whitespace-nowrap text-[clamp(1.7rem,8.8vw,7.4rem)] text-alabaster transition-colors hover:text-blush md:mt-20"
          aria-label={`Call ${venue.phoneDisplay}`}
        >
          {venue.phoneDisplay}
        </motion.a>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-9">
          <Magnetic>
            <a
              href={waLink(contextualWaText)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[#25D366] px-8 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition-colors hover:bg-alabaster sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp
            </a>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={() => openDrawer("tour")}
              style={{ "--silk-fill": "#F6F4EF", "--silk-ink": "#2A081D" } as React.CSSProperties}
              className="silk-btn micro min-h-[48px] w-full rounded-full border border-alabaster/55 px-8 sm:w-auto"
            >
              Book a tour
            </button>
          </Magnetic>
          <Magnetic>
            <button
              type="button"
              onClick={() => openDrawer("inquiry")}
              style={{ "--silk-fill": "#C81D77", "--silk-ink": "#F6F4EF" } as React.CSSProperties}
              className="silk-btn micro min-h-[48px] w-full rounded-full border border-alabaster/55 px-8 sm:w-auto"
            >
              Inquire
            </button>
          </Magnetic>
        </div>

        <div className="mt-16 grid gap-10 border-t border-alabaster/20 pt-10 sm:grid-cols-2 md:mt-24 md:grid-cols-4 md:gap-12">
          <div>
            <p className="micro mb-3 text-brass/80 md:mb-4">Address</p>
            <address className="serif text-2xl not-italic leading-snug">
              {venue.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a
              href={mapsDirections}
              target="_blank"
              rel="noreferrer"
              className="micro ink-line mt-3 min-h-[38px] text-[0.58rem] text-alabaster/85"
            >
              Directions →
            </a>
          </div>
          <div>
            <p className="micro mb-3 text-brass/80 md:mb-4">Hours</p>
            <dl className="space-y-2 text-sm">
              {venue.hours.map(([d, t]) => (
                <div key={d} className="flex justify-between gap-6 border-b border-alabaster/12 pb-2">
                  <dt className="text-alabaster/60">{d}</dt>
                  <dd>{t}</dd>
                </div>
              ))}
            </dl>
            <p className="micro mt-3 text-[0.56rem] text-alabaster/52">{venue.eventEnd}</p>
          </div>
          <div>
            <p className="micro mb-3 text-brass/80 md:mb-4">Email</p>
            <a href={`mailto:${venue.email}`} className="serif break-all text-2xl leading-snug hover:text-blush">
              {venue.email}
            </a>
          </div>
          <div>
            <p className="micro mb-3 text-brass/80 md:mb-4">Explore</p>
            <ul className="grid grid-cols-2 gap-y-1 text-sm sm:block sm:space-y-1.5">
              {[
                ["The house", "intro"],
                ["Access", "access"],
                ["Spaces", "spaces"],
                ["Packages", "atelier"],
                ["Notes", "voices"],
              ].map(([label, id]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(id)}
                    className="py-1 text-alabaster/80 transition-colors hover:text-blush"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-alabaster/20 pt-6 text-[0.7rem] text-alabaster/55 md:mt-16 md:flex-row md:items-center md:justify-between">
          <ul className="micro flex flex-wrap gap-x-5 gap-y-1 text-[0.58rem] md:gap-x-6">
            {Object.keys(legalDocs).map((key) => (
              <li key={key}>
                <button
                  type="button"
                  onClick={() => setLegalKey(key)}
                  className="py-1.5 underline-offset-4 transition-colors hover:text-alabaster hover:underline"
                >
                  {key}
                </button>
              </li>
            ))}
          </ul>
          <p className="micro text-[0.56rem] text-alabaster/50">
            © {new Date().getFullYear()} {venue.name} · {venue.area}, {venue.city}
          </p>
        </div>
      </div>

      {/* Legal modal */}
      <AnimatePresence>
        {activeDoc && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeDoc.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalKey(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-wine-deep/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85svh] w-full max-w-lg overflow-y-auto border border-brass/30 bg-alabaster p-6 text-ink shadow-2xl sm:p-8 md:p-10"
            >
              <div className="flex items-start justify-between gap-4 border-b border-ink/15 pb-4">
                <div>
                  <p className="micro text-[0.55rem] text-magenta">{venue.name}</p>
                  <h3 className="serif mt-1 text-3xl leading-none">{activeDoc.title}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLegalKey(null)}
                  aria-label="Close notice"
                  className="flex h-10 w-10 items-center justify-center text-2xl leading-none text-ink/60 hover:text-ink"
                >
                  ×
                </button>
              </div>
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink/78">
                {activeDoc.body.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setLegalKey(null)}
                className="micro mt-7 min-h-[42px] rounded-full bg-wine px-6 text-alabaster hover:bg-magenta"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
