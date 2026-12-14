import Link from "next/link";
import { site, primaryCta, freeTools, growthShowcase } from "@/content/site";
import { EXPERIMENTS, ACTIVE_EXPERIMENT } from "@/content/measurement";
import { metrics, headlineMetricIds } from "@/content/metrics";
import { services } from "@/content/services";
import { flagship, complementary, projects } from "@/content/projects";
import { chapters } from "@/content/timeline";
import { tools } from "@/content/skills";
import { homeHero, engineCopy } from "@/content/home";
import { HeroAB } from "@/components/HeroAB";
import { HeroPortrait } from "@/components/HeroPortrait";
import { Magnetic } from "@/components/Magnetic";
import { Marquee } from "@/components/Marquee";
import { BrandLogo } from "@/components/BrandLogo";
import { MetricsGrid } from "@/components/MetricsGrid";
import { FlagshipCard } from "@/components/FlagshipCard";
import { SectionHead } from "@/components/SectionHead";
import { SubscribeForm } from "@/components/automation/SubscribeForm";
import { Reveal } from "@/components/Reveal";
import { EcosystemDemo } from "@/components/EcosystemDemo";
import { ChallengePicker } from "@/components/home/ChallengePicker";
import { GrowthEngine } from "@/components/home/GrowthEngine";
import { XRay } from "@/components/XRay";
import { JsonLd } from "@/components/JsonLd";
import { graph, personId } from "@/lib/schema";

/**
 * Portada comercial en 10 bloques:
 * 1 Hero · 2 ¿Qué necesitas resolver? · 3 Tres formas de trabajar · 4 Ecosistema / Growth Engine
 * 5 Resultados · 6 Proyectos propios · 7 Empieza gratis · 8 Trayectoria y tecnologías
 * 9 Laboratorio · 10 ¿Hacemos match?
 * El manifiesto, los pilares y la escena en video viven en /sobre-mi; el impacto de la IA, en /lab.
 */

const flagshipLabels: Record<string, string> = {
  avizora: "Inteligencia comercial · Plataforma propia",
  sinadicciones: "Growth Marketing · Impacto social",
  basededatoschile: "Ecommerce B2B · Plataforma propia",
};

const ownPlatforms = ["basededatoschile", "avizora", "findatos"].map((slug) => projects.find((p) => p.slug === slug)!);
const activeExp = EXPERIMENTS.find((e) => e.id === ACTIVE_EXPERIMENT)!;
const archivedExp = EXPERIMENTS.filter((e) => e.status === "archivado");
const VALUES = ["Empatía", "Propósito", "Asertividad", "Claridad", "Humildad", "Responsabilidad", "Resultados"];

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
          dateModified: "2026-12-14",
        })}
      />

      {/* ── 1 · HERO ─────────────────────────────────── */}
      <section className="relative overflow-hidden pt-32 md:pt-36" aria-labelledby="hero-name">
        <div className="grid-bg absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_30%_30%,black,transparent_70%)]" aria-hidden />
        <div className="container-x relative grid gap-12 pb-16 lg:grid-cols-12 md:pb-24">
          <XRay id="HERO-001" className="lg:col-span-7">
            <p className="eyebrow">{site.eyebrow}</p>
            <h1 id="hero-name" className="mt-5 font-mono text-sm uppercase tracking-[0.3em] text-paper/90 md:text-base">
              {site.person}
              <span className="mt-2 block text-[11px] tracking-[0.22em] text-mute md:text-xs"><span className="sr-only"> · </span>{site.shortRole}</span>
            </h1>
            <div className="mt-8">
              <HeroAB />
            </div>
            <Reveal delay={0.45}>
              <p className="mt-6 font-display text-2xl font-medium leading-tight text-paper">{homeHero.slogan}</p>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-paper/75 md:text-lg">{homeHero.description}</p>
            </Reveal>
            <Reveal delay={0.6}>
              <div className="mt-7 flex flex-wrap items-start gap-3">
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
              <div className="mt-10 border-t hairline pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">{homeHero.ecosystemLabel}</p>
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {ownPlatforms.map((p) => (
                    <li key={p.slug}>
                      <a href="#ecosistema" className="font-display text-lg text-paper/85 transition-colors hover:text-lime">{p.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </XRay>
          <Reveal delay={0.3} className="lg:col-span-5 lg:pt-10">
            <HeroPortrait />
          </Reveal>
        </div>
      </section>

      {/* ── 2 · ¿QUÉ NECESITAS RESOLVER? ─────────────── */}
      <section id="desafios" className="scroll-mt-24 border-t hairline py-16 md:py-32" aria-labelledby="desafios-h">
        <div className="container-x">
          <SectionHead n="01" kicker="Tu desafío primero" title="¿Qué necesitas resolver en tu empresa?" intro="Elige lo que más se parece a tu situación: te muestro cómo lo abordaría, con qué forma de trabajo y en qué proyecto propio ya lo hice." id="desafios-h" />
          <XRay id="CHALLENGE-001" className="mt-14">
            <ChallengePicker />
          </XRay>
        </div>
      </section>

      {/* ── 3 · TRES FORMAS DE TRABAJAR ─────────────── */}
      <section id="como-contratar" className="scroll-mt-24 border-t hairline py-16 md:py-32" aria-labelledby="modalidades-h">
        <div className="container-x">
          <SectionHead n="02" kicker="Cómo contratarme" title="Tres formas de trabajar juntos." intro="Consultoría de marketing digital con el alcance que tu empresa necesita. El presupuesto se conversa en la reunión, según el alcance." id="modalidades-h" />
          <XRay id="MODES-001" className="mt-14">
            <ul className="grid gap-px bg-paper/10 md:grid-cols-3">
              {services.map((s, n) => (
                <li key={s.slug} className="flex flex-col bg-ink p-7 md:p-9">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">0{n + 1} · {s.kicker}</p>
                  <h3 className="mt-4 font-display text-2xl leading-tight md:text-3xl">{s.name}</h3>
                  <p className="mt-4 text-paper/80">{s.headline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-mute">{s.summary}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-8">
                    <Link href={`/agendar-reunion?modalidad=${s.modality}`} className="btn-primary !px-4 !py-2.5 text-sm" data-event="meeting_started" data-event-id={`modalidad-${s.modality}`}>
                      Agendar <span aria-hidden>→</span>
                    </Link>
                    <Link href={`/servicios/${s.slug}`} className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute hover:text-lime">Qué incluye →</Link>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-mute">
              ¿No sabes cuál te sirve?{" "}
              <Link href="/agendar-reunion?modalidad=orientacion" className="text-paper underline decoration-paper/30 underline-offset-4 hover:text-lime" data-event="meeting_started" data-event-id="modalidad-orientacion">Cuéntame tu desafío y lo ordenamos juntos →</Link>
            </p>
          </XRay>
        </div>
      </section>

      {/* ── 4 · ECOSISTEMA · THE GROWTH ENGINE ──────── */}
      <section id="ecosistema" className="scroll-mt-24 border-t hairline py-16 md:py-32" aria-labelledby="ecosistema-h">
        <div className="container-x">
          <SectionHead n="03" kicker="Ecosistema propio · The Growth Engine" title={engineCopy.title} intro={engineCopy.intro} id="ecosistema-h" />
          <XRay id="ENGINE-001" className="mt-14">
            <GrowthEngine />
            <p className="mt-6 max-w-4xl font-mono text-[11px] leading-relaxed text-mute">{engineCopy.scope}</p>
          </XRay>
          <div className="mt-20">
            <h3 className="font-display text-2xl leading-tight md:text-3xl">Así se vería en tu industria.</h3>
            <p className="mt-3 max-w-2xl text-mute">El mismo método, del dato a la venta en siete pasos. Elige una industria.</p>
            <div className="mt-10"><EcosystemDemo /></div>
            <Link href="/ecosistema-de-datos" className="link-u mt-8 inline-block font-mono text-xs uppercase tracking-[0.16em] text-mute hover:text-lime">Conoce el ecosistema de datos en detalle →</Link>
          </div>
        </div>
      </section>

      {/* ── 5 · RESULTADOS ─────────────────────────────── */}
      <section className="border-t hairline py-16 md:py-32" aria-labelledby="resultados">
        <div className="container-x">
          <SectionHead n="04" kicker="Resultados documentados" title="Números con nombre, fecha y fuente." intro="Resultados de mis propios proyectos. Abre cada ficha para ver el período, la fuente y si la cifra está documentada o es reportada." id="resultados" />
          <XRay id="METRICS-001" className="mt-16">
            <MetricsGrid items={headline} />
          </XRay>
          <Reveal>
            <Link href="/sobre-mi#metricas" className="link-u mt-8 inline-block font-mono text-xs uppercase tracking-[0.16em] text-mute hover:text-lime">Ver las {metrics.length} métricas con evidencia →</Link>
          </Reveal>
        </div>
      </section>

      {/* ── 6 · PROYECTOS PROPIOS ─────────────────────── */}
      <section id="proyectos" className="scroll-mt-24 border-t hairline py-16 md:py-32" aria-labelledby="proyectos-h">
        <div className="container-x">
          <SectionHead n="05" kicker="Proyectos propios con resultados" title="No solo campañas. Negocios." intro="Detectar una necesidad, construir el producto, desarrollar el mercado y generar ingresos. Son mis propios negocios: la evidencia de lo que puedo construir para el tuyo." id="proyectos-h" />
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

      {/* ── 7 · EMPIEZA GRATIS ───────────────────────── */}
      <section id="herramientas" className="scroll-mt-24 border-t hairline py-16 md:py-32" aria-labelledby="herramientas-h">
        <div className="container-x">
          <SectionHead n="06" kicker="Empieza gratis" title="¿Aún no quieres agendar? Empieza por un diagnóstico." intro="Herramientas gratuitas y sin registro para entender dónde está tu empresa antes de conversar." id="herramientas-h" />
          <XRay id="FREE-001" className="mt-14">
            <ul className="grid gap-px bg-paper/10 md:grid-cols-2">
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
          </XRay>
        </div>
      </section>

      {/* ── 8 · TRAYECTORIA, LIDERAZGO Y TECNOLOGÍAS ──── */}
      <section className="border-t hairline py-16 md:py-32" aria-labelledby="trayectoria">
        <XRay id="CAREER-HOME" className="container-x">
          <SectionHead n="07" kicker="Trayectoria y liderazgo" title="15 años. Ocho capítulos. Una constante: crear." intro="De los primeros sitios web a la IA aplicada y la inteligencia comercial, liderando personas y no solamente proyectos." id="trayectoria" />
          <div className="mt-10 md:mt-14 grid gap-px bg-paper/10 lg:grid-cols-12">
            <ol className="grid gap-px bg-paper/10 sm:grid-cols-2 lg:col-span-8">
              {chapters.map((c) => (
                <li key={c.n} className="bg-ink">
                  <Link href={`/trayectoria#capitulo-${c.n}`} className="group flex h-full items-baseline gap-4 p-5 transition-colors hover:bg-coal">
                    <span className="font-mono text-xs text-lime">{String(c.n).padStart(2, "0")}</span>
                    <span className="font-display text-lg leading-snug group-hover:text-lime">{c.title}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <div className="flex flex-col bg-ink p-7 lg:col-span-4">
              <h3 className="font-display text-2xl leading-tight">Liderar personas, no solamente proyectos.</h3>
              <p className="mt-4 font-mono text-xs leading-relaxed text-mute">{VALUES.join(" · ")}</p>
              <div className="mt-auto flex flex-col gap-3 pt-8 font-mono text-[11px] uppercase tracking-[0.16em]">
                <Link href="/trayectoria" className="text-mute hover:text-lime">Ver la trayectoria →</Link>
                <Link href="/liderazgo" className="text-mute hover:text-lime">Cómo trabajo los primeros 90 días →</Link>
                <Link href="/skills" className="text-mute hover:text-lime">Tecnologías y habilidades →</Link>
              </div>
            </div>
          </div>
        </XRay>
        <div className="mt-px border-y hairline py-8" aria-label="Tecnologías con las que trabajo">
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
        </div>
      </section>

      {/* ── 9 · LABORATORIO ───────────────────────── */}
      <section id="laboratorio" className="scroll-mt-24 border-t hairline py-16 md:py-32" aria-labelledby="lab-h">
        <div className="container-x">
          <SectionHead n="08" kicker="Laboratorio de marketing" title="Este sitio es la demostración." intro="Lo que aplicaría en tu empresa, funcionando aquí: el Marketing X-Ray muestra la estrategia detrás de cada bloque, los experimentos A/B se publican con su estadística y la automatización se puede probar." id="lab-h" />
          <ul className="mt-10 md:mt-14 grid gap-px bg-paper/10 md:grid-cols-3">
            {[
              { t: "Marketing X-Ray", d: "Actívalo en el menú superior para ver el objetivo, la hipótesis y los eventos de cada bloque.", href: "/lab", cta: "Ver el laboratorio" },
              { t: "Experimentos A/B", d: "Hipótesis escrita antes, una métrica principal y resultados en vivo, sin declarar ganadores antes de tiempo.", href: "/lab/resultados", cta: "Ver resultados" },
              { t: "Automatización", d: "Tres correos que explican su propia lógica: qué los activó, por qué te llegan y cómo se miden.", href: "/lab/automatizacion", cta: "Ver el flujo" },
            ].map((m) => (
              <li key={m.t} className="bg-ink">
                <Link href={m.href} className="group flex h-full flex-col p-7 transition-colors hover:bg-coal md:p-9">
                  <h3 className="font-display text-2xl">{m.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-mute">{m.d}</p>
                  <span className="mt-auto pt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-mute group-hover:text-lime">{m.cta} →</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div id={activeExp.id.toLowerCase()} className="mt-px scroll-mt-24 border-y hairline bg-coal py-16">
          <XRay id="EXP-INFO" className="container-x grid gap-10 md:grid-cols-12" align="right">
            <div className="md:col-span-4">
              <p className="eyebrow text-lime">Test A/B activo · {activeExp.id}</p>
              <h3 className="mt-4 font-display text-4xl">Sí, este sitio te está testeando.</h3>
              <p className="mt-4 text-sm leading-relaxed text-mute">Es la misma experimentación que aplicaría en tu empresa: hipótesis escrita antes, una métrica principal y ningún ganador sin evidencia.</p>
            </div>
            <dl className="grid gap-6 font-mono text-sm md:col-span-8 md:grid-cols-2">
              <div><dt className="text-xs uppercase tracking-[0.16em] text-mute">Variante A</dt><dd className="mt-2 text-paper/90">{activeExp.variants.A}</dd></div>
              <div><dt className="text-xs uppercase tracking-[0.16em] text-mute">Variante B</dt><dd className="mt-2 text-paper/90">{activeExp.variants.B}</dd></div>
              <div><dt className="text-xs uppercase tracking-[0.16em] text-mute">Hipótesis</dt><dd className="mt-2 text-paper/90">{activeExp.hypothesis}</dd></div>
              <div><dt className="text-xs uppercase tracking-[0.16em] text-mute">Métricas</dt><dd className="mt-2 text-paper/90">Primaria: {activeExp.primary.label.toLowerCase()}. Secundarias: {activeExp.secondary.map((x) => x.label.toLowerCase()).join(", ")}.</dd></div>
              <div className="md:col-span-2 border-t hairline pt-6"><dt className="text-xs uppercase tracking-[0.16em] text-mute">Estado</dt><dd className="mt-2 text-paper/90">Asignación aleatoria persistente activa; solo cambia el titular y el resto de la portada es igual en ambas variantes. La medición (solo con tu consentimiento) publica los resultados en vivo, con su prueba estadística, en <Link className="text-lime underline" href={`/lab/resultados#${activeExp.id.toLowerCase()}`}>Resultados</Link>. No se declara un ganador antes de tiempo. Ver cada variante sin contaminar la muestra: <Link className="text-lime underline" href="/?variante=A">A</Link> · <Link className="text-lime underline" href="/?variante=B">B</Link>.</dd></div>
              {archivedExp.map((e) => (
                <div key={e.id} className="md:col-span-2 text-xs text-mute">Archivado: {e.id} · {e.name} ({e.stage.toLowerCase()}). Sus resultados se conservan por separado en <Link className="underline hover:text-lime" href={`/lab/resultados#${e.id.toLowerCase()}`}>Resultados</Link>.</div>
              ))}
            </dl>
          </XRay>
        </div>

        <div id="suscribirse" className="container-x mt-16 scroll-mt-24">
          <XRay entry={{ id: "SUB-HOME", name: "Suscripción en la portada", objective: "Dar un siguiente paso liviano a quien todavía no está listo para una reunión.", strategy: "La experiencia de la automatización es el contenido: tres correos que explican su propia lógica.", tech: ["Route Handler (Next.js)", "Neon Postgres", "Resend", "Doble opt-in"], skills: ["Email marketing", "Lifecycle marketing", "CRO"], hypothesis: "Un compromiso menor captura interés que hoy se pierde al salir del sitio.", kpi: "Suscripciones confirmadas por visita", events: ["subscribe_submit", "subscribe_success"], funnel: "Conversión", status: "Parcial" }} className="grid gap-px bg-paper/10 lg:grid-cols-12">
            <div className="bg-ink p-8 md:p-12 lg:col-span-5">
              <p className="eyebrow"><span className="text-lime">Experimento en vivo</span> · Automatización</p>
              <h3 id="sub-h" className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[0.95]">¿Todavía no es momento de conversar? <span className="text-lime">Entra al experimento.</span></h3>
              <p className="mt-6 text-lg leading-relaxed text-mute">Tres correos según lo que te interesa. Cada uno te muestra por qué te llegó, qué lo activó y con qué tecnología se envió. Sin spam y con baja en un clic.</p>
            </div>
            <div className="bg-ink p-8 md:p-12 lg:col-span-7">
              <SubscribeForm source="home" />
            </div>
          </XRay>
        </div>
      </section>

      {/* ── 10 · ¿HACEMOS MATCH? ─────────────────────── */}
      <section className="relative overflow-hidden border-t hairline py-20 md:py-44" aria-labelledby="match">
        <XRay id="CTA-001" className="container-x">
          <p className="eyebrow"><span className="text-lime">09</span> · ¿Hacemos match?</p>
          <h2 id="match" className="mt-8 max-w-6xl font-display text-[clamp(2.8rem,8vw,8.5rem)] font-medium leading-[0.9]">
            Si tu empresa piensa diferente, <span className="text-lime">probablemente hacemos match.</span>
          </h2>
          <div className="mt-12 grid gap-10 md:grid-cols-12">
            <div className="space-y-5 text-lg leading-relaxed text-mute md:col-span-7">
              <p>No importa si necesitas una estrategia, dirigir tu marketing o construir una solución que todavía no existe. Primero quiero comprender tu negocio. Después, encontrar juntos la mejor forma de resolver tus desafíos.</p>
              <p className="text-paper/85">{site.tagline} Y si hace falta construir algo nuevo, también puedo hacerlo.</p>
              <ol className="grid gap-3 pt-2 font-mono text-xs uppercase tracking-[0.14em] text-paper/70 sm:grid-cols-3">
                <li><span className="text-lime">01</span> · Me cuentas qué necesitas</li>
                <li><span className="text-lime">02</span> · Eliges el horario</li>
                <li><span className="text-lime">03</span> · Conversamos 30 minutos</li>
              </ol>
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
