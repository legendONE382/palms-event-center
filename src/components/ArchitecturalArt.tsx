import { motion } from "framer-motion";

/** Minimal engraved palm emblem shared across curtain, seal and colophon. */
export function PalmMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" aria-hidden="true">
      <path d="M32 54 C31 44 32 36 34 26" />
      <path d="M34 26 C24 17 14 18 8 25" />
      <path d="M34 26 C29 14 31 6 39 4" />
      <path d="M34 26 C42 16 52 17 57 24" />
      <path d="M34 26 C25 24 18 31 16 39" />
      <path d="M34 26 C43 25 50 32 50 40" />
      <path d="M24 54 H40" opacity="0.55" />
    </svg>
  );
}

/** Architectural vaulted archway drafting etching that draws its ink strokes in on view. */
export function ArchElevation({ className = "" }: { className?: string }) {
  const stroke = {
    initial: { pathLength: 0, opacity: 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
  };
  return (
    <svg viewBox="0 0 360 480" className={`pointer-events-none select-none ${className}`} fill="none" stroke="currentColor" aria-hidden="true">
      <motion.path
        d="M40 460 V200 A140 140 0 0 1 320 200 V460"
        strokeWidth="0.9"
        {...stroke}
        transition={{ duration: 1.6, ease: [0.22, 0.8, 0.2, 1] }}
      />
      <motion.path
        d="M68 460 V204 A112 112 0 0 1 292 204 V460"
        strokeWidth="0.65"
        strokeDasharray="3 6"
        {...stroke}
        transition={{ duration: 1.8, delay: 0.15, ease: [0.22, 0.8, 0.2, 1] }}
      />
      <motion.path
        d="M180 28 V468 M18 200 H342 M26 460 H334"
        strokeWidth="0.55"
        opacity={0.55}
        {...stroke}
        transition={{ duration: 1.4, delay: 0.25 }}
      />
      <motion.circle cx="180" cy="200" r="24" strokeWidth="0.65" {...stroke} transition={{ duration: 1.1, delay: 0.45 }} />
      <motion.circle cx="180" cy="60" r="4" fill="currentColor" stroke="none" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.9 }} />
    </svg>
  );
}

/** Subtle bathymetric lagoon contours echoing the Victoria Island waterfront. */
export function LagoonContours({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1440 520" preserveAspectRatio="none" className={`pointer-events-none select-none ${className}`} fill="none" stroke="currentColor" aria-hidden="true">
      {[0, 26, 54, 84, 118].map((offset, i) => (
        <path
          key={offset}
          d={`M-40 ${410 - offset} C260 ${320 - offset * 0.7} 480 ${480 - offset * 0.8} 780 ${380 - offset * 0.6} S1220 ${260 - offset * 0.5} 1480 ${360 - offset * 0.6}`}
          strokeWidth="0.9"
          opacity={0.14 - i * 0.02}
        />
      ))}
    </svg>
  );
}

/** Fine-line engraved compass rose. */
export function CompassRose({ className = "h-24 w-24" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={`pointer-events-none select-none ${className}`} fill="none" stroke="currentColor" strokeWidth="0.85" aria-hidden="true">
      <circle cx="60" cy="60" r="46" opacity="0.45" />
      <circle cx="60" cy="60" r="38" strokeDasharray="1.5 4" opacity="0.55" />
      <path d="M60 8 L66 54 L112 60 L66 66 L60 112 L54 66 L8 60 L54 54 Z" opacity="0.65" />
      <path d="M60 8 L60 112 M8 60 L112 60" opacity="0.4" />
      <path d="M60 14 L64 56 L60 60 L56 56 Z" fill="currentColor" opacity="0.8" />
      <circle cx="60" cy="60" r="2.8" fill="currentColor" />
    </svg>
  );
}

/** Delicate botanical divider mark used between editorial registers. */
export function OrnamentRule({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`flex items-center gap-4 ${className}`} aria-hidden={!label}>
      <span className="h-px flex-1 bg-current opacity-20" />
      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0 text-magenta" fill="currentColor" aria-hidden="true">
        <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" />
      </svg>
      {label && <span className="micro text-[0.6rem] opacity-70">{label}</span>}
      <span className="h-px flex-1 bg-current opacity-20" />
    </div>
  );
}
