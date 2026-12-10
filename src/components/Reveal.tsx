import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

/** Words brighten one by one as the paragraph scrolls through the viewport. */
export function WordReveal({
  text,
  className = "",
  accent = [],
}: {
  text: string;
  className?: string;
  accent?: string[];
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.88", "end 0.5"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => {
        const a = i / words.length;
        const b = Math.min(1, a + 1.6 / words.length);
        const isAccent = accent.includes(w.toLowerCase().replace(/[^a-z]/g, ""));
        return (
          <Word key={i} progress={scrollYProgress} range={[a, b]} accent={isAccent}>
            {w}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
  accent,
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
}) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span
        style={{ opacity }}
        className={accent ? "script inline-block px-[0.05em] text-[1.18em] text-magenta" : "inline-block"}
      >
        {children}
      </motion.span>{" "}
    </>
  );
}

/** Smooth rise-in on viewport enter (transform + opacity only). */
export function Rise({
  children,
  delay = 0,
  className = "",
  y = 32,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.22, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
