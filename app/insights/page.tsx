import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { publishedInsights, visibleInsights } from "@/content/insights";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { personId } from "@/lib/schema";

const DESCRIPTION = "Artículos de Nelson González Rodríguez sobre inbound, growth, SEO y GEO, IA aplicada, sales intelligence y liderazgo: preguntas reales, respuestas directas y fuentes.";

// Se indexa solo cuando hay al menos un artículo publicado.
export function generateMetadata(): Metadata {
  return pageMeta({ title: "Insights: marketing, growth e IA aplicada", description: DESCRIPTION, path: "/insights", noindex: publishedInsights().length === 0 });
}

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });

export default function Page() {
  const list = visibleInsights();
  if (!list.length) {
    return (
      <>
        <PageHero crumbs={[{ name: "Insights", path: "/insights" }]} kicker="En construcción · Fase 6" title="Este experimento está en preparación." intro="Artículos con autor, fecha, fuentes y revisión editorial sobre inbound, growth, SEO y GEO, IA, sales intelligence y liderazgo." />
        <section className="pb-32">
          <div className="container-x flex flex-wrap gap-3">
            <Link href="/proyectos/avizora" className="btn-primary">Mientras tanto: prueba la demo de Avizora →</Link>
            <Link href="/" className="btn-ghost">Volver al inicio</Link>
          </div>
        </section>
      </>
    );
  }
  const url = `${site.url}/insights`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Blog", "@id": `${url}#blog`, url, name: "Insights", description: DESCRIPTION, inLanguage: "es-CL", author: { "@id": personId }, blogPost: publishedInsights().map((i) => ({ "@id": `${url}/${i.slug}#article` })) }} />
      <PageHero crumbs={[{ name: "Insights", path: "/insights" }]} kicker="Insights · Fase 6" title="Preguntas reales, respuestas directas." intro="Cada artículo responde una pregunta de negocio en su primer párrafo y cita la evidencia que la respalda." />
      <section className="pb-32">
        <ol className="container-x divide-y divide-paper/10 border-y hairline">
          {list.map((i) => (
            <li key={i.slug} className="grid gap-4 py-8 md:grid-cols-12">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-mute md:col-span-3">
                {i.topic}
                <br />
                {i.status === "publicado" && i.publishedAt ? <time dateTime={i.publishedAt}>{fmt(i.publishedAt)}</time> : <span className="text-amber-300">Borrador · no publicado</span>}
              </p>
              <div className="md:col-span-9">
                <h2 className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-tight"><Link href={`/insights/${i.slug}`} className="hover:text-lime">{i.question}</Link></h2>
                <p className="mt-3 max-w-3xl text-paper/70">{i.answer || "Respuesta pendiente."}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
