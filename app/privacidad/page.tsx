import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Privacidad",
  description: "Cómo The Nelson Experiment trata la información de las personas que visitan este sitio.",
  path: "/privacidad",
});

export default function Privacidad() {
  return (
    <>
      <PageHero crumbs={[{ name: "Privacidad", path: "/privacidad" }]} kicker="Aviso de privacidad · borrador" title="Tus datos no son parte del experimento." />
      <section className="pb-32">
        <div className="container-x max-w-3xl space-y-6 text-lg leading-relaxed text-paper/80">
          <p><strong className="text-paper">Estado actual (Fase 1).</strong> Este sitio no usa cookies de analítica ni de publicidad y no recopila datos personales. El experimento A/B guarda únicamente la variante asignada (A o B) en el almacenamiento local de tu navegador, y lo mismo ocurre con la preferencia de Marketing X-Ray.</p>
          <p><strong className="text-paper">Próximas fases.</strong> Cuando se habiliten la analítica, las suscripciones y el agendamiento, se pedirá consentimiento granular y revocable para comunicaciones, analítica y publicidad. Ningún visitante será identificado públicamente.</p>
          <p><strong className="text-paper">Demostraciones.</strong> Las demostraciones de inteligencia comercial usan ejemplos ficticios o datos agregados. No se muestran datos personales de ningún proyecto, y los datos de los proyectos de salud o comerciales no se comparten con esta campaña.</p>
          <p className="font-mono text-xs text-mute">Este texto es un borrador y debe revisarse legalmente antes de activar cualquier recolección de datos.</p>
        </div>
      </section>
    </>
  );
}
