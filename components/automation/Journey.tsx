import { journey } from "@/content/automation";
import { Reveal } from "@/components/Reveal";

/** El recorrido en cuatro etapas. Todo el contenido está en el HTML; la línea animada es decorativa. */
export function Journey() {
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none absolute left-[calc(12.5%)] right-[calc(12.5%)] top-[61px] z-10 hidden h-px bg-lime/25 lg:block">
        <span className="journey-pulse absolute -top-[3px] size-[7px] rounded-full bg-lime shadow-[0_0_12px_#C1FF38]" />
      </div>
      <ol className="grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
        {journey.map((j, i) => (
          <Reveal as="li" key={j.stage} delay={i * 0.08} className="relative flex flex-col bg-ink p-7 md:p-8">
            <div className="flex items-center gap-4 lg:flex-col lg:items-center lg:text-center">
              <span className="relative z-20 grid size-14 shrink-0 place-items-center rounded-full border border-lime/60 bg-ink font-mono text-sm text-lime">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="eyebrow text-lime">{j.stage}</p>
                <p className="mt-1 font-mono text-[11px] text-mute">Correo {j.code}</p>
              </div>
            </div>
            <h3 className="mt-6 font-display text-2xl leading-tight">{j.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-paper/80">{j.what}</p>
            <dl className="mt-auto space-y-4 pt-6 text-sm">
              <div className="border-t hairline pt-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Por qué importa</dt><dd className="mt-1.5 leading-relaxed text-paper/75">{j.why}</dd></div>
              <div className="border-t hairline pt-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-lime">En este sitio</dt><dd className="mt-1.5 leading-relaxed text-paper/75">{j.here}</dd></div>
            </dl>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
