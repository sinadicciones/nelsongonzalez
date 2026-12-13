"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { growthPrinciples, getGrowthAsset } from "@/content/growth-assets";

const STEP_MS = 6500;

/**
 * Presentación animada: los seis principios avanzan solos mientras la sección
 * está en pantalla, con su ejemplo real al lado. Se pausa al pasar el mouse o
 * al elegir un paso. Sin JS o con movimiento reducido, todo el texto queda visible.
 */
export function GrowthDeck() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const auto = !reduce && !paused && inView;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setI((n) => (n + 1) % growthPrinciples.length), STEP_MS);
    return () => clearTimeout(t);
  }, [auto, i]);

  const p = growthPrinciples[i];
  const ex = getGrowthAsset(p.exKey);

  return (
    <div ref={ref} className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <ol className="border-t hairline">
        {growthPrinciples.map((s, n) => {
          const on = n === i;
          return (
            <li key={s.n} className="border-b hairline">
              <button type="button" onClick={() => { setI(n); setPaused(true); }} aria-expanded={on}
                className="relative flex w-full items-baseline gap-5 py-5 text-left">
                <span className={`font-mono text-xs ${on ? "text-lime" : "text-mute"}`}>{s.n}</span>
                <span className={`font-display text-xl leading-tight transition-colors md:text-2xl ${on ? "text-paper" : "text-paper/55 hover:text-paper/85"}`}>{s.t}</span>
                {on && (
                  <span className="absolute bottom-0 left-0 h-px w-full bg-paper/10" aria-hidden>
                    <span key={`${i}-${auto}`} className="block h-px bg-lime" style={auto ? { animation: `deck-bar ${STEP_MS}ms linear forwards` } : { width: "100%" }} />
                  </span>
                )}
              </button>
              <div className={`grid transition-[grid-template-rows] duration-500 ${on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} noscript-open`}>
                <div className="overflow-hidden">
                  <p className="pb-3 pl-10 text-paper/80">{s.d}</p>
                  <p className="pb-6 pl-10 font-mono text-[11px] uppercase tracking-[0.12em] text-lime/90">Ejemplo · <span className="normal-case tracking-normal text-paper/70">{s.ex}</span></p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="relative lg:sticky lg:top-28 lg:self-start">
        <AnimatePresence mode="wait">
          <motion.figure key={p.exKey}
            initial={reduce ? false : { opacity: 0, y: 24, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -16, rotate: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
            <div className="border hairline bg-coal">
              <div className="flex items-center gap-2 border-b hairline bg-ink px-3 py-2" aria-hidden>
                <span className="h-2 w-2 rounded-full bg-paper/20" /><span className="h-2 w-2 rounded-full bg-paper/20" /><span className="h-2 w-2 rounded-full bg-lime/70" />
                <span className="ml-2 truncate font-mono text-[10px] text-mute">{ex?.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\?.*$/, "")}</span>
              </div>
              <img src={`/activos/${p.exKey}.webp`} alt={ex ? `Captura de ${ex.name}, ${ex.project}` : ""} width={960} height={600} className="block w-full" loading="lazy" decoding="async" />
            </div>
            {ex && (
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
                <span><span className="text-lime">{p.n}</span> · {ex.project} · <span className="text-mute">{ex.name}</span></span>
                <a href={`#activo-${ex.key}`} className="shrink-0 text-mute hover:text-lime">Ver ficha ↓</a>
              </figcaption>
            )}
          </motion.figure>
        </AnimatePresence>
      </div>
    </div>
  );
}
