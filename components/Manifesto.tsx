"use client";
import { useRef } from "react";
import { useReducedMotionAfterMount } from "@/lib/reduced-motion";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";

/** Manifiesto de la etapa comercial. `ACCENT` marca la frase que se enciende en verde. */
const PARAGRAPHS = [
  "Durante 15 años he construido negocios, desarrollado estrategias, liderado equipos y transformado ideas en productos digitales.",
  "He aprendido que las empresas no siempre necesitan más herramientas, más informes o más recomendaciones.",
  "Necesitan soluciones.",
  "Por eso mi trabajo no termina cuando entrego una estrategia.",
  "Puedo diseñarla, construirla, implementarla, automatizarla y medir sus resultados.",
  "Esta página es una demostración de cómo trabajo.",
  "Las animaciones, los experimentos, la inteligencia artificial, los datos y las automatizaciones que encontrarás aquí no son elementos decorativos.",
  "Son mis capacidades en funcionamiento.",
];
const ACCENT = new Set([2, 7]);

/** Manifiesto: las palabras se encienden a medida que avanza el scroll. */
export function Manifesto() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionAfterMount();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const words = PARAGRAPHS.flatMap((p, pi) => p.split(" ").map((w, wi) => ({ w, pi, last: wi === p.split(" ").length - 1 })));
  const total = words.length;

  return (
    <div ref={ref} className="font-display text-[clamp(1.7rem,3.6vw,3.4rem)] font-medium leading-[1.12] tracking-[-0.03em]">
      {PARAGRAPHS.map((p, pi) => (
        <p key={pi} className={`mb-[0.6em] ${ACCENT.has(pi) ? "text-lime" : ""}`}>
          {words.map((x, i) =>
            x.pi !== pi ? null : reduce ? (
              <span key={i}>{x.w}{x.last ? "" : " "}</span>
            ) : (
              <Word key={i} progress={scrollYProgress} range={[i / total, (i + 1) / total]} accent={ACCENT.has(pi)}>
                {x.w}{x.last ? "" : " "}
              </Word>
            ),
          )}
        </p>
      ))}
      <p className="mt-16 max-w-5xl font-display text-[clamp(2.6rem,7vw,7rem)] leading-[0.92] text-paper">Imagina lo que podríamos <span className="text-lime">construir juntos.</span></p>
    </div>
  );
}

function Word({ children, progress, range, accent }: { children: React.ReactNode; progress: MotionValue<number>; range: [number, number]; accent: boolean }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <motion.span data-reveal style={{ opacity }} className={accent ? "text-lime" : ""}>
      {children}
    </motion.span>
  );
}
