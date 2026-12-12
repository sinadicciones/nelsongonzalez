import Image from "next/image";

/** Retrato editorial (fotografía real, B/N). */
export function Portrait({ priority = false, src = "/nelson/stage-listening-bw.webp", alt = "Nelson González Rodríguez en un conversatorio, fotografía en blanco y negro" }: { priority?: boolean; src?: string; alt?: string }) {
  return (
    <figure className="group relative aspect-[3/4] w-full overflow-hidden border hairline bg-coal">
      <Image src={src} alt={alt} fill priority={priority} sizes="(min-width: 1024px) 34vw, 90vw" className="object-cover object-[40%_20%] transition duration-[1.4s] ease-out group-hover:scale-[1.04]" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
      <div aria-hidden className="scanline pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-transparent via-lime/10 to-transparent" />
      <figcaption className="absolute bottom-0 inset-x-0 flex justify-between p-4 font-mono text-[10px] uppercase tracking-[0.18em] text-paper/80">
        <span>N. González R.</span><span>Fotografía real</span>
      </figcaption>
    </figure>
  );
}
