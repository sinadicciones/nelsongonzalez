"use client";
import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ecosystem, stages, type LabStatus } from "@/content/lab";
import { track } from "@/lib/track";

type Path = { from: string; to: string; d: string };

const useIso = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function StatusBadge({ s }: { s: LabStatus }) {
  const c = s === "Real" ? "border-lime text-lime" : s === "Demo" ? "border-sky-300/70 text-sky-300" : s === "En prueba" ? "border-amber-300/70 text-amber-200" : "border-paper/30 text-mute";
  return <span className={`inline-block border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${c}`}>{s}</span>;
}

/** Mapa interactivo: cómo se conectan adquisición, captación, automatización y conversión. */
export function EcosystemMap() {
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [paths, setPaths] = useState<Path[]>([]);
  const [box, setBox] = useState<[number, number]>([0, 0]);
  const [sel, setSel] = useState("senales");
  const node = ecosystem.find((n) => n.id === sel)!;

  const measure = useCallback(() => {
    const w = wrap.current;
    if (!w || window.innerWidth < 768) return setPaths([]);
    const b = w.getBoundingClientRect();
    setBox([b.width, b.height]);
    const out: Path[] = [];
    for (const n of ecosystem) {
      const a = refs.current[n.id]?.getBoundingClientRect();
      if (!a) continue;
      for (const t of n.links) {
        const z = refs.current[t]?.getBoundingClientRect();
        if (!z) continue;
        const x1 = a.right - b.left, y1 = a.top + a.height / 2 - b.top;
        if (Math.abs(a.left - z.left) < 4) {
          // Misma columna: arco por la derecha.
          const y2 = z.top + z.height / 2 - b.top;
          out.push({ from: n.id, to: t, d: `M${x1},${y1} C${x1 + 40},${y1} ${x1 + 40},${y2} ${x1},${y2}` });
        } else {
          const x2 = z.left - b.left, y2 = z.top + z.height / 2 - b.top;
          const mx = (x1 + x2) / 2;
          out.push({ from: n.id, to: t, d: `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}` });
        }
      }
    }
    setPaths(out);
  }, []);

  useIso(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (wrap.current) ro.observe(wrap.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  const related = new Set([sel, ...node.links, ...ecosystem.filter((n) => n.links.includes(sel)).map((n) => n.id)]);

  const pick = (id: string) => {
    setSel(id);
    track("lab_ecosystem_node", { node: id });
  };

  return (
    <div>
      <div ref={wrap} className="relative">
        <svg className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" viewBox={`0 0 ${box[0] || 1} ${box[1] || 1}`} aria-hidden>
          {paths.map((p) => {
            const hot = p.from === sel || p.to === sel;
            return (
              <path
                key={p.from + p.to}
                d={p.d}
                fill="none"
                stroke={hot ? "#C1FF38" : "rgba(242,242,238,.12)"}
                strokeWidth={hot ? 1.5 : 1}
                strokeDasharray={hot ? "4 6" : undefined}
                className={hot && !reduce ? "eco-flow" : ""}
              />
            );
          })}
        </svg>
        <div className="relative grid gap-8 md:grid-cols-4 md:gap-14">
          {stages.map((st, si) => (
            <div key={st.id}>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">0{si + 1} · {st.label}</p>
              <p className="mt-1 text-sm text-mute">{st.question}</p>
              <ul className="mt-6 space-y-3">
                {ecosystem.filter((n) => n.stage === st.id).map((n) => (
                  <li key={n.id}>
                    <button
                      ref={(el) => { refs.current[n.id] = el; }}
                      type="button"
                      onClick={() => pick(n.id)}
                      onMouseEnter={() => window.matchMedia("(hover: hover)").matches && setSel(n.id)}
                      aria-pressed={sel === n.id}
                      className={`relative z-10 flex w-full items-center justify-between gap-3 border bg-ink px-4 py-3 text-left transition-all duration-300 ${
                        sel === n.id ? "border-lime text-lime shadow-[0_0_30px_-10px_rgba(193,255,56,.6)]" : related.has(n.id) ? "border-paper/40 text-paper" : "hairline text-paper/45"
                      }`}
                    >
                      <span className="font-display text-lg">{n.label}</span>
                      <StatusBadge s={n.here.status} />
                    </button>
                    {sel === n.id && (
                      <div className="border-x border-b border-lime/40 bg-coal p-4 text-sm md:hidden">
                        <p className="text-paper/80">{n.what}</p>
                        {n.applied.length > 0 && (
                          <p className="mt-3 flex flex-wrap gap-2">
                            {n.applied.map((a) => <Link key={a.href + a.label} href={a.href} className="font-mono text-xs text-lime underline-offset-4 hover:underline">{a.label} →</Link>)}
                          </p>
                        )}
                        <p className="mt-3 font-mono text-[11px] text-mute">En este sitio: {n.here.note}</p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={sel}
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="mt-12 hidden gap-px bg-paper/10 md:grid md:grid-cols-3"
          aria-live="polite"
          data-reveal
        >
          <div className="bg-ink p-6 md:p-8">
            <p className="eyebrow">{stages.find((s) => s.id === node.stage)!.label}</p>
            <p className="mt-4 font-display text-3xl">{node.label}</p>
            <p className="mt-3 text-paper/75">{node.what}</p>
          </div>
          <div className="bg-ink p-6 md:p-8">
            <p className="eyebrow">Dónde lo aplicó Nelson</p>
            {node.applied.length ? (
              <ul className="mt-4 flex flex-wrap gap-2">
                {node.applied.map((a) => (
                  <li key={a.href + a.label}><Link href={a.href} className="inline-block border hairline px-3 py-1.5 font-mono text-xs hover:border-lime hover:text-lime">{a.label} →</Link></li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 font-mono text-xs text-mute">Pendiente de documentar.</p>
            )}
            {node.links.length > 0 && (
              <p className="mt-6 font-mono text-[11px] text-mute">
                Alimenta a: {node.links.map((l) => ecosystem.find((n) => n.id === l)!.label).join(" · ")}
              </p>
            )}
          </div>
          <div className="bg-ink p-6 md:p-8">
            <p className="eyebrow">En este sitio</p>
            <div className="mt-4"><StatusBadge s={node.here.status} /></div>
            <p className="mt-3 text-paper/75">{node.here.note}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
