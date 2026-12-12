import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";

// Página en construcción: fuera del índice hasta tener contenido propio.
export const metadata = pageMeta({ title: "Laboratorio de marketing", description: "A/B testing con medición, automatización, email marketing, SEO, GEO, lead scoring y el módulo «De una señal a una oportunidad».", path: "/lab", noindex: true });

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Laboratorio de marketing", path: "/lab" }]} kicker="En construcción · Fase 2–3" title="Este experimento está en preparación." intro="A/B testing con medición, automatización, email marketing, SEO, GEO, lead scoring y el módulo «De una señal a una oportunidad»." />
      <section className="pb-32">
        <div className="container-x flex flex-wrap gap-3">
          <Link href="/proyectos/avizora" className="btn-primary">Mientras tanto: prueba la demo de Avizora →</Link>
          <Link href="/" className="btn-ghost">Volver al inicio</Link>
        </div>
      </section>
    </>
  );
}
