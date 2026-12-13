"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ninetyDays } from "@/content/leadership";

const PHASES = ninetyDays;

export function NinetyDays() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  const ph = PHASES[i];
  return (
    <div>
      <div role="tablist" aria-label="Primeros 90 días" className="grid grid-cols-3 border-b hairline">
        {PHASES.map((p, k) => (
          <button key={p.range} role="tab" aria-selected={i === k} aria-controls="ninety-panel" onClick={() => setI(k)} className={`relative py-5 text-left transition-colors ${i === k ? "text-paper" : "text-mute hover:text-paper/80"}`}>
            <span className="block font-mono text-[10px] uppercase tracking-[0.16em]">{p.range}</span>
            <span className="mt-1 block font-display text-2xl md:text-4xl">{p.verb}</span>
            {i === k && <motion.span layoutId="ninety-bar" className="absolute inset-x-0 -bottom-px h-0.5 bg-lime" />}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div id="ninety-panel" role="tabpanel" key={i} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0, y: -12 }} transition={{ duration: 0.35 }} className="grid gap-10 pt-10 md:grid-cols-2">
          <p className="font-display text-3xl leading-snug">{ph.body}</p>
          <ul className="space-y-px">
            {ph.out.map((o) => <li key={o} className="flex gap-4 border-b hairline py-4 text-paper/80"><span className="text-lime">→</span>{o}</li>)}
          </ul>
        </motion.div>
      </AnimatePresence>
      <p className="mt-10 font-mono text-[11px] text-mute">Metodología adaptable a cada organización: los entregables se ajustan al contexto, no al revés.</p>
    </div>
  );
}
