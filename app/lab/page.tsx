import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { JsonLd } from "@/components/JsonLd";
import { XRay } from "@/components/XRay";
import { Reveal } from "@/components/Reveal";
import { AIImpact } from "@/components/AIImpact";
import { EcosystemMap, StatusBadge } from "@/components/lab/EcosystemMap";
import { labModules } from "@/content/lab";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { personId } from "@/lib/schema";

export const metadata = pageMeta({
  title: "Laboratorio de marketing",
  description: "Laboratorio de Nelson González Rodríguez: mapa interactivo del ecosistema de marketing, A/B testing, SEO, GEO, lead scoring y sales intelligence.",
  path: "/lab",
});

export default function Lab() {
  const url = `${site.url}/lab`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", "@id": url, url, name: "Laboratorio de marketing", inLanguage: "es-CL", author: { "@id": personId }, about: ["Growth Marketing", "Funnel de conversión", "Sales Intelligence", "Lead Scoring", "SEO", "GEO", "Marketing automation"] }} />
      <PageHero
        crumbs={[{ name: "Laboratorio", path: "/lab" }]}
        kicker="Laboratorio de marketing"
        title="El marketing como sistema."
        intro="Adquisición, captación, automatización y conversión no son departamentos: son piezas de una misma máquina. Aquí puedes tocarlas. Cada módulo dice si es real, está en prueba, es una demostración o algo planificado."
      />

      <section id="ecosistema" className="scroll-mt-24 border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead n="01" kicker="Mapa del ecosistema" title="De la visita al ingreso." intro="Selecciona una pieza para ver qué hace, a qué alimenta, en qué proyectos la aplicó Nelson y cómo funciona en este mismo sitio." />
          <XRay entry={{ id: "LAB-ECO", name: "Mapa del ecosistema", objective: "Mostrar el marketing como un sistema conectado, no como canales sueltos.", strategy: "Mapa explorable: cada nodo enlaza a la prueba (proyecto) y declara su estado en este sitio.", tech: ["React", "SVG medido en vivo (ResizeObserver)", "Motion"], skills: ["Growth Marketing", "Pensamiento sistémico", "Arquitectura de información"], kpi: "Nodos explorados por sesión", events: ["lab_ecosystem_node"], funnel: "Consideración", status: "Implementado" }} className="mt-16">
            <EcosystemMap />
          </XRay>
        </div>
      </section>

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead n="02" kicker="Módulos" title="Lo que puedes probar hoy." intro="Real: funciona hoy en este sitio o en un proyecto publicado. En prueba: construido e integrado, pendiente de validarse con envíos reales. Demo: interactiva, con datos ficticios. Planificado: llega en una fase siguiente." />
          <ul className="mt-16 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-3">
            {labModules.map((m, i) => (
              <Reveal as="li" key={m.id} delay={(i % 3) * 0.05} className="bg-ink">
                {m.href ? (
                  <Link href={m.href} className="group flex h-full flex-col p-7 transition-colors hover:bg-coal">
                    <Card m={m} />
                    <span className="mt-auto pt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-mute group-hover:text-lime">{m.cta} →</span>
                  </Link>
                ) : (
                  <div className="flex h-full flex-col p-7 opacity-70">
                    <Card m={m} />
                    <span className="mt-auto pt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">{m.phase}</span>
                  </div>
                )}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section id="impacto-ia" className="scroll-mt-24 border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead n="03" kicker="El impacto empresarial de la IA" title="De USD 10.000 a USD 500." intro="Antes, muchas de mis ideas dependían de los recursos disponibles. Hoy puedo convertirlas en productos, probarlas y evolucionarlas con mucha mayor autonomía." />
          <XRay id="AI-001" className="mt-16">
            <Reveal>
              <AIImpact />
            </Reveal>
          </XRay>
          <p className="mt-6 max-w-3xl font-mono text-[11px] leading-relaxed text-mute">
            Comparación ilustrativa entre proyectos diferentes, con cifras aproximadas reportadas por Nelson. No es un experimento controlado. La IA reduce costos de desarrollo, pero el contenido y las decisiones siguen pasando por validación humana.
          </p>
        </div>
      </section>

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow"><span className="text-lime">Módulo destacado</span> · Inspirado en Avizora</p>
            <h2 className="mt-6 max-w-4xl font-display text-[clamp(2.4rem,6vw,5.6rem)] font-medium leading-[0.92]">De una señal a una oportunidad.</h2>
            <p className="mt-6 max-w-xl text-lg text-mute">Elige una industria y mira cómo un acontecimiento público se convierte en una hipótesis comercial, una prioridad y un primer mensaje.</p>
          </div>
          <Link href="/lab/inteligencia-comercial" className="btn-primary shrink-0">Probar el módulo →</Link>
        </div>
      </section>
    </>
  );
}

function Card({ m }: { m: (typeof labModules)[number] }) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <StatusBadge s={m.status} />
      </div>
      <h3 className="mt-8 font-display text-2xl leading-tight transition-colors group-hover:text-lime">{m.label}</h3>
      <p className="mt-3 text-sm leading-relaxed text-paper/70">{m.what}</p>
    </>
  );
}
