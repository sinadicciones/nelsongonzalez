import { areas } from "@/content/skills";
import { PageHero } from "@/components/PageHero";
import { SkillsExplorer } from "@/components/SkillsExplorer";
import { Reveal } from "@/components/Reveal";
import { XRay } from "@/components/XRay";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Skills: competencias y tecnologías",
  description: "Competencias de Nelson González Rodríguez: inbound, SEO, automatización, sales intelligence, data, IA, ecommerce y liderazgo, con niveles autoevaluados.",
  path: "/skills",
});

export default function Skills() {
  return (
    <>
      <PageHero crumbs={[{ name: "Skills", path: "/skills" }]} kicker="Mapa de competencias" title="Las herramientas evolucionan. El criterio, no." intro="Diez áreas de competencia y más de cincuenta herramientas. Los niveles son autoevaluados por Nelson; las certificaciones aparecerán solo cuando estén respaldadas." />
      <section className="pb-24">
        <div className="container-x">
          <h2 className="sr-only">Áreas de competencia</h2>
          <ul className="grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-5">
            {areas.map((a, i) => (
              <Reveal as="li" key={a.name} delay={(i % 5) * 0.05} className="bg-ink p-6">
                <span className="font-mono text-xs text-lime">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-6 font-display text-xl leading-tight">{a.name}</h3>
                <p className="mt-2 text-sm text-mute">{a.blurb}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
      <section className="pb-32">
        <div className="container-x">
          <h2 className="mb-10 font-display text-[clamp(2rem,4vw,3.6rem)] font-medium">Herramientas y habilidades</h2>
          <XRay id="SKILLS-001"><SkillsExplorer /></XRay>
          <p className="mt-6 font-mono text-[11px] text-mute">Logos oficiales vía Simple Icons cuando están disponibles; si no, se muestra solo el nombre. Las marcas pertenecen a sus respectivos dueños.</p>
        </div>
      </section>
    </>
  );
}
