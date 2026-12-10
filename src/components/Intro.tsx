import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { occasions, venue, type OccasionId } from "../venue.config";
import { scrollToId } from "../lib/contact";
import { useDrawer } from "../lib/drawer";
import { ParallaxArt } from "./ArtImage";
import { Rise, WordReveal } from "./Reveal";
import { SunMotes } from "./SunMotes";

const ribbonItems = [
  "400 Seated Banquet",
  "1,000 Estate Standing",
  "Unbroken Backup Power",
  "250 Valet Bays",
  "72-Hour Soft Hold",
  "Victoria Island · Lagos",
];

export function Intro() {
  const { setActiveOccasion } = useDrawer();
  const [hovered, setHovered] = useState(0);

  const chooseOccasion = (id: OccasionId) => {
    setActiveOccasion(id);
    scrollToId("atelier");
  };

  return (
    <section id="intro" data-tone="dark" className="relative">
      {/* Powder-blue statement band */}
      <div className="bg-sky px-5 pb-20 pt-24 sm:px-6 md:px-28 md:pb-36 md:pt-44">
        <div className="mx-auto grid max-w-[88rem] gap-6 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-2">
            <p className="micro">02 — The House</p>
          </div>
          <div className="md:col-span-10 lg:col-span-9">
            <WordReveal
              className="serif text-[2rem] leading-[1.07] sm:text-[2.6rem] md:text-[4.65rem] md:leading-[1.01]"
              text={`Long after the flowers fade, guests remember how a room made them feel. ${venue.short} hosts weddings, corporate galas, exhibitions, and private celebrations designed to endure.`}
              accent={["feel", "endure"]}
            />
            <Rise
              delay={0.1}
              className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-ink/20 pt-7 md:mt-12 md:pt-8"
            >
              <p className="max-w-md text-[0.92rem] leading-relaxed text-ink/78 md:text-[0.95rem]">
                Four architectural spaces around a single palm court on {venue.area} — scaled from intimate dinners to full-estate celebrations.
              </p>
              <button
                type="button"
                data-cursor="PACKAGES"
                onClick={() => scrollToId("atelier")}
                className="micro ink-line min-h-[40px] text-[0.62rem]"
              >
                Explore packages →
              </button>
            </Rise>
          </div>
        </div>
      </div>

      {/* Minimal marquee assurance line */}
      <div className="overflow-hidden border-y border-ink/15 bg-alabaster-warm py-3.5 md:py-4" aria-hidden="true">
        <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap md:gap-12">
          {[...ribbonItems, ...ribbonItems].map((item, i) => (
            <span key={i} className="micro flex items-center gap-10 text-[0.58rem] text-ink/68 md:gap-12 md:text-[0.6rem]">
              {item}
              <span className="inline-block h-1.5 w-1.5 rotate-45 bg-magenta" />
            </span>
          ))}
        </div>
      </div>

      {/* Alabaster band: Clean Occasions Folio */}
      <div className="bg-alabaster px-5 py-20 sm:px-6 md:px-28 md:py-36">
        <div className="mx-auto max-w-[88rem]">
          <div className="mb-6 flex items-end justify-between border-b border-ink/20 pb-4 md:mb-8">
            <p className="micro text-magenta">Occasions</p>
            <p className="micro hidden text-ink/45 md:block">Seated · Standing</p>
          </div>

          <div className="grid items-start gap-12 lg:grid-cols-12">
            <ul className="lg:col-span-8">
              {occasions.map((o, i) => {
                const isActive = hovered === i;
                return (
                  <Rise key={o.id} delay={i * 0.04} y={20}>
                    <li className="border-b border-ink/15">
                      <button
                        type="button"
                        data-cursor="PACKAGES"
                        onMouseEnter={() => setHovered(i)}
                        onFocus={() => setHovered(i)}
                        onClick={() => chooseOccasion(o.id)}
                        className={`group flex w-full items-center gap-4 py-5 text-left transition-colors duration-300 active:bg-sky/25 md:grid md:grid-cols-12 md:items-baseline md:gap-4 md:px-3 md:py-9 ${
                          isActive ? "md:bg-sky/18" : "hover:bg-sky/10"
                        }`}
                      >
                        {/* Compact arched photo plate on mobile/tablet */}
                        <span className="relative h-16 w-13 shrink-0 overflow-hidden rounded-t-full bg-wine ring-1 ring-ink/10 lg:hidden">
                          <img src={o.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                        </span>

                        <span className="micro hidden text-ink/40 md:col-span-1 md:inline">
                          {String(i + 1).padStart(2, "0")}
                        </span>

                        <span className="min-w-0 flex-1 md:col-span-6">
                          <span
                            className={`serif block text-[2rem] leading-[0.98] transition-transform duration-500 sm:text-4xl md:text-[3.75rem] ${
                              isActive ? "md:translate-x-2 md:text-wine" : "group-hover:translate-x-2"
                            }`}
                          >
                            {o.title}
                          </span>
                          <span className="micro mt-1.5 block text-[0.56rem] text-ink/65 md:hidden">
                            {o.seated} seated · {o.standing} standing
                          </span>
                        </span>

                        <span className="micro hidden text-[0.6rem] text-ink/70 md:col-span-5 md:block md:text-right">
                          {o.seated} seated · {o.standing} standing
                          <span className="ml-3 text-magenta transition-transform group-hover:translate-x-1">→</span>
                        </span>

                        <span className="text-lg text-magenta md:hidden" aria-hidden="true">
                          →
                        </span>
                      </button>
                    </li>
                  </Rise>
                );
              })}
            </ul>

            {/* Sticky portrait preview synced to hovered occasion (desktop) */}
            <div className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
              <div className="relative pl-6 pt-3">
                <div aria-hidden="true" className="absolute -bottom-3 left-2 right-3 top-7 border border-ink/15" />
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-wine shadow-2xl shadow-wine/15">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={occasions[hovered].id}
                      initial={{ opacity: 0, scale: 1.06 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.55, ease: [0.22, 0.8, 0.2, 1] }}
                      className="absolute inset-0"
                    >
                      <img
                        src={occasions[hovered].image}
                        alt={occasions[hovered].imageAlt}
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-wine/72 via-transparent to-transparent" />
                      <p className="micro absolute bottom-5 left-5 right-5 text-[0.56rem] text-alabaster/90">
                        {occasions[hovered].note}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wide architectural photo with monumental quotation mark */}
      <div
        className="relative h-[74svh] min-h-[29rem] overflow-hidden bg-wine text-alabaster md:h-[104vh]"
        data-tone="light"
      >
        <ParallaxArt
          src={venue.quoteImage}
          alt="Banquet hall beneath crystal chandeliers"
          className="absolute inset-0"
          amount={9}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-wine/92 via-wine/42 to-wine/15" />
        <SunMotes count={22} className="absolute inset-0 opacity-70" />
        <div className="relative flex h-full flex-col justify-end px-5 pb-20 sm:px-6 md:px-28 md:pb-24">
          <div className="mx-auto w-full max-w-[88rem]">
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 0.92, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, ease: [0.22, 0.8, 0.2, 1] }}
              className="serif pointer-events-none block h-[0.48em] select-none text-[11rem] leading-none text-magenta sm:text-[16rem] md:h-[0.45em] md:text-[32rem]"
              style={{ marginLeft: "-0.045em" }}
            >
              “
            </motion.span>
            <Rise>
              <blockquote className="serif max-w-5xl text-[1.95rem] leading-[1.06] sm:text-[2.6rem] md:text-[5.2rem] md:leading-[0.97]">
                A room should hold four hundred conversations and still feel built for{" "}
                <span className="script text-[1.18em] text-blush">yours</span>.
              </blockquote>
            </Rise>
          </div>
        </div>
      </div>
    </section>
  );
}
