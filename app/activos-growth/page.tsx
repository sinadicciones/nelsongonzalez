import Link from "next/link";
import { site } from "@/content/site";
import { growthAssets, growthGoals, growthPage } from "@/content/growth-assets";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WordReveal } from "@/components/WordReveal";
import { Reveal } from "@/components/Reveal";
import { XRay } from "@/components/XRay";
import { JsonLd } from "@/components/JsonLd";
import { AssetStack } from "@/components/growth/AssetStack";
import { GrowthDeck } from "@/components/growth/GrowthDeck";
import { GrowthShowcase } from "@/components/growth/GrowthShowcase";
import { graph, personId, projectEntityId } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Activos digitales de growth: herramientas y experiencias",
  description: "19 herramientas gratuitas, scans, experiencias y estudios propios que construí para captar y enganchar clientes. Qué dolor resuelve cada uno y por qué funciona.",
  path: growthPage.path,
});

const projectsCount = new Set(growthAssets.filter((a) => a.caseHref || a.project !== "Este sitio").map((a) => a.project)).size;

const formula = [
  { t: "Experimentación", d: "Cada activo es una hipótesis con un evento medido. Lo que no mueve la métrica, se cambia." },
  { t: "Herramientas gratuitas", d: "Resuelven algo real en segundos y atraen a quien tiene justo ese problema." },
  { t: "Información propia", d: "Estudios y datos que nadie más tiene: enlaces, prensa y citas de la IA." },
  { t: "Engagement", d: "Experiencias, personajes y programas que se recuerdan, se comparten y vuelven." },
];

export default function ActivosGrowth() {
  const url = `${site.url}${growthPage.path}`;
  return (
    <>
      <JsonLd data={graph(
        { "@type": "CollectionPage", "@id": `${url}#page`, url, name: growthPage.title, headline: growthPage.h1, description: growthPage.intro, inLanguage: "es-CL", author: { "@id": personId }, isPartOf: { "@id": `${site.url}/#website` }, about: ["Growth marketing", "Lead magnets", "Herramientas gratuitas", "Marketing de experiencias", "Contenido basado en datos"], mainEntity: { "@id": `${url}#lista` } },
        { "@type": "ItemList", "@id": `${url}#lista`, name: "Activos digitales de growth", numberOfItems: growthAssets.length, itemListElement: growthAssets.map((a, n) => ({
          "@type": "ListItem", position: n + 1,
          item: { "@type": "WebApplication", name: a.name, url: a.url, applicationCategory: a.format, operatingSystem: "Web", description: `${a.mechanic} ${a.why}`, creator: { "@id": personId }, ...(a.caseHref ? { publisher: { "@id": projectEntityId(a.caseHref.split("/").pop()!) } } : {}) },
        })) },
      )} />

      {/* ── HERO ───────────────────────────── */}
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
        <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
        <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Breadcrumbs items={[{ name: growthPage.title, path: growthPage.path }]} />
            <p className="eyebrow mt-10"><span className="text-lime">Activos digitales de growth</span> · {growthAssets.length} activos · {projectsCount} proyectos</p>
            <WordReveal as="h1" text={growthPage.h1} className="mt-6 block font-display text-[clamp(2.4rem,5.4vw,5.2rem)] font-medium leading-[0.95]" />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-mute md:text-xl">{growthPage.intro}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="#activos" className="btn-primary">Ver los {growthAssets.length} activos ↓</a>
                <a href="#como-se-disena" className="btn-ghost">Cómo se diseña uno</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.15}><AssetStack /></Reveal>
        </div>
      </section>

      {/* ── LA FÓRMULA ─────────────────────── */}
      <section className="border-t hairline py-20 md:py-28" aria-labelledby="formula">
        <div className="container-x">
          <p className="eyebrow">La fórmula</p>
          <h2 id="formula" className="mt-3 max-w-4xl font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-tight">Crecer no es solo comprar anuncios. Es dar algo que valga la visita.</h2>
          <div className="mt-14 grid items-stretch gap-px bg-paper/10 lg:grid-cols-[1fr_1fr_1fr_1fr_auto]">
            {formula.map((f, n) => (
              <Reveal key={f.t} delay={n * 0.08} className="relative bg-ink p-7">
                <span className="font-mono text-xs text-lime">0{n + 1}</span>
                <h3 className="mt-6 font-display text-2xl">{f.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/70">{f.d}</p>
                <span className="absolute right-4 top-7 font-mono text-lg text-paper/30" aria-hidden>{n < formula.length - 1 ? "+" : "="}</span>
              </Reveal>
            ))}
            <Reveal delay={0.35} className="flex flex-col justify-center bg-lime p-7 text-ink lg:w-64">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]">Resultado</span>
              <p className="mt-4 font-display text-3xl leading-[1.05]">Captación + engagement</p>
              <p className="mt-3 text-sm">Visitas que se quedan, vuelven y piden el siguiente paso.</p>
            </Reveal>
          </div>
          <FlowLine />
        </div>
      </section>

      {/* ── PRESENTACIÓN ───────────────────── */}
      <section id="como-se-disena" className="scroll-mt-24 border-t hairline py-20 md:py-28" aria-labelledby="h-disena">
        <div className="container-x">
          <p className="eyebrow">Presentación · 6 principios</p>
          <h2 id="h-disena" className="mt-3 max-w-3xl font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-tight">Cómo se diseña un activo que capta.</h2>
          <p className="mt-4 max-w-2xl text-mute">Avanza sola. Pasa el mouse para pausarla o elige un principio.</p>
          <XRay id="GROWTH-001" className="mt-14"><GrowthDeck /></XRay>
        </div>
      </section>

      {/* ── VITRINA ────────────────────────── */}
      <section id="activos" className="scroll-mt-20 border-t hairline pt-16 pb-24 md:pb-32" aria-labelledby="h-activos">
        <div className="container-x">
          <p className="eyebrow">Vitrina por objetivo</p>
          <h2 id="h-activos" className="mt-3 max-w-4xl font-display text-[clamp(1.9rem,4vw,3.4rem)] leading-tight">{growthAssets.length} activos, {growthGoals.length} objetivos. Cada uno parte de un dolor.</h2>
          <p className="mt-4 mb-10 max-w-2xl text-mute">{growthPage.note}</p>
          <GrowthShowcase />
        </div>
      </section>

      {/* ── CTA ────────────────────────────── */}
      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <p className="eyebrow"><span className="text-lime">Tu turno</span></p>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,5.4vw,5rem)] font-medium leading-[0.95]">¿Qué herramienta necesita tu negocio para captar?</h2>
            <p className="mt-6 max-w-xl text-lg text-mute">Partimos por el dolor de tu cliente, diseñamos el activo, lo construimos y lo medimos. Si quieres ver cómo funciona uno, prueba la auditoría de visibilidad en IA de este mismo sitio.</p>
          </div>
          <div className="flex flex-col gap-3">
            <Link href="/agendar-reunion?modalidad=proyecto" className="btn-primary justify-center" data-event="meeting_started" data-event-id="growth-cta">Diseñemos tu activo →</Link>
            <Link href="/auditoria-visibilidad-ia" className="btn-ghost justify-center" data-event="tool_click" data-event-id="growth-geo">Probar la auditoría gratis</Link>
            <Link href="/lab" className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-mute hover:text-lime">Ver el laboratorio →</Link>
          </div>
        </div>
      </section>
    </>
  );
}

/** Línea animada que recorre las cuatro piezas hacia el resultado. */
function FlowLine() {
  return (
    <svg viewBox="0 0 1000 24" preserveAspectRatio="none" className="mt-6 hidden h-6 w-full lg:block" aria-hidden>
      <line x1="0" y1="12" x2="1000" y2="12" stroke="rgba(245,245,245,.12)" strokeWidth="1" />
      <line x1="0" y1="12" x2="1000" y2="12" stroke="#c1ff38" strokeWidth="2" strokeDasharray="14 46" className="growth-dash" />
      <polygon points="990,6 1000,12 990,18" fill="#c1ff38" />
    </svg>
  );
}
