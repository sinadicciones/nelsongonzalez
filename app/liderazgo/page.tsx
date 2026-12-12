import { PageHero } from "@/components/PageHero";
import { NinetyDays } from "@/components/NinetyDays";
import { Reveal } from "@/components/Reveal";
import { WordReveal } from "@/components/WordReveal";
import { pageMeta } from "@/lib/meta";
import { XRay } from "@/components/XRay";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Liderazgo: liderar personas, no solo proyectos",
  description: "Filosofía de liderazgo de Nelson González Rodríguez y su metodología para los primeros 90 días en una organización: entender, potenciar y ejecutar.",
  path: "/liderazgo",
});

const PILLARS = [
  ["Empatía", "Entender a cada persona antes de pedirle resultados."],
  ["Propósito", "Conectar las motivaciones individuales con los objetivos del negocio."],
  ["Asertividad", "Decir lo importante a tiempo y con respeto."],
  ["Claridad", "Objetivos, responsables y plazos que todos entienden."],
  ["Humildad", "Aprender del equipo y reconocer los errores propios."],
  ["Responsabilidad", "Responder por los resultados, buenos y malos."],
  ["Resultados", "La empatía no reemplaza la exigencia: la hace sostenible."],
];

export default function Liderazgo() {
  return (
    <>
      <PageHero crumbs={[{ name: "Liderazgo", path: "/liderazgo" }]} kicker="Liderazgo y metodología ejecutiva" title="Liderar personas, no solamente proyectos." intro="Conocer los propósitos y motivaciones de cada profesional, desarrollar sus capacidades y conectarlas con los objetivos del negocio." />
      <section className="pb-24">
        <div className="container-x">
          <dl className="grid gap-px bg-paper/10 font-mono text-xs sm:grid-cols-2">
            <div className="bg-ink p-6"><dt className="uppercase tracking-[0.14em] text-mute">Liderazgo directo</dt><dd className="mt-2 font-display text-4xl text-paper">3–5 profesionales</dd></div>
            <div className="bg-ink p-6"><dt className="uppercase tracking-[0.14em] text-mute">Coordinación indirecta</dt><dd className="mt-2 font-display text-4xl text-paper">Hasta 15 profesionales</dd></div>
          </dl>
          <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Cifras reportadas por Nelson</p>
          <ul className="mt-20">
            {PILLARS.map(([t, d], i) => (
              <Reveal as="li" key={t} className="grid items-baseline gap-4 border-t hairline py-8 md:grid-cols-12">
                <span className="font-mono text-xs text-lime md:col-span-1">0{i + 1}</span>
                <h2 className="font-display text-[clamp(2rem,4.6vw,4rem)] leading-none md:col-span-5">{t}</h2>
                <p className="text-lg text-mute md:col-span-6">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x">
          <p className="eyebrow"><span className="text-lime">Metodología</span></p>
          <h2 className="mt-6 font-display text-[clamp(2.4rem,6vw,5.6rem)] font-medium leading-[0.92]">Mis primeros 90 días en tu empresa.</h2>
          <XRay id="PLAN90-001" className="mt-14"><NinetyDays /></XRay>
        </div>
      </section>
      <section className="border-t hairline py-32">
        <div className="container-x">
          <WordReveal as="p" text="Para dirigir el marketing de una empresa, primero necesito comprender su negocio con la profundidad de quien lo creó." className="block max-w-6xl font-display text-[clamp(2rem,5vw,4.8rem)] font-medium leading-[1]" />
          <Link href="/contacto" className="btn-primary mt-12">Hablemos de tu negocio →</Link>
        </div>
      </section>
    </>
  );
}
