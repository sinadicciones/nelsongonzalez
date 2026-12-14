"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { useReducedMotionAfterMount } from "@/lib/reduced-motion";
import { pillars } from "@/content/pillars";
import { track } from "@/lib/track";

/**
 * Cuatro pilares conectados: un ecosistema de nodos con flujos animados.
 * El texto de cada pilar se entrega en el HTML del servidor (indexable sin JS);
 * la animación es decorativa y se apaga con prefers-reduced-motion.
 */
const NODES = [
  { x: 200, y: 54 },
  { x: 346, y: 200 },
  { x: 200, y: 346 },
  { x: 54, y: 200 },
] as const;
const C = { x: 200, y: 200 };

const ring = NODES.map((n, i) => ({ a: i, b: (i + 1) % 4, d: `M${n.x} ${n.y} L${NODES[(i + 1) % 4].x} ${NODES[(i + 1) % 4].y}` }));
const spokes = NODES.map((n, i) => ({ a: i, d: `M${n.x} ${n.y} L${C.x} ${C.y}` }));

export function Pillars() {
  const [active, setActive] = useState<number | null>(null);
  const reduce = useReducedMotionAfterMount();
  const on = (i: number) => active === null || active === i;

  const focus = (i: number) => {
    if (active !== i) track("pillar_focus", { id: pillars[i].id });
    setActive(i);
  };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12">
      <div className="relative mx-auto w-full max-w-[520px] lg:col-span-6" aria-hidden>
        <svg viewBox="0 0 400 400" className="h-auto w-full overflow-visible">
          <defs>
            <radialGradient id="pl-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#C1FF38" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#C1FF38" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx={C.x} cy={C.y} r="120" fill="url(#pl-glow)" />
          <circle cx={C.x} cy={C.y} r="146" fill="none" stroke="currentColor" strokeOpacity="0.08" strokeDasharray="2 6" className="origin-center motion-safe:animate-[spin_60s_linear_infinite]" style={{ transformBox: "fill-box" }} />

          {[...ring.map((r) => ({ ...r, hot: active !== null && (r.a === active || r.b === active) })), ...spokes.map((s) => ({ ...s, b: -1, hot: active === s.a }))].map((l, i) => (
            <g key={i}>
              <path d={l.d} stroke="currentColor" strokeOpacity={l.hot ? 0 : 0.14} strokeWidth="1" fill="none" />
              <path
                d={l.d}
                stroke="#C1FF38"
                strokeOpacity={l.hot ? 0.95 : active === null ? 0.35 : 0.08}
                strokeWidth={l.hot ? 1.6 : 1}
                strokeDasharray="4 10"
                fill="none"
                className={reduce ? "" : "animate-[pl-flow_2.4s_linear_infinite]"}
                style={{ transition: "stroke-opacity .4s, stroke-width .4s" }}
              />
              {!reduce && (
                <circle r={l.hot ? 3 : 2} fill="#C1FF38" opacity={l.hot ? 1 : active === null ? 0.7 : 0.15}>
                  <animateMotion dur={`${3 + (i % 4) * 0.7}s`} repeatCount="indefinite" path={l.d} begin={`${(i * 0.37) % 2}s`} />
                </circle>
              )}
            </g>
          ))}

          <g>
            <circle cx={C.x} cy={C.y} r="34" fill="#080808" stroke="#C1FF38" strokeOpacity="0.6" />
            <text x={C.x} y={C.y - 3} textAnchor="middle" className="fill-paper font-mono text-[10px] uppercase tracking-[0.14em]">Tu</text>
            <text x={C.x} y={C.y + 10} textAnchor="middle" className="fill-lime font-mono text-[10px] uppercase tracking-[0.14em]">negocio</text>
          </g>

          {NODES.map((n, i) => (
            <g key={pillars[i].id} style={{ transition: "opacity .4s", opacity: on(i) ? 1 : 0.35 }}>
              {!reduce && active === i && (
                <motion.circle cx={n.x} cy={n.y} r="30" fill="none" stroke="#C1FF38" initial={{ r: 26, opacity: 0.8 }} animate={{ r: 46, opacity: 0 }} transition={{ duration: 1.4, repeat: Infinity }} />
              )}
              <circle cx={n.x} cy={n.y} r="26" fill="#080808" stroke={active === i ? "#C1FF38" : "currentColor"} strokeOpacity={active === i ? 1 : 0.35} />
              <text x={n.x} y={n.y + 4} textAnchor="middle" className={`font-mono text-[11px] ${active === i ? "fill-lime" : "fill-paper"}`}>{pillars[i].n}</text>
              <text x={n.x} y={n.y + (i === 2 ? 46 : -36)} textAnchor="middle" className={`font-mono text-[10px] uppercase tracking-[0.2em] ${active === i ? "fill-lime" : "fill-paper/70"}`}>{pillars[i].name}</text>
            </g>
          ))}
        </svg>
      </div>

      <ul className="border-t hairline lg:col-span-6" onMouseLeave={() => setActive(null)}>
        {pillars.map((p, i) => (
          <li key={p.id} className="border-b hairline">
            <button
              type="button"
              aria-pressed={active === i}
              onMouseEnter={() => focus(i)}
              onFocus={() => focus(i)}
              onClick={() => (active === i ? setActive(null) : focus(i))}
              className="group grid w-full grid-cols-[3rem_1fr] gap-x-4 py-6 text-left"
            >
              <span className={`font-mono text-xs transition-colors ${active === i ? "text-lime" : "text-mute"}`}>{p.n}</span>
              <span>
                <span className="block overflow-hidden">
                  <span className={`block font-display text-[clamp(2rem,4.4vw,3.8rem)] font-medium leading-none tracking-[-0.04em] transition-[color,transform] duration-500 ${active === i ? "translate-x-2 text-lime" : "text-paper"} motion-reduce:transform-none`}>{p.name}</span>
                </span>
                <span className="mt-3 block max-w-xl text-base leading-relaxed text-mute">{p.text}</span>
                <span className={`mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${active === i ? "text-paper/80" : "text-mute/70"}`}>
                  {p.signals.map((s) => <span key={s}>{s}</span>)}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
