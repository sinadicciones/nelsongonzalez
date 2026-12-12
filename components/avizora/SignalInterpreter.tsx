"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { sellerProfiles } from "@/content/avizora";
import { track } from "@/lib/track";

/** Un mismo acontecimiento, múltiples oportunidades. Hipótesis comerciales, no compras confirmadas. */
export function SignalInterpreter() {
  const [id, setId] = useState<string>(sellerProfiles[3].id);
  const reduce = useReducedMotion();
  const sel = sellerProfiles.find((s) => s.id === id)!;

  return (
    <div className="grid gap-px bg-paper/10 lg:grid-cols-12">
      <div className="bg-ink p-8 lg:col-span-5">
        <p className="eyebrow">Paso 1 · ¿Qué vendes?</p>
        <fieldset className="mt-6">
          <legend className="sr-only">Selecciona tu rubro</legend>
          <div className="grid grid-cols-2 gap-2">
            {sellerProfiles.map((s) => (
              <label key={s.id} className={`cursor-pointer border px-3 py-3 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lime ${s.id === id ? "border-lime bg-lime/10 text-lime" : "hairline text-paper/80 hover:border-paper/40"}`}>
                <input type="radio" name="seller" value={s.id} checked={s.id === id} className="sr-only"
                  onChange={() => { setId(s.id); track("avizora_demo_interaction", { module: "interpreter", seller: s.id }); }} />
                {s.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>
      <div className="bg-ink p-8 lg:col-span-7">
        <p className="eyebrow">Paso 2 · El acontecimiento</p>
        <div className="mt-6 border hairline bg-coal p-5 font-mono text-xs">
          <div className="flex justify-between text-mute"><span>LICITACIÓN ADJUDICADA</span><span>EJEMPLO FICTICIO</span></div>
          <p className="mt-3 font-display text-xl text-paper">Constructora Ejemplo SpA</p>
          <p className="mt-1 text-paper/70">Se adjudicó un contrato público de obras · Fuente: Mercado Público</p>
        </div>
        <p className="eyebrow mt-8">Paso 3 · Lo que podría significar para ti</p>
        <AnimatePresence mode="wait">
          <motion.div data-reveal key={sel.id} initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -16 }} transition={{ duration: 0.35 }} aria-live="polite">
            <p className="mt-4 font-display text-2xl leading-snug">{sel.read}</p>
            <p className="mt-6 border-l-2 border-lime pl-4 text-paper/75">{sel.angle}</p>
          </motion.div>
        </AnimatePresence>
        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Hipótesis comercial · no es una compra confirmada · empresa y datos ficticios</p>
      </div>
    </div>
  );
}
