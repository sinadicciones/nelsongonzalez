import Link from "next/link";
import { site } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { XRay } from "@/components/XRay";
import { LeadFlow } from "@/components/LeadFlow";
import { JsonLd } from "@/components/JsonLd";
import { graph, personId } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Agendar una reunión: diagnóstico comercial de 30 minutos",
  description: "Agenda una primera reunión de 30 minutos con Nelson González Rodríguez para conversar sobre los desafíos de marketing, datos, tecnología e IA de tu empresa.",
  path: "/agendar-reunion",
});

const steps = [
  { n: "01", t: "Me cuentas qué necesitas", d: "Tres pasos cortos: cómo te gustaría trabajar, tu empresa y tu desafío. El presupuesto es opcional." },
  { n: "02", t: "Eliges el horario", d: "El calendario se abre con tus datos cargados. La confirmación y los recordatorios te llegan por correo desde Cal.com." },
  { n: "03", t: "Conversamos 30 minutos", d: "Entender el negocio, el desafío y si tiene sentido trabajar juntos. Sin presentaciones de venta genéricas." },
  { n: "04", t: "Próximos pasos claros", d: "Si hay match, te propongo cómo seguir: asesoría, un proyecto concreto o dirección externa de marketing." },
];

export default function AgendarReunion() {
  const url = `${site.url}/agendar-reunion`;
  return (
    <>
      <JsonLd data={graph({ "@type": "ContactPage", "@id": `${url}#page`, url, name: "Agendar una reunión con Nelson González Rodríguez", inLanguage: "es-CL", about: { "@id": personId }, isPartOf: { "@id": `${site.url}/#website` } })} />
      <PageHero
        crumbs={[{ name: "Agendar reunión", path: "/agendar-reunion" }]}
        kicker="Primera reunión · 30 minutos"
        title="Conversemos sobre tu próximo desafío."
        intro="Una primera reunión de diagnóstico comercial de aproximadamente 30 minutos, sujeta a disponibilidad. Antes de elegir el horario, cuéntame en tres pasos qué necesitas: así llego a la reunión con tu contexto ya leído."
      />
      <section className="pb-24">
        <div className="container-x grid gap-px bg-paper/10 lg:grid-cols-12">
          <div className="bg-ink p-6 md:p-10 lg:col-span-8">
            <XRay entry={{ id: "MEET-001", name: "Calificación y agendamiento", objective: "Llegar a cada reunión con el contexto del prospecto y convertir el interés en una fecha.", strategy: "Formulario progresivo (modalidad → empresa → desafío y presupuesto) antes del calendario. Los datos viajan a la reserva y a un briefing para Nelson; el presupuesto nunca bloquea.", tech: ["Route Handler (Next.js)", "Neon Postgres", "Resend (briefing interno)", "Cal.com (embed con datos precargados)"], skills: ["Lead qualification", "CRO", "Marketing automation", "UX"], hypothesis: "Pedir contexto antes de agendar mejora la calidad de las reuniones sin bajar demasiado las reservas.", kpi: "Formularios enviados / iniciados · reuniones reservadas / formularios", events: ["lead_started", "lead_step", "lead_submitted", "meeting_calendar_load", "meeting_booked"], funnel: "Conversión", status: "Parcial" }}>
              {site.calLink && site.bookingUrl ? (
                <LeadFlow calLink={site.calLink} bookingUrl={site.bookingUrl} careerOpen={site.careerOpportunities.open} />
              ) : (
                <p className="text-mute">El calendario todavía no está configurado. Escríbeme a {site.contactEmail}.</p>
              )}
            </XRay>
          </div>
          <aside className="bg-ink p-6 md:p-10 lg:col-span-4">
            <p className="eyebrow text-lime">Qué esperar</p>
            <ol className="mt-6 space-y-6">
              {steps.map((s) => (
                <li key={s.n} className="grid grid-cols-[2.5rem_1fr] gap-2">
                  <span className="font-mono text-xs text-lime">{s.n}</span>
                  <span>
                    <span className="block font-display text-xl">{s.t}</span>
                    <span className="mt-1 block text-sm leading-relaxed text-mute">{s.d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-10 border-t hairline pt-8 text-sm leading-relaxed text-mute">
              <p>¿Prefieres explorar primero? <Link href="/lab/asistente" className="text-paper underline underline-offset-4 hover:text-lime">Cuéntale tu desafío a mi asistente con IA</Link> antes de agendar.</p>
              <p className="mt-4">¿Prefieres escribir? {site.contactEmail && <a href={`mailto:${site.contactEmail}?subject=Reunión%20—%20The%20Nelson%20Experiment`} className="text-paper underline underline-offset-4 hover:text-lime" data-event="contact_email_click">{site.contactEmail}</a>}</p>
              {site.careerOpportunities.open && <p className="mt-4">¿Buscas incorporarme a tu equipo? <Link href="/entrevista" className="text-paper underline underline-offset-4 hover:text-lime">Oportunidades profesionales</Link>.</p>}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
