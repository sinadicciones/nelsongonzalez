import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";
import { XRay } from "./XRay";

/** CTAs de compra: agendar (proyecto) y WhatsApp con mensaje prellenado. */
function BuyButtons({ p, where }: { p: Project; where: string }) {
  const s = p.sale!;
  const wa = site.whatsapp;
  return (
    <div className="flex flex-wrap gap-3">
      <Link href={`/agendar-reunion?modalidad=proyecto`} className="btn-primary" data-event="meeting_started" data-event-id={`venta-${p.slug}-${where}`}>
        Agendar una demo <span aria-hidden>→</span>
      </Link>
      {wa && (
        <a
          href={`https://wa.me/${wa.number}?text=${encodeURIComponent(s.whatsappText)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[#25D366] px-6 py-4 font-medium text-paper transition-colors hover:bg-[#25D366] hover:text-ink"
          data-event="whatsapp_click"
          data-event-id={`venta-${p.slug}-${where}`}
        >
          Escribir por WhatsApp
        </a>
      )}
    </div>
  );
}

/**
 * Sección de venta de un proyecto que se ofrece como producto (p. ej. ReAprende en marca blanca).
 * Todo el contenido sale de `p.sale`: ningún beneficio, cifra ni precio se escribe aquí.
 */
export function ProductSale({ p }: { p: Project }) {
  const s = p.sale;
  if (!s) return null;
  const id = `venta-${p.slug}`;
  return (
    <>
      <section className="border-t hairline bg-coal py-16 md:py-28" aria-labelledby={id}>
        <XRay
          entry={{ id: `SALE-${p.slug.toUpperCase()}`, name: `Oferta: ${p.name} con tu marca`, objective: "Convertir el interés en el producto en una demo agendada o una conversación por WhatsApp.", strategy: "Primero para quién es y por qué una app propia (confianza, liderazgo, complemento del servicio); luego el valor para sus usuarios, qué incluye y un precio referencial que filtra prospectos.", tech: ["Next.js (SSG)", "content/projects.ts"], skills: ["Diseño de oferta", "Copywriting", "CRO"], kpi: "Demos agendadas y conversaciones por WhatsApp desde la ficha", events: ["meeting_started", "whatsapp_click", "tool_click"], funnel: "Conversión", status: "Implementado" }}
          className="container-x"
        >
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="eyebrow text-lime">{s.eyebrow}</p>
              <h2 id={id} className="mt-6 font-display text-[clamp(2.2rem,4.6vw,4.4rem)] font-medium leading-[0.98]">{s.title}</h2>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-paper/80">{s.intro}</p>
              <div className="mt-10"><BuyButtons p={p} where="arriba" /></div>
              <p className="mt-6 text-sm text-mute">
                ¿Quieres verla primero?{" "}
                <a href={s.demoUrl} target="_blank" rel="noopener" className="text-paper underline underline-offset-4 hover:text-lime" data-event="tool_click" data-event-id={`demo-${p.slug}`}>Prueba una lección sin registrarte ↗</a>
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="border border-lime/40 bg-ink p-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-mute">Inversión</p>
                <p className="mt-3 font-display text-5xl font-medium text-lime">{s.price}</p>
                <p className="mt-4 text-sm leading-relaxed text-mute">{s.priceNote}</p>
                <ul className="mt-6 space-y-2 border-t hairline pt-6 text-sm text-paper/85">
                  {s.includes.map((x) => <li key={x} className="flex gap-3"><span aria-hidden className="text-lime">✓</span>{x}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-20">
            <p className="eyebrow">Para quién es</p>
            <ul className="mt-6 grid gap-px bg-paper/10 md:grid-cols-3">
              {s.audiences.map((a) => (
                <li key={a.t} className="bg-coal p-8">
                  <h3 className="font-display text-2xl leading-snug">{a.t}</h3>
                  <p className="mt-4 leading-relaxed text-mute">{a.d}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-20">
            <p className="eyebrow">Por qué tener tu propia web app</p>
            <ul className="mt-6 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-3">
              {s.benefits.map((b, i) => (
                <li key={b.t} className="bg-coal p-8">
                  <p className="font-mono text-xs text-lime">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-3 font-display text-2xl">{b.t}</h3>
                  <p className="mt-4 leading-relaxed text-mute">{b.d}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="eyebrow">Lo que reciben tus pacientes o seguidores</p>
              <ul className="mt-6 space-y-6">
                {s.forUsers.map((u) => (
                  <li key={u.t} className="border-l-2 border-lime pl-5">
                    <h3 className="font-display text-xl">{u.t}</h3>
                    <p className="mt-2 leading-relaxed text-mute">{u.d}</p>
                  </li>
                ))}
              </ul>
            </div>
            {s.demoShot && (
              <figure className="lg:col-span-6">
                <div className="relative aspect-[16/9] overflow-hidden border hairline">
                  <Image src={s.demoShot} alt={`Captura real de una lección de prueba de ${p.name}`} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
                </div>
                <figcaption className="mt-3 font-mono text-[10px] uppercase tracking-[0.18em] text-mute">Captura real · lección de prueba · {p.screenshotDate ?? "12-12-2026"}</figcaption>
              </figure>
            )}
          </div>

          <div className="mt-20 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="eyebrow">Preguntas frecuentes</p>
              <h3 className="mt-6 font-display text-[clamp(1.8rem,3vw,2.8rem)] leading-tight">Lo que suelen preguntar antes de empezar.</h3>
            </div>
            <dl className="divide-y divide-paper/10 border-y hairline lg:col-span-7">
              {s.faq.map((f) => (
                <div key={f.q} className="py-6">
                  <dt className="font-display text-xl">{f.q}</dt>
                  <dd className="mt-3 leading-relaxed text-mute">{f.a}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-20 border border-lime/40 p-8 md:p-12">
            <p className="font-display text-[clamp(1.8rem,3.4vw,3rem)] leading-tight">¿Te imaginas {p.name} con tu marca?</p>
            <p className="mt-4 max-w-2xl text-mute">En 30 minutos vemos tu caso y te muestro cómo se vería tu versión. {s.price}.</p>
            <div className="mt-8"><BuyButtons p={p} where="cierre" /></div>
          </div>

          <p className="mt-10 max-w-3xl text-sm text-mute">{s.disclaimer}</p>
        </XRay>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: s.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
          }),
        }}
      />
    </>
  );
}
