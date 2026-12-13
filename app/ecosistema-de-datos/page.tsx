import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { ecosystemPage, platforms, responsibleUse, responsibleUseNote } from "@/content/ecosystem";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { EcosystemDemo } from "@/components/EcosystemDemo";
import { XRay } from "@/components/XRay";
import { JsonLd } from "@/components/JsonLd";
import { graph, personId, projectEntityId } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { getProject } from "@/content/projects";

export const metadata = pageMeta({
  title: "Ecosistema de datos: BaseDeDatosChile, Avizora y Findatos",
  description: "Infraestructura propia de datos, inteligencia comercial y tecnología de Nelson González Rodríguez: BaseDeDatosChile, Avizora y Findatos al servicio del crecimiento empresarial.",
  path: "/ecosistema-de-datos",
});

export default function Ecosistema() {
  const url = `${site.url}/ecosistema-de-datos`;
  return (
    <>
      <JsonLd
        data={graph({
          "@type": "WebPage", "@id": `${url}#page`, url, name: "Ecosistema de datos", inLanguage: "es-CL",
          about: platforms.map((p) => ({ "@id": projectEntityId(p.slug) })), author: { "@id": personId }, isPartOf: { "@id": `${site.url}/#website` },
        })}
      />
      <PageHero crumbs={[{ name: "Ecosistema de datos", path: "/ecosistema-de-datos" }]} kicker="Ecosistema de datos" title={ecosystemPage.title} intro={ecosystemPage.intro} />

      <section className="pb-24 md:pb-32">
        <XRay id="ECO-001" className="container-x space-y-px">
          {platforms.map((p, n) => {
            const project = getProject(p.slug);
            const facts = project?.publishedFacts ?? [];
            return (
              <article key={p.slug} className="grid grid-cols-1 gap-px bg-paper/10 lg:grid-cols-12">
                <div className="min-w-0 bg-ink p-7 md:p-10 lg:col-span-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">0{n + 1} · {p.role}</p>
                  <h2 className="mt-3 font-display text-4xl">{p.name}</h2>
                  <p className="mt-4 leading-relaxed text-paper/75">{p.what}</p>
                  {facts.length > 0 && (
                    <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
                      {facts.map((f) => (
                        <div key={f.label}><dt className="sr-only">{f.label}</dt><dd><span className="block font-display text-3xl text-lime">{f.value}</span><span className="mt-1 block max-w-[14rem] text-sm text-mute">{f.label}</span></dd></div>
                      ))}
                    </dl>
                  )}
                  <ul className="mt-8 flex flex-wrap gap-2">
                    {p.uses.map((u) => <li key={u} className="border hairline px-2.5 py-1 font-mono text-[11px] text-paper/70">{u}</li>)}
                  </ul>
                  <p className="mt-8 flex flex-wrap gap-4 font-mono text-xs">
                    <Link href={`/proyectos/${p.slug}`} className="text-lime underline-offset-4 hover:underline">Ver el caso →</Link>
                    {project && <a href={project.url} target="_blank" rel="noopener" className="text-mute underline-offset-4 hover:text-paper hover:underline">{project.domain} ↗</a>}
                  </p>
                </div>
                {project?.screenshot && (
                  <div className="bg-ink lg:col-span-7">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={project.screenshot} alt={`Captura real de ${project.domain}`} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover object-top" />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </XRay>
      </section>

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead kicker="Cómo se aplica" title="Del dato a la venta, en siete pasos." intro="El mismo método, adaptado a cada industria. Elige una para ver cómo se vería." />
          <div className="mt-16"><EcosystemDemo /></div>
        </div>
      </section>

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">Uso responsable</p>
            <h2 className="mt-4 font-display text-4xl leading-tight">Datos con criterio.</h2>
          </div>
          <div className="md:col-span-7">
            <ul className="space-y-px">
              {responsibleUse.map((r) => <li key={r} className="border-b hairline py-4 text-lg text-paper/85">{r}</li>)}
            </ul>
            <p className="mt-6 font-mono text-[11px] text-mute">{responsibleUseNote}</p>
          </div>
        </div>
      </section>

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-4xl leading-tight md:text-5xl">¿Lo aplicamos a tu empresa?</p>
            <p className="mt-4 max-w-xl text-mute">En la primera reunión vemos tu mercado y qué parte del ecosistema te sirve.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/agendar-reunion" className="btn-primary" data-event="meeting_started" data-event-id="ecosystem-cta">Agenda una reunión conmigo <span aria-hidden>→</span></Link>
            <Link href="/servicios" className="btn-ghost">Ver servicios</Link>
          </div>
        </div>
      </section>
    </>
  );
}
