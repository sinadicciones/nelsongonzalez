import { Breadcrumbs } from "./Breadcrumbs";
import { WordReveal } from "./WordReveal";
import { Reveal } from "./Reveal";

export function PageHero({ crumbs, kicker, title, intro }: { crumbs: { name: string; path: string }[]; kicker: string; title: string; intro?: string }) {
  return (
    <section className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-28">
      <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <p className="eyebrow mt-10">{kicker}</p>
        <WordReveal as="h1" text={title} className="mt-6 block max-w-6xl font-display text-[clamp(2.8rem,8vw,8rem)] font-medium leading-[0.9]" />
        {intro && (
          <Reveal delay={0.2}>
            <p className="mt-10 max-w-2xl text-lg leading-relaxed text-mute md:text-xl">{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
