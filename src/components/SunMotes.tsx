import { useEffect, useRef } from "react";
import { reducedMotion } from "../lib/contact";

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  a: number;
  phase: number;
  hue: string;
}

/** Delicate floating candle/sunlight dust motes. Scales down density on mobile & pauses offscreen. */
export function SunMotes({
  count = 34,
  className = "",
  palette = ["246, 200, 145", "246, 184, 216", "246, 244, 239"],
}: {
  count?: number;
  className?: string;
  palette?: string[];
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (reducedMotion()) return;
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let inView = true;
    let w = 0;
    let h = 0;
    let motes: Mote[] = [];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nw = Math.max(1, rect.width);
      const nh = Math.max(1, rect.height);
      const mobile = window.innerWidth < 768;

      // Ignore minor vertical-only mobile toolbar shifts once sized
      if (mobile && w > 0 && Math.abs(nw - w) < 2 && Math.abs(nh - h) < 120) return;

      const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
      w = nw;
      h = nh;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (motes.length === 0) {
        const targetCount = mobile ? Math.max(10, Math.round(count * 0.48)) : count;
        motes = Array.from({ length: targetCount }, (_, i) => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: 0.7 + Math.random() * 2.1,
          vx: (Math.random() - 0.5) * 0.18,
          vy: -(0.08 + Math.random() * 0.24),
          a: 0.16 + Math.random() * 0.42,
          phase: Math.random() * Math.PI * 2,
          hue: palette[i % palette.length],
        }));
      }
    };

    const draw = (t: number) => {
      if (!inView) {
        raf = 0;
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const sec = t * 0.001;
      for (const m of motes) {
        m.x += m.vx + Math.sin(sec * 0.5 + m.phase) * 0.12;
        m.y += m.vy;
        if (m.y < -10) {
          m.y = h + 10;
          m.x = Math.random() * w;
        }
        if (m.x < -10) m.x = w + 10;
        if (m.x > w + 10) m.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(sec * 1.15 + m.phase);
        const alpha = m.a * twinkle;
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.r * 3.4);
        grad.addColorStop(0, `rgba(${m.hue}, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, `rgba(${m.hue}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r * 3.4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView && !raf) raf = requestAnimationFrame(draw);
      },
      { threshold: 0.01 },
    );
    io.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [count, palette]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none h-full w-full ${className}`} />;
}
