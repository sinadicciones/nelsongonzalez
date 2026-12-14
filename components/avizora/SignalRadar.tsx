"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useReducedMotionAfterMount } from "@/lib/reduced-motion";
import { signalTypes } from "@/content/avizora";
import { track } from "@/lib/track";

/** Radar de señales: barrido animado + selección de categoría. */
export function SignalRadar() {
  const [active, setActive] = useState(signalTypes[1].id);
  const reduce = useReducedMotion();
  // Decoración que cambia el HTML: se decide tras hidratar.
  const still = useReducedMotionAfterMount();
  const sel = signalTypes.find((s) => s.id === active)!;
  const R = 200;
  const pts = signalTypes.map((s, i) => {
    const a = (i / signalTypes.length) * Math.PI * 2 - Math.PI / 2;
    const r = 70 + ((i * 53) % 110);
    // Redondeo: evita diferencias de decimales entre servidor y navegador al hidratar.
    return { ...s, x: Math.round((R + Math.cos(a) * r) * 100) / 100, y: Math.round((R + Math.sin(a) * r) * 100) / 100 };
  });

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="relative mx-auto aspect-square w-full max-w-[480px]">
        <svg viewBox={`0 0 ${R * 2} ${R * 2}`} className="h-full w-full" aria-hidden>
          {[60, 120, 180].map((r) => <circle key={r} cx={R} cy={R} r={r} fill="none" stroke="rgba(245,245,245,.1)" />)}
          <line x1={R} y1={20} x2={R} y2={R * 2 - 20} stroke="rgba(245,245,245,.06)" />
          <line x1={20} y1={R} x2={R * 2 - 20} y2={R} stroke="rgba(245,245,245,.06)" />
          {!still && (
            <g className="radar-sweep">
              <path d={`M ${R} ${R} L ${R} ${R - 180} A 180 180 0 0 1 ${R + 127} ${R - 127} Z`} fill="url(#sweep)" />
              <line x1={R} y1={R} x2={R + 127} y2={R - 127} stroke="#C1FF38" strokeOpacity="0.6" strokeWidth="1.5" />
            </g>
          )}
          <defs>
            {/* Gira en sentido horario: el borde que avanza (45°) brilla y la estela se apaga hacia las 12. */}
            <linearGradient id="sweep" gradientUnits="userSpaceOnUse" x1={R + 20} y1={R - 170} x2={R + 110} y2={R - 80}>
              <stop offset="0%" stopColor="#C1FF38" stopOpacity="0" />
              <stop offset="100%" stopColor="#C1FF38" stopOpacity="0.32" />
            </linearGradient>
          </defs>
          {pts.map((p) => (
            <g key={p.id}>
              <circle cx={p.x} cy={p.y} r={p.id === active ? 7 : 4} fill={p.id === active ? "#C1FF38" : "#F5F5F5"} opacity={p.id === active ? 1 : 0.55} />
              {p.id === active && !still && (
                <motion.circle cx={p.x} cy={p.y} r="7" fill="none" stroke="#C1FF38" animate={{ r: [7, 22], opacity: [0.8, 0] }} transition={{ duration: 1.4, repeat: Infinity }} />
              )}
            </g>
          ))}
        </svg>
      </div>
      <div>
        <ul className="flex flex-wrap gap-2" role="tablist" aria-label="Tipos de señales comerciales">
          {signalTypes.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                role="tab"
                aria-selected={s.id === active}
                onClick={() => { setActive(s.id); track("avizora_demo_interaction", { module: "radar", signal: s.id }); }}
                className={`border px-3 py-1.5 text-sm transition-colors ${s.id === active ? "border-lime bg-lime text-ink" : "hairline text-paper/75 hover:border-paper/40"}`}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>
        <motion.dl data-reveal key={sel.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={reduce ? { duration: 0 } : undefined} className="mt-8 grid grid-cols-[130px_1fr] gap-x-4 gap-y-3 border-t hairline pt-6 text-sm" role="tabpanel">
          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-mute">Acontecimiento</dt><dd className="font-display text-xl">{sel.label}</dd>
          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-mute">Fuente típica</dt><dd className="text-paper/85">{sel.source}</dd>
          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-mute">Posible necesidad</dt><dd className="text-paper/85">{sel.need}</dd>
          <dt className="font-mono text-xs uppercase tracking-[0.14em] text-mute">Naturaleza</dt><dd className="text-mute">Indicio de una posible necesidad, no garantía de intención de compra.</dd>
        </motion.dl>
      </div>
    </div>
  );
}
