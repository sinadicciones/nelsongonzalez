import { WordReveal } from "./WordReveal";
import { Reveal } from "./Reveal";

export function SectionHead({ n, kicker, title, intro, as = "h2", id }: { n?: string; kicker: string; title: string; intro?: string; as?: "h1" | "h2"; id?: string }) {
  return (
    <div className="grid gap-8 md:grid-cols-12">
      <div className="md:col-span-3">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            {n && <span className="text-lime">{n}</span>}
            <span className="h-px w-8 bg-mute/40" />
            {kicker}
          </p>
        </Reveal>
      </div>
      <div className="md:col-span-9">
        <WordReveal as={as} id={id} text={title} className="block font-display text-[clamp(2.4rem,6vw,5.5rem)] font-medium leading-[0.95]" />
        {intro && (
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mute">{intro}</p>
          </Reveal>
        )}
      </div>
    </div>
  );
}
