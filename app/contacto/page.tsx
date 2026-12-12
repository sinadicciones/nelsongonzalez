import Link from "next/link";
import { site } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { Magnetic } from "@/components/Magnetic";
import { XRay } from "@/components/XRay";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Contacto: ¿hacemos match?",
  description: "Agenda una conversación con Nelson González Rodríguez para roles de Marketing Digital, Growth, Innovación y Transformación Digital.",
  path: "/contacto",
});

export default function Contacto() {
  return (
    <>
      <PageHero crumbs={[{ name: "Contacto", path: "/contacto" }]} kicker="¿Hacemos match?" title="Si tu empresa piensa diferente, probablemente hacemos match." intro="Esta página es una muestra de cómo pienso, cómo trabajo y cómo enfrento los desafíos. Si lo que estás viendo conecta con la forma en que tu empresa quiere evolucionar, conversemos." />
      <section className="pb-32">
        <div className="container-x"><XRay id="CTA-001" className="grid gap-px bg-paper/10 md:grid-cols-2">
          <div className="bg-ink p-8 md:p-12">
            <p className="eyebrow text-lime">Agendar una conversación</p>
            <p className="mt-6 font-display text-3xl leading-tight">30 minutos para conocer tu desafío.</p>
            <div className="mt-10">
              <Magnetic><Link href="/entrevista" className="btn-primary" data-event="interview_cta_click">Solicitar entrevista →</Link></Magnetic>
              {site.bookingUrl && <a href={site.bookingUrl} className="btn-ghost mt-4 inline-flex" data-event="booking_calendar_click" target="_blank" rel="noopener">Elegir horario directo ↗</a>}
              <p className="mt-6 font-mono text-xs leading-relaxed text-mute">Dos pasos, confirmación automática y aviso inmediato a Nelson.</p>
            </div>
          </div>
          <div className="bg-ink p-8 md:p-12">
            <p className="eyebrow">Escribir directamente</p>
            <p className="mt-6 font-display text-3xl leading-tight">Para reclutadores, headhunters y equipos de dirección.</p>
            <div className="mt-10">
              {site.contactEmail ? (
                <a href={`mailto:${site.contactEmail}?subject=Conversación%20—%20The%20Nelson%20Experiment`} className="btn-ghost" data-event="contact_email_click">{site.contactEmail}</a>
              ) : (
                <p className="font-mono text-xs leading-relaxed text-mute">Correo público pendiente de confirmar.</p>
              )}
              <a href={site.linkedin} target="_blank" rel="noopener me" className="btn-ghost mt-6 inline-flex" data-event="linkedin_click">Escribir por LinkedIn ↗</a>
            </div>
          </div>
          <div className="bg-ink p-8 md:col-span-2 md:p-12">
            <p className="eyebrow">Roles que busco</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {site.targetRoles.map((r) => <li key={r} className="border hairline px-4 py-2 font-display text-lg">{r}</li>)}
            </ul>
          </div>
        </XRay></div>
      </section>
    </>
  );
}
