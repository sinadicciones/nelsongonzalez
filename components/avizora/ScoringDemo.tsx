"use client";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { scoringFactors } from "@/content/avizora";
import { track } from "@/lib/track";

/** Demo ilustrativa de priorización 0–100. NO es el algoritmo real ni una probabilidad de compra. */
export function ScoringDemo() {
  const reduce = useReducedMotion();
  const [vals, setVals] = useState<Record<string, number>>({ recencia: 80, relevancia: 70, rubro: 90, region: 60, convergencia: 40, perfil: 65 });
  const score = useMemo(() => Math.round(Object.values(vals).reduce((a, b) => a + b, 0) / scoringFactors.length), [vals]);
  const C = 2 * Math.PI * 88;
  const tier = score >= 75 ? "Prioridad alta" : score >= 50 ? "Prioridad media" : "Prioridad baja";

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_380px]">
      <div className="space-y-6">
        {scoringFactors.map((f) => (
          <div key={f.id}>
            <div className="flex items-baseline justify-between">
              <label htmlFor={`f-${f.id}`} className="font-display text-lg">{f.label}</label>
              <span className="font-mono text-sm text-lime tabular-nums">{vals[f.id]}</span>
            </div>
            <p className="text-xs text-mute">{f.hint}</p>
            <input
              id={`f-${f.id}`}
              type="range" min={0} max={100} value={vals[f.id]}
              onChange={(e) => setVals((v) => ({ ...v, [f.id]: +e.target.value }))}
              onPointerUp={() => track("avizora_demo_interaction", { module: "scoring", factor: f.id })}
              className="mt-2 w-full accent-[#C1FF38]"
            />
          </div>
        ))}
      </div>
      <div className="relative mx-auto aspect-square w-full max-w-[340px]">
        <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90" aria-hidden>
          <circle cx="100" cy="100" r="88" fill="none" stroke="rgba(245,245,245,.08)" strokeWidth="10" />
          <motion.circle cx="100" cy="100" r="88" fill="none" stroke="#C1FF38" strokeWidth="10" strokeLinecap="butt"
            strokeDasharray={C} animate={{ strokeDashoffset: C * (1 - score / 100) }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 80, damping: 18 }} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center" aria-live="polite">
          <span className="font-display text-7xl tabular-nums">{score}</span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime">{tier}</span>
          <span className="mt-2 max-w-[180px] font-mono text-[10px] leading-snug text-mute">Puntaje ilustrativo · no es probabilidad de compra</span>
        </div>
      </div>
    </div>
  );
}
