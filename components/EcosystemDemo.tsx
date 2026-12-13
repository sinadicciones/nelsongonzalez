"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { industries, steps, stepText } from "@/content/ecosystem";
import { track } from "@/lib/track";

/** Demo conceptual: el mismo método en siete pasos, aplicado a la industria elegida. */
export function EcosystemDemo() {
  const reduce = useReducedMotion();
  const [ind, setInd] = useState(industries[0].id);
  const i = industries.find((x) => x.id === ind)!;

  const pick = (id: string) => {
    setInd(id);
    track("ecosystem_industry", { industry: id });
  };

  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Elige una industria · ejemplo ficticio</p>
      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Industria">
        {industries.map((x) => (
          <button
            key={x.id}
            type="button"
            onClick={() => pick(x.id)}
            aria-pressed={ind === x.id}
            className={`border px-3 py-1.5 font-mono text-xs transition-colors ${ind === x.id ? "border-lime bg-lime text-ink" : "hairline text-paper/70 hover:border-paper/50 hover:text-paper"}`}
          >
            {x.label}
          </button>
        ))}
      </div>

      <ol className="mt-10 grid gap-px bg-paper/10 md:grid-cols-7" aria-live="polite">
        {steps.map((s, n) => (
          <li key={s.id} className="bg-ink p-5 md:min-h-[15rem]">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">0{n + 1}</p>
            <p className="mt-2 font-display text-lg leading-tight">{s.label}</p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={ind + s.id}
                initial={reduce ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25, delay: reduce ? 0 : n * 0.04 }}
                className="mt-3 text-sm leading-relaxed text-paper/70"
              >
                {stepText(s.id, i)}
              </motion.p>
            </AnimatePresence>
          </li>
        ))}
      </ol>
    </div>
  );
}
