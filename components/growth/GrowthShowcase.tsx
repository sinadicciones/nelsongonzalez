"use client";
import Link from "next/link";
import { useState } from "react";
import { growthAssets, growthGoals, type GrowthAsset, type GrowthGoal } from "@/content/growth-assets";
import { track } from "@/lib/track";
import { ShotFrame } from "./ShotFrame";
import { Reveal } from "../Reveal";

/**
 * Vitrina por objetivo. Todo el contenido está en el HTML (indexable sin JS):
 * los filtros solo ocultan grupos.
 */
export function GrowthShowcase() {
  const [goal, setGoal] = useState<GrowthGoal | "todos">("todos");
  const pick = (g: GrowthGoal | "todos") => { setGoal(g); track("growth_filter", { id: g }); };

  return (
    <div>
      <div className="sticky top-[97px] z-20 -mx-[clamp(1.25rem,4vw,3.5rem)] border-y hairline bg-ink/90 px-[clamp(1.25rem,4vw,3.5rem)] py-3 backdrop-blur-md">
        <div className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]" role="group" aria-label="Filtrar por objetivo">
          <Chip on={goal === "todos"} onClick={() => pick("todos")}>Todos · {growthAssets.length}</Chip>
          {growthGoals.map((g) => (
            <Chip key={g.id} on={goal === g.id} onClick={() => pick(g.id)}>{g.label} · {growthAssets.filter((a) => a.goal === g.id).length}</Chip>
          ))}
        </div>
      </div>

      {growthGoals.map((g, gi) => {
        const items = growthAssets.filter((a) => a.goal === g.id);
        return (
          <section key={g.id} id={`objetivo-${g.id}`} aria-labelledby={`h-${g.id}`} className={`scroll-mt-44 pt-16 md:pt-24 ${goal !== "todos" && goal !== g.id ? "hidden" : ""}`}>
            <Reveal className="grid gap-6 md:grid-cols-[auto_1fr] md:gap-12">
              <p className="font-mono text-sm text-lime">0{gi + 1}</p>
              <div>
                <p className="eyebrow">{g.short}</p>
                <h2 id={`h-${g.id}`} className="mt-3 font-display text-[clamp(2rem,4.4vw,3.6rem)] leading-[1]">{g.label}</h2>
                <p className="mt-4 max-w-2xl text-lg text-mute">{g.idea}</p>
                <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/60">Métrica: <span className="text-paper">{g.metric}</span></p>
              </div>
            </Reveal>
            <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {items.map((a, i) => (
                <Reveal as="li" key={a.key} delay={(i % 3) * 0.06} className="h-full">
                  <AssetCard a={a} />
                </Reveal>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on}
      className={`shrink-0 whitespace-nowrap border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors ${on ? "border-lime bg-lime text-ink" : "hairline text-paper/80 hover:border-paper/40 hover:text-paper"}`}>
      {children}
    </button>
  );
}

export function AssetCard({ a }: { a: GrowthAsset }) {
  return (
    <article className="group flex h-full flex-col border hairline bg-ink transition-colors hover:border-lime/50" id={`activo-${a.key}`}>
      <a href={a.url} target="_blank" rel="noopener" className="block" data-event="growth_asset_open" data-event-id={a.key} aria-label={`Abrir ${a.name} (${a.project}) en una pestaña nueva`}>
        <ShotFrame k={a.key} url={a.url} alt={`Captura de ${a.name}, ${a.project}`} tallH={a.tallH} className="border-0 border-b" />
      </a>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em]">
          <span className="text-lime">{a.project}</span><span className="text-paper/30">·</span><span className="text-mute">{a.format}</span>
          <span className="ml-auto border hairline px-2 py-0.5 text-paper/70">{a.stage}</span>
        </div>
        <h3 className="mt-4 font-display text-2xl leading-tight">{a.name}</h3>
        <p className="mt-4 border-l-2 border-lime/70 pl-3 text-paper/90 italic">{a.pain}</p>
        <dl className="mt-5 space-y-4 text-sm leading-relaxed">
          <div><dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Cómo funciona</dt><dd className="mt-1 text-paper/80">{a.mechanic}</dd></div>
          <div><dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">Objetivo</dt><dd className="mt-1 text-paper/80">{a.objective}</dd></div>
          <div><dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Por qué funciona</dt><dd className="mt-1 text-paper">{a.why}</dd></div>
        </dl>
        {a.facts && (
          <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Datos publicados por el activo">
            {a.facts.map((f) => <li key={f} className="bg-coal px-2 py-1 font-mono text-[10px] text-paper/70">{f}</li>)}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 font-mono text-[11px] uppercase tracking-[0.14em]">
          <a href={a.url} target="_blank" rel="noopener" className="text-paper hover:text-lime" data-event="growth_asset_open" data-event-id={a.key}>Probarlo <span aria-hidden>↗</span></a>
          {a.caseHref && <Link href={a.caseHref} className="text-mute hover:text-lime">Caso {a.project} →</Link>}
        </div>
      </div>
    </article>
  );
}
