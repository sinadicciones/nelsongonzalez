import Link from "next/link";
import { site } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { XRay } from "@/components/XRay";
import { CalEmbed } from "@/components/CalEmbed";
import { JsonLd } from "@/components/JsonLd";
import { graph, personId } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Agendar una reunión: diagnóstico comercial de 30 minutos",
  description: "Agenda una primera reunión de 30 minutos con Nelson González Rodríguez para conversar sobre los desafíos de marketing, datos, tecnología e IA de tu empresa.",
  path: "/agendar-reunion",
});

const steps = [
  { n: "01", t: "Eliges el horario", d: "En el calendario de abajo, según la disponibilidad publicada. Recibes la confirmación por correo." },
  { n: "02", t: "Me cuentas el contexto", d: "Al reservar puedes dejar una nota: a qué se dedica tu empresa y qué te gustaría resolver. Con eso preparo la reunión." },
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
        intro="Una primera reunión de diagnóstico comercial de aproximadamente 30 minutos, sujeta a disponibilidad. Por videollamada o, si lo prefieres y es posible, presencial en Santiago: indícalo en la nota al reservar."
      />
      <section className="pb-24">
        <div className="container-x grid gap-px bg-paper/10 lg:grid-cols-12">
          <div className="bg-ink p-6 md:p-10 lg:col-span-8">
            <XRay entry={{ id: "MEET-001", name: "Agendamiento de la primera reunión", objective: "Convertir el interés en una reunión con fecha y hora, sin pasos intermedios.", strategy: "El calendario es el CTA principal de todo el sitio. Se carga bajo demanda para no contactar a terceros antes de tiempo y no demorar la página.", tech: ["Cal.com (embed bajo demanda)", "Eventos propios con consentimiento"], skills: ["CRO", "Marketing automation", "UX"], hypothesis: "Reservar directo en el sitio convierte más que derivar a un formulario o a un correo.", kpi: "Reuniones reservadas / clics en agendar", events: ["meeting_started", "meeting_calendar_load", "meeting_booked"], funnel: "Conversión", status: "Parcial" }}>
              {site.calLink && site.bookingUrl ? (
                <CalEmbed calLink={site.calLink} url={site.bookingUrl} />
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
              <p>¿Todavía no sabes qué necesitas? <Link href="/lab/asistente" className="text-paper underline underline-offset-4 hover:text-lime">Cuéntale tu desafío a mi asistente con IA</Link> antes de agendar.</p>
              <p className="mt-4">¿Prefieres escribir? {site.contactEmail && <a href={`mailto:${site.contactEmail}?subject=Reunión%20—%20The%20Nelson%20Experiment`} className="text-paper underline underline-offset-4 hover:text-lime" data-event="contact_email_click">{site.contactEmail}</a>}</p>
              {site.careerOpportunities.open && <p className="mt-4">¿Buscas incorporarme a tu equipo? <Link href="/entrevista" className="text-paper underline underline-offset-4 hover:text-lime">Oportunidades profesionales</Link>.</p>}
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
