import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { site } from "@/content/site";
import { services, getService, BUDGET_LABEL } from "@/content/services";
import { getProject } from "@/content/projects";
import { metrics } from "@/content/metrics";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { MetricsGrid } from "@/components/MetricsGrid";
import { ServiceCard } from "@/components/ServiceCard";
import { XRay } from "@/components/XRay";
import { JsonLd } from "@/components/JsonLd";
import { graph, serviceNode } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: `${s.name} en Chile`, description: s.summary, path: `/servicios/${s.slug}` });
}

function List({ title, items, mark = "→" }: { title: string; items: string[]; mark?: string }) {
  return (
    <div className="bg-ink p-7 md:p-9">
      <h3 className="eyebrow text-lime">{title}</h3>
      <ul className="mt-6 space-y-3 leading-relaxed text-paper/85">
        {items.map((i) => <li key={i} className="flex gap-3"><span className="text-mute" aria-hidden>{mark}</span><span>{i}</span></li>)}
      </ul>
    </div>
  );
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = getService((await params).slug);
  if (!s) notFound();
  const url = `${site.url}/servicios/${s.slug}`;
  const related = s.metrics.map((id) => metrics.find((m) => m.id === id)).filter((m) => m !== undefined);
  const others = services.filter((x) => x.slug !== s.slug);
  const book = `/agendar-reunion?modalidad=${s.modality}`;
  return (
    <>
      <JsonLd data={graph({ "@type": "WebPage", "@id": `${url}#page`, url, name: s.name, inLanguage: "es-CL", isPartOf: { "@id": `${site.url}/#website` }, about: { "@id": `${url}#service` } }, serviceNode(s))} />
      <PageHero crumbs={[{ name: "Servicios", path: "/servicios" }, { name: s.name, path: `/servicios/${s.slug}` }]} kicker={s.kicker} title={s.headline} intro={s.summary} />

      <section className="pb-20">
        <div className="container-x flex flex-wrap items-center gap-4">
          <Link href={book} className="btn-primary" data-event="meeting_started" data-event-id={`service-hero-${s.slug}`}>Agenda una reunión <span aria-hidden>→</span></Link>
          <p className="font-mono text-xs text-mute"><span className="text-paper">{BUDGET_LABEL}</span> · la inversión se define según el alcance, en una propuesta escrita después de la reunión.</p>
        </div>
      </section>

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead kicker="Para quién" title="¿Es para tu empresa?" />
          <div className="mt-16 grid gap-px bg-paper/10 md:grid-cols-2">
            <List title="Para quién es" items={s.forWho} />
            <List title="Señales de que lo necesitas" items={s.signals} mark="·" />
          </div>
        </div>
      </section>

      {s.modality === "proyecto" && (
        <section className="border-t hairline">
          <Link href="/auditoria-visibilidad-ia" className="container-x group flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between" data-event="tool_click" data-event-id="service-geo">
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Herramienta gratis</span>
              <span className="mt-2 block font-display text-2xl leading-tight md:text-3xl">¿No sabes si la IA te ve? Audítalo gratis.</span>
              <span className="mt-2 block text-mute">Revisa si ChatGPT, Gemini y Perplexity pueden leer tu sitio y si una IA te recomienda.</span>
            </span>
            <span className="btn-ghost shrink-0 group-hover:border-lime group-hover:text-lime">Auditar mi sitio <span aria-hidden>→</span></span>
          </Link>
        </section>
      )}

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead kicker="Qué incluye" title="Lo básico, por escrito." intro="El alcance exacto se ajusta en la reunión según tu empresa y tu desafío." />
          <XRay entry={{ id: `SERV-${s.modality.toUpperCase()}`, name: `Servicio: ${s.name}`, objective: "Explicar qué incluye el servicio y llevar a una reunión calificada.", strategy: "Alcance básico público y presupuesto conversado en la reunión (sin precio publicado, para no generar fricción). El CTA abre el formulario con la modalidad ya elegida.", tech: ["Next.js (SSG)", "schema.org Service", "Formulario previo + Cal.com"], skills: ["Diseño de oferta", "Copywriting", "CRO", "SEO"], kpi: "Clics a agendar / visitas del servicio", events: ["meeting_started"], funnel: "Consideración", status: "Implementado" }} className="mt-16 grid gap-px bg-paper/10 md:grid-cols-2">
            <List title="Incluye" items={s.includes} />
            <List title="Entregables" items={s.deliverables} />
          </XRay>
          <ol className="mt-px grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
            {s.steps.map((st, i) => (
              <li key={st.t} className="bg-ink p-7">
                <span className="font-mono text-xs text-lime">Paso {i + 1}</span>
                <p className="mt-5 font-display text-xl">{st.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-mute">{st.d}</p>
              </li>
            ))}
          </ol>
          <div className="mt-px bg-coal p-7 md:p-9">
            <p className="mb-8 leading-relaxed text-paper/85"><span className="eyebrow mr-3 text-lime">Formato</span>{s.format}</p>
            <h3 className="eyebrow">Qué no incluye</h3>
            <ul className="mt-5 space-y-2 leading-relaxed text-mute">
              {s.notIncluded.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead kicker="Evidencia" title="Lo hice primero en mis propios proyectos." intro="Proyectos propios, no casos de clientes. Cada uno muestra la capacidad que aplicaría en tu empresa." />
          <ul className={`mt-16 grid gap-px bg-paper/10 md:grid-cols-2 ${s.proof.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {s.proof.map((pr) => {
              const p = getProject(pr.project);
              if (!p) return null;
              return (
                <li key={pr.project}>
                  <Link href={`/proyectos/${p.slug}`} className="group flex h-full flex-col bg-ink p-7 transition-colors hover:bg-coal">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{p.category}</span>
                    <span className="mt-6 font-display text-2xl group-hover:text-lime">{p.name} →</span>
                    <span className="mt-3 text-sm leading-relaxed text-mute">{pr.why}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          {related.length > 0 && <div className="mt-16"><MetricsGrid items={related} /></div>}
        </div>
      </section>

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x">
          <h2 className="max-w-4xl font-display text-[clamp(2.2rem,5vw,4.5rem)] font-medium leading-[0.95]">¿Conversamos sobre tu empresa?</h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">Tres pasos cortos para contarme qué necesitas y luego eliges el horario. El presupuesto es opcional.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link href={book} className="btn-primary" data-event="meeting_started" data-event-id={`service-end-${s.slug}`}>Agenda una reunión <span aria-hidden>→</span></Link>
            <Link href="/servicios#preguntas" className="btn-ghost">Preguntas frecuentes</Link>
          </div>
          <p className="eyebrow mt-24">Otros servicios</p>
          <div className="mt-8 grid gap-px bg-paper/10 md:grid-cols-2">
            {others.map((o) => <ServiceCard key={o.slug} s={o} n={`0${services.indexOf(o) + 1}`} />)}
          </div>
        </div>
      </section>
    </>
  );
}
