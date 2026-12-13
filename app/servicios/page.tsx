import Link from "next/link";
import { site } from "@/content/site";
import { services, serviceFaq } from "@/content/services";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { ServiceCard } from "@/components/ServiceCard";
import { XRay } from "@/components/XRay";
import { JsonLd } from "@/components/JsonLd";
import { graph, personId, serviceNode } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Servicios: dirección de marketing externa, proyectos digitales y asesoría",
  description: "Consultoría de marketing digital, IA y crecimiento en Chile: dirección de marketing externa (Fractional CMO), proyectos digitales con IA y automatización, y asesoría estratégica.",
  path: "/servicios",
});

export default function Servicios() {
  const url = `${site.url}/servicios`;
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "CollectionPage", "@id": `${url}#page`, url, name: "Servicios de Nelson González Rodríguez", inLanguage: "es-CL", about: { "@id": personId }, isPartOf: { "@id": `${site.url}/#website` }, hasPart: services.map((s) => ({ "@id": `${site.url}/servicios/${s.slug}#service` })) },
          ...services.map(serviceNode),
          { "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: serviceFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
        )}
      />
      <PageHero
        crumbs={[{ name: "Servicios", path: "/servicios" }]}
        kicker="Servicios"
        title="Tres formas de trabajar juntos."
        intro="Estrategia, datos, tecnología e IA aplicados a tu empresa. Puedo dirigir tu marketing, construir una solución concreta o ayudarte a decidir antes de invertir. Cada servicio indica su valor de entrada; el valor final va en una propuesta escrita."
      />

      <section className="pb-24">
        <div className="container-x">
          <XRay id="SERV-001" className="grid gap-px bg-paper/10 lg:grid-cols-3">
            {services.map((s, i) => <ServiceCard key={s.slug} s={s} n={`0${i + 1}`} />)}
          </XRay>
          <div className="mt-px flex flex-col gap-6 bg-coal p-7 md:flex-row md:items-center md:justify-between md:p-9">
            <div>
              <p className="font-display text-2xl">¿No sabes cuál necesitas?</p>
              <p className="mt-2 text-mute">Cuéntame el desafío y lo ordenamos juntos en la primera reunión.</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-3">
              <Link href="/diagnostico-ia" className="btn-ghost">Hacer el diagnóstico con IA</Link>
              <Link href="/agendar-reunion?modalidad=orientacion" className="btn-primary" data-event="meeting_started" data-event-id="services-orientacion">Necesito orientación <span aria-hidden>→</span></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead kicker="Por qué funciona" title="No solo te asesoro. También lo hago." intro="Antes de proponerlo para tu empresa, lo construí para mis propios negocios: plataformas, comunidades, ecommerce y productos con IA. Sus resultados están publicados con fuente y nivel de evidencia." />
          <div className="mt-12 flex flex-wrap gap-3 md:pl-[25%]">
            <Link href="/proyectos" className="btn-ghost">Ver los proyectos</Link>
            <Link href="/ecosistema-de-datos" className="btn-ghost">Ver el ecosistema de datos</Link>
            <Link href="/sobre-mi#metricas" className="btn-ghost">Ver las cifras</Link>
          </div>
        </div>
      </section>

      <section id="preguntas" className="scroll-mt-24 border-t hairline py-24 md:py-32">
        <div className="container-x">
          <SectionHead kicker="Preguntas frecuentes" title="Antes de agendar." />
          <dl className="mt-16 grid gap-px bg-paper/10 md:grid-cols-2">
            {serviceFaq.map((f) => (
              <div key={f.q} className="bg-ink p-7 md:p-9">
                <dt className="font-display text-xl">{f.q}</dt>
                <dd className="mt-3 leading-relaxed text-mute">{f.a}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-16">
            <Link href="/agendar-reunion" className="btn-primary" data-event="meeting_started" data-event-id="services-faq">Agenda una reunión conmigo <span aria-hidden>→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
