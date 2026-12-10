import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { reducedMotion } from "../lib/contact";

/** Editorial spring-trailing lens cursor active strictly on fine-pointer desktop devices. */
export function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const x = useSpring(rawX, { stiffness: 280, damping: 28, mass: 0.5 });
  const y = useSpring(rawY, { stiffness: 280, damping: 28, mass: 0.5 });

  useEffect(() => {
    if (reducedMotion()) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);
    document.documentElement.classList.add("has-editorial-cursor");

    let shown = false;
    const onMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!shown) {
        shown = true;
        setVisible(true);
      }
      const target = e.target as HTMLElement | null;
      const tagged = target?.closest<HTMLElement>("[data-cursor]");
      setLabel(tagged?.dataset.cursor ?? "");
    };
    const onLeave = () => {
      shown = false;
      setVisible(false);
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      document.documentElement.classList.remove("has-editorial-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;
  const active = label.length > 0;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x, y }}
      className="pointer-events-none fixed left-0 top-0 z-[65] -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        animate={{
          width: active ? 84 : 14,
          height: active ? 84 : 14,
          opacity: visible ? (active ? 0.96 : 0.45) : 0,
          scale: pressed ? 0.86 : 1,
          backgroundColor: active ? "#2A081D" : "rgba(200, 29, 119, 0.85)",
          borderColor: active ? "#F6B8D8" : "transparent",
        }}
        transition={{ duration: 0.28, ease: [0.22, 0.8, 0.2, 1] }}
        className="flex items-center justify-center rounded-full border shadow-lg shadow-wine/20 backdrop-blur-[2px]"
      >
        <motion.span
          animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.6 }}
          transition={{ duration: 0.18 }}
          className="micro px-2 text-center text-[0.55rem] tracking-[0.22em] text-alabaster"
        >
          {label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
