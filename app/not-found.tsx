import Link from "next/link";

export const metadata = { title: "Página no encontrada", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col justify-center pt-32">
      <p className="eyebrow text-lime">Error 404 · Experimento fallido</p>
      <h1 className="mt-6 font-display text-[clamp(3rem,10vw,10rem)] font-medium leading-[0.9]">Esta hipótesis no se validó.</h1>
      <p className="mt-8 max-w-lg text-lg text-mute">La página que buscas no existe. Pero todo experimento deja un aprendizaje: vuelve al inicio o explora los proyectos.</p>
      <div className="mt-10 flex gap-3">
        <Link className="btn-primary" href="/">Volver al inicio</Link>
        <Link className="btn-ghost" href="/proyectos">Ver proyectos</Link>
      </div>
    </section>
  );
}
