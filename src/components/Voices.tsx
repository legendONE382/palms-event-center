import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { hostLetters } from "../venue.config";
import { Rise } from "./Reveal";

export function Voices() {
  const [i, setI] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const current = hostLetters[i];
  const step = (d: number) => setI((n) => (n + d + hostLetters.length) % hostLetters.length);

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
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
      step(dx < 0 ? 1 : -1);
    }
  };

  return (
    <section
      id="voices"
      data-tone="dark"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      className="relative overflow-hidden bg-alabaster px-5 py-20 sm:px-6 md:px-28 md:py-40"
    >
      <div className="mx-auto max-w-[88rem]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-b border-ink/20 pb-5 md:mb-14 md:pb-6">
          <div>
            <p className="micro mb-3 md:mb-4">08 — Notes</p>
            <Rise>
              <h2 className="serif text-[2.35rem] leading-[0.98] sm:text-5xl md:text-6xl">
                Words from our <span className="script text-[1.15em] text-magenta">hosts</span>.
              </h2>
            </Rise>
          </div>
          <div className="micro flex items-center gap-4 tabular-nums md:gap-5">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous note"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/30 text-lg transition-colors active:bg-wine active:text-alabaster hover:border-wine hover:bg-wine hover:text-alabaster"
            >
              ‹
            </button>
            <span>{current.roman} / IV</span>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next note"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/30 text-lg transition-colors active:bg-wine active:text-alabaster hover:border-wine hover:bg-wine hover:text-alabaster"
            >
              ›
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.article
            key={current.host}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.38, ease: [0.22, 0.8, 0.2, 1] } }}
            exit={{ opacity: 0, y: -8, transition: { duration: 0.18 } }}
            className="grid items-center gap-9 lg:grid-cols-12 lg:gap-16"
          >
            <div className="lg:col-span-5">
              <div className="relative bg-alabaster-warm p-3.5 shadow-xl shadow-wine/10 sm:p-4 md:p-6">
                <div className="aspect-[5/4] overflow-hidden bg-wine sm:aspect-[4/5]">
                  <img src={current.image} alt={current.alt} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="mt-3 flex items-center justify-between text-ink/55 md:mt-4">
                  <span className="micro text-[0.55rem]">{current.roman}</span>
                  <span className="micro text-[0.55rem]">{current.room}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <span
                aria-hidden="true"
                className="serif block h-[0.42em] select-none text-[6.5rem] leading-none text-magenta sm:text-[9rem] md:h-[0.44em] md:text-[12.5rem]"
              >
                “
              </span>
              <blockquote className="editorial italic text-[1.55rem] leading-[1.3] text-wine sm:text-[2rem] md:text-[2.85rem] md:leading-[1.2]">
                {current.quote}
              </blockquote>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-ink/20 pt-5 md:mt-10 md:pt-6">
                <div>
                  <p className="serif text-2xl leading-none sm:text-3xl">{current.host}</p>
                  <p className="micro mt-2 text-[0.56rem] text-ink/58">{current.occasion}</p>
                </div>
                <div className="flex items-center" role="tablist" aria-label="Select host note">
                  {hostLetters.map((h, idx) => (
                    <button
                      key={h.roman}
                      type="button"
                      role="tab"
                      aria-selected={idx === i}
                      aria-label={`Read note by ${h.host}`}
                      onClick={() => setI(idx)}
                      className="flex min-h-[38px] items-center px-1.5"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          idx === i ? "w-8 bg-magenta" : "w-2 bg-ink/25 hover:bg-ink/55"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
      </div>
    </section>
  );
}
