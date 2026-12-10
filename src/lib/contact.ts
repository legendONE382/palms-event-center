import Lenis from "lenis";
import { venue } from "../venue.config";

/* ───── WhatsApp / maps ───── */
export const waLink = (message: string) => `https://wa.me/${venue.whatsapp}?text=${encodeURIComponent(message)}`;
export const WA_GENERAL = `Hello ${venue.name}, I'd like to enquire about hosting an event and check date availability.`;
export const telLink = `tel:${venue.phoneTel}`;
export const mapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${venue.coordinates.lat},${venue.coordinates.lng}`;

/* ───── Smooth scroll (Lenis) ───── */
let lenis: Lenis | null = null;

export const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initLenis() {
  if (reducedMotion()) return () => {};
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });
  let raf = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export const lockScroll = (lock: boolean) => {
  if (lock) lenis?.stop();
  else lenis?.start();
  document.documentElement.style.overflow = lock ? "hidden" : "";
};

export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.45, offset: 0 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export function scrollToY(y: number, duration = 1.1) {
  if (lenis) lenis.scrollTo(y, { duration });
  else window.scrollTo({ top: y, behavior: "smooth" });
}
