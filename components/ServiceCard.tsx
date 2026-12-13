import Link from "next/link";
import { BUDGET_LABEL, type Service } from "@/content/services";

/** Tarjeta de servicio: enlaza a su página y al formulario con la modalidad preseleccionada. */
export function ServiceCard({ s, n, as: H = "h3" }: { s: Service; n: string; as?: "h2" | "h3" }) {
  return (
    <article className="group flex h-full flex-col bg-ink p-7 md:p-9">
      <p className="font-mono text-xs text-lime">{n}{s.alias ? <span className="text-mute"> · {s.alias}</span> : null}</p>
      <H className="mt-8 font-display text-3xl leading-tight">
        <Link href={`/servicios/${s.slug}`} className="hover:text-lime">{s.name}</Link>
      </H>
      <p className="mt-4 leading-relaxed text-mute">{s.summary}</p>
      <p className="mt-5 font-mono text-xs uppercase tracking-[0.14em] text-paper/85">{BUDGET_LABEL}</p>
      <ul className="mt-6 space-y-2 text-sm text-paper/80">
        {s.includes.slice(0, 3).map((i) => <li key={i} className="flex gap-3"><span className="text-lime" aria-hidden>→</span><span>{i}</span></li>)}
      </ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-10">
        <Link href={`/servicios/${s.slug}`} className="btn-ghost">Ver el servicio</Link>
        <Link href={`/agendar-reunion?modalidad=${s.modality}`} className="self-center py-3 font-mono text-xs uppercase tracking-[0.16em] text-paper/80 hover:text-lime" data-event="meeting_started" data-event-id={`service-card-${s.slug}`}>Agendar →</Link>
      </div>
    </article>
  );
}
