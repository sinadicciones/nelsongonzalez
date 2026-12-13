import Link from "next/link";
import { projectOffers, getService } from "@/content/services";
import { XRay } from "./XRay";

/** «¿Qué podemos construir para tu empresa?»: conecta un proyecto propio con el servicio que lo demuestra. */
export function ProjectOffer({ slug, name }: { slug: string; name: string }) {
  const o = projectOffers[slug];
  const s = o && getService(o.service);
  if (!o || !s) return null;
  return (
    <section className="border-t hairline bg-coal py-24 md:py-32" aria-labelledby={`offer-${slug}`}>
      <XRay entry={{ id: `OFFER-${slug.toUpperCase()}`, name: "¿Qué podemos construir para tu empresa?", objective: "Convertir el interés en un proyecto propio en una conversación comercial.", strategy: `Traducir ${name} en una capacidad aplicable a otra empresa y enlazar el servicio que la entrega.`, tech: ["Next.js (SSG)", "content/services.ts"], skills: ["Diseño de oferta", "Copywriting", "CRO"], kpi: "Clics a agendar desde fichas de proyecto", events: ["meeting_started"], funnel: "Consideración", status: "Implementado" }} className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow text-lime">¿Qué podemos construir para tu empresa?</p>
          <h2 id={`offer-${slug}`} className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.98]">{o.title}</h2>
        </div>
        <div className="md:col-span-7 md:pt-2">
          <p className="text-lg leading-relaxed text-paper/80">{o.text}</p>
          <p className="mt-4 text-mute">Lo que construí en {name} es la base de lo que puedo construir para ti. Servicio relacionado: <Link href={`/servicios/${s.slug}`} className="text-paper underline underline-offset-4 hover:text-lime">{s.name}</Link>.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={`/agendar-reunion?modalidad=${s.modality}`} className="btn-primary" data-event="meeting_started" data-event-id={`offer-${slug}`}>Conversemos <span aria-hidden>→</span></Link>
            <Link href="/servicios" className="btn-ghost">Ver servicios</Link>
          </div>
        </div>
      </XRay>
    </section>
  );
}
