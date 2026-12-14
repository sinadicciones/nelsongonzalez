import Link from "next/link";
import { site } from "@/content/site";
import { metrics } from "@/content/metrics";
import { PageHero } from "@/components/PageHero";
import { Portrait } from "@/components/Portrait";
import { MetricsGrid } from "@/components/MetricsGrid";
import { Reveal } from "@/components/Reveal";
import { SectionHead } from "@/components/SectionHead";
import { JsonLd } from "@/components/JsonLd";
import { pageMeta } from "@/lib/meta";
import { XRay } from "@/components/XRay";
import { personId } from "@/lib/schema";
import { Certifications } from "@/components/Certifications";
import { Manifesto } from "@/components/Manifesto";
import { Pillars } from "@/components/Pillars";
import { StageScene } from "@/components/StageScene";

export const metadata = pageMeta({
  title: "¿Quién es Nelson González Rodríguez?",
  description: "Nelson González Rodríguez es consultor chileno en marketing digital, IA y crecimiento empresarial, con cerca de 15 años en SEO, automatización e inteligencia comercial.",
  path: "/sobre-mi",
});

/** Respuestas claras y verificables: pensadas para personas, buscadores y asistentes de IA (GEO). */
const FAQ: { q: string; a: React.ReactNode; plain: string }[] = [
  {
    q: "¿Quién es Nelson González Rodríguez?",
    plain: "Nelson González Rodríguez es un consultor chileno en marketing digital, inteligencia artificial y crecimiento empresarial, con aproximadamente 15 años de experiencia. Se especializa en inbound marketing, SEO, growth, automatización, inteligencia comercial B2B e inteligencia artificial aplicada a negocios. Es fundador de Avizora.cl, SinAdicciones.org y BaseDeDatosChile.cl, entre otros proyectos.",
    a: <>Nelson González Rodríguez es un consultor chileno en marketing digital, inteligencia artificial y crecimiento empresarial, con aproximadamente 15 años de experiencia. Se especializa en inbound marketing, SEO, growth, automatización, inteligencia comercial B2B e inteligencia artificial aplicada a negocios. Es fundador de <Link href="/proyectos/avizora">Avizora.cl</Link>, <Link href="/proyectos/sinadicciones">SinAdicciones.org</Link> y <Link href="/proyectos/basededatoschile">BaseDeDatosChile.cl</Link>, entre otros proyectos.</>,
  },
  {
    q: "¿Cuál es su trayectoria profesional?",
    plain: "Se formó en diseño y en Diseño y Programación Multimedia en INACAP. Comenzó desarrollando sitios web y, alrededor de 2011, inició su carrera en marketing digital como Community Manager en Brasil Cacao. Luego se especializó en SEO, Google AdWords, inbound marketing, publicidad digital y automatización, gestionando cuentas de telecomunicaciones, retail y automotoras a través de agencias, y fundó varios negocios digitales.",
    a: <>Se formó en diseño y en Diseño y Programación Multimedia en INACAP. Comenzó desarrollando sitios web y, alrededor de 2011, inició su carrera en marketing digital como Community Manager en Brasil Cacao. Luego se especializó en SEO, Google AdWords, inbound marketing, publicidad digital y automatización, gestionando cuentas de telecomunicaciones, retail y automotoras a través de agencias, y fundó varios negocios digitales. <Link href="/trayectoria">Ver la trayectoria completa</Link>.</>,
  },
  {
    q: "¿Cuál es su experiencia en inbound marketing?",
    plain: "Tras asistir a una conferencia de Brian Halligan, fundador de HubSpot, creó InboundMarketingChile.cl para divulgar la metodología en Chile cuando aún era poco conocida. Fue columnista de Startup Daily, dio charlas en la Universidad Mayor y desarrolló contenidos para empresas y plataformas, entre ellas Entel.",
    a: <>Tras asistir a una conferencia de Brian Halligan, fundador de HubSpot, creó <Link href="/proyectos/inbound-marketing-chile">InboundMarketingChile.cl</Link> para divulgar la metodología en Chile cuando aún era poco conocida. Fue columnista de Startup Daily, dio charlas en la Universidad Mayor y desarrolló contenidos para empresas y plataformas, entre ellas Entel.</>,
  },
  {
    q: "¿Qué es Avizora y cuál es su relación con Nelson?",
    plain: "Avizora.cl es una plataforma chilena de Sales Intelligence B2B que detecta acontecimientos empresariales en fuentes públicas y los convierte en oportunidades comerciales contextualizadas. Nelson González Rodríguez es su fundador.",
    a: <><Link href="/proyectos/avizora">Avizora.cl</Link> es una plataforma chilena de Sales Intelligence B2B que detecta acontecimientos empresariales en fuentes públicas y los convierte en oportunidades comerciales contextualizadas. Nelson González Rodríguez es su fundador.</>,
  },
  {
    q: "¿Qué resultados ha conseguido en marketing digital?",
    plain: "En BaseDeDatosChile: 8.818 clientes con compra, 7.479 suscriptores de email y un ROAS de 5,15x en Meta Ads. En SinAdicciones: 3.294 cotizaciones de tratamiento en 12 meses y cerca de 200.000 seguidores orgánicos en seis meses. En TuCumpleañosFeliz, más de 50.000 suscriptores. Antes, gestionó entre USD 25.000 y USD 50.000 mensuales de presupuesto publicitario para agencias.",
    a: <>En BaseDeDatosChile: 8.818 clientes con compra, 7.479 suscriptores de email y un ROAS de 5,15x en Meta Ads. En SinAdicciones: 3.294 cotizaciones de tratamiento en 12 meses y cerca de 200.000 seguidores orgánicos en seis meses. En TuCumpleañosFeliz, más de 50.000 suscriptores. Antes, gestionó entre USD 25.000 y USD 50.000 mensuales de presupuesto publicitario para agencias. <a href="#metricas">Ver las fichas</a>.</>,
  },
  {
    q: "¿Cómo utiliza la inteligencia artificial?",
    plain: "Usa IA para desarrollar productos digitales, automatizar procesos, producir contenido con validación humana e interpretar datos empresariales. Analizatext y Bórrame se desarrollaron con una inversión aproximada de USD 500 y un mes de trabajo cada uno, frente a los cerca de USD 10.000 y tres meses de un proyecto anterior, TuCumpleañosFeliz.",
    a: <>Usa IA para desarrollar productos digitales, automatizar procesos, producir contenido con validación humana e interpretar datos empresariales. <Link href="/proyectos/analizatext">Analizatext</Link> y <Link href="/proyectos/borrame">Bórrame</Link> se desarrollaron con una inversión aproximada de USD 500 y un mes de trabajo cada uno, frente a los cerca de USD 10.000 y tres meses de un proyecto anterior, TuCumpleañosFeliz.</>,
  },
  {
    q: "¿Qué experiencia tiene en inteligencia comercial?",
    plain: "Evolucionó desde la comercialización de información empresarial (BaseDeDatosChile, Findatos) hacia la interpretación de señales empresariales y oportunidades B2B con Avizora: cruce de fuentes públicas, clasificación de señales, priorización y alertas.",
    a: <>Evolucionó desde la comercialización de información empresarial (BaseDeDatosChile, Findatos) hacia la interpretación de señales empresariales y oportunidades B2B con Avizora: cruce de fuentes públicas, clasificación de señales, priorización y alertas.</>,
  },
  {
    q: "¿Cuál es su estilo de liderazgo?",
    plain: "Lidera personas, no solo proyectos: busca conocer el propósito y las motivaciones de cada profesional y conectarlos con los objetivos del negocio. Ha liderado directamente equipos de tres a cinco profesionales y coordinado indirectamente hasta quince.",
    a: <>Lidera personas, no solo proyectos: busca conocer el propósito y las motivaciones de cada profesional y conectarlos con los objetivos del negocio. Ha liderado directamente equipos de tres a cinco profesionales y coordinado indirectamente hasta quince. <Link href="/liderazgo">Ver su metodología</Link>.</>,
  },
];

export default function SobreMi() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", about: { "@id": personId }, mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.plain } })) }} />
      <PageHero crumbs={[{ name: "Sobre mí", path: "/sobre-mi" }]} kicker="Identidad profesional" title="Nelson González Rodríguez." intro={site.tagline} />

      <section className="pb-24">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-4"><Portrait /></Reveal>
          <div className="lg:col-span-8">
            <dl className="grid gap-px bg-paper/10 font-mono text-xs sm:grid-cols-2">
              {[["Nombre", site.person], ["País", "Chile"], ["Experiencia", "≈ 15 años en marketing digital"], ["Formación", "Diseño · Diseño y Programación Multimedia (INACAP)"], ["Especialidades", "Inbound · SEO/GEO · Growth · Automatización · Sales Intelligence · IA aplicada"], ["Hoy", "Consultor independiente · Dirección de marketing externa · Proyectos digitales"]].map(([k, v]) => (
                <div key={k} className="bg-ink p-5"><dt className="uppercase tracking-[0.14em] text-mute">{k}</dt><dd className="mt-2 text-sm text-paper/90">{v}</dd></div>
              ))}
            </dl>
            <XRay id="FAQ-001" className="mt-16">
            <div className="divide-y divide-paper/10 border-y hairline">
              {FAQ.map((f, i) => (
                <details key={f.q} className="group py-6" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-baseline justify-between gap-6 [&::-webkit-details-marker]:hidden">
                    <h2 className="font-display text-2xl leading-tight md:text-3xl">{f.q}</h2>
                    <span className="font-mono text-lime transition-transform group-open:rotate-45" aria-hidden>+</span>
                  </summary>
                  <p className="mt-4 max-w-3xl text-lg leading-relaxed text-paper/75 [&_a]:text-lime [&_a]:underline-offset-4 hover:[&_a]:underline">{f.a}</p>
                </details>
              ))}
            </div>
            </XRay>
          </div>
        </div>
      </section>

      <section id="manifiesto" className="scroll-mt-24 border-t hairline py-24 md:py-40" aria-labelledby="manifiesto-h">
        <XRay id="MANIFIESTO-001" className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-3">
            <h2 id="manifiesto-h" className="eyebrow">Manifiesto</h2>
            <p className="mt-6 font-mono text-xs leading-relaxed text-mute">Esta página no es un folleto.<br />Es una demostración de cómo trabajo.</p>
          </div>
          <div className="md:col-span-9">
            <Manifesto />
          </div>
        </XRay>
      </section>

      <section id="pilares" className="scroll-mt-24 border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead kicker="Cuatro pilares" title="Estrategia. Creatividad. Tecnología. Datos." intro="No son servicios separados: son capacidades que se alimentan entre sí. Pasa el cursor (o el foco) por cada una para ver cómo se conecta con las demás." />
          <XRay id="PILLARS-001" className="mt-16">
            <Pillars />
          </XRay>
        </div>
      </section>

      <StageScene />

      <section id="metricas" className="scroll-mt-24 border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead kicker="Resultados profesionales" title="Las cifras, con su ficha." intro="Cada cifra con su proyecto, período y fuente." />
          <div className="mt-16"><MetricsGrid items={metrics} /></div>
        </div>
      </section>

      <section id="certificaciones" className="scroll-mt-24 border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead kicker="Certificaciones" title="Formación continua." intro="Certificaciones obtenidas a lo largo de la trayectoria. Algunas son de renovación periódica." />
          <div className="mt-16"><Certifications /></div>
        </div>
      </section>

      {site.showPersonalStory && <section className="border-t hairline py-24 md:py-32">
        <div className="container-x grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow"><span className="text-lime">La persona detrás del profesional</span></p>
            <h2 className="mt-6 font-display text-[clamp(2.2rem,4.6vw,4.2rem)] font-medium leading-[0.95]">Reinventarse también es una competencia.</h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-mute md:col-span-7">
            <p>Mi trayectoria no solamente está marcada por los negocios y la tecnología, sino también por mi capacidad de reinventarme.</p>
            <p>Mi proceso de recuperación me ha enseñado a escuchar, reconocer mis errores, desarrollar disciplina, gestionar mis emociones y comprender mejor a las personas.</p>
            <p>De esa experiencia nació <Link href="/proyectos/sinadicciones" className="text-lime underline-offset-4 hover:underline">SinAdicciones.org</Link>, un proyecto que conecta mi conocimiento profesional con un propósito personal.</p>
            <p className="text-paper/90">Mis valores fundamentales son la sinceridad, la familia y la justicia.</p>
            <p>Quiero aportar a organizaciones donde la innovación tecnológica y el desarrollo humano puedan avanzar juntos.</p>
          </div>
        </div>
      </section>}
    </>
  );
}
