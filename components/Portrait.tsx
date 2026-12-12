import Image from "next/image";
import { site } from "@/content/site";
import { Monogram } from "./Monogram";

/** Fotografía real de Nelson (B/N). Mientras no exista, una composición tipográfica — nunca un rostro generado. */
export function Portrait({ priority = false }: { priority?: boolean }) {
  return (
    <figure className="relative aspect-[4/5] w-full overflow-hidden border hairline bg-coal">
      {site.portrait.src ? (
        <Image src={site.portrait.src} alt={site.portrait.alt} fill priority={priority} sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover grayscale" />
      ) : (
        <div className="absolute inset-0 flex flex-col justify-between p-6">
          <div className="grid-bg absolute inset-0 opacity-60" aria-hidden />
          <div className="relative flex justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
            <span>Sujeto: N. González R.</span>
            <span>CL · 15 años</span>
          </div>
          <Monogram className="relative mx-auto w-3/4 text-paper/90" />
          <div className="relative font-mono text-[10px] uppercase tracking-[0.18em] text-mute">
            <div className="mb-3 h-px w-full bg-paper/15"><div className="h-px w-2/3 bg-lime" /></div>
            Estrategia · Creatividad · Datos · Tecnología
          </div>
          <div aria-hidden className="scanline pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-lime/10 to-transparent" />
        </div>
      )}
      <figcaption className="sr-only">{site.person}</figcaption>
    </figure>
  );
}
