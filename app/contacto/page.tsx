import Link from "next/link";
import { site, primaryCta } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { Magnetic } from "@/components/Magnetic";
import { XRay } from "@/components/XRay";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Contacto: cuéntame qué desafío tiene tu empresa",
  description: "Agenda una reunión o escribe a Nelson González Rodríguez para consultoría en marketing digital, dirección de marketing externa, proyectos digitales e inteligencia artificial.",
  path: "/contacto",
});

export default function Contacto() {
  return (
    <>
      <PageHero crumbs={[{ name: "Contacto", path: "/contacto" }]} kicker="Contacto" title="Cuéntame qué desafío tiene tu empresa." intro="Una estrategia, una dirección de marketing externa o una solución que todavía no existe: primero quiero entender tu negocio. La forma más rápida es agendar una reunión de 30 minutos." />
      <section className="pb-32">
        <div className="container-x"><XRay id="CTA-001" className="grid gap-px bg-paper/10 md:grid-cols-2">
          <div className="bg-ink p-8 md:p-12">
            <p className="eyebrow text-lime">Agendar una reunión</p>
            <p className="mt-6 font-display text-3xl leading-tight">30 minutos para conocer tu desafío.</p>
            <div className="mt-10">
              <Magnetic><Link href={primaryCta.href} className="btn-primary" data-event="meeting_started" data-event-id="contacto">{primaryCta.long} →</Link></Magnetic>
              <p className="mt-6 font-mono text-xs leading-relaxed text-mute">Eliges día y hora en el calendario; la confirmación llega a tu correo.</p>
            </div>
          </div>
          <div className="bg-ink p-8 md:p-12">
            <p className="eyebrow">Escribir directamente</p>
            <p className="mt-6 font-display text-3xl leading-tight">Para empresarios, gerentes y equipos que prefieren escribir primero.</p>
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
            <p className="eyebrow">¿No sabes por dónde empezar?</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">Cuéntale tu desafío a <Link href="/lab/asistente" className="text-paper underline underline-offset-4 hover:text-lime">mi asistente con IA</Link>: te explica qué parte de mi experiencia se relaciona con lo que necesitas, sin pedirte correo.</p>
          </div>
          {site.careerOpportunities.open && (
            <div className="bg-ink p-8 md:col-span-2 md:p-12">
              <p className="eyebrow">{site.careerOpportunities.label}</p>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-mute">{site.careerOpportunities.note} Roles que evaluaría:</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {site.targetRoles.map((r) => <li key={r} className="border hairline px-3 py-1.5 font-mono text-xs text-paper/80">{r}</li>)}
              </ul>
              <Link href="/entrevista" className="btn-ghost mt-6 inline-flex" data-event="interview_cta_click">Solicitar una entrevista →</Link>
            </div>
          )}
        </XRay></div>
      </section>
    </>
  );
}
