import Link from "next/link";
import { site, primaryCta, freeTools, growthShowcase } from "@/content/site";
import { EXPERIMENTS, ACTIVE_EXPERIMENT } from "@/content/measurement";
import { metrics, headlineMetricIds } from "@/content/metrics";
import { services } from "@/content/services";
import { flagship, complementary } from "@/content/projects";
import { chapters } from "@/content/timeline";
import { tools } from "@/content/skills";
import { HeroAB } from "@/components/HeroAB";
import { HeroPortrait } from "@/components/HeroPortrait";
import { StageScene } from "@/components/StageScene";
import { Magnetic } from "@/components/Magnetic";
import { Marquee } from "@/components/Marquee";
import { BrandLogo } from "@/components/BrandLogo";
import { Manifesto } from "@/components/Manifesto";
import { MetricsGrid } from "@/components/MetricsGrid";
import { FlagshipCard } from "@/components/FlagshipCard";
import { SectionHead } from "@/components/SectionHead";
import { SubscribeForm } from "@/components/automation/SubscribeForm";
import { Reveal } from "@/components/Reveal";
import { AIImpact } from "@/components/AIImpact";
import { Pillars } from "@/components/Pillars";
import { XRay } from "@/components/XRay";
import { JsonLd } from "@/components/JsonLd";
import { graph, personId } from "@/lib/schema";

const flagshipLabels: Record<string, string> = {
  avizora: "Escaparate tecnológico · Innovación",
  sinadicciones: "Growth Marketing · Impacto social",
  basededatoschile: "Ecommerce · Resultados comerciales",
};

const activeExp = EXPERIMENTS.find((e) => e.id === ACTIVE_EXPERIMENT)!;
const archivedExp = EXPERIMENTS.filter((e) => e.status === "archivado");

export default function Home() {
  const headline = headlineMetricIds.map((id) => metrics.find((m) => m.id === id)!);
  const logos = tools.filter((t) => t.icon);

  return (
    <>
      <JsonLd
        data={graph({
          "@type": "ProfilePage",
          "@id": `${site.url}/#profilepage`,
          url: site.url,
          name: site.title,
          inLanguage: "es-CL",
          mainEntity: { "@id": personId },
          dateModified: "2026-12-13",
        })}
      />

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative min-h-[100svh] overflow-hidden pt-36 md:pt-40" aria-labelledby="hero-name">
        <div className="grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_30%_30%,black,transparent_70%)]" aria-hidden />
        <div className="container-x relative grid gap-12 pb-20 lg:grid-cols-12">
          <XRay id="HERO-001" className="lg:col-span-7">
            <p className="eyebrow">{site.eyebrow}</p>
            <h1 id="hero-name" className="mt-5 font-mono text-sm uppercase tracking-[0.3em] text-paper/90 md:text-base">
              {site.person}
              <span className="mt-2 block text-[11px] tracking-[0.22em] text-mute md:text-xs"><span className="sr-only"> · </span>{site.shortRole}</span>
            </h1>
            <div className="mt-10">
              <HeroAB />
            </div>
            <Reveal delay={0.5}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/80 md:mt-10 md:text-xl">
                15 años conectando marketing, creatividad, datos e inteligencia artificial. Estrategia, tecnología e infraestructura propia de datos para resolver los desafíos de tu empresa.
              </p>
            </Reveal>
            <Reveal delay={0.65}>
              <div className="mt-8 flex flex-wrap items-start gap-3 md:mt-10">
                <Magnetic>
                  <Link href={primaryCta.href} className="btn-primary" data-event="meeting_started" data-event-id="hero">
                    {primaryCta.long} <span aria-hidden>→</span>
                  </Link>
                </Magnetic>
                <Link href="/diagnostico-ia" className="btn-ghost flex-col !items-start !gap-1" data-event="hero_ai_click">
                  <span>Descubre con IA cómo puedo ayudarte</span>
                  <span className="font-mono text-[10px] normal-case tracking-normal text-mute">Diagnóstico gratis de tu negocio</span>
                </Link>
              </div>
              <Link href="/proyectos" className="link-u mt-4 inline-block py-2 font-mono text-xs uppercase tracking-[0.16em] text-mute hover:text-lime">Explora mis proyectos y casos →</Link>
            </Reveal>
          </XRay>
          <Reveal delay={0.3} className="lg:col-span-5 lg:pt-10">
            <HeroPortrait />
          </Reveal>
        </div>
      </section>

      {/* ── LOGOS ─────────────────────────────────────── */}
      <section aria-label="Plataformas con las que trabajo" className="border-y hairline py-10">
        <XRay id="LOGOS-001">
        <Marquee label="Plataformas y tecnologías" speed={50}>
          {logos.map((t) => (
            <span key={t.name} className="flex items-center gap-3 text-paper/55 transition-colors hover:text-paper">
              <BrandLogo icon={t.icon} name={t.name} size={22} />
              <span className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.14em]">{t.name}</span>
            </span>
          ))}
        </Marquee>
        </XRay>
      </section>

      {/* ── MANIFIESTO ─────────────────────────────────── */}
      <section className="py-32 md:py-48" aria-labelledby="manifiesto">
        <XRay id="MANIFIESTO-001" className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <p id="manifiesto" className="eyebrow flex items-center gap-3"><span className="text-lime">00</span><span className="h-px w-8 bg-mute/40" />Manifiesto</p>
            <p className="mt-6 font-mono text-xs leading-relaxed text-mute">Esta página no es un folleto.<br />Es una demostración de cómo trabajo.</p>
          </div>
          <div className="md:col-span-9">
            <Manifesto />
          </div>
        </XRay>
      </section>

      {/* ── PILARES ─────────────────────────────────── */}
      <section className="border-t hairline py-24 md:py-32" aria-labelledby="pilares">
        <div className="container-x">
          <SectionHead n="01" kicker="Cuatro pilares" title="Estrategia. Creatividad. Tecnología. Datos." intro="No son servicios separados: son capacidades que se alimentan entre sí. Pasa el cursor (o el foco) por cada una para ver cómo se conecta con las demás." />
          <XRay id="PILLARS-001" className="mt-16">
            <Pillars />
          </XRay>
          <Reveal>
            <p id="pilares" className="mt-20 max-w-5xl font-display text-[clamp(2rem,4.6vw,4.2rem)] font-medium leading-[0.98] tracking-[-0.03em]">
              Cuatro capacidades. <span className="text-lime">Una sola visión:</span> hacer crecer tu negocio.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── HERRAMIENTAS GRATIS ───────────────────────── */}
      <section className="border-t hairline py-20 md:py-28" aria-labelledby="herramientas">
        <div className="container-x">
          <p className="eyebrow">Herramientas gratis</p>
          <h2 id="herramientas" className="mt-3 max-w-3xl font-display text-[clamp(1.9rem,4vw,3.2rem)] leading-tight">¿Aún no quieres agendar? Empieza por un diagnóstico.</h2>
          <ul className="mt-12 grid gap-px bg-paper/10 md:grid-cols-2">
            {freeTools.map((t, n) => (
              <li key={t.href}>
                <Link href={t.href} className="group flex h-full flex-col bg-ink p-7 transition-colors hover:bg-coal md:p-10" data-event="tool_click" data-event-id={`home-${t.href.slice(1)}`}>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">0{n + 1} · Gratis · sin registro</span>
                  <span className="mt-4 font-display text-2xl leading-tight md:text-3xl">{t.label}</span>
                  <span className="mt-3 max-w-md text-mute">{t.hint}</span>
                  <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-paper group-hover:text-lime">{t.cta} <span aria-hidden>→</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href={growthShowcase.href} className="group mt-px flex flex-col gap-3 border hairline p-7 transition-colors hover:border-lime/50 md:flex-row md:items-center md:justify-between md:p-10" data-event="tool_click" data-event-id="home-activos-growth">
            <span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Vitrina</span>
              <span className="mt-2 block font-display text-2xl leading-tight">{growthShowcase.label}</span>
              <span className="mt-2 block max-w-2xl text-mute">{growthShowcase.hint}</span>
            </span>
            <span className="shrink-0 font-mono text-xs uppercase tracking-[0.16em] text-paper group-hover:text-lime">{growthShowcase.cta} →</span>
          </Link>
        </div>
      </section>

      {/* ── EN ESCENA ─────────────────────────────────── */}
      <StageScene />

      {/* ── RESULTADOS ─────────────────────────────────── */}
      <section className="py-24 md:py-32" aria-labelledby="resultados">
        <div className="container-x">
          <SectionHead n="02" kicker="Resultados" title="Números con nombre, fecha y fuente." intro="Resultados de mis propios proyectos. Abre cada ficha para ver el período y la fuente." />
          <XRay id="METRICS-001" className="mt-16">
            <MetricsGrid items={headline} />
          </XRay>
          <Reveal>
            <Link href="/sobre-mi#metricas" className="link-u mt-8 inline-block font-mono text-xs uppercase tracking-[0.16em] text-mute hover:text-lime">Ver las {metrics.length} métricas con evidencia →</Link>
          </Reveal>
        </div>
      </section>

      {/* ── PROYECTOS ─────────────────────────────────── */}
      <section id="proyectos" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="proyectos-h">
        <div className="container-x">
          <SectionHead n="03" kicker="De la idea al negocio" title="No solo campañas. Negocios." intro="Detectar una necesidad, construir el producto, desarrollar el mercado y generar ingresos. Lo que construí para mis propios negocios es la evidencia de lo que puedo construir para el tuyo." />
          <XRay id="PROJECTS-001" className="mt-16">
            {flagship.map((p, i) => (
              <FlagshipCard key={p.slug} p={p} index={i} label={flagshipLabels[p.slug]} />
            ))}
          </XRay>
          <ul className="grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-3">
            {complementary.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 0.06} className="min-w-0 border-b border-r hairline">
                <Link href={`/proyectos/${p.slug}`} className="group flex h-full flex-col p-7 transition-colors hover:bg-coal md:p-9">
                  <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
                    <span>{p.category}</span>
                    <span className={p.status === "activo" ? "text-lime" : ""}>{p.status}</span>
                  </div>
                  <h3 className="mt-10 font-display text-3xl font-medium transition-colors [overflow-wrap:anywhere] group-hover:text-lime">{p.name}</h3>
                  <p className="mt-1 font-mono text-xs text-mute">{p.domain}</p>
                  <p className="mt-6 text-sm leading-relaxed text-paper/70">{p.headline}</p>
                  <span className="mt-auto pt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-mute group-hover:text-lime">Ver proyecto →</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ── IA ───────────────────────────────────────── */}
      <section className="py-24 md:py-32" aria-labelledby="ia">
        <div className="container-x">
          <SectionHead n="04" kicker="El impacto empresarial de la IA" title="De USD 10.000 a USD 500." intro="Antes, muchas de mis ideas dependían de los recursos disponibles. Hoy puedo convertirlas en productos, probarlas y evolucionarlas con mucha mayor autonomía." />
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

      {/* ── TRAYECTORIA ─────────────────────────────── */}
      <section className="py-24 md:py-32" aria-labelledby="trayectoria">
        <div className="container-x">
          <SectionHead n="05" kicker="Evolución profesional" title="Ocho capítulos. Una constante: crear." />
          <XRay id="TIMELINE-001" className="mt-16">
          <ol className="grid border-l border-t hairline sm:grid-cols-2 lg:grid-cols-4">
            {chapters.map((c, i) => (
              <Reveal as="li" key={c.n} delay={(i % 4) * 0.06} className="border-b border-r hairline">
                <Link href={`/trayectoria#capitulo-${c.n}`} className="group flex h-full min-h-60 flex-col p-7 transition-colors hover:bg-coal">
                  <span className="font-mono text-xs text-lime">Capítulo {c.n}</span>
                  <h3 className="mt-6 font-display text-2xl leading-tight">{c.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-mute">{c.summary}</p>
                </Link>
              </Reveal>
            ))}
          </ol>
          </XRay>
        </div>
      </section>

      {/* ── LIDERAZGO ─────────────────────────────── */}
      <section className="py-24 md:py-32" aria-labelledby="liderazgo">
        <XRay id="LEAD-001" className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow"><span className="text-lime">06</span> · Liderazgo</p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-medium leading-[0.95]">Liderar personas, no solamente proyectos.</h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-mute">Conocer los propósitos y motivaciones de cada profesional, desarrollar sus capacidades y conectarlas con los objetivos del negocio.</p>
            <Link href="/liderazgo" className="btn-ghost mt-10">Cómo trabajo los primeros 90 días →</Link>
          </div>
          <ul className="md:col-span-6 md:pt-4">
            {["Empatía", "Propósito", "Asertividad", "Claridad", "Humildad", "Responsabilidad", "Resultados"].map((v, i) => (
              <Reveal as="li" key={v} delay={i * 0.05} className="flex items-baseline justify-between border-b hairline py-4">
                <span className="font-display text-3xl md:text-4xl">{v}</span>
                <span className="font-mono text-xs text-mute">0{i + 1}</span>
              </Reveal>
            ))}
          </ul>
        </XRay>
      </section>

      {/* ── EXPERIMENTO ACTIVO ─────────────────────── */}
      <section id={activeExp.id.toLowerCase()} className="scroll-mt-24 border-y hairline bg-coal py-20" aria-labelledby="exp-h">
        <XRay id="EXP-002-INFO" className="container-x grid gap-10 md:grid-cols-12" align="right">
          <div className="md:col-span-4">
            <p className="eyebrow text-lime">Test A/B activo · {activeExp.id}</p>
            <h2 id="exp-h" className="mt-4 font-display text-4xl">Sí, este sitio te está testeando.</h2>
            <p className="mt-4 text-sm leading-relaxed text-mute">Es la misma experimentación que aplicaría en tu empresa: hipótesis escrita antes, una métrica principal y ningún ganador sin evidencia.</p>
          </div>
          <dl className="grid gap-6 font-mono text-sm md:col-span-8 md:grid-cols-2">
            <div><dt className="text-xs uppercase tracking-[0.16em] text-mute">Variante A</dt><dd className="mt-2 text-paper/90">{activeExp.variants.A}</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.16em] text-mute">Variante B</dt><dd className="mt-2 text-paper/90">{activeExp.variants.B}</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.16em] text-mute">Hipótesis</dt><dd className="mt-2 text-paper/90">{activeExp.hypothesis}</dd></div>
            <div><dt className="text-xs uppercase tracking-[0.16em] text-mute">Métricas</dt><dd className="mt-2 text-paper/90">Primaria: {activeExp.primary.label.toLowerCase()}. Secundarias: {activeExp.secondary.map((x) => x.label.toLowerCase()).join(", ")}.</dd></div>
            <div className="md:col-span-2 border-t hairline pt-6"><dt className="text-xs uppercase tracking-[0.16em] text-mute">Estado</dt><dd className="mt-2 text-paper/90">Asignación aleatoria persistente activa; el resto de la portada es igual en ambas variantes. La medición (solo con tu consentimiento) publica los resultados en vivo, con su prueba estadística, en <Link className="text-lime underline" href={`/lab/resultados#${activeExp.id.toLowerCase()}`}>Resultados</Link>. No se declara un ganador antes de tiempo. Ver cada variante sin contaminar la muestra: <Link className="text-lime underline" href="/?variante=A">A</Link> · <Link className="text-lime underline" href="/?variante=B">B</Link>.</dd></div>
            {archivedExp.map((e) => (
              <div key={e.id} className="md:col-span-2 text-xs text-mute">Archivado: {e.id} · {e.name} ({e.stage.toLowerCase()}). Sus resultados se conservan por separado en <Link className="underline hover:text-lime" href={`/lab/resultados#${e.id.toLowerCase()}`}>Resultados</Link>.</div>
            ))}
          </dl>
        </XRay>
      </section>

      {/* ── SUSCRIPCIÓN ────────────────────────── */}
      <section id="suscribirse" className="scroll-mt-24 py-24 md:py-32" aria-labelledby="sub-h">
        <div className="container-x"><XRay entry={{ id: "SUB-HOME", name: "Suscripción en la portada", objective: "Dar un siguiente paso liviano a quien todavía no está listo para una reunión.", strategy: "La experiencia de la automatización es el contenido: tres correos que explican su propia lógica.", tech: ["Route Handler (Next.js)", "Neon Postgres", "Resend", "Doble opt-in"], skills: ["Email marketing", "Lifecycle marketing", "CRO"], hypothesis: "Un compromiso menor captura interés que hoy se pierde al salir del sitio.", kpi: "Suscripciones confirmadas por visita", events: ["subscribe_submit", "subscribe_success"], funnel: "Conversión", status: "Parcial" }} className="grid gap-px bg-paper/10 lg:grid-cols-12">
          <div className="bg-ink p-8 md:p-12 lg:col-span-5">
            <p className="eyebrow"><span className="text-lime">Experimento en vivo</span> · Automatización</p>
            <h2 id="sub-h" className="mt-6 font-display text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[0.95]">¿Todavía no es momento de conversar? <span className="text-lime">Entra al experimento.</span></h2>
            <p className="mt-6 text-lg leading-relaxed text-mute">Tres correos según lo que te interesa. Cada uno te muestra por qué te llegó, qué lo activó y con qué tecnología se envió. Sin spam y con baja en un clic.</p>
            <Link href="/lab/automatizacion" className="mt-8 inline-block font-mono text-xs uppercase tracking-[0.16em] text-mute transition-colors hover:text-lime">O mira el flujo completo en 7 segundos →</Link>
          </div>
          <div className="bg-ink p-8 md:p-12 lg:col-span-7">
            <SubscribeForm source="home" />
          </div>
        </XRay></div>
      </section>

      {/* ── MATCH ─────────────────────────────── */}
      <section className="relative overflow-hidden py-32 md:py-48" aria-labelledby="match">
        <XRay id="CTA-001" className="container-x">
          <p className="eyebrow"><span className="text-lime">07</span> · ¿Hacemos match?</p>
          <h2 id="match" className="mt-8 max-w-6xl font-display text-[clamp(2.8rem,8vw,8.5rem)] font-medium leading-[0.9]">
            Si tu empresa piensa diferente, <span className="text-lime">probablemente hacemos match.</span>
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <div className="space-y-5 text-lg leading-relaxed text-mute md:col-span-7">
              <p>Me gusta trabajar con empresas que valoran la creatividad, la curiosidad, la tecnología y la valentía de hacer las cosas de manera diferente.</p>
              <p>No importa si necesitas una estrategia, transformar tu departamento de marketing o construir una solución que todavía no existe. Primero quiero comprender tu negocio. Después, encontrar juntos la mejor forma de resolver tus desafíos.</p>
              <p className="text-paper/85">Y si hace falta construir algo nuevo, también puedo hacerlo.</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2 font-mono text-xs uppercase tracking-[0.14em]">
                {services.map((s) => <li key={s.slug}><Link href={`/servicios/${s.slug}`} className="text-mute hover:text-lime">{s.alias ?? s.name} →</Link></li>)}
              </ul>
            </div>
            <div className="flex items-end md:col-span-5 md:justify-end">
              <Magnetic strength={0.4}>
                <Link href={primaryCta.href} className="btn-primary px-8 py-6 text-lg" data-event="meeting_started" data-event-id="match">{primaryCta.long} <span aria-hidden>→</span></Link>
              </Magnetic>
            </div>
          </div>
        </XRay>
      </section>
    </>
  );
}
