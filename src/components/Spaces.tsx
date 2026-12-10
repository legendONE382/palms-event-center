import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
  type PanInfo,
} from "framer-motion";
import { Check, Maximize2, Plus, X } from "lucide-react";
import { addOns, naira, spaces, type Space } from "../venue.config";
import { lockScroll, scrollToId, scrollToY } from "../lib/contact";
import { useDrawer } from "../lib/drawer";
import { PalmMark } from "./ArchitecturalArt";
import { Magnetic } from "./Magnetic";
import { Rise } from "./Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

/** Individual full-bleed scroll-scrubbed photograph layer (GPU opacity + transform only). */
function RoomSlide({
  space,
  index,
  total,
  active,
  progress,
}: {
  space: Space;
  index: number;
  total: number;
  active: boolean;
  progress: MotionValue<number>;
}) {
  const [failed, setFailed] = useState(false);
  const edge = index / total;
  const end = (index + 1) / total;

  const opacity = useTransform(
    progress,
    index === 0 ? [0, 1] : [edge - 0.08, edge + 0.04],
    index === 0 ? [1, 1] : [0, 1],
  );
  const scale = useTransform(
    progress,
    index === 0 ? [0, end + 0.08] : [edge - 0.08, Math.min(1, end + 0.05)],
    index === 0 ? [1.06, 1.0] : [1.09, 1.0],
  );
  const y = useTransform(
    progress,
    index === 0 ? [0, end] : [edge - 0.08, edge + 0.06],
    index === 0 ? ["0%", "-1.5%"] : ["3%", "0%"],
  );

  const primary = space.images[0];
  const mobileSrc = primary.src.replace("w=2200&h=1400", "w=1080&h=1440");

  return (
    <motion.div
      style={{
        opacity,
        zIndex: index,
        background: "radial-gradient(circle at 50% 42%, #4e1639 0%, #2a081d 65%, #180410 100%)",
      }}
      className="absolute inset-0 will-change-[opacity]"
      aria-hidden={!active}
    >
      {failed ? (
        <div className="flex h-full w-full items-center justify-center text-alabaster/40">
          <PalmMark className="h-16 w-16" />
        </div>
      ) : (
        <motion.img
          src={primary.src}
          srcSet={`${mobileSrc} 1080w, ${primary.src} 2200w`}
          sizes="100vw"
          alt={primary.alt}
          loading="eager"
          decoding="async"
          onError={() => setFailed(true)}
          style={{ scale, y }}
          className="h-full w-full select-none object-cover will-change-transform"
        />
      )}
    </motion.div>
  );
}

/** Scroll-linked hairline progress bar for each room segment. */
function SegmentBar({
  index,
  total,
  label,
  active,
  progress,
  onClick,
}: {
  index: number;
  total: number;
  label: string;
  active: boolean;
  progress: MotionValue<number>;
  onClick: () => void;
}) {
  const start = index / total;
  const end = (index + 1) / total;
  const scaleX = useTransform(progress, [start, end], [0, 1]);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`View ${label}`}
      aria-current={active ? "true" : undefined}
      className="group relative flex-1 py-3.5 text-left"
    >
      <span className="block h-px w-full bg-alabaster/28 transition-colors group-hover:bg-alabaster/50" />
      <motion.span
        style={{ scaleX }}
        className="absolute inset-x-0 top-3.5 block h-[2px] origin-left bg-alabaster"
      />
      <span
        className={`micro mt-2 hidden truncate text-[0.52rem] transition-opacity sm:block ${
          active ? "text-brass opacity-100" : "text-alabaster opacity-45 group-hover:opacity-80"
        }`}
      >
        {label}
      </span>
    </button>
  );
}

export function Spaces() {
  const { openDrawer, selectedAddons, toggleAddon } = useDrawer();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);

  const total = spaces.length;
  const active = spaces[activeIdx];

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(total - 1, Math.max(0, Math.floor(v * total + 0.08)));
    setActiveIdx((prev) => (prev === next ? prev : next));
  });

  const jumpToRoom = useCallback(
    (idx: number) => {
      const clamped = ((idx % total) + total) % total;
      const el = trackRef.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
      const stops = [0.03, 0.36, 0.61, 0.92];
      const frac = stops[clamped] ?? (clamped + 0.45) / total;
      scrollToY(top + scrollable * frac, 1.0);
    },
    [total],
  );

  const stepPhoto = useCallback(
    (delta: number) => {
      setPhotoIdx((i) => (i + delta + active.images.length) % active.images.length);
    },
    [active.images.length],
  );

  const onLightboxDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -50) stepPhoto(1);
    else if (info.offset.x > 50) stepPhoto(-1);
  };

  const openGallery = () => {
    setPhotoIdx(0);
    setLightbox(true);
  };

  useEffect(() => {
    if (!lightbox) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") stepPhoto(1);
      if (e.key === "ArrowLeft") stepPhoto(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox, stepPhoto]);

  return (
    <section id="spaces" data-tone="dark" className="relative bg-alabaster">
      {/* Minimal chapter header */}
      <div className="px-5 pb-10 pt-20 sm:px-6 md:px-28 md:pb-16 md:pt-40">
        <div className="mx-auto max-w-[88rem]">
          <p className="micro mb-6 md:mb-12">06 — Spaces</p>
          <Rise>
            <h2 className="display text-[17.5vw] sm:text-[15vw] md:text-[11.5vw]">
              Four rooms,
              <span className="script ml-2 inline-block text-[0.6em] normal-case text-magenta md:ml-8">one roof</span>
            </h2>
          </Rise>
        </div>
      </div>

      {/* Scroll-driven full-bleed architectural slideshow */}
      <div
        ref={trackRef}
        data-tone="light"
        className="relative h-[305vh] bg-wine-deep md:h-[390vh]"
        aria-roledescription="slideshow"
        aria-label="Event spaces scroll slideshow"
      >
        <div className="sticky top-0 h-stage w-full overflow-hidden text-alabaster" data-cursor="SCROLL">
          {/* Stacked scroll-crossfading photography */}
          {spaces.map((space, i) => (
            <RoomSlide
              key={space.id}
              space={space}
              index={i}
              total={total}
              active={i === activeIdx}
              progress={scrollYProgress}
            />
          ))}

          {/* Editorial vignette ensuring crisp legibility over every frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-wine-deep/92 via-wine-deep/20 to-wine-deep/45"
          />

          {/* Minimal bottom overlay — safely clears the mobile bottom action dock */}
          <div className="pad-above-dock absolute inset-x-0 bottom-0 z-20 px-5 sm:px-6 md:pl-32 md:pr-16">
            <div className="mx-auto max-w-[88rem]">
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end md:gap-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.32, ease: [0.22, 0.8, 0.2, 1] } }}
                    exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}
                  >
                    <p className="micro text-[0.58rem] text-brass md:text-[0.6rem]">
                      Room {active.roman} · {active.size}
                    </p>
                    <h3 className="serif mt-1.5 text-[2.65rem] leading-[0.94] text-alabaster sm:text-6xl md:mt-2 md:text-[5.4rem]">
                      {active.name}
                    </h3>
                    <p className="micro mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums text-[0.56rem] text-alabaster/85 md:mt-4 md:gap-x-4 md:text-[0.6rem]">
                      <span>{active.capacity.seated} Seated</span>
                      <span className="text-brass/60">·</span>
                      <span>{active.capacity.theatre} Theatre</span>
                      <span className="text-brass/60">·</span>
                      <span>{active.capacity.standing} Standing</span>
                      <span className="text-brass/60">·</span>
                      <span className="text-blush">From {naira(active.from)}</span>
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex shrink-0 items-center gap-2.5 md:gap-3">
                  <button
                    type="button"
                    onClick={openGallery}
                    data-cursor="EXPAND"
                    aria-label={`Open full gallery for ${active.name}`}
                    className="micro inline-flex min-h-[42px] items-center gap-2 rounded-full border border-alabaster/35 bg-wine-deep/45 px-4 text-[0.56rem] text-alabaster backdrop-blur-sm transition-colors hover:border-alabaster hover:bg-alabaster hover:text-wine md:px-5 md:text-[0.58rem]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    Photos ({active.images.length})
                  </button>
                  <Magnetic>
                    <button
                      type="button"
                      data-cursor="HOLD"
                      onClick={() => openDrawer("inquiry", { space: active.id, spaceName: active.name })}
                      style={{ "--silk-fill": "#C81D77", "--silk-ink": "#F6F4EF" } as React.CSSProperties}
                      className="silk-btn micro inline-flex min-h-[42px] items-center rounded-full border border-alabaster bg-alabaster px-5 text-[0.56rem] text-wine md:px-6 md:text-[0.58rem]"
                    >
                      Hold room
                    </button>
                  </Magnetic>
                </div>
              </div>

              {/* Scroll-linked progress & step navigation: ‹ 1 — 4 › */}
              <div className="mt-5 flex items-center gap-3 sm:items-start sm:gap-5 md:mt-9 md:gap-8">
                <div className="micro flex shrink-0 items-center gap-1 tabular-nums text-alabaster/90">
                  <button
                    type="button"
                    onClick={() => jumpToRoom(activeIdx - 1)}
                    aria-label="Previous room"
                    className="flex h-9 w-8 items-center justify-center text-lg leading-none transition-transform active:scale-90 hover:text-blush"
                  >
                    ‹
                  </button>
                  <span aria-live="polite" className="min-w-[3.2rem] text-center text-[0.6rem] md:text-[0.62rem]">
                    {activeIdx + 1} — {total}
                  </span>
                  <button
                    type="button"
                    onClick={() => jumpToRoom(activeIdx + 1)}
                    aria-label="Next room"
                    className="flex h-9 w-8 items-center justify-center text-lg leading-none transition-transform active:scale-90 hover:text-blush"
                  >
                    ›
                  </button>
                </div>

                <div className="flex flex-1 gap-2.5 md:gap-5">
                  {spaces.map((s, i) => (
                    <SegmentBar
                      key={s.id}
                      index={i}
                      total={total}
                      label={s.name}
                      active={i === activeIdx}
                      progress={scrollYProgress}
                      onClick={() => jumpToRoom(i)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal Production & Add-ons strip */}
      <div className="bg-alabaster px-5 py-16 sm:px-6 md:px-28 md:py-28">
        <div className="mx-auto max-w-[88rem]">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-ink/20 pb-4 md:mb-8">
            <h3 className="serif text-3xl md:text-5xl">
              Production <span className="script text-[1.12em] text-magenta">&amp; add-ons</span>
            </h3>
            {selectedAddons.length > 0 && (
              <button
                type="button"
                onClick={() => scrollToId("composer")}
                className="micro ink-line min-h-[36px] text-[0.6rem] text-magenta"
              >
                {selectedAddons.length} selected · View estimate ↓
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-px bg-ink/15 lg:grid-cols-4">
            {addOns.map((a, i) => {
              const chosen = selectedAddons.includes(a.id);
              return (
                <button
                  key={a.id}
                  type="button"
                  aria-pressed={chosen}
                  onClick={() => toggleAddon(a.id)}
                  className={`group flex flex-col justify-between p-4 text-left transition-colors duration-300 sm:p-6 md:p-7 ${
                    chosen ? "bg-wine text-alabaster" : "bg-alabaster text-ink hover:bg-sky/22"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`micro text-[0.58rem] ${chosen ? "text-brass" : "text-ink/40"}`}>{pad(i + 1)}</span>
                    <span
                      className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors ${
                        chosen
                          ? "border-blush bg-magenta text-alabaster"
                          : "border-ink/25 text-ink/60 group-hover:border-ink group-hover:text-ink"
                      }`}
                    >
                      {chosen ? <Check className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                    </span>
                  </div>
                  <h4 className="serif mt-4 text-2xl leading-[1.04] sm:mt-6 sm:text-3xl">{a.name}</h4>
                  <p className={`micro mt-3 text-[0.55rem] sm:mt-4 sm:text-[0.6rem] ${chosen ? "text-blush" : "text-magenta"}`}>
                    {a.priceLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Full-screen swipeable lightbox for all angles of the active room */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${active.name} photo gallery`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(false)}
            className="fixed inset-0 z-[65] flex flex-col justify-between bg-wine-deep/96 px-4 text-alabaster md:p-10"
            style={{
              paddingTop: "max(1rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="flex w-full items-center justify-between" onClick={(e) => e.stopPropagation()}>
              <p className="micro text-[0.58rem] text-brass">{active.name}</p>
              <button
                type="button"
                onClick={() => setLightbox(false)}
                aria-label="Close gallery"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-alabaster/30 transition-colors hover:bg-magenta"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className="relative my-auto flex max-h-[72svh] w-full max-w-6xl items-center justify-center gap-4 self-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => stepPhoto(-1)}
                aria-label="Previous photo"
                className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-alabaster/30 text-2xl transition-colors hover:bg-alabaster hover:text-wine md:flex"
              >
                ‹
              </button>

              <AnimatePresence mode="wait">
                <motion.img
                  key={active.images[photoIdx].src}
                  src={active.images[photoIdx].src}
                  alt={active.images[photoIdx].alt}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.14}
                  onDragEnd={onLightboxDragEnd}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28 }}
                  className="max-h-[70svh] w-full cursor-grab select-none object-contain shadow-2xl active:cursor-grabbing md:max-w-[calc(100%-8rem)]"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={() => stepPhoto(1)}
                aria-label="Next photo"
                className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-alabaster/30 text-2xl transition-colors hover:bg-alabaster hover:text-wine md:flex"
              >
                ›
              </button>
            </div>

            <div
              className="flex w-full items-center justify-between gap-4 md:justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => stepPhoto(-1)}
                aria-label="Previous photo mobile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-alabaster/30 text-xl active:bg-alabaster active:text-wine md:hidden"
              >
                ‹
              </button>
              <p className="micro text-center tabular-nums text-[0.6rem] text-alabaster/80">
                {active.name} · {photoIdx + 1} / {active.images.length}
              </p>
              <button
                type="button"
                onClick={() => stepPhoto(1)}
                aria-label="Next photo mobile"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-alabaster/30 text-xl active:bg-alabaster active:text-wine md:hidden"
              >
                ›
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
