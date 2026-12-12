import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { XRay } from "@/components/XRay";
import { SignalLab } from "@/components/lab/SignalLab";
import { signalTypes } from "@/content/avizora";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { personId } from "@/lib/schema";

export const metadata = pageMeta({
  title: "De una señal a una oportunidad",
  description: "Demostración interactiva de inteligencia comercial B2B: elige una industria y convierte acontecimientos públicos en hipótesis comerciales y primeros mensajes.",
  path: "/lab/inteligencia-comercial",
});

export default function SignalPage() {
  const url = `${site.url}/lab/inteligencia-comercial`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": url, url, name: "De una señal a una oportunidad", inLanguage: "es-CL", author: { "@id": personId }, about: ["Inteligencia comercial", "Señales de compra", "Prospección B2B"], isPartOf: { "@id": `${site.url}/lab` } }} />
      <PageHero
        crumbs={[{ name: "Laboratorio", path: "/lab" }, { name: "De una señal a una oportunidad", path: "/lab/inteligencia-comercial" }]}
        kicker="Laboratorio · Sales Intelligence"
        title="De una señal a una oportunidad."
        intro="Los equipos de venta no necesitan más datos: necesitan saber por qué llamar hoy. Elige una industria y mira cómo un acontecimiento público se transforma en una razón para conversar."
      />
      <section className="pb-24">
        <div className="container-x">
          <XRay entry={{ id: "LAB-SIGNAL", name: "De una señal a una oportunidad", objective: "Que el visitante experimente la lógica de Avizora en menos de un minuto.", strategy: "Razonamiento revelado paso a paso: señal → contexto → hipótesis → acción.", tech: ["React (estado local)", "Motion", "Datos ficticios tipados"], skills: ["Sales Intelligence", "Segmentación", "ABM", "Copywriting comercial"], hypothesis: "Ver el razonamiento completo genera más interés que describirlo.", kpi: "Señales exploradas por sesión", events: ["lab_signal_industry", "lab_signal_open"], funnel: "Consideración", status: "Implementado" }}>
            <SignalLab />
          </XRay>
        </div>
      </section>
      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow"><span className="text-lime">Cómo funciona</span></p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">Doce tipos de señales públicas.</h2>
            <p className="mt-6 text-lg leading-relaxed text-mute">Avizora observa fuentes públicas y convierte cada acontecimiento en una hipótesis de necesidad. Esta demostración usa el mismo razonamiento con empresas inventadas.</p>
            <Link href="/proyectos/avizora" className="btn-ghost mt-10">Leer el caso completo →</Link>
          </div>
          <dl className="grid gap-px bg-paper/10 sm:grid-cols-2 md:col-span-7">
            {signalTypes.map((s) => (
              <div key={s.id} className="bg-ink p-5">
                <dt className="font-display text-lg">{s.label}</dt>
                <dd className="mt-1 font-mono text-[11px] text-mute">{s.source}</dd>
                <dd className="mt-2 text-sm text-paper/70">{s.need}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
