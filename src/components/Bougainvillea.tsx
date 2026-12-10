import { useId, useMemo } from "react";

/**
 * Self-contained procedural fine-art bougainvillea cascade.
 * Layered shadow leaves, sunlit glossy foliage, tri-petal paper bracts with central veining,
 * and pale ivory flower tubes for organic painterly depth.
 * Oriented for the top-left corner; mirror or rotate with CSS transforms for other edges.
 */

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const BRACT = "M0 0 C-10 -7 -16 -22 -2 -33 C0 -34 0 -34 2 -33 C16 -22 10 -7 0 0Z";
const LEAF = "M0 0 C9 -8 23 -8 35 0 C23 8 9 8 0 0Z";

const SHADOW_PINKS = ["#6E083E", "#840C4B", "#5C0633"];
const MID_PINKS = ["#B01468", "#C81D77", "#BA176D", "#9E0F5C"];
const HIGHLIGHT_PINKS = ["#E25AA2", "#EC77B6", "#D93E90", "#F39AC9"];
const GREENS = ["#1F402A", "#2C5739", "#3A6E48", "#244A31", "#4A8057"];

type Piece = {
  kind: "leaf" | "bract" | "bud";
  x: number;
  y: number;
  r: number;
  s: number;
  c: string;
  o: number;
  vein?: boolean;
};

export function Bougainvillea({ seed = 1, className = "" }: { seed?: number; className?: string }) {
  const uid = useId().replace(/:/g, "");

  const { vines, backLayer, frontLayer } = useMemo(() => {
    const rand = rng(seed * 977 + 13);
    const vines: { d: string; w: number }[] = [];
    const backLayer: Piece[] = [];
    const frontLayer: Piece[] = [];

    const branches = [
      { c: [275, 18], e: [485, 255], w: 2.6 },
      { c: [58, 250], e: [262, 488], w: 2.6 },
      { c: [176, 128], e: [382, 372], w: 2.1 },
      { c: [342, 42], e: [440, 125], w: 1.5 },
      { c: [22, 160], e: [148, 366], w: 1.6 },
      { c: [195, 42], e: [322, 198], w: 1.4 },
    ];

    for (const b of branches) {
      const [cx, cy] = b.c;
      const [ex, ey] = b.e;
      vines.push({ d: `M-14 -14 Q${cx} ${cy} ${ex} ${ey}`, w: b.w });
      const steps = 15;
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const inv = 1 - t;
        const x = inv * inv * -14 + 2 * inv * t * cx + t * t * ex;
        const y = inv * inv * -14 + 2 * inv * t * cy + t * t * ey;
        const dx = 2 * inv * (cx + 14) + 2 * t * (ex - cx);
        const dy = 2 * inv * (cy + 14) + 2 * t * (ey - cy);
        const ang = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
        const falloff = 1.18 - t * 0.45;

        // Deep background leaves & shadow bracts
        for (let k = 0; k < 2; k++) {
          const side = k === 0 ? -1 : 1;
          backLayer.push({
            kind: "leaf",
            x: x + (rand() - 0.5) * 10,
            y: y + (rand() - 0.5) * 10,
            r: ang + side * (44 + rand() * 44),
            s: (0.58 + rand() * 0.55) * falloff,
            c: GREENS[Math.floor(rand() * GREENS.length)],
            o: 0.94,
            vein: true,
          });
        }

        if (rand() > 0.25) {
          backLayer.push({
            kind: "bract",
            x: x + (rand() - 0.5) * 40,
            y: y + (rand() - 0.5) * 40,
            r: rand() * 360,
            s: (0.62 + rand() * 0.55) * falloff,
            c: SHADOW_PINKS[Math.floor(rand() * SHADOW_PINKS.length)],
            o: 0.72,
          });
        }

        // Botanical clusters of 3 overlapping papery bracts around a creamy ivory stamen
        const clusters = rand() > t * 0.65 ? 2 : 1;
        for (let cl = 0; cl < clusters; cl++) {
          const bx = x + (rand() - 0.5) * 42;
          const by = y + (rand() - 0.5) * 42;
          const baseRot = rand() * 360;
          const scale = (0.44 + rand() * 0.52) * falloff;
          for (let p = 0; p < 3; p++) {
            const palette = p === 2 && rand() > 0.35 ? HIGHLIGHT_PINKS : MID_PINKS;
            frontLayer.push({
              kind: "bract",
              x: bx,
              y: by,
              r: baseRot + p * 120 + (rand() - 0.5) * 18,
              s: scale * (0.88 + rand() * 0.24),
              c: palette[Math.floor(rand() * palette.length)],
              o: 0.8 + rand() * 0.19,
              vein: scale > 0.58,
            });
          }
          if (rand() > 0.35) {
            frontLayer.push({
              kind: "bud",
              x: bx,
              y: by,
              r: 0,
              s: 0.8 + rand() * 0.5,
              c: "#FFF4E8",
              o: 0.94,
            });
          }
        }
      }
    }

    return { vines, backLayer, frontLayer };
  }, [seed]);

  const renderPiece = (b: Piece, i: number) => {
    if (b.kind === "bud") {
      return <circle key={i} cx={b.x.toFixed(1)} cy={b.y.toFixed(1)} r={(2.4 * b.s).toFixed(1)} fill={b.c} opacity={b.o} />;
    }
    const tx = `translate(${b.x.toFixed(1)} ${b.y.toFixed(1)}) rotate(${b.r.toFixed(0)}) scale(${b.s.toFixed(2)})`;
    return (
      <g key={i} transform={tx} opacity={b.o}>
        <path d={b.kind === "leaf" ? LEAF : BRACT} fill={b.c} />
        {b.vein && (
          <path
            d={b.kind === "leaf" ? "M3 0 L28 0" : "M0 -3 L0 -26"}
            stroke={b.kind === "leaf" ? "#9BC2A2" : "#FFD5EA"}
            strokeWidth="0.7"
            opacity="0.34"
            strokeLinecap="round"
          />
        )}
      </g>
    );
  };

  return (
    <svg viewBox="0 0 500 500" className={`pointer-events-none select-none overflow-visible ${className}`} aria-hidden="true">
      <defs>
        <filter id={`sh-${uid}`} x="-12%" y="-12%" width="130%" height="130%">
          <feDropShadow dx="4" dy="10" stdDeviation="7" floodColor="#2A081D" floodOpacity="0.18" />
        </filter>
      </defs>
      <g className="sway-soft" opacity={0.96}>
        {vines.map((v, i) => (
          <path key={i} d={v.d} fill="none" stroke="#36221A" strokeWidth={v.w} strokeLinecap="round" opacity={0.85} />
        ))}
        {backLayer.map(renderPiece)}
      </g>
      <g
        className="sway md:[filter:var(--bg-filter)]"
        style={{ "--bg-filter": `url(#sh-${uid})` } as React.CSSProperties}
      >
        {frontLayer.map(renderPiece)}
      </g>
    </svg>
  );
}
