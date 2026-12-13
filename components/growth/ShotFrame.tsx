"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Captura dentro de un marco de navegador. Si hay captura larga, la página se
 * recorre sola mientras la tarjeta está en pantalla (o al pasar el mouse).
 * Con movimiento reducido queda fija arriba (ver globals.css).
 */
export function ShotFrame({ k, url, alt, tallH, eager = false, className = "" }: { k: string; url: string; alt: string; tallH?: number; eager?: boolean; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !tallH) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { rootMargin: "-25% 0px -25% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [tallH]);

  // Marco 16:10 sobre 720 px de ancho = 450 px de alto: cuánto debe subir la imagen.
  const shift = tallH ? Math.max(0, 1 - 450 / tallH) * 100 : 0;
  const host = url.replace(/^https?:\/\/(www\.)?/, "").replace(/\?.*$/, "").replace(/\/$/, "");

  return (
    <div ref={ref} className={`shot group/shot overflow-hidden border hairline bg-coal ${className}`} data-live={live ? "on" : undefined}>
      <div className="flex items-center gap-2 border-b hairline bg-ink px-3 py-2" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-paper/20" /><span className="h-2 w-2 rounded-full bg-paper/20" /><span className="h-2 w-2 rounded-full bg-lime/70" />
        <span className="ml-2 truncate font-mono text-[10px] text-mute">{host}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">
        {tallH ? (
          <img src={`/activos/${k}-largo.webp`} alt={alt} width={720} height={tallH} loading={eager ? "eager" : "lazy"} decoding="async"
            className="shot-scroll absolute inset-x-0 top-0 w-full" style={{ ["--shift" as string]: `-${shift.toFixed(1)}%` }} />
        ) : (
          <img src={`/activos/${k}.webp`} alt={alt} width={960} height={600} loading={eager ? "eager" : "lazy"} decoding="async"
            className="shot-zoom absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-ink/70 to-transparent" aria-hidden />
      </div>
    </div>
  );
}
