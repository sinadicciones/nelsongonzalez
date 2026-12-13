import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { XRay } from "@/components/XRay";
import { Assistant } from "@/components/assistant/Assistant";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { personId } from "@/lib/schema";

export const metadata = pageMeta({
  title: "Asistente con IA: descubre cómo puedo ayudar a tu empresa",
  description: "Cuéntale tu desafío al asistente con IA de Nelson González Rodríguez: te explica qué experiencia, proyectos y capacidades se relacionan con tu negocio, usando solo el contenido verificable del sitio.",
  path: "/lab/asistente",
});

const SUGGESTIONS = [
  "Tengo una empresa B2B y me cuesta conseguir clientes nuevos. ¿Cómo podría ayudarme?",
  "¿Qué es un director de marketing externo y cómo trabajaría Nelson?",
  "¿Puede construir un asistente con IA o automatizar procesos de mi empresa?",
  "¿Qué es Avizora y para qué le sirve a una empresa?",
  "¿Qué resultados reporta y cuáles están verificados?",
  "¿Cómo agendo una reunión?",
];

const RULES = [
  { label: "Solo el sitio", text: "La base de conocimiento se genera desde los mismos archivos que publican estas páginas. Lo que el sitio no dice, el asistente no lo sabe." },
  { label: "Sin inventar", text: "Nada de cargos, fechas, títulos ni resultados que no estén publicados. Si falta un dato, lo dice y te indica cómo pedirlo." },
  { label: "Cifras con su estado", text: "Toda cifra se cita como reportada por Nelson: ninguna está auditada. Los datos de un proyecto no se presentan como logros personales." },
  { label: "Demos separadas", text: "Los ejemplos del laboratorio son ficticios y nunca se presentan como resultados." },
  { label: "Sin datos personales", text: "No responde sobre salario, dirección o vida privada: eso se conversa con Nelson." },
  { label: "No guarda tu pregunta", text: "Solo se registra el conteo de tokens para controlar el costo. Las preguntas las procesa Anthropic (Claude) para generar la respuesta." },
];

const STACK = [
  { k: "Modelo", v: "Claude (Anthropic) vía SDK oficial · razonamiento adaptativo con esfuerzo bajo" },
  { k: "Contexto", v: "Base de conocimiento generada desde content/*.ts y cacheada (prompt caching)" },
  { k: "Entrega", v: "Streaming desde un Route Handler de Next.js en Vercel" },
  { k: "Costo", v: "Límite por visitante, tope diario global, tope de tokens por respuesta e historial corto" },
  { k: "Seguridad", v: "Mismo origen, honeypot, clave solo en variables de entorno del servidor" },
];

export default function AssistantPage() {
  const url = `${site.url}/lab/asistente`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": url, url, name: "Asistente con IA de Nelson González Rodríguez", inLanguage: "es-CL", author: { "@id": personId }, about: [{ "@id": personId }, "Inteligencia artificial aplicada", "Asistente conversacional"], isPartOf: { "@id": `${site.url}/lab` } }} />
      <PageHero
        crumbs={[{ name: "Laboratorio", path: "/lab" }, { name: "Asistente", path: "/lab/asistente" }]}
        kicker="Laboratorio · IA aplicada · Fase 5 · En prueba"
        title="Cuéntame tu desafío. Mi asistente te dice por dónde empezar."
        intro="Un asistente con IA que conoce mi experiencia, mis proyectos y mis capacidades, y responde usando solo lo que este sitio publica."
      />

      <section id="preguntar" className="scroll-mt-28 pb-24">
        <div className="container-x">
          <XRay entry={{ id: "AI-ASSIST", name: "Asistente con IA", objective: "Conectar el desafío del visitante con la experiencia real de Nelson y llevarlo a una reunión, sin perder rigor.", strategy: "IA anclada a una fuente única: el contenido versionado del sitio.", tech: ["Claude (Anthropic SDK)", "Prompt caching", "Streaming", "Route Handler (Next.js)", "Neon Postgres (topes de uso)"], skills: ["IA aplicada", "Diseño de prompts", "Producto digital", "Privacidad por diseño"], hypothesis: "Quien obtiene respuestas concretas sobre su propio desafío avanza más rápido a una reunión.", kpi: "Preguntas por sesión → clics en agendar reunión", events: ["assistant_question", "assistant_answer", "assistant_error"], funnel: "Consideración", status: "Parcial" }}>
            <Assistant suggestions={SUGGESTIONS} />
          </XRay>
          <noscript><p className="mt-4 text-sm text-mute">El asistente necesita JavaScript. Todo lo que responde está publicado en <Link className="text-lime underline" href="/sobre-mi">Sobre mí</Link>, <Link className="text-lime underline" href="/trayectoria">Trayectoria</Link> y <Link className="text-lime underline" href="/proyectos">Proyectos</Link>.</p></noscript>
          <p className="mt-4 font-mono text-[11px] leading-relaxed text-mute">Respuestas generadas por IA a partir del contenido del sitio. Pueden contener errores: verifica en la página indicada o confírmalo con Nelson.</p>
        </div>
      </section>

      <section className="border-t hairline py-24">
        <div className="container-x">
          <p className="eyebrow"><span className="text-lime">Preguntas frecuentes</span></p>
          <h2 className="mt-6 max-w-4xl font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">Lo que suele preguntarse, y dónde está la respuesta.</h2>
          <ul className="mt-12 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Trayectoria y formación", "/trayectoria"],
              ["Proyectos y su rol en cada uno", "/proyectos"],
              ["Cifras y su ficha de evidencia", "/sobre-mi#metricas"],
              ["Herramientas y nivel", "/skills"],
              ["Liderazgo y plan de 90 días", "/liderazgo"],
              ["Agendar una reunión", "/agendar-reunion"],
            ].map(([t, href]) => (
              <li key={href} className="bg-ink p-6"><Link href={href} className="font-display text-xl hover:text-lime">{t} →</Link><p className="mt-2 font-mono text-xs text-mute">{href}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t hairline py-24">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow"><span className="text-lime">Cómo funciona</span></p>
            <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">Un asistente se nota por lo que se niega a inventar.</h2>
            <dl className="mt-10 space-y-3">
              {STACK.map((s) => (
                <div key={s.k} className="grid grid-cols-[90px_1fr] gap-4 border-t hairline pt-3 text-sm"><dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute">{s.k}</dt><dd className="text-paper/80">{s.v}</dd></div>
              ))}
            </dl>
          </div>
          <ul className="grid gap-px bg-paper/10 sm:grid-cols-2 md:col-span-7">
            {RULES.map((r) => (
              <li key={r.label} className="bg-ink p-6"><p className="font-display text-xl">{r.label}</p><p className="mt-2 text-sm text-paper/70">{r.text}</p></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t hairline py-24">
        <div className="container-x flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Lo que una IA no reemplaza</p>
            <h2 className="mt-6 max-w-3xl font-display text-[clamp(2rem,4vw,3.6rem)] font-medium leading-[0.95]">Las mejores respuestas se dan conversando.</h2>
          </div>
          <Link href="/agendar-reunion" className="btn-primary" data-event="meeting_started" data-event-id="asistente">Agenda una reunión conmigo →</Link>
        </div>
      </section>
    </>
  );
}
