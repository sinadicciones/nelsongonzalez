"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { industries } from "@/content/avizora";

/** Mapa de 17 verticales B2B: cada una con propuesta y señales propias. */
export function IndustryMap() {
  const [hover, setHover] = useState<string | null>(null);
  const reduce = useReducedMotion();
  return (
    <ul className="grid grid-cols-2 gap-px bg-paper/10 sm:grid-cols-3 lg:grid-cols-6">
      {industries.map((ind, i) => (
        <motion.li
          key={ind}
          data-reveal
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={reduce ? { duration: 0 } : { delay: i * 0.035, duration: 0.5 }}
          onMouseEnter={() => setHover(ind)}
          onMouseLeave={() => setHover(null)}
          className={`relative flex aspect-[4/3] flex-col justify-between p-4 transition-colors ${hover === ind ? "bg-lime text-ink" : "bg-ink"}`}
        >
          <span className={`font-mono text-[10px] ${hover === ind ? "text-ink/70" : "text-mute"}`}>{String(i + 1).padStart(2, "0")}</span>
          <span className="font-display text-lg leading-tight">{ind}</span>
        </motion.li>
      ))}
      <li className="flex aspect-[4/3] flex-col justify-end bg-coal p-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-mute">17 landings · 1 infraestructura de datos</li>
    </ul>
  );
}
