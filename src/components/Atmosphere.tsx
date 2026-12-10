import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { photo, venue } from "../venue.config";
import { useViewport } from "../lib/useViewport";
import { useDrawer } from "../lib/drawer";
import { Magnetic } from "./Magnetic";
import { SunMotes } from "./SunMotes";

const ATMO_MOBILE = photo(17023012, 1080, 1440);

export function Atmosphere() {
  const ref = useRef<HTMLElement>(null);
  const { w } = useViewport();
  const mobile = w < 768;
  const { openDrawer } = useDrawer();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const imgScale = useTransform(p, [0, 1], [1.04, 1.24]);
  const imgY = useTransform(p, [0, 1], ["0%", "-6%"]);
  const scale = useTransform(p, [0, 0.45, 1], [mobile ? 0.62 : 0.44, 1, mobile ? 2.6 : 3.4]);
  const rotateX = useTransform(p, [0, 0.45, 1], [38, 0, -14]);
  const y = useTransform(p, [0, 0.45, 1], ["14%", "0%", "-6%"]);
  const opacity = useTransform(p, [0, 0.12, 0.78, 0.96], [0, 1, 1, 0]);
  const capOpacity = useTransform(p, [0.05, 0.2, 0.56, 0.72], [0, 1, 1, 0]);
  const ctaOpacity = useTransform(p, [0.7, 0.88], [0, 1]);
  const ctaY = useTransform(p, [0.7, 0.88], [26, 0]);
  const veil = useTransform(p, [0, 0.5, 1], [0.36, 0.5, 0.82]);

  return (
    <section id="atmosphere" ref={ref} data-tone="light" className="relative h-[195vh] bg-wine md:h-[250vh]">
      <div className="sticky top-0 h-stage overflow-hidden text-alabaster">
        <motion.img
          src={venue.atmosphereImage}
          srcSet={`${ATMO_MOBILE} 1080w, ${venue.atmosphereImage} 2400w`}
          sizes="100vw"
          alt="Floral-dressed hall glowing in warm evening light"
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{ scale: imgScale, y: imgY }}
          loading="lazy"
          decoding="async"
        />
        <motion.div className="absolute inset-0 bg-wine" style={{ opacity: veil }} />
        <div className="absolute inset-0 bg-gradient-to-t from-wine via-transparent to-wine/60" />
        <SunMotes count={34} className="absolute inset-0 opacity-80" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 hidden border border-brass/18 md:inset-14 md:block"
        />

        <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "1100px" }}>
          <motion.h2
            className="display whitespace-nowrap text-[19vw] drop-shadow-[0_12px_40px_rgba(20,3,13,0.65)] will-change-transform"
            style={{ scale, rotateX, y, opacity, transformOrigin: "50% 60%" }}
          >
            Atmosphere
          </motion.h2>
        </div>

        <motion.p
          className="micro absolute inset-x-0 top-[20%] text-center text-brass md:top-[18%]"
          style={{ opacity: capOpacity }}
        >
          09 — Atmosphere
        </motion.p>
        <motion.p
          className="script absolute inset-x-0 bottom-[22%] px-6 text-center text-[2.2rem] text-blush sm:text-[3rem] md:bottom-[16%] md:text-[4.4rem]"
          style={{ opacity: capOpacity }}
        >
          light, warmth &amp; arrival
        </motion.p>

        <motion.div
          className="absolute inset-x-0 flex flex-col items-center px-6 text-center md:bottom-[16%]"
          style={{
            bottom: mobile ? "calc(5.2rem + env(safe-area-inset-bottom))" : undefined,
            opacity: ctaOpacity,
            y: ctaY,
          }}
        >
          <p className="serif mb-6 max-w-xl text-3xl leading-[1.06] md:mb-7 md:text-5xl">
            See the rooms in person.
          </p>
          <Magnetic>
            <button
              type="button"
              data-cursor="VISIT"
              onClick={() => openDrawer("tour")}
              style={{ "--silk-fill": "#C81D77", "--silk-ink": "#F6F4EF" } as React.CSSProperties}
              className="silk-btn micro min-h-[48px] rounded-full border border-alabaster bg-alabaster px-9 text-wine"
            >
              Book a private tour
            </button>
          </Magnetic>
        </motion.div>
      </div>
    </section>
  );
}
