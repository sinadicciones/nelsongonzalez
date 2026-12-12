import Link from "next/link";
import { chapters } from "@/content/timeline";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/WordReveal";
import { XRay } from "@/components/XRay";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Trayectoria: 15 años de marketing digital",
  description: "La evolución profesional de Nelson González Rodríguez en ocho capítulos: diseño, marketing digital, inbound, emprendimiento, ecommerce, inteligencia comercial e IA.",
  path: "/trayectoria",
});

export default function Trayectoria() {
  return (
    <>
      <PageHero crumbs={[{ name: "Trayectoria", path: "/trayectoria" }]} kicker="Evolución profesional · en 60 segundos de lectura" title="El marketing ha evolucionado. Yo también." intro="Desde los primeros sitios web, pasando por el inbound marketing, el ecommerce, los datos y la automatización, hasta la inteligencia artificial y la inteligencia comercial." />
      <XRay id="TIMELINE-PAGE">
      <ol className="relative pb-32">
        <div className="absolute bottom-0 left-[clamp(1.25rem,4vw,3.5rem)] top-0 w-px bg-paper/10 md:left-1/2" aria-hidden />
        {chapters.map((c, i) => (
          <li key={c.n} id={`capitulo-${c.n}`} className="relative scroll-mt-28 py-16 md:py-24">
            <div className="container-x grid gap-8 md:grid-cols-2 md:gap-24">
              <div className={`pl-8 md:pl-0 ${i % 2 ? "md:order-2" : "md:text-right"}`}>
                <Reveal>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-lime">Capítulo {c.n}{c.period ? ` · ${c.period}` : ""}</p>
                </Reveal>
                <WordReveal as="h2" text={c.title} className="mt-4 block font-display text-[clamp(2.2rem,4.6vw,4.4rem)] font-medium leading-[0.95]" />
              </div>
              <Reveal delay={0.15} className={`pl-8 md:pl-0 ${i % 2 ? "md:order-1 md:text-right" : ""}`}>
                <div className="space-y-4 text-lg leading-relaxed text-mute">{c.body.map((b) => <p key={b}>{b}</p>)}</div>
                {c.projects && (
                  <ul className={`mt-6 flex flex-wrap gap-2 ${i % 2 ? "md:justify-end" : ""}`}>
                    {c.projects.map((p) => <li key={p.href}><Link href={p.href} className="inline-block border hairline px-3 py-1.5 font-mono text-xs hover:border-lime hover:text-lime">{p.label} →</Link></li>)}
                  </ul>
                )}
              </Reveal>
            </div>
            <span className="absolute left-[clamp(1.25rem,4vw,3.5rem)] top-[4.6rem] h-3 w-3 -translate-x-1/2 rounded-full border border-lime bg-ink md:left-1/2 md:top-[6.6rem]" aria-hidden />
          </li>
        ))}
      </ol>
      </XRay>
      <section className="border-t hairline py-24">
        <div className="container-x flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <p className="max-w-3xl font-display text-[clamp(2rem,4vw,3.6rem)] leading-[1]">Mi mayor diferenciador no es una herramienta. <span className="text-lime">Es la creatividad.</span></p>
          <Link href="/contacto" className="btn-primary">Escribamos el capítulo 08 →</Link>
        </div>
      </section>
    </>
  );
}
