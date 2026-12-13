import Image from "next/image";
import Link from "next/link";
import { getProject } from "@/content/projects";
import { pipeline, signalRecipes, funnel, plans, seoClusters, integrations, avizoraSkills, metricDefinitions } from "@/content/avizora";
import { Breadcrumbs } from "../Breadcrumbs";
import { WordReveal } from "../WordReveal";
import { Reveal } from "../Reveal";
import { SectionHead } from "../SectionHead";
import { XRay } from "../XRay";
import { BrandLogo } from "../BrandLogo";
import { Magnetic } from "../Magnetic";
import { SourceGraph } from "./SourceGraph";
import { ProjectOffer } from "../ProjectOffer";
import { SignalRadar } from "./SignalRadar";
import { ScoringDemo } from "./ScoringDemo";
import { SignalInterpreter } from "./SignalInterpreter";
import { IndustryMap } from "./IndustryMap";

const statusStyle = {
  implementado: "border-lime text-lime",
  publicado: "border-paper/50 text-paper/80",
  conceptual: "border-dashed border-mute text-mute",
} as const;

export function AvizoraCase() {
  const p = getProject("avizora")!;
  return (
    <article>
      {/* HERO */}
      <header className="relative overflow-hidden pt-40 md:pt-48">
        <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
        <div className="container-x relative">
          <Breadcrumbs items={[{ name: "Proyectos", path: "/proyectos" }, { name: "Avizora", path: "/proyectos/avizora" }]} />
          <p className="eyebrow mt-10 flex flex-wrap items-center gap-3">
            <span className="text-lime">Proyecto insignia</span>·<span>Sales Intelligence B2B</span>·<span>Fundador</span>
          </p>
          <WordReveal as="h1" text="De vender datos a construir inteligencia comercial." className="mt-6 block max-w-6xl font-display text-[clamp(2.4rem,5.6vw,5.6rem)] font-medium leading-[0.95]" />
          <Reveal delay={0.25}>
            <p className="mt-10 max-w-2xl text-xl leading-relaxed text-mute">Un radar B2B que transforma acontecimientos empresariales en oportunidades comerciales contextualizadas.</p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="https://avizora.cl" target="_blank" rel="noopener" className="btn-primary">Explorar Avizora <span aria-hidden>↗</span></a>
              <a href="#arquitectura" className="btn-ghost">Ver cómo lo construí</a>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.35} className="container-x relative mt-20">
          <div className="relative aspect-[16/9] overflow-hidden border hairline">
            <Image src="/projects/avizora.webp" alt="Captura real de la portada de avizora.cl" fill priority sizes="100vw" className="object-cover object-top" />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
            <p className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/80">Captura real · avizora.cl · 12-12-2026</p>
          </div>
        </Reveal>
      </header>

      {/* 01 PROBLEMA / OPORTUNIDAD */}
      <section className="py-28 md:py-40">
        <div className="container-x"><div className="grid gap-px bg-paper/10 md:grid-cols-2">
          <div className="bg-ink p-8 md:p-14">
            <p className="eyebrow"><span className="text-lime">01</span> · El problema</p>
            <p className="mt-8 font-display text-3xl leading-tight md:text-4xl">Conocer qué empresas existen no dice cuándo una propuesta puede ser relevante.</p>
            <p className="mt-6 leading-relaxed text-mute">Las empresas prospectan con bases de datos estáticas. El desafío es identificar acontecimientos que indiquen posibles necesidades y llegar con una propuesta contextualizada.</p>
          </div>
          <div className="bg-ink p-8 md:p-14">
            <p className="eyebrow"><span className="text-lime">02</span> · La oportunidad</p>
            <p className="mt-8 font-mono text-sm text-mute line-through decoration-lime/60">¿A quién puedo venderle?</p>
            <p className="mt-3 font-display text-3xl leading-tight md:text-4xl">¿Qué empresa podría necesitar lo que vendo <span className="text-lime">en este momento</span>, y por qué?</p>
            <p className="mt-6 leading-relaxed text-mute">Aprovechar fuentes públicas, automatización, análisis de datos e IA para identificar señales comerciales.</p>
          </div>
        </div></div>
      </section>

      {/* 03 SOLUCIÓN */}
      <section className="pb-28 md:pb-40">
        <div className="container-x">
          <SectionHead n="03" kicker="La solución" title="Un radar que escucha al mercado." intro="Avizora monitorea acontecimientos empresariales, relaciona fuentes, clasifica señales y entrega oportunidades según el perfil comercial del usuario: industrias, zonas, señales y cliente ideal. Con alertas, fichas de empresa y herramientas de prospección." />
        </div>
      </section>

      {/* 04 FUENTES */}
      <section id="arquitectura" className="scroll-mt-24 border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="04" kicker="Fuentes y arquitectura de datos" title="Muchas fuentes. Un solo motor." intro="Fuentes descritas públicamente en avizora.cl. No todas son organismos distintos: Mercado Público es la plataforma de ChileCompra, y algunas entradas son categorías de información o sistemas propios, como Findatos." />
          <XRay id="AVIZORA-SOURCES" className="mt-16 border hairline bg-coal/50 p-4 md:p-10">
            <SourceGraph />
          </XRay>

          <h3 className="mt-24 font-display text-3xl">Del dato público a la acción comercial</h3>
          <ol className="mt-10 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-5">
            {pipeline.map((s, i) => (
              <Reveal as="li" key={s.step} delay={(i % 5) * 0.06} className="relative bg-ink p-6">
                <span className="font-mono text-xs text-lime">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-6 font-display text-xl leading-tight">{s.step}</p>
                <p className="mt-2 text-sm text-mute">{s.detail}</p>
                <span className={`mt-6 inline-block border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${statusStyle[s.status]}`}>{s.status}</span>
              </Reveal>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl font-mono text-[11px] leading-relaxed text-mute">
            <strong className="text-paper/80">Publicado:</strong> capacidad anunciada en avizora.cl. <strong className="text-paper/80">Conceptual:</strong> parte de la arquitectura de referencia, pendiente de confirmar en el backend. Ningún componente se marca como «implementado» sin esa verificación.
          </p>
        </div>
      </section>

      {/* 05 SEÑALES */}
      <section className="border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="05" kicker="Tipos de señales comerciales" title="Doce formas en que una empresa avisa que algo cambió." />
          <div className="mt-16"><SignalRadar /></div>
          <h3 className="mt-24 font-display text-3xl">Cómo nace una señal</h3>
          <p className="mt-4 max-w-2xl text-paper/70">Tres ejemplos reales del motor en producción, descritos por Nelson.</p>
          <ul className="mt-10 grid gap-px bg-paper/10 md:grid-cols-3">
            {signalRecipes.map((r) => (
              <li key={r.signal} className="bg-ink p-6">
                <p className="font-display text-xl leading-tight">{r.signal}</p>
                <p className="mt-1 font-mono text-[11px] text-mute">{r.source}</p>
                <ol className="mt-5 space-y-2 text-sm text-paper/75">
                  {r.steps.map((st, i) => (<li key={i} className="flex gap-3"><span className="font-mono text-xs text-lime">{i + 1}</span><span>{st}</span></li>))}
                </ol>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 06 SCORING */}
      <section className="border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="06" kicker="Lead scoring e IA" title="De muchas señales a una prioridad." intro="Mueve los factores y observa cómo cambia la prioridad. Es un modelo ilustrativo y transparente: no es el algoritmo de producción ni una probabilidad estadística de compra, porque no existe una calibración documentada." />
          <XRay id="AVIZORA-SCORE" className="mt-16 border hairline p-6 md:p-12"><ScoringDemo /></XRay>
          <div className="mt-10 grid gap-px bg-paper/10 md:grid-cols-3">
            {[
              ["Interpretar", "La IA puede resumir qué ocurrió y por qué podría importar a un rubro."],
              ["Sugerir", "Puede proponer un primer mensaje contextualizado al acontecimiento."],
              ["Justificar", "Toda sugerencia debe mostrar la evidencia que la respalda: fuente, fecha y contexto."],
            ].map(([t, d]) => (
              <div key={t} className="bg-ink p-8"><p className="font-display text-2xl">{t}</p><p className="mt-3 text-sm leading-relaxed text-mute">{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* 07 DEMO */}
      <section className="border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="07" kicker="Demostración interactiva" title="Un mismo acontecimiento. Múltiples oportunidades." intro="Segmentación, inteligencia de mercado y creatividad comercial: la misma señal significa cosas distintas según lo que vendes." />
          <XRay id="AVIZORA-DEMO" className="mt-16"><SignalInterpreter /></XRay>
        </div>
      </section>

      {/* 08 MÉTRICAS */}
      <section className="border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="08" kicker="Cobertura y métricas" title="Cifras publicadas, con definición propia." />
          <ul className="mt-16 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
            {p.publishedFacts.map((f) => (
              <li key={f.label} className="bg-ink p-8">
                <p className="font-display text-5xl tracking-tight text-lime md:text-6xl">{f.value}</p>
                <p className="mt-3 text-sm text-paper/80">{f.label}</p>
                <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{f.source} · {f.checkedAt}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-[11px] text-mute">Cifras publicadas por la plataforma, pendientes de validación con el backend. No se informan usuarios activos, clientes, MRR ni conversiones.</p>
          <dl className="mt-16 grid gap-x-12 md:grid-cols-2">
            {metricDefinitions.map((d) => (
              <div key={d.term} className="border-t hairline py-5">
                <dt className="font-display text-lg">{d.term}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-mute">{d.def}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 09 SEGMENTACIÓN */}
      <section className="border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="09" kicker="Segmentación de mercado" title="17 industrias. 17 conversaciones distintas." intro="Cada vertical tiene su propia página, su propuesta de valor y las señales que más le importan. Es Account-Based Marketing sobre una sola infraestructura de datos." />
          <div className="mt-16"><IndustryMap /></div>
        </div>
      </section>

      {/* 10 MODELO */}
      <section className="border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="10" kicker="Modelo de negocio SaaS" title="Empieza gratis. Crece con el valor." />
          <div className="mt-16 grid gap-px bg-paper/10 md:grid-cols-4">
            {plans.map((pl, i) => (
              <Reveal key={pl.name} delay={i * 0.06} className={`p-8 ${pl.name === "Business" ? "bg-coal" : "bg-ink"}`}>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-mute">{pl.name}</p>
                <p className="mt-6 font-display text-3xl">{pl.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-mute">{pl.detail}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-4 font-mono text-[11px] text-mute">Precios publicados en avizora.cl/precios el 12-12-2026, en pesos chilenos. Incluye prueba gratuita de 7 días sin tarjeta.</p>
          <ol className="mt-16 grid gap-px bg-paper/10 md:grid-cols-5">
            {[["Adquisición", "Herramientas gratuitas y contenido"], ["Activación", "Onboarding personalizado en 90 segundos"], ["Conversión", "Funcionalidades avanzadas"], ["Retención", "Alertas que siguen aportando valor"], ["Expansión", "Equipos, integraciones y Enterprise"]].map(([t, d], i) => (
              <li key={t} className="bg-ink p-6"><span className="font-mono text-xs text-lime">0{i + 1}</span><p className="mt-4 font-display text-xl">{t}</p><p className="mt-2 text-sm text-mute">{d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* 11 FUNNEL */}
      <section className="border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="11" kicker="Marketing e inbound" title="Diseñar el producto y, al mismo tiempo, su adquisición." />
          <ol className="mt-16 space-y-px">
            {funnel.map((f, i) => (
              <Reveal as="li" key={f.stage} delay={i * 0.06}>
                <div className="grid items-center gap-4 bg-coal p-6 md:grid-cols-12" style={{ marginInline: `${i * 3}%` }}>
                  <p className="font-display text-2xl md:col-span-3">{f.stage}</p>
                  <p className="text-sm text-mute md:col-span-6">{f.body}</p>
                  <p className="md:col-span-3 md:text-right">
                    {f.link && <a href={f.link.href} target="_blank" rel="noopener" className="link-u font-mono text-xs text-lime">{f.link.label} ↗</a>}
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* 12 SEO */}
      <section className="border-t hairline py-28 md:py-40">
        <XRay id="SEO-001" className="container-x">
          <SectionHead n="12" kicker="SEO y GEO" title="Una infraestructura de datos, cientos de respuestas." intro="La misma base permite crear páginas especializadas, herramientas gratuitas y contenido original para búsquedas concretas. Es SEO escalable con segmentación temática. No se informan posiciones, tráfico ni menciones en IA sin evidencia." />
          <ul className="mt-16 flex flex-wrap gap-3">
            {seoClusters.map((k) => (
              <li key={k} className="border hairline px-4 py-2 font-mono text-sm text-paper/80">“{k}”</li>
            ))}
          </ul>
        </XRay>
      </section>

      {/* 13 INTEGRACIONES */}
      <section className="border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="13" kicker="Integraciones" title="Las señales llegan donde ya trabaja el equipo." intro="avizora.cl anuncia exportación CSV, API, Zapier y webhooks. Las integraciones de abajo son compatibilidades por esas vías, no conectores nativos comprobados." />
          <ul className="mt-16 grid grid-cols-2 gap-px bg-paper/10 sm:grid-cols-3 lg:grid-cols-5">
            {integrations.map((it) => (
              <li key={it.name} className="flex aspect-[5/3] flex-col justify-between bg-ink p-5">
                <BrandLogo icon={it.icon} name={it.name} size={26} className="text-paper/85" />
                <div>
                  <p className="font-display text-lg">{it.name}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">vía {it.via}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 14 SKILLS */}
      <section className="border-t hairline py-28 md:py-40">
        <div className="container-x">
          <SectionHead n="14" kicker="Competencias demostradas" title="Lo que Avizora dice de quién lo construyó." />
          <ul className="mt-16 flex flex-wrap gap-2">
            {avizoraSkills.map((s, i) => (
              <Reveal as="li" key={s} delay={i * 0.02} className="border hairline px-4 py-2 text-sm text-paper/85">{s}</Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ProjectOffer slug="avizora" name="Avizora" />

      {/* CIERRE */}
      <section className="border-t hairline py-32 md:py-48">
        <div className="container-x">
          <WordReveal as="p" text="Los datos nos dicen qué empresas existen. La inteligencia comercial nos ayuda a entender cuándo una propuesta puede ser relevante." className="block max-w-6xl font-display text-[clamp(2rem,5vw,4.8rem)] font-medium leading-[1]" />
          <div className="mt-14 flex flex-wrap gap-3">
            <Magnetic><a href="https://avizora.cl" target="_blank" rel="noopener" className="btn-primary">Explorar Avizora <span aria-hidden>↗</span></a></Magnetic>
            <a href="#arquitectura" className="btn-ghost">Ver cómo construí este proyecto</a>
            <Link href="/servicios/proyectos-digitales" className="btn-ghost">Un proyecto así para tu empresa</Link>
          </div>
        </div>
      </section>
    </article>
  );
}
