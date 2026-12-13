import { site } from "@/content/site";
import { diagnosisPage, questions } from "@/content/diagnosis";
import { PageHero } from "@/components/PageHero";
import { DiagnosisTool } from "@/components/DiagnosisFlow";
import { XRay } from "@/components/XRay";
import { JsonLd } from "@/components/JsonLd";
import { graph, personId } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Diagnóstico con IA para tu empresa",
  description: "Responde unas preguntas sobre tu negocio y recibe un diagnóstico preliminar con oportunidades de crecimiento, automatización e innovación. Gratis y sin dejar tus datos.",
  path: "/diagnostico-ia",
});

const how = [
  { t: "Preguntas cortas", d: `${questions.filter((q) => !q.when).length} preguntas, una por una, sobre tu negocio y tu desafío.` },
  { t: "Solo con lo que cuentas", d: "El análisis se basa en tus respuestas. No revisa tu sitio ni otras fuentes." },
  { t: "Un informe y tus dudas", d: "Desafío, tres oportunidades y la forma de trabajo sugerida. Luego puedes preguntar lo que quieras." },
];

export default function Diagnostico() {
  const url = `${site.url}/diagnostico-ia`;
  return (
    <>
      <JsonLd data={graph({ "@type": "WebPage", "@id": `${url}#page`, url, name: "Diagnóstico con IA", inLanguage: "es-CL", author: { "@id": personId }, isPartOf: { "@id": `${site.url}/#website` } })} />
      <PageHero crumbs={[{ name: "Diagnóstico con IA", path: "/diagnostico-ia" }]} kicker="Diagnóstico con IA" title={diagnosisPage.title} intro={diagnosisPage.intro} />

      <section className="pb-24 md:pb-32">
        <div className="container-x">
          <ul className="mb-16 grid gap-px bg-paper/10 md:grid-cols-3">
            {how.map((h, n) => (
              <li key={h.t} className="bg-ink p-7">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">0{n + 1}</p>
                <p className="mt-2 font-display text-xl">{h.t}</p>
                <p className="mt-2 text-sm leading-relaxed text-mute">{h.d}</p>
              </li>
            ))}
          </ul>
          <XRay id="DX-001"><DiagnosisTool /></XRay>
        </div>
      </section>
    </>
  );
}
