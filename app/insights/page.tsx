import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";

// Página en construcción: fuera del índice hasta tener contenido propio.
export const metadata = pageMeta({ title: "Insights", description: "Artículos con autor, fecha, fuentes y revisión editorial sobre inbound, growth, SEO y GEO, IA, sales intelligence y liderazgo.", path: "/insights", noindex: true });

export default function Page() {
  return (
    <>
      <PageHero crumbs={[{ name: "Insights", path: "/insights" }]} kicker="En construcción · Fase 6" title="Este experimento está en preparación." intro="Artículos con autor, fecha, fuentes y revisión editorial sobre inbound, growth, SEO y GEO, IA, sales intelligence y liderazgo." />
      <section className="pb-32">
        <div className="container-x flex flex-wrap gap-3">
          <Link href="/proyectos/avizora" className="btn-primary">Mientras tanto: prueba la demo de Avizora →</Link>
          <Link href="/" className="btn-ghost">Volver al inicio</Link>
        </div>
      </section>
    </>
  );
}
