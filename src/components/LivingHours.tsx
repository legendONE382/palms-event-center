import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { livingHours } from "../venue.config";
import { reducedMotion } from "../lib/contact";
import { SunMotes } from "./SunMotes";

const DURATION_MS = 6200;

export function LivingHours() {
  const sectionRef = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const current = livingHours[index];

  useEffect(() => {
    if (!inView || paused || reducedMotion()) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % livingHours.length);
    }, DURATION_MS);
    return () => window.clearInterval(id);
  }, [inView, paused, index]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    if (t) touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    const t = e.changedTouches[0];
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      setIndex((i) => (i + (dx < 0 ? 1 : -1) + livingHours.length) % livingHours.length);
    }
  };

  return (
    <section
      id="hours"
      ref={sectionRef}
      data-tone="light"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative flex min-h-stage flex-col justify-between overflow-hidden bg-wine-deep px-5 pb-24 pt-20 text-alabaster sm:px-6 md:py-28 md:pl-32 md:pr-20"
    >
      {/* Full-bleed cross-dissolving photography */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current.time}
          initial={{ opacity: 0, scale: 1.07 }}
          animate={{ opacity: 1, scale: 1.01 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.05, ease: [0.22, 0.8, 0.2, 1] },
            scale: { duration: 7.0, ease: "easeOut" },
          }}
          className="absolute inset-0"
        >
          <img
            src={current.image}
            srcSet={`${current.image.replace("w=2200&h=1400", "w=1080&h=1350")} 1080w, ${current.image} 2200w`}
            sizes="100vw"
            alt={current.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0" style={{ background: current.tint }} />
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-wine-deep/75 via-transparent to-wine-deep/92" />
      <SunMotes count={26} className="absolute inset-0 opacity-75" />

      {/* Top row */}
      <div className="relative z-10 mx-auto flex w-full max-w-[88rem] items-center justify-between gap-4">
        <p className="micro text-brass">04 — Four Hours</p>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="micro min-h-[38px] rounded-full border border-alabaster/30 px-4 text-[0.56rem] text-alabaster/80 transition-colors hover:border-brass hover:text-brass"
          aria-pressed={paused}
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      {/* Center poetic vignette */}
      <div className="relative z-10 mx-auto my-8 w-full max-w-[88rem] md:my-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.time}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 0.8, 0.2, 1] } }}
            exit={{ opacity: 0, y: -10, transition: { duration: 0.18 } }}
            className="grid items-end gap-6 lg:grid-cols-12 lg:gap-8"
          >
            <div className="lg:col-span-8">
              <p className="micro flex items-center gap-3 text-blush md:gap-4">
                <span className="tabular-nums text-brass">{current.time}</span>
                <span className="h-px w-6 bg-brass/60 md:w-8" />
                <span>{current.room}</span>
              </p>
              <h2 className="display mt-3 text-[15.5vw] leading-[0.86] sm:text-[13vw] md:mt-4 md:text-[9.5vw]">
                {current.chapter}
              </h2>
              <p className="script -mt-1.5 text-[2.6rem] text-blush sm:text-[3.4rem] md:-mt-4 md:text-[5rem]">
                {current.scriptWord}
              </p>
            </div>

            <div className="lg:col-span-4 lg:pb-4">
              <p className="editorial text-xl leading-[1.32] text-alabaster/92 sm:text-2xl md:text-[1.65rem]">
                {current.line}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom chapter dial */}
      <div className="relative z-10 mx-auto w-full max-w-[88rem]">
        <div role="tablist" aria-label="Hours of the evening" className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:gap-8">
          {livingHours.map((h, i) => {
            const active = i === index;
            return (
              <button
                key={h.time}
                role="tab"
                type="button"
                aria-selected={active}
                data-cursor="VIEW"
                onClick={() => setIndex(i)}
                className={`py-1.5 text-left transition-opacity duration-300 ${
                  active ? "opacity-100" : "opacity-50 hover:opacity-85"
                }`}
              >
                <div className="relative mb-2.5 h-[2px] w-full overflow-hidden bg-alabaster/25">
                  {active && (
                    <motion.span
                      key={`${index}-${paused}-${inView}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: paused || !inView || reducedMotion() ? 0 : DURATION_MS / 1000,
                        ease: "linear",
                      }}
                      className="absolute inset-0 origin-left bg-blush"
                    />
                  )}
                </div>
                <p className="micro tabular-nums text-[0.58rem] text-brass">{h.time}</p>
                <p className="serif mt-0.5 text-lg leading-tight sm:text-xl md:text-2xl">{h.chapter}</p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
