import { Breadcrumbs } from "./Breadcrumbs";
import { WordReveal } from "./WordReveal";
import { Reveal } from "./Reveal";

/**
 * El tamaño del título se ajusta a su largo: los títulos cortos se ven monumentales,
 * los largos no deben ocupar toda la pantalla.
 */
export function heroSize(text: string) {
  const n = text.length;
  if (n <= 30) return "text-[clamp(2.8rem,8vw,8rem)] leading-[0.9]";
  if (n <= 45) return "text-[clamp(2.6rem,6.2vw,6.2rem)] leading-[0.92]";
  if (n <= 65) return "text-[clamp(2.4rem,5vw,5rem)] leading-[0.95]";
  return "text-[clamp(2.1rem,4.2vw,4.2rem)] leading-[1]";
}

export function PageHero({ crumbs, kicker, title, intro }: { crumbs: { name: string; path: string }[]; kicker: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden pt-32 pb-14 md:pt-40 md:pb-20">
      <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow mt-10">{kicker}</p>
        <WordReveal as="h1" text={title} className={`mt-6 block max-w-6xl font-display font-medium ${heroSize(title)}`} />
        {intro && (
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-mute md:text-xl">{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
