import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { XRay } from "@/components/XRay";
import { FlowSimulator } from "@/components/automation/FlowSimulator";
import { SubscribeForm } from "@/components/automation/SubscribeForm";
import { Journey } from "@/components/automation/Journey";
import { Reveal } from "@/components/Reveal";
import { automationApplications, automationConcepts, automationFaq, automationRules, flows } from "@/content/automation";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { personId } from "@/lib/schema";

export const metadata = pageMeta({
  title: "Automatización de marketing en vivo",
  description: "Aprende automatización de marketing experimentándola: doble opt-in, nurturing por intereses, conversión y carrito abandonado, con simulador de 6 días y ejemplos para tu negocio.",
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
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": url, url, name: "Automatización de marketing en vivo", inLanguage: "es-CL", author: { "@id": personId }, about: ["Marketing automation", "Email marketing", "Doble opt-in", "Carrito abandonado", "Lead nurturing"], isPartOf: { "@id": `${site.url}/lab` } }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", "@id": `${url}#preguntas`, mainEntity: automationFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
      <PageHero
        crumbs={[{ name: "Laboratorio", path: "/lab" }, { name: "Automatización", path: "/lab/automatizacion" }]}
        kicker="Laboratorio · Marketing Automation"
        title="No quiero contarte cómo funciona una automatización. Quiero que la experimentes."
        intro="Suscríbete y entrarás a un flujo real: cada correo te explica por qué te llegó, qué lo activó y qué tecnología lo envió. Si prefieres no esperar, el simulador te muestra los seis días en siete segundos. Al final, la misma lógica aplicada a tu negocio."
      />

      <nav aria-label="En esta página" className="pb-12">
        <div className="container-x flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-[0.14em]">
          {[["#suscribirse", "Probarla"], ["#recorrido", "El recorrido"], ["#simulador", "Simulador"], ["#conceptos", "Conceptos"], ["#tu-negocio", "En tu negocio"], ["#preguntas", "Preguntas"]].map(([href, label], i) => (
            <a key={href} href={href} className="border hairline px-3 py-2 text-paper/70 transition-colors hover:border-lime hover:text-lime"><span className="text-lime">{String(i + 1).padStart(2, "0")}</span> {label}</a>
          ))}
        </div>
      </nav>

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

      <section id="recorrido" className="scroll-mt-28 border-t hairline py-24">
        <div className="container-x">
          <p className="eyebrow"><span className="text-lime">El recorrido</span> · lo que activas al suscribirte</p>
          <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95] md:col-span-7">Cuatro etapas. Cada una con un trabajo distinto.</h2>
            <p className="text-lg leading-relaxed text-mute md:col-span-5">Toda automatización de marketing, en cualquier industria, resuelve estas cuatro preguntas: ¿tengo permiso?, ¿qué le digo mientras decide?, ¿cuál es el siguiente paso? y ¿qué pasa si se queda a medio camino?</p>
          </div>
          <div className="mt-12">
            <Journey />
          </div>
        </div>
      </section>

      <section id="simulador" className="scroll-mt-28 border-t hairline py-24">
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

      <section id="conceptos" className="scroll-mt-28 border-t hairline py-24">
        <div className="container-x">
          <p className="eyebrow"><span className="text-lime">Conceptos</span> · para leer cualquier automatización</p>
          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">Seis ideas que separan un flujo útil de uno molesto.</h2>
          <ul className="mt-12 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-3">
            {automationConcepts.map((c, i) => (
              <Reveal as="li" key={c.term} delay={(i % 3) * 0.06} className="flex flex-col bg-ink p-7 md:p-8">
                <span className="font-mono text-xs text-lime">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-display text-2xl leading-tight">{c.term}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/80">{c.def}</p>
                <div className="mt-auto space-y-3 pt-6 text-sm">
                  <p className="border-l-2 border-lime/60 pl-3 leading-relaxed text-paper/75"><span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-lime">Aquí</span>{c.here}</p>
                  <p className="border-l-2 border-paper/15 pl-3 leading-relaxed text-mute"><span className="block font-mono text-[10px] uppercase tracking-[0.14em]">Error común</span>{c.mistake}</p>
                </div>
              </Reveal>
            ))}
          </ul>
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

      <section id="tu-negocio" className="scroll-mt-28 border-t hairline py-24">
        <div className="container-x">
          <p className="eyebrow"><span className="text-lime">En tu negocio</span> · la misma lógica, otro contexto</p>
          <div className="mt-6 grid gap-8 md:grid-cols-12 md:items-end">
            <h2 className="font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95] md:col-span-7">Cambia lo que vendes. Las cuatro etapas se mantienen.</h2>
            <p className="text-lg leading-relaxed text-mute md:col-span-5">Un carrito abandonado no es solo una tienda online: es cualquier proceso que alguien empezó y no terminó. Así se traduce este experimento a tres tipos de negocio.</p>
          </div>
          <div className="mt-12 grid gap-px bg-paper/10 lg:grid-cols-3">
            {automationApplications.map((a, i) => (
              <Reveal key={a.sector} delay={i * 0.08} className="bg-ink p-7 md:p-8">
                <h3 className="font-display text-2xl">{a.sector}</h3>
                <ol className="mt-6 space-y-0">
                  {a.steps.map((st, n) => (
                    <li key={st.stage} className="grid grid-cols-[28px_1fr] gap-3 border-t hairline py-4 text-sm">
                      <span className="font-mono text-xs text-lime">{String(n + 1).padStart(2, "0")}</span>
                      <span><span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{st.stage}</span><span className="mt-1 block leading-relaxed text-paper/80">{st.text}</span></span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 font-mono text-[11px] text-mute">Ejemplos ilustrativos: muestran la mecánica, no son casos de clientes ni resultados.</p>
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

      <section id="preguntas" className="scroll-mt-28 border-t hairline py-24">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow"><span className="text-lime">Preguntas</span></p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[0.95]">Lo que suelen preguntarme.</h2>
          </div>
          <div className="md:col-span-8">
            {automationFaq.map((f) => (
              <details key={f.q} className="group border-t hairline py-5 last:border-b">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-xl leading-snug transition-colors hover:text-lime [&::-webkit-details-marker]:hidden">
                  {f.q}<span aria-hidden className="mt-1 font-mono text-sm text-lime transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-paper/75">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t hairline py-24">
        <div className="container-x grid gap-px bg-paper/10 md:grid-cols-12">
          <div className="bg-ink p-8 md:col-span-8 md:p-12">
            <p className="eyebrow">El último paso del funnel</p>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">¿Quieres un flujo así en tu empresa?</h2>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">Conversemos qué disparadores tiene tu negocio, qué debería pasar después de cada uno y cuándo tiene que detenerse. Y si llegas a mitad de camino del formulario, ya sabes lo que va a pasar.</p>
          </div>
          <div className="flex flex-col justify-end gap-4 bg-ink p-8 md:col-span-4 md:p-12">
            <Link href="/agendar-reunion" className="btn-primary justify-center" data-event="meeting_started" data-event-id="lab-automatizacion">Agendar una reunión →</Link>
            <Link href="/servicios" className="btn-ghost justify-center" data-event="tool_click" data-event-id="lab-automatizacion-servicios">Ver cómo trabajo</Link>
          </div>
        </div>
      </section>
    </>
  );
}
