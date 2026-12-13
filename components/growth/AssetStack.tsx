"use client";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { getGrowthAsset } from "@/content/growth-assets";

const KEYS = ["espejo", "auditoria-ia", "landing-bdch", "borrame", "yo-futuro", "estudio-reto", "avizora-oportunidades"];

/** Mazo de capturas que se baraja solo en el hero. Decorativo: el contenido real está en la vitrina. */
export function AssetStack() {
  const reduce = useReducedMotion();
  const [top, setTop] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setTop((n) => (n + 1) % KEYS.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);

  const front = getGrowthAsset(KEYS[top]);

  return (
    <div className="relative mx-auto aspect-[16/12] w-full max-w-xl" aria-hidden>
      {KEYS.map((k, n) => {
        const pos = (n - top + KEYS.length) % KEYS.length;
        const shown = pos < 4;
        return (
          <motion.div key={k} className="absolute inset-x-0 top-[8%] origin-bottom-left border hairline bg-coal shadow-2xl"
            initial={false}
            animate={{ x: pos * 22, y: -pos * 18, rotate: pos * 2.5 - 2, scale: 1 - pos * 0.05, opacity: shown ? 1 - pos * 0.18 : 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ zIndex: KEYS.length - pos }}>
            <div className="flex items-center gap-1.5 border-b hairline bg-ink px-2.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-paper/20" /><span className="h-1.5 w-1.5 rounded-full bg-paper/20" /><span className="h-1.5 w-1.5 rounded-full bg-lime/70" />
            </div>
            <img src={`/activos/${k}.webp`} alt="" width={960} height={600} className="block w-full" loading={n < 2 ? "eager" : "lazy"} decoding="async" />
          </motion.div>
        );
      })}
      {front && (
        <p className="absolute -bottom-2 left-0 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
          <span className="text-lime">{front.project}</span> · {front.name}
        </p>
      )}
    </div>
  );
}
