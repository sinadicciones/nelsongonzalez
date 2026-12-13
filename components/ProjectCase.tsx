import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { projects } from "@/content/projects";
import { Breadcrumbs } from "./Breadcrumbs";
import { WordReveal } from "./WordReveal";
import { Reveal } from "./Reveal";
import { Evolution } from "./Evolution";
import { YouTubeLite } from "./YouTubeLite";
import { ReelPlayer } from "./ReelPlayer";
import { XRay } from "./XRay";
import { projectXray } from "@/content/xray";
import { metrics } from "@/content/metrics";
import { ProjectOffer } from "./ProjectOffer";

const P = "Pendiente de confirmar";

export function ProjectCase({ p }: { p: Project }) {
  const linkable = p.status === "activo";
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <article>
      <header className="relative overflow-hidden pt-40 md:pt-48">
        <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
        <div className="container-x relative">
          <Breadcrumbs items={[{ name: "Proyectos", path: "/proyectos" }, { name: p.name, path: `/proyectos/${p.slug}` }]} />
          <p className="eyebrow mt-10 flex flex-wrap gap-3"><span className="text-lime">{p.tier === "insignia" ? "Proyecto insignia" : "Proyecto"}</span>·<span>{p.category}</span></p>
          <h1 className="mt-6 font-display text-[clamp(3rem,9vw,9rem)] font-medium leading-[0.88]">{p.name}</h1>
          <WordReveal as="p" text={p.headline} className="mt-6 block max-w-4xl font-display text-[clamp(1.6rem,3.4vw,3rem)] leading-tight text-paper/70" />
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mute">{p.summary}</p>
          </Reveal>
          <dl className="mt-12 grid gap-px bg-paper/10 font-mono text-xs sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["URL", linkable ? <a key="u" href={p.url} target="_blank" rel="noopener" className="text-lime underline-offset-4 hover:underline">{p.domain} ↗</a> : <span key="u">{p.domain}{p.urlNote && <span className="mt-1 block text-mute">{p.urlNote}</span>}</span>],
              ["Estado", p.status],
              ["Rol", p.role],
              ["Relación", p.relation],
              ["Creación", p.createdAt ?? P],
            ].map(([k, v]) => (
              <div key={k as string} className="bg-ink p-5"><dt className="uppercase tracking-[0.14em] text-mute">{k}</dt><dd className="mt-2 text-paper/90">{v}</dd></div>
            ))}
          </dl>
        </div>
        {p.screenshot && (
          <Reveal delay={0.3} className="container-x relative mt-16">
            <div className="relative aspect-[16/9] overflow-hidden border hairline">
              <Image src={p.screenshot} alt={`Captura real de ${p.domain}`} fill priority sizes="100vw" className="object-cover object-top" />
              <p className="absolute bottom-4 left-4 bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/80">Captura real · {p.domain} · 12-12-2026</p>
            </div>
          </Reveal>
        )}
      </header>

      <section className="py-24 md:py-32">
        <div className="container-x"><XRay entry={projectXray(p, "case")} className="grid gap-px bg-paper/10 md:grid-cols-2">
          {[
            ["01", "Problema detectado", p.problem],
            ["02", "Oportunidad de mercado", p.opportunity],
            ["03", "Propuesta de valor", p.valueProp],
            ["04", "Solución", p.solution],
          ].map(([n, t, d]) => (
            <Reveal key={n} className="bg-ink p-8 md:p-12">
              <p className="eyebrow"><span className="text-lime">{n}</span> · {t}</p>
              <p className="mt-6 font-display text-2xl leading-snug md:text-3xl">{d}</p>
 
            </Reveal>
          ))}
        </XRay></div>
      </section>

      {p.slug === "basededatoschile" && (
        <section className="border-t hairline py-24 md:py-32">
          <div className="container-x">
            <p className="eyebrow"><span className="text-lime">Evolución tecnológica</span></p>
            <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-medium leading-[0.95]">Wix → Shopify → plataforma propia con IA.</h2>
            <div className="mt-14"><Evolution /></div>
          </div>
        </section>
      )}

      {p.slug === "sinadicciones" && <SinAdiccionesExtra />}

      {p.funnel && p.slug !== "avizora" && (
        <section className="border-t hairline py-24 md:py-32">
          <div className="container-x">
            <p className="eyebrow"><span className="text-lime">Embudo</span></p>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[0.95]">Cómo se mueve una persona por el ecosistema.</h2>
            <ol className="mt-14 flex flex-col gap-px bg-paper/10 lg:flex-row">
              {p.funnel.map((f, i) => (
                <Reveal as="li" key={f} delay={i * 0.08} className="flex-1 bg-ink p-6">
                  <span className="font-mono text-xs text-lime">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-4 font-display text-xl leading-tight">{f}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow"><span className="text-lime">Contribución de Nelson</span></p>
            {p.contribution.length ? (
              <ul className="mt-8 space-y-px">
                {p.contribution.map((c) => <li key={c} className="border-b hairline py-4 font-display text-xl">{c}</li>)}
              </ul>
            ) : <p className="mt-8 text-mute">{P}</p>}
          </div>
          <dl className="grid gap-8 md:col-span-7 md:grid-cols-2">
            <Field k="Arquitectura tecnológica" v={p.stack?.join(" → ") ?? P} />
            <Field k="Estrategia comercial" v={p.commercial ?? P} />
            <Field k="Modelo de monetización" v={p.monetization ?? P} />
            <Field k="Aprendizajes" v={p.learnings ?? P} />
            <div className="md:col-span-2">
              <dt className="eyebrow">Competencias demostradas</dt>
              <dd className="mt-4 flex flex-wrap gap-2">{p.skills.map((s) => <span key={s} className="border hairline px-3 py-1.5 text-sm">{s}</span>)}</dd>
            </div>
          </dl>
        </div>
      </section>

      {(p.reportedResults.length > 0 || p.publishedFacts.length > 0) && (
        <section className="border-t hairline py-24 md:py-32">
          <div className="container-x">
            <p className="eyebrow"><span className="text-lime">Resultados y evidencia</span></p>
            <XRay entry={projectXray(p, "evidence")} className="mt-10">
            <ul className="grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
              {p.reportedResults.map((r) => (
                <li key={r.label} className="bg-ink p-8">
                  <p className="font-display text-5xl tracking-tight text-lime">{r.value}</p>
                  <p className="mt-3 text-sm text-paper/80">{r.label}</p>
                  <ResultStatus metric={r.metric} />
                </li>
              ))}
              {p.publishedFacts.map((r) => (
                <li key={r.label} className="bg-ink p-8">
                  <p className="font-display text-5xl tracking-tight">{r.value}</p>
                  <p className="mt-3 text-sm text-paper/80">{r.label}</p>
                  <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{r.source} · {r.checkedAt}</p>
                </li>
              ))}
            </ul>
            </XRay>
          </div>
        </section>
      )}

      {p.socials && p.socials.length > 0 && (
        <section className="border-t hairline py-24 md:py-32" aria-labelledby="socials-title">
          <div className="container-x">
            <p className="eyebrow"><span className="text-lime">Comunidad en redes</span></p>
            <h2 id="socials-title" className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">
              ≈ {Math.round(p.socials.reduce((a, x) => a + x.followers, 0) / 1000)}K seguidores en {p.socials.length} redes.
            </h2>
            <XRay entry={projectXray(p, "socials")} className="mt-12">
            <ul className="grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-3">
              {p.socials.map((x) => (
                <li key={x.network}>
                  <a href={x.url} target="_blank" rel="noopener" className="group block bg-ink p-8 transition-colors hover:bg-coal" data-event="social_profile_click">
                    <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{x.network}</p>
                    <p className="mt-6 font-display text-5xl tracking-tight text-lime">{Math.round(x.followers / 1000)}K</p>
                    <p className="mt-3 text-sm text-paper/80">seguidores · <span className="group-hover:text-lime">{x.handle} ↗</span></p>
                    <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Reportada por Nelson · {x.reportedAt}</p>
                  </a>
                </li>
              ))}
            </ul>
            </XRay>
          </div>
        </section>
      )}

      {p.reels && p.reels.length > 0 && (
        <section className="border-t hairline py-24 md:py-32" aria-labelledby="reels-title">
          <div className="container-x grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="md:sticky md:top-32">
                <p className="eyebrow"><span className="text-lime">Contenido audiovisual</span> · producido por Nelson</p>
                <h2 id="reels-title" className="mt-6 font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">
                  Guion, edición y mensaje: el producto contado en segundos.
                </h2>
                <p className="mt-4 text-mute">Piezas para redes sociales creadas para {p.name}. Se descargan solo al reproducirlas.</p>
              </div>
            </div>
            <XRay entry={projectXray(p, "reels")} className={`grid items-start gap-10 md:col-span-7 ${p.reels.length > 1 ? "sm:grid-cols-2" : ""}`} align="right">
              {p.reels.map((r) => (
                <div key={r.file} className={p.reels!.length === 1 && r.format === "vertical" ? "mx-auto w-full max-w-sm" : ""}>
                  <ReelPlayer r={r} project={p.slug} />
                </div>
              ))}
            </XRay>
          </div>
        </section>
      )}

      {p.videos && p.videos.length > 0 && (
        <section className="border-t hairline py-24 md:py-32" aria-labelledby="videos-title">
          <div className="container-x">
            <p className="eyebrow"><span className="text-lime">Archivo audiovisual</span></p>
            <h2 id="videos-title" className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">
              {p.videos.length > 1 ? "Así se comunicaba el proyecto." : "El proyecto en video."}
            </h2>
            <p className="mt-4 max-w-2xl text-mute">Videos públicos originales en YouTube. Se cargan solo al reproducirlos.</p>
            <XRay entry={projectXray(p, "videos")} className={`mt-12 grid gap-10 ${p.videos.length > 1 ? "md:grid-cols-2 lg:grid-cols-3" : "max-w-3xl"}`}>
              {p.videos.map((v) => <YouTubeLite key={v.id} v={v} project={p.slug} />)}
            </XRay>
          </div>
        </section>
      )}

      <ProjectOffer slug={p.slug} name={p.name} />

      <nav aria-label="Otros proyectos" className="border-t hairline py-24">
        <div className="container-x">
          <p className="eyebrow">Sigue explorando</p>
          <ul className="mt-8 grid gap-px bg-paper/10 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/proyectos/${o.slug}`} className="group block bg-ink p-8 transition-colors hover:bg-coal">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{o.category}</p>
                  <p className="mt-6 font-display text-3xl group-hover:text-lime">{o.name} →</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </article>
  );
}

function Field({ k, v }: { k: string; v: string }) {
  return (
    <div>
      <dt className="eyebrow">{k}</dt>
      <dd className={`mt-3 leading-relaxed ${v === P ? "text-mute" : "text-paper/85"}`}>{v}</dd>
    </div>
  );
}

function SinAdiccionesExtra() {
  return (
    <section className="border-t hairline py-24 md:py-32">
      <div className="container-x grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="eyebrow"><span className="text-lime">Experiencia destacada</span></p>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-medium leading-[0.95]">El Reto de 21 días.</h2>
          <p className="mt-8 text-lg leading-relaxed text-mute">Una experiencia gratuita con contenido diario personalizado, automatizaciones y recopilación voluntaria de información.</p>
        </div>
        <div className="md:col-span-7">
          <dl className="grid gap-px bg-paper/10 sm:grid-cols-3">
            {[["≈ 2.000", "participantes registrados en Chile"], ["≈ 1.000", "participantes en otros países"], ["Pendiente", "completaron el reto / muestra del estudio"]].map(([v, l]) => (
              <div key={l} className="flex flex-col bg-ink p-6"><dt className="order-2 mt-2 text-sm text-mute">{l}</dt><dd className="font-display text-4xl text-lime">{v}</dd></div>
            ))}
          </dl>
          <p className="mt-6 leading-relaxed text-paper/80">Con datos agregados e IA se generó conocimiento sobre patrones de participación. El sitio distingue entre quienes se registraron, quienes completaron el reto y la muestra incluida en cada análisis.</p>
          <p className="mt-4 font-mono text-[11px] leading-relaxed text-mute">No se exponen datos sensibles ni se presentan conclusiones clínicas. Cifras reportadas por Nelson.</p>
          <ul className="mt-10 flex flex-wrap gap-2">
            {["Contenido diario", "Videos educativos y virales", "Meta Business Suite", "Influencers", "Directorio", "Herramientas gratuitas", "Email automation", "Comunidades de WhatsApp", "Orientación online"].map((s) => (
              <li key={s} className="border hairline px-3 py-1.5 text-sm text-paper/80">{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ResultStatus({ metric }: { metric?: string }) {
  const m = metric ? metrics.find((x) => x.id === metric) : undefined;
  const cls = "mt-6 block font-mono text-[10px] uppercase tracking-[0.14em] text-mute";
  if (!m) return <p className={cls}>Reportada por Nelson · evidencia pendiente</p>;
  return (
    <Link href="/sobre-mi#metricas" className={`${cls} hover:text-lime`}>
      {m.verification === "reportada" ? "Reportada por Nelson" : m.verification === "documentada" ? "Documentada" : "Verificada"} · ficha {m.id} →
    </Link>
  );
}
