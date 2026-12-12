"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { tools, levels, areas, type Level, type Area } from "@/content/skills";
import { BrandLogo } from "./BrandLogo";

const levelWidth: Record<Level, string> = { Experto: "100%", Avanzado: "75%", Intermedio: "50%", Básico: "25%", "En proyectos": "0%" };

export function SkillsExplorer() {
  const [level, setLevel] = useState<Level | "Todos">("Todos");
  const [area, setArea] = useState<Area | "Todas">("Todas");
  const reduce = useReducedMotion();
  const list = useMemo(() => tools.filter((t) => (level === "Todos" || t.level === level) && (area === "Todas" || t.area === area)), [level, area]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-y hairline py-6">
        <Filter label="Nivel autoevaluado" options={["Todos", ...levels]} value={level} onChange={(v) => setLevel(v as Level | "Todos")} />
        <Filter label="Área" options={["Todas", ...areas.map((a) => a.name)]} value={area} onChange={(v) => setArea(v as Area | "Todas")} />
      </div>
      <p className="mt-6 font-mono text-xs text-mute" aria-live="polite">{list.length} resultados</p>
      <motion.ul layout={!reduce} className="mt-6 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((t) => (
            <motion.li key={t.name} layout={!reduce} initial={reduce ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }} className="flex min-h-40 flex-col bg-ink p-6">
              <div className="flex items-start justify-between">
                <span className="text-paper/85"><BrandLogo icon={t.icon} name={t.icon ? t.name : "—"} size={24} /></span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{t.level}</span>
              </div>
              <p className="mt-6 font-display text-xl leading-tight">{t.name}</p>
              <p className="mt-1 font-mono text-[10px] text-mute">{t.area}</p>
              {t.projects && (
                <p className="mt-3 flex flex-wrap gap-x-2 font-mono text-[10px]">
                  {t.projects.map((p) => <Link key={p} href={`/proyectos/${p}`} className="text-lime hover:underline">{p}</Link>)}
                </p>
              )}
              <div className="mt-auto pt-5"><div className="h-px bg-paper/10"><div className="h-px bg-lime" style={{ width: levelWidth[t.level] }} /></div></div>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}

function Filter({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="flex flex-col gap-3 md:flex-row md:items-center">
      <legend className="eyebrow mb-3 w-40 shrink-0 md:mb-0 md:float-left">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} className={`border px-3 py-1.5 text-xs transition-colors ${value === o ? "border-lime bg-lime text-ink" : "hairline text-paper/75 hover:border-paper/40"}`}>{o}</button>
        ))}
      </div>
    </fieldset>
  );
}
