import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { guarantees, venue } from "../venue.config";
import { useViewport } from "../lib/useViewport";
import { ArchElevation } from "./ArchitecturalArt";
import { Bougainvillea } from "./Bougainvillea";
import { ArtImage, ParallaxArt } from "./ArtImage";
import { Rise } from "./Reveal";

export function Concept() {
  const ref = useRef<HTMLElement>(null);
  const { w } = useViewport();
  const mobile = w < 768;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const f1 = useTransform(scrollYProgress, [0, 1], [-45, 75]);
  const f2 = useTransform(scrollYProgress, [0, 1], [60, -55]);
  const f3 = useTransform(scrollYProgress, [0, 1], [30, -120]);
  const colFloat = useTransform(scrollYProgress, [0, 1], mobile ? ["0%", "0%"] : ["4%", "-8%"]);
  const shift = mobile ? 28 : 80;
  const grandX = useTransform(scrollYProgress, [0.06, 0.44], [-shift, 0]);
  const estateX = useTransform(scrollYProgress, [0.06, 0.44], [shift, 0]);

  return (
    <section
      id="concept"
      ref={ref}
      data-tone="dark"
      className="relative overflow-hidden bg-alabaster px-5 pb-20 pt-24 sm:px-6 md:px-28 md:pb-40 md:pt-44"
    >
      {/* Layered bougainvillea botanical framing */}
      <motion.div
        style={{ y: f1 }}
        className="absolute -right-6 -top-6 z-20 w-[52vw] max-w-[260px] -scale-x-100 sm:max-w-[420px] md:-right-12 md:-top-12 md:w-[66vw] md:max-w-[660px]"
      >
        <Bougainvillea seed={3} />
      </motion.div>
      <motion.div
        style={{ y: f2 }}
        className="absolute -bottom-10 -left-6 z-20 w-[46vw] max-w-[230px] -scale-y-100 opacity-90 sm:max-w-[360px] md:-left-12 md:w-[54vw] md:max-w-[520px]"
      >
        <Bougainvillea seed={8} />
      </motion.div>
      <motion.div
        style={{ y: f3 }}
        className="absolute -right-24 top-[48%] z-0 hidden w-[25vw] max-w-[340px] rotate-90 -scale-y-100 opacity-88 md:block"
      >
        <Bougainvillea seed={5} />
      </motion.div>

      {/* Subtle self-drawing architectural arch elevation */}
      <div className="pointer-events-none absolute left-[4%] top-[28%] z-0 hidden w-[25rem] text-ink/10 lg:block">
        <ArchElevation />
      </div>

      <div className="relative z-10 mx-auto max-w-[88rem]">
        <p className="micro mb-8 md:mb-14">03 — Philosophy</p>

        {/* Split scroll-opposing display headline */}
        <h2 className="display relative z-10 text-ink">
          <motion.span style={{ x: grandX }} className="block text-[27vw] sm:text-[24vw] md:text-[18.2vw]">
            Grand
            <span className="script ml-10 hidden translate-y-[-0.88em] text-[0.31em] normal-case text-magenta md:inline-block">
              &amp; gardens
            </span>
          </motion.span>
          <motion.span
            style={{ x: estateX }}
            className="-mt-[1.5vw] block text-right text-[27vw] sm:text-[24vw] md:ml-[24%] md:mt-[-2.2vw] md:text-left md:text-[18.2vw]"
          >
            Estate
          </motion.span>
        </h2>
        <p className="script -mt-1 text-right text-4xl text-magenta md:hidden">&amp; gardens</p>

        {/* Asymmetric editorial composition */}
        <div className="relative mt-8 grid gap-10 md:mt-6 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-3 md:pt-28">
            <Rise>
              <p className="serif text-[1.85rem] leading-[1.1] sm:text-3xl md:text-[2.2rem]">
                Limestone, brass, and quiet daylight — drawn to flatter every guest in the room.
              </p>
              <div className="mt-10 hidden max-w-[13rem] md:block">
                <div className="aspect-[4/3] overflow-hidden shadow-md">
                  <ArtImage
                    src={venue.bougainvilleaInset}
                    alt="Sunlit magenta bougainvillea against warm plaster"
                    className="h-full w-full"
                    tone="sand"
                  />
                </div>
              </div>
              <p className="script mt-5 text-4xl text-magenta sm:text-5xl md:mt-8 md:text-6xl">come as you are.</p>
            </Rise>
          </div>

          <div className="md:col-span-5 md:col-start-4">
            <Rise y={40}>
              <div className="relative mx-auto max-w-md md:max-w-none">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2.5 rounded-t-[50%] border border-wine/18 md:-inset-3"
                />
                <ParallaxArt
                  src={venue.terraceImage}
                  alt="Lantern-lit courtyard terrace at dusk"
                  className="aspect-[4/5] w-full rounded-t-[50%]"
                  amount={mobile ? 5 : 9}
                  tone="wine"
                />
              </div>
            </Rise>
          </div>

          <motion.div style={{ y: colFloat }} className="md:col-span-3 md:col-start-10 md:mt-40">
            <Rise delay={0.08}>
              <ParallaxArt
                src={venue.courtyardInset}
                alt="Arched courtyard with towering palms"
                className="aspect-[16/11] w-full shadow-xl shadow-wine/10 md:aspect-[4/5]"
                amount={mobile ? 4 : 8}
                tone="sky"
              />
              <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-ink/20 pt-5 text-center md:mt-8 md:text-left">
                {[
                  ["4", "Rooms"],
                  ["1,000", "Guests"],
                  ["250", "Bays"],
                ].map(([n, l]) => (
                  <div key={l}>
                    <dd className="serif text-3xl leading-none sm:text-4xl md:text-[2.75rem]">{n}</dd>
                    <dt className="micro mt-1.5 text-[0.54rem] text-ink/60 md:mt-2">{l}</dt>
                  </div>
                ))}
              </dl>
            </Rise>
          </motion.div>
        </div>

        {/* Clean 4-column standards strip (2×2 grid on mobile for compact scannability) */}
        <div className="relative z-10 mt-16 border-y border-ink/20 md:mt-36">
          <div className="grid grid-cols-2 divide-x divide-y divide-ink/15 md:grid-cols-4 md:divide-y-0">
            {guarantees.map((g) => (
              <div key={g.num} className="bg-alabaster/85 p-4 sm:p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <span className="serif italic text-lg text-magenta md:text-xl">{g.num}</span>
                  <span className="micro text-[0.5rem] text-ink/50 md:text-[0.54rem]">{g.spec}</span>
                </div>
                <h3 className="serif mt-3 text-2xl leading-[1.02] text-wine sm:text-3xl md:mt-5">{g.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-ink/68 sm:text-sm md:mt-3">{g.promise}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
