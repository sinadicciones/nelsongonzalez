import Link from "next/link";
import type { Metric } from "@/content/metrics";
import { Counter } from "./Counter";
import { Reveal } from "./Reveal";

const badge: Record<Metric["verification"], string> = {
  reportada: "Reportada",
  documentada: "Documentada",
  verificada: "Verificada",
};

/** Cifras con ficha de evidencia (details/summary: accesible y funciona sin JS). */
export function MetricsGrid({ items }: { items: Metric[] }) {
  return (
    <ul className="grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-3">
      {items.map((m, i) => (
        <Reveal as="li" key={m.id} delay={(i % 3) * 0.08} className="group relative border-b border-r hairline">
          <div className="flex h-full flex-col p-7 md:p-9">
            <div className="flex items-start justify-between font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
              <span>{m.id}</span>
              <span className="border border-paper/15 px-1.5 py-0.5">{badge[m.verification]} · {m.kind === "historica" ? "Histórica" : m.kind}</span>
            </div>
            <p className="mt-10 font-display text-[clamp(2.6rem,4.6vw,4.4rem)] font-medium leading-none tracking-[-0.04em] text-paper">
              <Counter value={m.value} valueMax={m.valueMax} prefix={m.prefix} suffix={m.suffix} approx={m.approx} />
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-paper/75">{m.label}</p>
            <p className="mt-1 font-mono text-[11px] text-mute">
              {m.projectHref ? <Link href={m.projectHref} className="link-u hover:text-lime">{m.project}</Link> : m.project}
            </p>
            <details className="mt-auto pt-8 font-mono text-[11px] text-mute">
              <summary className="cursor-pointer list-none uppercase tracking-[0.16em] hover:text-lime [&::-webkit-details-marker]:hidden">+ Ficha de evidencia</summary>
              <dl className="mt-3 grid grid-cols-[84px_1fr] gap-x-3 gap-y-1.5 border-t hairline pt-3 leading-relaxed">
                <dt>Proyecto</dt><dd className="text-paper/80">{m.project}</dd>
                <dt>Periodo</dt><dd className="text-paper/80">{m.period}</dd>
                <dt>Fuente</dt><dd className="text-paper/80">{m.source}</dd>
                <dt>Registro</dt><dd className="text-paper/80">{m.recordedAt}</dd>
                <dt>Evidencia</dt><dd className="text-paper/80">{m.evidence ?? "Pendiente de adjuntar"}{m.evidenceUrl && (<> · <a href={m.evidenceUrl} target="_blank" rel="noopener" className="underline underline-offset-2 hover:text-lime">{m.evidenceUrl.startsWith("/") ? "Ver captura" : "Ver enlace ↗"}</a></>)}</dd>
                <dt>Estado</dt><dd className="text-paper/80">{badge[m.verification]}</dd>
                {m.note && (<><dt>Nota</dt><dd className="text-paper/80">{m.note}</dd></>)}
              </dl>
            </details>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
