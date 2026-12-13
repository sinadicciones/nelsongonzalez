import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { XRay } from "@/components/XRay";
import { FlowSimulator } from "@/components/automation/FlowSimulator";
import { SubscribeForm } from "@/components/automation/SubscribeForm";
import { automationRules, flows } from "@/content/automation";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { personId } from "@/lib/schema";

export const metadata = pageMeta({
  title: "Automatización de marketing en vivo",
  description: "Suscríbete y experimenta una automatización real: doble opt-in, contenido según tus intereses y carrito abandonado al agendar una reunión. Con simulador de 6 días.",
  path: "/lab/automatizacion",
});

const STACK = [
  { k: "Envío", v: "Resend (API REST) · Idempotency-Key · List-Unsubscribe de un clic" },
  { k: "Datos", v: "Neon Postgres: suscriptores, pasos programados, solicitudes y registro de envíos" },
  { k: "Tiempo", v: "Vercel Cron una vez al día + procesamiento oportunista en cada interacción" },
  { k: "Eventos", v: "Webhook firmado de Resend: rebotes y reclamos dan de baja automáticamente" },
  { k: "Plantillas", v: "Las mismas funciones generan los correos reales y las vistas previas del simulador" },
];

export default function AutomationPage() {
  const url = `${site.url}/lab/automatizacion`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": url, url, name: "Automatización de marketing en vivo", inLanguage: "es-CL", author: { "@id": personId }, about: ["Marketing automation", "Email marketing", "Doble opt-in", "Carrito abandonado"], isPartOf: { "@id": `${site.url}/lab` } }} />
      <PageHero
        crumbs={[{ name: "Laboratorio", path: "/lab" }, { name: "Automatización", path: "/lab/automatizacion" }]}
        kicker="Laboratorio · Marketing Automation"
        title="No quiero contarte cómo funciona una automatización. Quiero que la experimentes."
        intro="Suscríbete y entrarás a un flujo real: cada correo te explica por qué te llegó, qué lo activó y qué tecnología lo envió. Si prefieres no esperar, el simulador te muestra los seis días en siete segundos."
      />

      <section id="suscribirse" className="scroll-mt-28 pb-24">
        <div className="container-x">
          <XRay entry={{ id: "AUTO-SUB", name: "Suscripción con doble opt-in", objective: "Convertir una visita en una relación con permiso explícito.", strategy: "Lead magnet honesto: la experiencia de la automatización es el contenido.", tech: ["Route Handler (Next.js)", "Neon Postgres", "Resend", "Honeypot + rate limit"], skills: ["Email marketing", "CRO", "Privacidad por diseño"], hypothesis: "Mostrar el mecanismo genera más confianza que prometer contenido.", kpi: "Tasa de confirmación (doble opt-in)", events: ["subscribe_submit", "subscribe_success"], funnel: "Conversión", status: "Parcial" }} className="grid gap-px bg-paper/10 lg:grid-cols-12">
            <div className="bg-ink p-8 md:p-12 lg:col-span-5">
              <p className="eyebrow text-lime">Experimento en vivo</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[0.95]">Tres correos. Ni uno más.</h2>
              <ol className="mt-8 space-y-4 text-paper/80">
                <li><span className="font-mono text-xs text-lime">001 · al confirmar</span><br />Bienvenida y lo que viene.</li>
                <li><span className="font-mono text-xs text-lime">002 · +2 días</span><br />Contenido según lo que marcaste.</li>
                <li><span className="font-mono text-xs text-lime">004 · +5 días</span><br />El caso de estudio más cercano a tu interés.</li>
              </ol>
              <p className="mt-8 text-sm text-mute">Si pides una reunión en el camino, el flujo se detiene solo.</p>
            </div>
            <div className="bg-ink p-8 md:p-12 lg:col-span-7">
              <SubscribeForm />
            </div>
          </XRay>
        </div>
      </section>

      <section className="border-t hairline py-24">
        <div className="container-x">
          <p className="eyebrow"><span className="text-lime">Simulador</span> · sin envíos</p>
          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">Seis días en siete segundos.</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">Cambia el escenario y mira cómo reacciona el sistema: qué se envía, qué se aplaza por frecuencia y qué se cancela cuando conviertes. Los correos son las plantillas reales.</p>
          <div className="mt-12">
            <XRay entry={{ id: "AUTO-SIM", name: "Simulador de flujos", objective: "Mostrar la lógica completa sin hacer esperar días al visitante.", strategy: "Reloj virtual acelerado con las mismas reglas del servidor.", tech: ["React (estado local)", "Motion", "iframe srcDoc (sandbox)", "Plantillas compartidas"], skills: ["Marketing automation", "Lifecycle marketing", "UX/UI"], kpi: "Simulaciones por sesión", events: ["lab_flow_play", "lab_flow_email"], funnel: "Consideración", status: "Implementado" }}>
              <FlowSimulator />
            </XRay>
          </div>
        </div>
      </section>

      <section className="border-t hairline py-24">
        <div className="container-x">
          <p className="eyebrow"><span className="text-lime">Los flujos</span></p>
          <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">Disparador, condición y salida.</h2>
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute">
                <tr className="border-b hairline"><th className="py-3 pr-4">Flujo</th><th className="py-3 pr-4">Tipo</th><th className="py-3 pr-4">Se activa cuando</th><th className="py-3 pr-4">Condición</th><th className="py-3 pr-4">Cuándo</th><th className="py-3">Se detiene si</th></tr>
              </thead>
              <tbody>
                {flows.filter((f) => f.id !== "entrevista" && f.id !== "aviso").map((f) => (
                  <tr key={f.id} className="border-b hairline align-top">
                    <td className="py-4 pr-4"><span className="font-mono text-xs text-lime">{f.code}</span><br /><span className="text-paper">{f.name}</span></td>
                    <td className="py-4 pr-4 text-paper/75">{f.kind}</td>
                    <td className="py-4 pr-4 text-paper/75">{f.trigger}</td>
                    <td className="py-4 pr-4 text-paper/75">{f.condition}</td>
                    <td className="py-4 pr-4 font-mono text-xs text-paper/75">{f.delayLabel}</td>
                    <td className="py-4 text-paper/75">{f.stopsWhen}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t hairline py-24">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow"><span className="text-lime">Reglas</span></p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">Una automatización se nota por lo que no hace.</h2>
            <dl className="mt-10 space-y-3">
              {STACK.map((s) => (
                <div key={s.k} className="grid grid-cols-[90px_1fr] gap-4 border-t hairline pt-3 text-sm"><dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute">{s.k}</dt><dd className="text-paper/80">{s.v}</dd></div>
              ))}
            </dl>
          </div>
          <ul className="grid gap-px bg-paper/10 sm:grid-cols-2 md:col-span-7">
            {automationRules.map((r) => (
              <li key={r.label} className="bg-ink p-6"><p className="font-display text-xl">{r.label}</p><p className="mt-2 text-sm text-paper/70">{r.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t hairline py-24">
        <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">El último paso del funnel</p>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">¿Y si en vez de simularlo, conversamos?</h2>
          </div>
          <Link href="/agendar-reunion" className="btn-primary" data-event="meeting_started" data-event-id="lab-automatizacion">Agendar una reunión →</Link>
        </div>
      </section>
    </>
  );
}
