import Link from "next/link";
import { XRay } from "@/components/XRay";

export const metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[80vh] items-center gap-12 pt-32 pb-16 md:grid-cols-12">
      <div className="md:col-span-7">
        <p className="eyebrow text-lime">Error 404 · Experimento fallido</p>
        <h1 className="mt-6 font-display text-[clamp(3rem,8vw,8rem)] font-medium leading-[0.9]">Esta hipótesis no se validó.</h1>
        <p className="mt-8 max-w-lg text-lg text-mute">La página que buscas no existe. Pero todo experimento deja un aprendizaje: vuelve al inicio o explora los proyectos.</p>
        <div className="mt-10 flex gap-3">
          <Link className="btn-primary" href="/">Volver al inicio</Link>
          <Link className="btn-ghost" href="/proyectos">Ver proyectos</Link>
        </div>
      </div>
      <XRay id="EXP-404" className="md:col-span-5" align="right">
      <figure>
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-paper/10 bg-black">
          <video
            className="h-full w-full object-cover motion-reduce:hidden"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/lab/experimento-fallido-poster.webp"
            aria-hidden="true"
          >
            <source src="/lab/experimento-fallido.webm" type="video/webm" />
            <source src="/lab/experimento-fallido.mp4" type="video/mp4" />
          </video>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hidden h-full w-full object-cover motion-reduce:block" src="/lab/experimento-fallido-poster.webp" alt="" />
        </div>
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">EXP-404 · Animación generada con IA (Higgsfield)</figcaption>
      </figure>
      </XRay>
    </section>
  );
}
