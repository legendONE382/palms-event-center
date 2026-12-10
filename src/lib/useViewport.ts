import { useEffect, useState } from "react";

/**
 * Viewport dimensions hook stabilised against mobile browser address-bar height jitter.
 * On narrow screens (< 768px), vertical-only resizes caused by Safari/Chrome URL bars
 * collapsing during scroll are ignored so pinned clip-paths and transforms never jump.
 */
export function useViewport() {
  const [v, setV] = useState(() => ({
    w: typeof window === "undefined" ? 1440 : window.innerWidth,
    h: typeof window === "undefined" ? 900 : window.innerHeight,
  }));

  useEffect(() => {
    let raf = 0;
    const update = (force = false) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setV((prev) => {
          const nw = window.innerWidth;
          const nh = window.innerHeight;
          const widthChanged = Math.abs(nw - prev.w) > 1;
          if (!force && nw < 768 && !widthChanged && Math.abs(nh - prev.h) < 140) {
            return prev;
          }
          if (nw === prev.w && nh === prev.h) return prev;
          return { w: nw, h: nh };
        });
      });
    };

    const onResize = () => update(false);
    const onOrient = () => setTimeout(() => update(true), 120);

    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("orientationchange", onOrient);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("orientationchange", onOrient);
    };
  }, []);

  return v;
}
