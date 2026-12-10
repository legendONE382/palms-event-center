import { useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { approachRoutes, journey, venue } from "../venue.config";
import { mapsDirections, waLink } from "../lib/contact";
import { useViewport } from "../lib/useViewport";
import { CompassRose, LagoonContours } from "./ArchitecturalArt";
import { Rise } from "./Reveal";
import { WhatsAppIcon } from "./WhatsAppIcon";

const H = {
  vb: [1200, 440] as const,
  d: "M10 330 C150 330 170 100 330 100 S500 350 640 270 S830 70 970 140 S1120 310 1190 190",
};
const V = {
  vb: [360, 640] as const,
  d: "M82 24 C82 104 278 104 278 184 S82 264 82 344 S278 424 278 504 S82 568 82 618",
};

interface Pt {
  x: number;
  y: number;
}

export function Journey() {
  const { w } = useViewport();
  const vertical = w < 768;
  const geo = vertical ? V : H;
  const [vbW, vbH] = geo.vb;

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const dotRef = useRef<SVGGElement>(null);
  const lenRef = useRef(0);
  const [pts, setPts] = useState<Pt[]>([]);
  const [reached, setReached] = useState(0);
  const [routeIdx, setRouteIdx] = useState(0);

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start 0.78", "end 0.5"] });
  const { scrollYProgress: sectionProg } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const compassSpin = useTransform(sectionProg, [0, 1], [-28, 42]);

  const placeDot = (v: number) => {
    const path = pathRef.current;
    if (!path || !dotRef.current) return;
    const t = Math.min(1, Math.max(0, v));
    const p = path.getPointAtLength(lenRef.current * t);
    dotRef.current.setAttribute("transform", `translate(${p.x} ${p.y})`);
    let r = 0;
    journey.forEach((j, i) => {
      if (t >= j.t - 0.01) r = i + 1;
    });
    setReached(r);
  };

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    lenRef.current = path.getTotalLength();
    setPts(
      journey.map((j) => {
        const p = path.getPointAtLength(lenRef.current * j.t);
        return { x: p.x, y: p.y };
      }),
    );
    placeDot(scrollYProgress.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [vertical]);

  useMotionValueEvent(scrollYProgress, "change", placeDot);
  const activeRoute = approachRoutes[routeIdx];

  return (
    <section
      id="access"
      ref={sectionRef}
      data-tone="dark"
      className="relative overflow-hidden bg-sky px-5 py-20 sm:px-6 md:px-28 md:py-40"
    >
      <LagoonContours className="absolute inset-x-0 bottom-0 h-[55%] w-full text-wine" />

      <motion.div
        style={{ rotate: compassSpin }}
        className="pointer-events-none absolute right-6 top-20 hidden text-ink/30 md:right-24 md:top-28 md:block"
      >
        <CompassRose className="h-28 w-28" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[88rem]">
        <p className="micro mb-8 md:mb-14">05 — Access</p>
        <Rise>
          <h2 className="display text-[16.5vw] sm:text-[14vw] md:text-[11.2vw]">
            Everything
            <span className="script ml-2 inline-block translate-y-[0.04em] text-[0.62em] normal-case text-magenta md:ml-8">
              within reach
            </span>
          </h2>
        </Rise>

        <div className="mt-7 flex flex-col justify-between gap-5 md:mt-10 md:flex-row md:items-end">
          <div>
            <p className="text-[0.94rem] text-ink/82">
              {venue.address[0]}, {venue.area}
            </p>
            <p className="micro mt-1.5 text-[0.56rem] text-ink/58">{venue.landmark}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href={mapsDirections} target="_blank" rel="noreferrer" className="micro ink-line min-h-[38px] text-[0.6rem]">
              Google Maps →
            </a>
            <a
              href={waLink(`Hello ${venue.name}, please share your Gate A location pin.`)}
              target="_blank"
              rel="noreferrer"
              className="micro ink-line min-h-[38px] text-[0.6rem] text-wine"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp pin
            </a>
          </div>
        </div>

        {/* Winding SVG route timeline */}
        <div
          ref={trackRef}
          className="relative mx-auto mt-12 w-full max-w-[1200px] md:mt-24"
          style={{ aspectRatio: `${vbW} / ${vbH}` }}
        >
          <svg
            viewBox={`0 0 ${vbW} ${vbH}`}
            className="absolute inset-0 h-full w-full overflow-visible"
            role="img"
            aria-label="Distance timeline connecting nearby hotels, downtown, Palms Event Center, Lekki and Ikoyi, and the airport"
          >
            <path
              d={geo.d}
              fill="none"
              stroke="#141414"
              strokeOpacity="0.22"
              strokeWidth="2"
              strokeDasharray="2 9"
              strokeLinecap="round"
            />
            <motion.path
              ref={pathRef}
              d={geo.d}
              fill="none"
              stroke="#141414"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: scrollYProgress }}
            />
            {pts.map((p, i) => (
              <g key={i} transform={`translate(${p.x} ${p.y})`}>
                <circle
                  r={journey[i].venue ? 13 : 6.5}
                  fill={i < reached ? (journey[i].venue ? "#C81D77" : "#141414") : "#A9C6D8"}
                  stroke={journey[i].venue ? "#C81D77" : "#141414"}
                  strokeWidth="2"
                  style={{ transition: "fill .4s" }}
                />
                {journey[i].venue && (
                  <circle
                    r="13"
                    fill="none"
                    stroke="#C81D77"
                    strokeWidth="1.5"
                    style={{
                      transformBox: "fill-box",
                      transformOrigin: "center",
                      animation: "pulse-ring 2.4s ease-out infinite",
                    }}
                  />
                )}
              </g>
            ))}
            <g ref={dotRef}>
              <circle r="22" fill="#C81D77" opacity="0.2" />
              <circle r="8.5" fill="#C81D77" stroke="#F6F4EF" strokeWidth="3" />
            </g>
          </svg>

          {pts.map((p, i) => {
            const j = journey[i];
            const left = (p.x / vbW) * 100;
            const top = (p.y / vbH) * 100;
            const above = i % 2 === 0;
            const lit = i < reached;
            const side = vertical ? (p.x > vbW / 2 ? "right" : "left") : above ? "up" : "down";
            const cls =
              side === "up"
                ? "-translate-x-1/2 -translate-y-full pb-6 text-center"
                : side === "down"
                  ? "-translate-x-1/2 pt-6 text-center"
                  : side === "right"
                    ? "-translate-y-1/2 -translate-x-full pr-4 text-right"
                    : "-translate-y-1/2 pl-4 text-left";
            return (
              <div
                key={j.name}
                className={`absolute w-32 transition-opacity duration-500 sm:w-40 md:w-52 ${cls} ${
                  lit ? "opacity-100" : "opacity-45"
                }`}
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                {j.venue ? (
                  <>
                    <p className="display text-[2.1rem] text-magenta sm:text-[2.6rem] md:text-[4rem]">{venue.short}</p>
                    <p className="micro mt-0.5 text-[0.54rem] md:mt-1 md:text-[0.64rem]">{j.name}</p>
                  </>
                ) : (
                  <>
                    <p className="serif text-2xl leading-none sm:text-3xl md:text-5xl">{j.time}</p>
                    <p className="micro mt-1 text-[0.54rem] md:mt-1.5 md:text-[0.62rem]">{j.name}</p>
                  </>
                )}
              </div>
            );
          })}
        </div>

        {/* Horizontally scrollable direction tabs on mobile */}
        <div className="mt-14 grid items-center gap-6 border-t border-ink/20 pt-8 md:mt-20 md:gap-8 md:pt-10 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Directions from"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0 lg:col-span-5"
          >
            {approachRoutes.map((r, i) => (
              <button
                key={r.from}
                role="tab"
                type="button"
                aria-selected={routeIdx === i}
                onClick={() => setRouteIdx(i)}
                className={`micro min-h-[40px] shrink-0 rounded-full border px-4 text-[0.58rem] transition-colors ${
                  routeIdx === i
                    ? "border-wine bg-wine text-alabaster"
                    : "border-ink/30 text-ink/80 hover:border-ink"
                }`}
              >
                {r.from}
              </button>
            ))}
          </div>
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeRoute.from}
                role="tabpanel"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-8"
              >
                <p className="serif shrink-0 text-3xl text-wine md:text-4xl">{activeRoute.window}</p>
                <p className="text-[0.92rem] leading-relaxed text-ink/82 md:text-[0.94rem]">{activeRoute.route}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
