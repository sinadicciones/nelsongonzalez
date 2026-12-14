"use client";
import { motion, useReducedMotion } from "motion/react";

/** De USD 10.000 a USD 500 — comparación ilustrativa entre proyectos distintos. */
export function AIImpact() {
  const reduce = useReducedMotion();
  const rows = [
    { k: "Inversión inicial", before: 10000, after: 500, fmtB: "≈ USD 10.000", fmtA: "≈ USD 500", delta: "−95%" },
    { k: "Tiempo de desarrollo", before: 3, after: 1, fmtB: "≈ 3 meses", fmtA: "≈ 1 mes", delta: "≈ −67%" },
  ];
  return (
    <div className="grid gap-px bg-paper/10 md:grid-cols-2">
      <div className="bg-ink p-8 md:p-12">
        <p className="eyebrow">Antes de la IA</p>
        <p className="mt-4 font-display text-3xl">TuCumpleañosFeliz</p>
        <p className="mt-2 text-sm text-mute">Dependencia de recursos externos.</p>
      </div>
      <div className="bg-ink p-8 md:p-12">
        <p className="eyebrow text-lime">Con IA</p>
        <p className="mt-4 font-display text-3xl">Analizatext · Bórrame</p>
        <p className="mt-2 text-sm text-mute">Mayor autonomía tecnológica (inversión por proyecto).</p>
      </div>
      {rows.map((r) => (
        <div key={r.k} className="bg-ink p-8 md:col-span-2 md:p-12">
          <div className="flex items-baseline justify-between">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-mute">{r.k}</p>
            <p className="font-display text-5xl text-lime md:text-7xl">{r.delta}</p>
          </div>
          <div className="mt-6 space-y-3">
            <Bar label={r.fmtB} pct={100} reduce={!!reduce} muted />
            <Bar label={r.fmtA} pct={(r.after / r.before) * 100} reduce={!!reduce} />
          </div>
        </div>
      ))}
    </div>
  );
}

function Bar({ label, pct, muted, reduce }: { label: string; pct: number; muted?: boolean; reduce: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <div className="h-3 flex-1 bg-paper/5">
        <motion.div
          data-reveal
          className={`h-3 ${muted ? "bg-paper/35" : "bg-lime"}`}
          style={{ minWidth: 4 }}
          initial={{ width: 0 }}
          whileInView={{ width: `${pct}%` }}
          viewport={{ once: true }}
          transition={reduce ? { duration: 0 } : { duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <span className="w-28 text-right font-mono text-xs text-paper/80">{label}</span>
    </div>
  );
}
