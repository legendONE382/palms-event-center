import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PalmMark } from "./ArchitecturalArt";

interface ArtImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  tone?: "wine" | "sky" | "sand";
  draggable?: boolean;
}

const backdrops = {
  wine: "radial-gradient(circle at 35% 28%, #5b1a42 0%, #2a081d 68%, #180410 100%)",
  sky: "linear-gradient(155deg, #c6dce9 0%, #a9c6d8 52%, #7c9fb6 100%)",
  sand: "linear-gradient(155deg, #f3ede1 0%, #dfd4c0 60%, #c8b79e 100%)",
};

/** Resilient luxury editorial image with tonal canvas backdrop, smooth focus-settle & inline fallback emblem. */
export function ArtImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  tone = "wine",
  draggable,
}: ArtImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: backdrops[tone] }}>
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-alabaster/60">
          <div className="flex h-24 w-20 items-center justify-center rounded-t-full border border-current/40">
            <PalmMark className="h-9 w-9" />
          </div>
          <p className="micro mt-4 max-w-[16rem] text-center text-[0.58rem] opacity-70">{alt}</p>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          draggable={draggable}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-out ${
            loaded ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}

/** Scroll-linked parallax frame with resilient fallback backdrop. */
export function ParallaxArt({
  src,
  alt,
  className = "",
  amount = 10,
  scale = 1.24,
  tone = "wine",
  cursor,
}: {
  src: string;
  alt: string;
  className?: string;
  amount?: number;
  scale?: number;
  tone?: "wine" | "sky" | "sand";
  cursor?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);

  return (
    <div
      ref={ref}
      data-cursor={cursor}
      className={`relative overflow-hidden ${className}`}
      style={{ background: backdrops[tone] }}
    >
      {failed ? (
        <div className="flex h-full w-full items-center justify-center text-alabaster/50">
          <PalmMark className="h-12 w-12" />
        </div>
      ) : (
        <motion.img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="absolute inset-0 h-full w-full object-cover will-change-transform"
          style={{ y, scale }}
        />
      )}
    </div>
  );
}
