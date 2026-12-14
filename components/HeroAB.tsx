"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { track } from "@/lib/track";
import { ACTIVE_EXPERIMENT, EXPERIMENTS } from "@/content/measurement";

/**
 * EXP-003 — Titular del home comercial (EXP-002 y EXP-001 quedaron archivados con sus datos).
 * El HTML del servidor siempre entrega la variante A (identidad indexable estable, sin cloaking).
 * En el navegador se asigna una variante aleatoria persistente y se declara al visitante.
 * El resto del hero (texto, CTA, foto) es idéntico en ambas variantes.
 */
const VARIANTS = {
  A: ["Tu empresa tiene desafíos.", "Yo tengo la estrategia,", "los datos y la tecnología."],
  B: ["Consultoría de marketing", "con plataformas propias", "de datos e IA."],
} as const;
type V = keyof typeof VARIANTS;
const EXP = EXPERIMENTS.find((e) => e.id === ACTIVE_EXPERIMENT)!;
const KEY = EXP.storageKey;

export function HeroAB() {
  const [v, setV] = useState<V>("A");
  const [assigned, setAssigned] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const url = new URL(window.location.href);
    const forced = url.searchParams.get("variante")?.toUpperCase();
    let variant: V;
    let preview = false;
    if (forced === "A" || forced === "B") {
      variant = forced; // vista manual: se excluye de la medición
      preview = true;
      sessionStorage.setItem("ne:exp-preview", "1");
    } else {
      const stored = localStorage.getItem(KEY);
      variant = stored === "A" || stored === "B" ? stored : Math.random() < 0.5 ? "A" : "B";
      localStorage.setItem(KEY, variant);
    }
    setV(variant);
    setAssigned(true);
    if (!preview) track("experiment_exposure", { experiment: EXP.id, variant });
  }, []);

  const lines = VARIANTS[v];
  return (
    <div>
      <AnimatePresence mode="wait">
        <motion.p
          key={v}
          aria-live="polite"
          className="font-display text-[clamp(2.05rem,4.1vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.045em]"
          initial={false}
          exit={reduce ? undefined : { opacity: 0 }}
        >
          {lines.map((l, i) => (
            <span key={l} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                data-reveal
                className={`block ${i === lines.length - 1 ? "text-lime" : i === 1 && lines.length > 2 ? "text-paper/55" : ""}`}
                // Mismo estado inicial en servidor y cliente (evita el error de hidratación);
                // con movimiento reducido el texto aparece al instante.
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={reduce ? { duration: 0 } : { duration: 1, delay: 0.15 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </motion.p>
      </AnimatePresence>

      <div className="mt-8 inline-flex flex-wrap items-center gap-x-3 gap-y-1 border border-lime/30 bg-lime/[0.04] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em]">
        <span className="text-lime">● Test A/B activo — Variante {assigned ? v : "…"}</span>
        <span className="text-mute">{EXP.id} · {EXP.name}</span>
        <a href={`/#${EXP.id.toLowerCase()}`} className="text-paper/70 underline decoration-dotted underline-offset-4 hover:text-lime">¿Qué se mide?</a>
      </div>
    </div>
  );
}
