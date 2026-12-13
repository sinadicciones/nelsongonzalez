import Link from "next/link";
import { site } from "@/content/site";
import { aiCrawlers, checkDefs, geoFaq, geoPage, geoSteps } from "@/content/geo";
import { PageHero } from "@/components/PageHero";
import { GeoAudit } from "@/components/GeoAudit";
import { XRay } from "@/components/XRay";
import { JsonLd } from "@/components/JsonLd";
import { graph, personId } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Auditoría de visibilidad en IA (GEO) gratis",
  description: "¿Te recomiendan ChatGPT, Gemini o Perplexity? Revisa gratis si la IA puede leer tu sitio y si te menciona, con puntaje, diagnóstico y soluciones.",
  path: geoPage.path,
});

const related = [
  { href: "/diagnostico-ia", t: "Diagnóstico con IA", d: "Oportunidades de crecimiento para tu negocio, a partir de tus respuestas." },
  { href: "/ecosistema-de-datos", t: "Ecosistema de datos", d: "Datos empresariales para prospectar en B2B." },
  { href: "/lab/automatizacion", t: "Automatización en vivo", d: "Flujos de correo por comportamiento, con simulador." },
];

const H2 = "font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight";

export default function AuditoriaIA() {
  const url = `${site.url}${geoPage.path}`;
  const total = checkDefs.reduce((s, c) => s + c.weight, 0);
  return (
    <>
      <JsonLd data={graph(
        { "@type": "WebPage", "@id": `${url}#page`, url, name: "Auditoría de visibilidad en IA", inLanguage: "es-CL", author: { "@id": personId }, isPartOf: { "@id": `${site.url}/#website` }, mainEntity: { "@id": `${url}#app` } },
        { "@type": "WebApplication", "@id": `${url}#app`, name: "Auditoría de visibilidad en IA (GEO)", url, applicationCategory: "BusinessApplication", operatingSystem: "Web", inLanguage: "es-CL", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "CLP" }, creator: { "@id": personId }, description: geoPage.intro },
        { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: geoFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      )} />
      <PageHero crumbs={[{ name: "Auditoría de visibilidad en IA", path: geoPage.path }]} kicker="Auditoría GEO · gratis" title={geoPage.title} intro={geoPage.intro} />

      <section className="pb-20 md:pb-28">
        <div className="container-x">
          <XRay id="GEO-001"><GeoAudit /></XRay>
        </div>
      </section>

      <section className="border-t hairline py-20 md:py-28">
        <div className="container-x">
          <p className="eyebrow">Qué revisa</p>
          <h2 className={`mt-3 max-w-3xl ${H2}`}>Dos preguntas: ¿la IA puede leerte? ¿Y te recomienda?</h2>
          <div className="mt-10 grid gap-px bg-paper/10 md:grid-cols-2">
            <div className="bg-ink p-7 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Preparación técnica · 60 %</p>
              <p className="mt-3 font-display text-2xl">Lo que se mide en tu sitio</p>
              <p className="mt-3 text-mute">Leo tu portada, robots.txt, sitemap y llms.txt como lo haría un rastreador: si los buscadores con IA pueden entrar, si el contenido está en texto, si tu empresa está descrita con datos estructurados y si tus palabras clave aparecen.</p>
            </div>
            <div className="bg-ink p-7 md:p-10">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Presencia en respuestas · 40 %</p>
              <p className="mt-3 font-display text-2xl">Lo que responden ChatGPT y Gemini hoy</p>
              <p className="mt-3 text-mute">Hago a ChatGPT y a Gemini, con búsqueda web en tiempo real, las preguntas que haría un cliente con tus palabras clave y tu ciudad, sin nombrar tu marca. Reviso si te mencionan, si citan tu sitio y a quién recomiendan en tu lugar. ¿Quieres saber qué dicen Claude, Perplexity o Copilot? Lo vemos en una reunión.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="como-se-calcula" className="scroll-mt-28 border-t hairline py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Transparencia</p>
            <h2 className={`mt-3 ${H2}`}>Cómo se calcula el puntaje</h2>
            <p className="mt-5 text-mute">Puntaje final = 60 % preparación técnica + 40 % presencia. En la presencia, cada pregunta suma: te menciona (60 %), cita tu sitio (25 %) y tu sitio apareció en los resultados que leyó la IA (15 %).</p>
          </div>
          <div className="min-w-0 lg:col-span-8">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Chequeos técnicos y su peso</caption>
              <thead><tr className="border-b hairline font-mono text-[10px] uppercase tracking-[0.14em] text-mute"><th className="py-3 pr-4 font-normal">Chequeo</th><th className="py-3 pr-4 font-normal">Qué mide</th><th className="py-3 text-right font-normal">Peso</th></tr></thead>
              <tbody>
                {checkDefs.map((c) => (
                  <tr key={c.id} className="border-b hairline align-top"><td className="py-3 pr-4 text-paper">{c.label}</td><td className="py-3 pr-4 text-mute">{c.what}</td><td className="py-3 text-right font-mono">{Math.round((c.weight / total) * 100)} %</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t hairline py-20 md:py-28">
        <div className="container-x">
          <p className="eyebrow">Guía</p>
          <h2 className={`mt-3 max-w-3xl ${H2}`}>Cómo aparecer en las respuestas de ChatGPT, Gemini y Perplexity</h2>
          <ol className="mt-10 grid gap-px bg-paper/10 md:grid-cols-2 lg:grid-cols-3">
            {geoSteps.map((s, n) => (
              <li key={s.t} className="bg-ink p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Paso 0{n + 1}</p>
                <h3 className="mt-3 font-display text-xl">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mute">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t hairline py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Rastreadores</p>
            <h2 className={`mt-3 ${H2}`}>Qué lee cada asistente de IA</h2>
            <p className="mt-5 text-mute">Cada asistente usa rastreadores distintos para buscar y para entrenar. Bloquear uno puede sacarte de sus respuestas: decide cuáles permitir en tu robots.txt.</p>
          </div>
          <div className="min-w-0 overflow-x-auto lg:col-span-8">
            <table className="w-full min-w-[520px] text-left text-sm">
              <caption className="sr-only">Rastreadores por asistente</caption>
              <thead><tr className="border-b hairline font-mono text-[10px] uppercase tracking-[0.14em] text-mute"><th className="py-3 pr-4 font-normal">Asistente</th><th className="py-3 pr-4 font-normal">Buscar y citar</th><th className="py-3 font-normal">Entrenamiento</th></tr></thead>
              <tbody>{aiCrawlers.map((c) => <tr key={c.assistant} className="border-b hairline align-top"><td className="py-3 pr-4 text-paper">{c.assistant}</td><td className="py-3 pr-4 text-mute">{c.search}</td><td className="py-3 text-mute">{c.training}</td></tr>)}</tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="border-t hairline py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Preguntas frecuentes</p>
            <h2 className={`mt-3 ${H2}`}>GEO, LLMO y visibilidad en IA</h2>
          </div>
          <div className="divide-y divide-paper/10 border-y hairline lg:col-span-8">
            {geoFaq.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 font-display text-xl"><h3>{f.q}</h3><span className="font-mono text-lime group-open:rotate-45 motion-safe:transition-transform" aria-hidden>+</span></summary>
                <p className="mt-4 max-w-3xl leading-relaxed text-mute">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t hairline py-20 md:py-28">
        <div className="container-x">
          <p className="eyebrow">Otras herramientas</p>
          <ul className="mt-6 grid gap-px bg-paper/10 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.href}><Link href={r.href} className="block h-full bg-ink p-7 hover:bg-coal"><p className="font-display text-xl">{r.t} <span className="text-lime" aria-hidden>→</span></p><p className="mt-2 text-sm text-mute">{r.d}</p></Link></li>
            ))}
          </ul>
          <div className="mt-16 border hairline bg-coal p-8 md:p-12">
            <p className="max-w-3xl font-display text-[clamp(1.8rem,3.6vw,2.8rem)] leading-tight">¿Prefieres que lo revisemos juntos?</p>
            <p className="mt-4 max-w-2xl text-mute">Estrategia de visibilidad en IA, SEO técnico y arquitectura de contenidos, implementados en tu sitio.</p>
            <Link href="/agendar-reunion?modalidad=proyecto" className="btn-primary mt-8" data-event="meeting_started" data-event-id="geo-page">Agenda una reunión <span aria-hidden>→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
