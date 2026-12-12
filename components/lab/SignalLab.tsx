"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { priorityOf, scoreOf, signalIndustries } from "@/content/lab";
import { track } from "@/lib/track";

const STEPS = ["Señal", "Contexto", "Hipótesis", "Acción"] as const;

/** De una señal a una oportunidad: elige una industria y convierte acontecimientos en hipótesis. */
export function SignalLab() {
  const reduce = useReducedMotion();
  const [ind, setInd] = useState(signalIndustries[0].id);
  const [k, setK] = useState(0);
  const [step, setStep] = useState(reduce ? 4 : 0);
  const industry = signalIndustries.find((i) => i.id === ind)!;
  const sc = industry.scenarios[k];
  const score = scoreOf(sc.factors);
  const prio = priorityOf(score);

  // Revela el razonamiento paso a paso cada vez que cambia la señal.
  useEffect(() => {
    if (reduce) return setStep(4);
    setStep(0);
    const ts = [1, 2, 3, 4].map((n) => setTimeout(() => setStep(n), n * 380));
    return () => ts.forEach(clearTimeout);
  }, [ind, k, reduce]);

  return (
    <div className="grid gap-px bg-paper/10 lg:grid-cols-12">
      {/* Paso 1 y 2 */}
      <div className="bg-ink p-6 md:p-8 lg:col-span-5">
        <p className="eyebrow">Paso 1 · Elige una industria</p>
        <fieldset className="mt-5">
          <legend className="sr-only">Industria</legend>
          <div className="flex flex-wrap gap-2">
            {signalIndustries.map((i) => (
              <label key={i.id} className={`cursor-pointer border px-3 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lime ${i.id === ind ? "border-lime bg-lime/10 text-lime" : "hairline text-paper/80 hover:border-paper/40"}`}>
                <input type="radio" name="industry" value={i.id} checked={i.id === ind} className="sr-only" onChange={() => { setInd(i.id); setK(0); track("lab_signal_industry", { industry: i.id }); }} />
                {i.label}
              </label>
            ))}
          </div>
        </fieldset>

        <p className="eyebrow mt-10">Paso 2 · Acontecimientos detectados</p>
        <ul className="mt-5 space-y-2" role="listbox" aria-label="Señales">
          <AnimatePresence mode="popLayout" initial={false}>
            {industry.scenarios.map((s, i) => (
              <motion.li key={ind + i} layout initial={reduce ? false : { opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ delay: reduce ? 0 : i * 0.08 }}>
                <button
                  type="button"
                  role="option"
                  aria-selected={k === i}
                  onClick={() => { setK(i); track("lab_signal_open", { industry: ind, signal: s.type }); }}
                  className={`w-full border p-4 text-left font-mono text-xs transition-colors ${k === i ? "border-lime bg-lime/5" : "hairline hover:border-paper/40"}`}
                >
                  <span className="flex justify-between gap-3 uppercase tracking-[0.12em]">
                    <span className={k === i ? "text-lime" : "text-mute"}>{s.type}</span>
                    <span className="text-mute">{s.when}</span>
                  </span>
                  <span className="mt-2 block font-display text-lg leading-snug text-paper">{s.company}</span>
                  <span className="mt-1 block font-sans text-sm text-paper/70">{s.event}</span>
                  <span className="mt-2 block text-[10px] uppercase tracking-[0.12em] text-mute">Fuente tipo: {s.source}</span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>

      {/* Paso 3: el razonamiento */}
      <div className="bg-ink p-6 md:p-8 lg:col-span-7" aria-live="polite">
        <p className="eyebrow">Paso 3 · De la señal a la oportunidad</p>
        <ol className="mt-5 grid grid-cols-4 gap-1" aria-hidden>
          {STEPS.map((s, i) => (
            <li key={s} className="font-mono text-[10px] uppercase tracking-[0.14em]">
              <span className={`block h-0.5 transition-colors duration-300 ${step > i ? "bg-lime" : "bg-paper/15"}`} />
              <span className={`mt-2 block transition-colors ${step > i ? "text-lime" : "text-mute"}`}>{String(i + 1).padStart(2, "0")} {s}</span>
            </li>
          ))}
        </ol>

        <div className="mt-8 space-y-7">
          <Reveal show={step >= 1}>
            <Label>Señal</Label>
            <p className="font-display text-2xl leading-snug">{sc.company}: {sc.event.charAt(0).toLowerCase() + sc.event.slice(1)}</p>
          </Reveal>

          <Reveal show={step >= 2}>
            <Label>Contexto · prioridad ilustrativa</Label>
            <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
              <div className="flex items-baseline gap-3">
                <span className="font-display text-6xl tabular-nums text-lime">{score}</span>
                <span className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${prio === "Alta" ? "border-lime text-lime" : prio === "Media" ? "border-amber-300/70 text-amber-300" : "border-paper/30 text-mute"}`}>{prio}</span>
              </div>
              <dl className="space-y-2 font-mono text-[11px]">
                {([["Recencia", sc.factors.recencia], ["Magnitud", sc.factors.magnitud], ["Ajuste a tu oferta", sc.factors.ajuste]] as const).map(([l, v]) => (
                  <div key={l} className="grid grid-cols-[120px_1fr_32px] items-center gap-3">
                    <dt className="uppercase tracking-[0.1em] text-mute">{l}</dt>
                    <dd className="h-1 bg-paper/10"><motion.span className="block h-1 bg-lime" initial={false} animate={{ width: step >= 2 ? `${v}%` : "0%" }} transition={{ duration: reduce ? 0 : 0.6 }} /></dd>
                    <dd className="text-right text-paper/70">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          <Reveal show={step >= 3}>
            <Label>Hipótesis comercial</Label>
            <p className="text-lg leading-relaxed text-paper/85">{sc.hypothesis}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {sc.whoSells.map((w) => <li key={w} className="border border-lime/40 px-2 py-0.5 font-mono text-[11px] text-lime">{w}</li>)}
            </ul>
          </Reveal>

          <Reveal show={step >= 4}>
            <Label>Acción · primer mensaje</Label>
            <p className="border-l-2 border-lime pl-4 text-lg italic text-paper/85">{sc.angle}</p>
          </Reveal>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t hairline pt-6">
          <p className="max-w-md font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em] text-mute">Demostración · empresas y acontecimientos ficticios · el puntaje es ilustrativo, no es el algoritmo de Avizora · una hipótesis no es una compra confirmada</p>
          <Link href="/proyectos/avizora" className="btn-ghost">Ver el caso Avizora →</Link>
        </div>
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.16em] text-lime/80">{children}</p>;
}

function Reveal({ show, children }: { show: boolean; children: React.ReactNode }) {
  return (
    <motion.div data-reveal initial={false} animate={{ opacity: show ? 1 : 0.12, y: show ? 0 : 6 }} transition={{ duration: 0.35 }}>
      {children}
    </motion.div>
  );
}
