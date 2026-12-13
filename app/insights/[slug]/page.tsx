import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { XRay } from "@/components/XRay";
import { getInsight, visibleInsights } from "@/content/insights";
import { getProject } from "@/content/projects";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { graph, personId, projectEntityId, websiteId } from "@/lib/schema";

export const dynamicParams = false;
export const generateStaticParams = () => visibleInsights().map((i) => ({ slug: i.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = getInsight((await params).slug);
  if (!i) return {};
  const meta = pageMeta({ title: i.question, description: i.description, path: `/insights/${i.slug}`, noindex: i.status !== "publicado" });
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", ...(i.publishedAt ? { publishedTime: i.publishedAt } : {}), ...(i.updatedAt ? { modifiedTime: i.updatedAt } : {}), authors: [site.person] } };
}

const fmt = (d: string) => new Date(`${d}T12:00:00Z`).toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const i = getInsight((await params).slug);
  if (!i) notFound();
  const url = `${site.url}/insights/${i.slug}`;
  const projects = i.relatedProjects.map(getProject).filter((p) => !!p);
  const draft = i.status !== "publicado";
  return (
    <>
      {!draft && (
        <JsonLd
          data={graph({
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            url,
            mainEntityOfPage: url,
            headline: i.question,
            description: i.description,
            abstract: i.answer,
            inLanguage: "es-CL",
            datePublished: i.publishedAt,
            dateModified: i.updatedAt ?? i.publishedAt,
            author: { "@id": personId },
            publisher: { "@id": personId },
            isPartOf: { "@id": websiteId },
            articleSection: i.topic,
            ...(projects.length ? { about: projects.map((p) => ({ "@id": projectEntityId(p.slug) })) } : {}),
            ...(i.evidence.length ? { citation: i.evidence.map((e) => (e.href.startsWith("/") ? `${site.url}${e.href}` : e.href)) } : {}),
          })}
        />
      )}
      {draft && <p role="note" className="fixed inset-x-0 top-0 z-50 bg-amber-300 py-1 text-center font-mono text-xs uppercase tracking-[0.14em] text-ink">Borrador · solo visible en preview · no indexado</p>}
      <PageHero crumbs={[{ name: "Insights", path: "/insights" }, { name: i.topic, path: `/insights/${i.slug}` }]} kicker={`Insights · ${i.topic}`} title={i.question} />
      <article className="pb-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <XRay entry={{ id: "INSIGHT-ANSWER", name: "Respuesta directa", objective: "Que buscadores y asistentes con IA puedan citar la respuesta sin leer todo el artículo.", strategy: "Pregunta como título y respuesta completa en el primer párrafo.", tech: ["BlogPosting (JSON-LD)", "Markdown para agentes"], skills: ["SEO", "GEO", "Redacción"], kpi: "Citas en resúmenes de IA y clics desde búsqueda", events: [], funnel: "Atracción", status: draft ? "Planificado" : "Implementado" }}>
              <p className="border-l-2 border-lime pl-6 text-xl leading-relaxed text-paper md:text-2xl">{i.answer || "Respuesta directa pendiente."}</p>
            </XRay>
            {i.sections.map((s) => (
              <section key={s.question} className="mt-14">
                <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">{s.question}</h2>
                {s.paragraphs.map((p, k) => <p key={k} className="mt-5 text-lg leading-relaxed text-paper/80">{p}</p>)}
              </section>
            ))}
          </div>
          <aside className="space-y-10 lg:col-span-4">
            <dl className="space-y-3 font-mono text-xs">
              <div><dt className="uppercase tracking-[0.14em] text-mute">Autor</dt><dd className="mt-1 text-paper"><Link href="/sobre-mi" className="hover:text-lime">{site.person}</Link></dd></div>
              <div><dt className="uppercase tracking-[0.14em] text-mute">Publicado</dt><dd className="mt-1 text-paper">{i.publishedAt ? <time dateTime={i.publishedAt}>{fmt(i.publishedAt)}</time> : "Sin publicar"}</dd></div>
              {i.updatedAt && i.updatedAt !== i.publishedAt && <div><dt className="uppercase tracking-[0.14em] text-mute">Actualizado</dt><dd className="mt-1 text-paper"><time dateTime={i.updatedAt}>{fmt(i.updatedAt)}</time></dd></div>}
            </dl>
            {i.evidence.length > 0 && (
              <div>
                <p className="eyebrow text-lime">Fuentes</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {i.evidence.map((e) => <li key={e.href}>{e.href.startsWith("/") ? <Link href={e.href} className="underline underline-offset-4 hover:text-lime">{e.label}</Link> : <a href={e.href} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-lime">{e.label} ↗</a>}</li>)}
                </ul>
              </div>
            )}
            {projects.length > 0 && (
              <div>
                <p className="eyebrow text-lime">Casos relacionados</p>
                <ul className="mt-4 space-y-2">{projects.map((p) => <li key={p.slug}><Link href={`/proyectos/${p.slug}`} className="font-display text-xl hover:text-lime">{p.name} →</Link></li>)}</ul>
              </div>
            )}
            <Link href="/agendar-reunion" className="btn-primary" data-event="meeting_started" data-event-id="insight">Conversemos →</Link>
          </aside>
        </div>
      </article>
    </>
  );
}
