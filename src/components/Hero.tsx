import { useRef } from "react";
import { cubicBezier, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { photo, venue } from "../venue.config";
import { useViewport } from "../lib/useViewport";
import { scrollToId } from "../lib/contact";
import { useDrawer } from "../lib/drawer";
import { SunMotes } from "./SunMotes";

const ease = cubicBezier(0.65, 0, 0.25, 1);
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p: number, a: number, b: number) => ease(clamp((p - a) / (b - a)));

const HERO_MOBILE = photo(35251372, 1080, 1440);

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { openDrawer } = useDrawer();
  const { w, h } = useViewport();
  const mobile = w < 768;
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(p, "change", (v) => {
    if (ref.current) ref.current.dataset.tone = v < 0.64 ? "light" : "dark";
  });

  // Arch window geometry — tuned separately for portrait mobile vs widescreen desktop
  const aw = mobile ? Math.min(w * 0.72, 310) : Math.min(w * 0.31, 460);
  const ah = h * (mobile ? 0.43 : 0.6);
  const top0 = h * (mobile ? 0.34 : 0.27);
  const bottom0 = Math.max(0, h - top0 - ah);
  const x0 = (w - aw) / 2;
  const bandH = h * (mobile ? 0.46 : 0.41);

  const open = useTransform(p, (v) => seg(v, 0, 0.42));
  const band = useTransform(p, (v) => seg(v, 0.56, 0.94));

  const clip = useTransform([open, band], ([o, b]: number[]) => {
    const L = x0 * (1 - o);
    const T = top0 * (1 - o) + bandH * b;
    const B = bottom0 * (1 - o);
    const curW = w - 2 * L;
    const r = (curW / 2) * Math.pow(1 - o, 1.25);
    return `inset(${T}px ${L}px ${B}px ${L}px round ${r}px ${r}px 0px 0px)`;
  });

  const imgScale = useTransform(open, [0, 1], [1.24, 1.02]);
  const imgY = useTransform(band, [0, 1], [0, h * 0.055]);
  const bg = useTransform(p, [0.4, 0.52], ["#2A081D", "#A9C6D8"]);

  const frameOpacity = useTransform(open, [0, 0.28], [1, 0]);
  const ringScale = useTransform(open, [0, 0.28], [1, 1.07]);

  const titleY = useTransform(open, [0, 1], [0, -h * 0.22]);
  const titleOpacity = useTransform(open, [0, 0.52], [1, 0]);
  const sideOpacity = useTransform(open, [0, 0.36], [1, 0]);
  const leftX = useTransform(open, [0, 1], [0, -72]);
  const rightX = useTransform(open, [0, 1], [0, 72]);
  const footOpacity = useTransform(open, [0, 0.26], [1, 0]);

  const beatOpacity = useTransform(p, [0.38, 0.47, 0.56, 0.64], [0, 1, 1, 0]);
  const beatY = useTransform(p, [0.38, 0.48], [22, 0]);

  const drift = mobile ? 22 : 58;
  const bandOpacity = useTransform(band, [0.14, 0.72], [0, 1]);
  const bandY = useTransform(band, [0, 1], [30, 0]);
  const wordL = useTransform(band, [0, 1], [-drift, 0]);
  const wordR = useTransform(band, [0, 1], [drift, 0]);

  return (
    <section id="top" ref={ref} data-tone="light" className="relative h-[285vh] md:h-[370vh]">
      <motion.div className="sticky top-0 h-stage overflow-hidden" style={{ backgroundColor: bg }}>
        {/* Ambient burgundy radial glow & sunlit dust motes */}
        <motion.div aria-hidden="true" style={{ opacity: frameOpacity }} className="pointer-events-none absolute inset-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 58% 62% at 50% 55%, rgba(200,29,119,0.2) 0%, rgba(214,180,124,0.07) 42%, rgba(27,4,18,0.58) 100%)",
            }}
          />
          <SunMotes count={34} />
          <div className="absolute inset-x-10 top-1/2 hidden h-px bg-brass/12 md:block" />
          <div className="absolute inset-y-0 left-1/2 hidden w-px bg-brass/10 md:block" />
        </motion.div>

        {/* Revealed upper sky-blue band */}
        <motion.div
          className="absolute inset-x-0 top-0 flex flex-col items-center justify-center overflow-hidden px-4 pt-12 text-ink md:px-28 md:pt-4"
          style={{ height: bandH, opacity: bandOpacity, y: bandY }}
        >
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 md:flex-nowrap md:gap-x-[2.2vw]">
            <motion.span className="display text-[15.5vw] sm:text-[13vw] md:text-[9.2vw]" style={{ x: wordL }}>
              A place
            </motion.span>
            <span
              className="relative block h-[12vw] w-[16vw] shrink-0 overflow-hidden rounded-t-full bg-wine shadow-xl shadow-wine/20 ring-1 ring-ink/15 sm:h-[10vw] sm:w-[13vw] md:h-[7.5vw] md:w-[10vw]"
              aria-hidden="true"
            >
              <img src={venue.heroInset} alt="" className="h-full w-full object-cover" />
            </span>
            <motion.span className="display text-[15.5vw] sm:text-[13vw] md:text-[9.2vw]" style={{ x: wordR }}>
              to gather
            </motion.span>
          </div>
          <button
            type="button"
            data-cursor="VISIT"
            onClick={() => openDrawer("tour")}
            className="micro ink-line mt-3 min-h-[36px] text-[0.58rem] text-ink/85 md:mt-5 md:text-[0.6rem]"
          >
            Book a private viewing →
          </button>
        </motion.div>

        {/* Double architectural rim around the closed arch */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute border border-brass/50"
          style={{
            left: x0 - 11,
            top: top0 - 11,
            width: aw + 22,
            height: ah + 22,
            borderTopLeftRadius: (aw + 22) / 2,
            borderTopRightRadius: (aw + 22) / 2,
            opacity: frameOpacity,
            scale: ringScale,
          }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute hidden border border-dashed border-alabaster/18 sm:block"
          style={{
            left: x0 - 24,
            top: top0 - 24,
            width: aw + 48,
            height: ah + 48,
            borderTopLeftRadius: (aw + 48) / 2,
            borderTopRightRadius: (aw + 48) / 2,
            opacity: frameOpacity,
            scale: ringScale,
          }}
        />

        {/* Expanding arched window revealing the full-bleed estate */}
        <motion.div
          className="absolute inset-0 will-change-[clip-path]"
          style={{
            clipPath: clip,
            background: "radial-gradient(circle at 50% 45%, #5b1a42, #2a081d)",
          }}
          data-cursor="SCROLL"
        >
          <motion.img
            src={venue.heroImage}
            srcSet={`${HERO_MOBILE} 1080w, ${venue.heroImage} 2200w`}
            sizes="100vw"
            alt="Palm-lined courtyard at Palms Event Center framed by sunlit stone arches"
            className="h-full w-full object-cover will-change-transform"
            style={{ scale: imgScale, y: imgY }}
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-wine/70 via-transparent to-wine/25" />

          {/* Brief mid-scroll poetic line over full-bleed photograph */}
          <motion.div
            style={{ opacity: beatOpacity, y: beatY }}
            className="pointer-events-none absolute inset-x-0 bottom-24 flex justify-center px-6 text-center text-alabaster md:bottom-20"
          >
            <p className="serif max-w-2xl text-[1.9rem] leading-tight drop-shadow-[0_4px_24px_rgba(27,4,18,0.7)] sm:text-4xl md:text-5xl">
              Some rooms hold a crowd. This one <span className="script text-[1.18em] text-blush">holds the night</span>.
            </p>
          </motion.div>
        </motion.div>

        {/* Centered condensed serif title + script accent */}
        <motion.div
          className="pointer-events-none absolute inset-x-0 z-10 flex flex-col items-center text-alabaster"
          style={{ top: h * (mobile ? 0.13 : 0.055), y: titleY, opacity: titleOpacity }}
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 0.8, 0.2, 1] }}
            className="relative text-center"
          >
            <span className="display block text-[24vw] drop-shadow-[0_6px_30px_rgba(20,3,13,0.45)] sm:text-[21vw] md:text-[16vw]">
              {venue.short}
            </span>
            <span
              className="script absolute left-1/2 top-[61%] block -translate-x-[8%] -rotate-[6.5deg] whitespace-nowrap text-[11.8vw] text-blush sm:text-[10vw] md:top-[59%] md:text-[6.2vw]"
              style={{ textShadow: "0 4px 28px rgba(42,8,29,0.7)" }}
            >
              event center
            </span>
          </motion.h1>
        </motion.div>

        {/* Flanking location labels (desktop) */}
        <motion.div
          className="micro absolute z-10 hidden text-alabaster md:block"
          style={{ left: "8.8rem", top: h * 0.545, opacity: sideOpacity, x: leftX }}
        >
          <p className="text-brass/80">{venue.coordsLabel[0]}</p>
          <p className="mt-1.5 text-[0.78rem] tracking-[0.3em]">{venue.area}</p>
        </motion.div>
        <motion.div
          className="micro absolute z-10 hidden text-right text-alabaster md:block"
          style={{ right: "2.25rem", top: h * 0.545, opacity: sideOpacity, x: rightX }}
        >
          <p className="text-brass/80">{venue.coordsLabel[1]}</p>
          <p className="mt-1.5 text-[0.78rem] tracking-[0.3em]">
            {venue.city}, {venue.country}
          </p>
        </motion.div>

        {/* Mobile location label positioned cleanly between wordmark & arch */}
        <motion.p
          className="micro absolute inset-x-0 z-10 text-center text-[0.55rem] text-brass md:hidden"
          style={{ top: h * 0.292, opacity: sideOpacity }}
        >
          {venue.area} · {venue.city}
        </motion.p>

        {/* Vertical hairline + tagline (clears bottom mobile dock) */}
        <motion.button
          type="button"
          onClick={() => scrollToId("intro")}
          data-cursor="ENTER"
          className="absolute inset-x-0 z-10 flex flex-col items-center text-alabaster md:bottom-6"
          style={{
            bottom: mobile ? "calc(4.4rem + env(safe-area-inset-bottom))" : undefined,
            opacity: footOpacity,
          }}
          aria-label="Scroll to enter Palms Event Center"
        >
          <span className="breath-line mb-2 block h-7 w-px bg-brass md:mb-2.5 md:h-11" />
          <span className="micro px-6 text-center text-[0.54rem] text-alabaster/90 md:text-[0.62rem]">
            {venue.tagline}
          </span>
        </motion.button>
      </motion.div>
    </section>
  );
}
