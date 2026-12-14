"use client";
import { motion, useReducedMotion } from "motion/react";

const STEPS = [
  { name: "Wix", note: "Validar la demanda rápido", tag: "Constructor" },
  { name: "Shopify", note: "Escalar el ecommerce", tag: "Plataforma SaaS" },
  { name: "Plataforma propia con IA", note: "Autonomía y nuevos usos de los datos", tag: "Desarrollo asistido por IA" },
];

export function Evolution() {
  const reduce = useReducedMotion();
  return (
    <div>
      <ol className="relative grid gap-px bg-paper/10 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.name}
            data-reveal
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={reduce ? { duration: 0 } : { delay: i * 0.25, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className={`p-8 md:p-10 ${i === 2 ? "bg-lime text-ink" : "bg-ink"}`}
          >
            <span className={`font-mono text-xs ${i === 2 ? "text-ink/60" : "text-lime"}`}>0{i + 1} · {s.tag}</span>
            <p className="mt-10 font-display text-4xl leading-none">{s.name}</p>
            <p className={`mt-4 text-sm ${i === 2 ? "text-ink/70" : "text-mute"}`}>{s.note}</p>
          </motion.li>
        ))}
      </ol>
      <p className="mt-6 max-w-3xl font-mono text-[11px] leading-relaxed text-mute">La migración reduce la dependencia de plataformas externas, pero no implica costo operativo cero: hosting, mantenimiento, seguridad y soporte pasan a ser responsabilidad propia.</p>
    </div>
  );
}
