"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { xray } from "@/content/xray";
import { useXRay } from "./XRayProvider";

/** Envuelve un componente y, con Marketing X-Ray activo, muestra su ficha técnica. */
export function XRay({ id, children, className = "", align = "left" }: { id: string; children: React.ReactNode; className?: string; align?: "left" | "right" }) {
  const { on } = useXRay();
  const [open, setOpen] = useState(false);
  const e = xray[id];
  return (
    <div className={`relative ${className}`} data-xray-id={id}>
      {children}
      <AnimatePresence>
        {on && e && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pointer-events-none absolute inset-0 z-30 border border-dashed border-lime/70"
          >
            <span className="absolute -left-px -top-px h-3 w-3 border-l-2 border-t-2 border-lime" />
            <span className="absolute -right-px -top-px h-3 w-3 border-r-2 border-t-2 border-lime" />
            <span className="absolute -bottom-px -left-px h-3 w-3 border-b-2 border-l-2 border-lime" />
            <span className="absolute -bottom-px -right-px h-3 w-3 border-b-2 border-r-2 border-lime" />
            <div className={`pointer-events-auto absolute top-2 ${align === "right" ? "right-2" : "left-2"} max-w-[min(92vw,360px)]`}>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="flex items-center gap-2 bg-lime px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink"
              >
                <span>{e.id}</span>
                <span className="opacity-60">·</span>
                <span>{e.status}</span>
                <span aria-hidden>{open ? "−" : "+"}</span>
              </button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.dl
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border border-lime/40 bg-ink/95 font-mono text-[11px] leading-relaxed text-paper backdrop-blur"
                  >
                    <div className="space-y-2 p-3">
                      <Row k="Componente" v={e.name} />
                      <Row k="Objetivo" v={e.objective} />
                      <Row k="Estrategia" v={e.strategy} />
                      {e.hypothesis && <Row k="Hipótesis" v={e.hypothesis} />}
                      {e.experiment && <Row k="Experimento" v={e.experiment} />}
                      <Row k="KPI" v={e.kpi} />
                      <Row k="Etapa" v={e.funnel} />
                      <Row k="Tecnología" v={e.tech.join(" · ")} />
                      <Row k="Skills" v={e.skills.join(" · ")} />
                      {e.events.length > 0 && <Row k="Eventos" v={e.events.join(", ")} />}
                    </div>
                  </motion.dl>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="grid grid-cols-[88px_1fr] gap-2">
      <dt className="text-lime/80 uppercase">{k}</dt>
      <dd className="text-paper/90">{v}</dd>
    </div>
  );
}
