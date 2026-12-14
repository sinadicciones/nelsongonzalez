"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { xray, type XRayEntry } from "@/content/xray";
import { useXRay } from "./XRayProvider";
import { XRAY_CARD_EVENT } from "./XRayTour";
import { track } from "@/lib/track";

/**
 * Envuelve un componente y, con Marketing X-Ray activo, dibuja su «esqueleto»:
 * marco de plano, medidas reales y la ficha técnica desplegable.
 * Acepta un id del catálogo (`content/xray.ts`) o una ficha generada (`entry`).
 */
export function XRay({ id, entry, children, className = "", align = "left" }: { id?: string; entry?: XRayEntry; children: React.ReactNode; className?: string; align?: "left" | "right" }) {
  const { on } = useXRay();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState<[number, number] | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const e = entry ?? (id ? xray[id] : undefined);

  // El recorrido guiado puede abrir o cerrar esta ficha.
  useEffect(() => {
    const f = (ev: Event) => {
      const d = (ev as CustomEvent<{ id: string; open: boolean }>).detail;
      if (e && d?.id === e.id) setOpen(d.open);
    };
    addEventListener(XRAY_CARD_EVENT, f);
    return () => removeEventListener(XRAY_CARD_EVENT, f);
  }, [e]);

  useEffect(() => {
    if (!on || !ref.current) return;
    const el = ref.current;
    const ro = new ResizeObserver(([r]) => setSize([Math.round(r.contentRect.width), Math.round(r.contentRect.height)]));
    ro.observe(el);
    return () => ro.disconnect();
  }, [on]);

  const draw = reduce ? {} : { initial: { scale: 0 }, animate: { scale: 1 }, transition: { duration: 0.35, delay: 0.25 } };

  return (
    <div ref={ref} className={`relative ${className}`} data-xray-id={e?.id} data-xray-name={e?.name} data-xray-status={e?.status}>
      {children}
      <AnimatePresence>
        {on && e && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="xray-frame pointer-events-none absolute inset-0 z-30 border border-dashed border-lime/60"
          >
            {!reduce && <span className="xray-scanline" aria-hidden />}
            <motion.span {...draw} className="absolute -left-px -top-px h-3 w-3 origin-top-left border-l-2 border-t-2 border-lime" />
            <motion.span {...draw} className="absolute -right-px -top-px h-3 w-3 origin-top-right border-r-2 border-t-2 border-lime" />
            <motion.span {...draw} className="absolute -bottom-px -left-px h-3 w-3 origin-bottom-left border-b-2 border-l-2 border-lime" />
            <motion.span {...draw} className="absolute -bottom-px -right-px h-3 w-3 origin-bottom-right border-b-2 border-r-2 border-lime" />
            {size && (
              <span className="absolute -bottom-px right-4 translate-y-full bg-ink px-1 font-mono text-[10px] tracking-wider text-lime/80" aria-hidden>
                {size[0]} × {size[1]} · {e.funnel.toUpperCase()}
              </span>
            )}
            <div data-xray-card className={`pointer-events-auto absolute top-2 ${align === "right" ? "right-2" : "left-2"} max-w-[min(92vw,380px)]`}>
              <motion.button
                type="button"
                initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
                animate={{ clipPath: "inset(0 0% 0 0)" }}
                transition={{ duration: 0.5, delay: 0.15, ease: [0.65, 0, 0.35, 1] }}
                onClick={() => {
                  setOpen((v) => !v);
                  if (!open) track("xray_card_open", { component: e.id });
                }}
                aria-expanded={open}
                className="flex items-center gap-2 bg-lime px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink"
              >
                <span>{e.id}</span>
                <span className="opacity-60">·</span>
                <span className="max-w-[160px] truncate normal-case">{e.name}</span>
                <span className="opacity-60">·</span>
                <span>{e.status}</span>
                <span aria-hidden>{open ? "−" : "+"}</span>
              </motion.button>
              <AnimatePresence initial={false}>
                {open && (
                  <motion.dl
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden border border-lime/40 bg-ink/95 font-mono text-[11px] leading-relaxed text-paper backdrop-blur"
                  >
                    <div className="space-y-2 p-3">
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
