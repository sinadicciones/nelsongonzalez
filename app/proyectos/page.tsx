import Link from "next/link";
import Image from "next/image";
import { projects } from "@/content/projects";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { pageMeta } from "@/lib/meta";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";

export const metadata = pageMeta({
  title: "Proyectos: de la idea al negocio",
  description: "Portafolio de Nelson González Rodríguez: Avizora, SinAdicciones, BaseDeDatosChile, Findatos, Analizatext, Bórrame y más. Productos digitales, growth, datos e IA.",
  path: "/proyectos",
});

export default function Proyectos() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Proyectos de Nelson González Rodríguez", url: `${site.url}/proyectos`, hasPart: projects.map((p) => ({ "@type": "WebPage", name: p.name, url: `${site.url}/proyectos/${p.slug}` })) }} />
      <PageHero crumbs={[{ name: "Proyectos", path: "/proyectos" }]} kicker="Portafolio" title="De la idea al negocio." intro="Detectar necesidades, construir productos, desarrollar mercados, generar ingresos e integrar tecnologías. Nueve proyectos, cada uno con su caso documentado." />
      <section className="pb-32">
        <ul className="container-x">
          {projects.map((p, i) => (
            <Reveal as="li" key={p.slug} className="border-t hairline last:border-b">
              <Link href={`/proyectos/${p.slug}`} className="group grid items-center gap-6 py-10 md:grid-cols-12">
                <span className="font-mono text-xs text-lime md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <div className="md:col-span-5">
                  <h2 className="font-display text-[clamp(1.9rem,4.6vw,4.4rem)] font-medium leading-none [overflow-wrap:anywhere] transition-colors group-hover:text-lime">{p.name}</h2>
                  <p className="mt-2 font-mono text-xs text-mute">{p.domain} · {p.status}{p.tier === "insignia" ? " · insignia" : ""}</p>
                </div>
                <p className="text-paper/75 md:col-span-4">{p.headline}</p>
                <div className="relative hidden aspect-[16/10] overflow-hidden border hairline md:col-span-2 md:block">
                  {p.screenshot ? <Image src={p.screenshot} alt="" fill sizes="16vw" className="object-cover object-top grayscale transition duration-500 group-hover:grayscale-0" /> : <div className="grid h-full place-items-center bg-coal font-mono text-[10px] uppercase text-mute">{p.status}</div>}
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>
    </>
  );
}
