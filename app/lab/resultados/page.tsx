import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { XRay } from "@/components/XRay";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { personId } from "@/lib/schema";
import { twoProportion, verdict } from "@/lib/stats";
import { loadDashboard, type Dashboard } from "@/lib/server/stats";

export const revalidate = 600;

export const metadata = pageMeta({
  title: "Resultados del experimento en vivo",
  description: "Datos agregados y en vivo de este sitio: los A/B del hero con su prueba estadística (el comercial activo y el de la etapa laboral, archivado), las páginas más vistas y el funnel de la automatización por email.",
  path: "/lab/resultados",
});

const LABELS: Record<string, string> = {
  hero_cta_click: "Clic en el CTA del hero", interview_cta_click: "Clic en «Solicitar entrevista»", interview_started: "Entrevista iniciada",
  interview_completed: "Entrevista solicitada", interview_form_view: "Formulario de entrevista visto", interview_resume: "Entrevista retomada",
  subscribe_click: "Clic en suscribirse", subscribe_submit: "Suscripción enviada", subscribe_success: "Suscripción enviada", subscribe_error: "Error al suscribirse",
  contact_email_click: "Clic en el correo", linkedin_click: "Clic en LinkedIn", booking_calendar_click: "Clic en el calendario", social_profile_click: "Clic en una red social",
  video_play: "Video de YouTube reproducido", reel_play: "Video propio reproducido", xray_tab: "Pestaña del X-Ray", xray_card_open: "Ficha X-Ray abierta",
  xray_skeleton_jump: "Salto desde el esqueleto", marketer_mode_enabled: "Marketing X-Ray activado", lab_signal_industry: "Industria elegida (señales)",
  lab_signal_open: "Señal abierta", lab_flow_play: "Simulación de flujo", lab_flow_email: "Correo abierto en el simulador", lab_ecosystem_node: "Nodo del ecosistema",
  avizora_demo_interaction: "Demo de Avizora",
};

const num = (x: number, d = 1) => x.toLocaleString("es-CL", { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = (x: number) => `${num(x * 100)} %`;
const fmtDate = (d: string) => new Date(/^\d{4}-\d{2}-\d{2}$/.test(d) ? `${d}T12:00:00Z` : d).toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Santiago" });

async function getData(): Promise<Dashboard | "error"> {
  try {
    return await loadDashboard();
  } catch {
    return "error";
  }
}

export default async function Resultados() {
  const d = await getData();
  const url = `${site.url}/lab/resultados`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebPage", "@id": url, url, name: "Resultados del experimento en vivo", inLanguage: "es-CL", author: { "@id": personId }, about: ["A/B testing", "Analítica web", "Marketing automation"], isPartOf: { "@id": `${site.url}/lab` } }} />
      <PageHero
        crumbs={[{ name: "Laboratorio", path: "/lab" }, { name: "Resultados", path: "/lab/resultados" }]}
        kicker="Laboratorio · Analítica · Fase 3"
        title="Resultados en vivo, sin maquillaje."
        intro="Lo que este sitio mide de sí mismo, tal como sale de la base de datos. Solo cuentan las visitas que aceptaron la medición, no hay datos personales y no se declara un ganador hasta que la estadística lo permita."
      />

      {!d || d === "error" ? (
        <section className="pb-32"><div className="container-x"><p className="border hairline p-8 text-paper/75">{d === "error" ? "No pude leer los datos en este momento. Vuelve a intentarlo en unos minutos." : "La medición todavía no está conectada."}</p></div></section>
      ) : (
        <>
          <section className="pb-20">
            <div className="container-x">
              <dl className="grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Sesiones medidas", d.sessions.toLocaleString("es-CL")],
                  ["Páginas vistas", d.pageviews.toLocaleString("es-CL")],
                  ["Correos enviados", d.automation.emails_sent.toLocaleString("es-CL")],
                  ["Midiendo desde", d.since ? fmtDate(d.since) : "—"],
                ].map(([k, v]) => (
                  <div key={k} className="bg-ink p-6"><dt className="eyebrow">{k}</dt><dd className="mt-3 font-display text-4xl tabular-nums">{v}</dd></div>
                ))}
              </dl>
              <p className="mt-4 font-mono text-[11px] text-mute">Actualizado cada 10 minutos · última lectura {new Date(d.generatedAt).toLocaleString("es-CL", { timeZone: "America/Santiago", hour: "2-digit", minute: "2-digit", day: "numeric", month: "short" })}</p>
            </div>
          </section>

          {d.experiments.map((e) => {
            const [A, B] = e.data;
            const ab = { nA: A.exposed, cA: A.conversions[e.primary.event], nB: B.exposed, cB: B.conversions[e.primary.event] };
            const r = twoProportion(ab);
            const v = verdict(ab, e.minPerVariant, e.alpha);
            const max = Math.max(r.pA, r.pB, 0.0001);
            return (
              <section key={e.id} id={e.id.toLowerCase()} className="scroll-mt-24 border-t hairline py-24">
                <div className="container-x">
                  <XRay entry={{ id: "DASH-AB", name: `${e.id} · resultados`, objective: "Publicar el resultado del A/B con su incertidumbre, no solo un porcentaje.", strategy: "Regla de decisión fijada antes de mirar los datos: muestra mínima y p < 0,05.", tech: ["Eventos propios en Neon", "Prueba z de dos proporciones", "ISR cada 10 min"], skills: ["A/B testing", "Estadística aplicada", "Analítica"], kpi: e.primary.label, events: ["experiment_exposure", e.primary.event], funnel: "Consideración", status: "Implementado" }}>
                    <div className="grid gap-12 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <p className="eyebrow"><span className="text-lime">{e.id}</span> · {e.name} · <span className={e.status === "activo" ? "text-lime" : ""}>{e.status === "activo" ? "Activo" : "Archivado"}</span> · {e.stage}</p>
                        {e.status === "archivado" && <p className="mt-3 font-mono text-[11px] text-mute">Experimento de la etapa de búsqueda laboral, cerrado al reorientar el sitio{e.endedAt ? ` (${fmtDate(e.endedAt)})` : ""}. Registro histórico: no se mezcla con los resultados comerciales.</p>}
                        <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[0.95]">{v.state === "ganador" ? `Gana la variante ${v.winner}.` : v.state === "sin-diferencia" ? (e.status === "archivado" ? "Cerró en empate técnico." : "Por ahora, empate técnico.") : e.status === "archivado" ? "Cerró sin ganador." : "Todavía no hay ganador."}</h2>
                        <p className="mt-6 text-lg leading-relaxed text-paper/75">{v.text}</p>
                        <p className="mt-6 text-sm text-mute">Hipótesis: {e.hypothesis}</p>
                        <p className="mt-3 text-sm text-mute">Métrica principal: {e.primary.label} (por sesión expuesta). Regla: al menos {e.minPerVariant} sesiones por variante y p &lt; {num(e.alpha, 2)}.</p>
                      </div>
                      <div className="space-y-px bg-paper/10 lg:col-span-7">
                        {e.data.map((x) => {
                          const rate = x.variant === "A" ? r.pA : r.pB;
                          return (
                            <div key={x.variant} className="bg-ink p-6">
                              <div className="flex items-baseline justify-between gap-4">
                                <p className="font-display text-xl">Variante {x.variant}</p>
                                <p className="font-mono text-sm tabular-nums text-paper/80">{x.conversions[e.primary.event]} / {x.exposed} · <span className={x.variant === "B" ? "text-lime" : "text-paper"}>{pct(rate)}</span></p>
                              </div>
                              <p className="mt-2 text-sm text-mute">{e.variants[x.variant]}</p>
                              <div className="mt-4 h-2 bg-paper/10" role="img" aria-label={`Tasa de conversión variante ${x.variant}: ${pct(rate)}`}><div className={`h-2 ${x.variant === "B" ? "bg-lime" : "bg-paper/70"}`} style={{ width: `${(rate / max) * 100}%` }} /></div>
                              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-[11px] text-mute">
                                {e.secondary.map((s) => <li key={s.event}>{s.label}: {x.conversions[s.event]}</li>)}
                              </ul>
                            </div>
                          );
                        })}
                        <div className="bg-ink p-6 font-mono text-[11px] text-mute">
                          z = {num(r.z, 2)} · p = {num(r.pValue, 3)} · diferencia relativa {r.lift === null ? "—" : `${r.lift >= 0 ? "+" : ""}${num(r.lift * 100)} %`} · iniciado {fmtDate(e.startedAt)}
                        </div>
                      </div>
                    </div>
                  </XRay>
                </div>
              </section>
            );
          })}

          <section className="border-t hairline py-24">
            <div className="container-x">
              <p className="eyebrow"><span className="text-lime">Automatización</span> · Fase 4</p>
              <h2 className="mt-6 font-display text-[clamp(2rem,4vw,3.4rem)] font-medium leading-[0.95]">Del correo a la conversación.</h2>
              <dl className="mt-12 grid gap-px bg-paper/10 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ["Suscripciones", d.automation.subs, null],
                  ["Confirmadas (doble opt-in)", d.automation.confirmed, d.automation.subs ? pct(d.automation.confirmed / d.automation.subs) : null],
                  ["Entrevistas iniciadas", d.automation.booking_started, null],
                  ["Entrevistas solicitadas", d.automation.booking_completed, d.automation.booking_started ? pct(d.automation.booking_completed / d.automation.booking_started) : null],
                  ["Recordatorios de carrito", d.automation.carts_sent, null],
                  ["Recuperadas tras el recordatorio", d.automation.carts_recovered, d.automation.carts_sent ? pct(d.automation.carts_recovered / d.automation.carts_sent) : null],
                  ["Bajas", d.automation.unsubscribed, null],
                ].map(([k, v, rate]) => (
                  <div key={k as string} className="bg-ink p-6"><dt className="eyebrow">{k}</dt><dd className="mt-3 font-display text-4xl tabular-nums">{v as number}{rate && <span className="ml-3 font-mono text-sm text-lime">{rate}</span>}</dd></div>
                ))}
              </dl>
              <p className="mt-4 font-mono text-[11px] text-mute">Incluye las pruebas internas de puesta en marcha. Se excluyen las direcciones de prueba de Resend.</p>
            </div>
          </section>

          <section className="border-t hairline py-24">
            <div className="container-x grid gap-16 lg:grid-cols-2">
              <div>
                <p className="eyebrow"><span className="text-lime">Páginas</span> · sesiones que las vieron</p>
                <ol className="mt-8 space-y-3">
                  {d.pages.length ? d.pages.map((p) => (
                    <li key={p.path}>
                      <div className="flex justify-between gap-4 text-sm"><Link href={p.path} className="link-u text-paper/85">{p.path}</Link><span className="font-mono tabular-nums text-mute">{p.sessions}</span></div>
                      <div className="mt-1.5 h-1 bg-paper/10"><div className="h-1 bg-lime/70" style={{ width: `${(p.sessions / (d.pages[0].sessions || 1)) * 100}%` }} /></div>
                    </li>
                  )) : <li className="text-mute">Aún sin datos.</li>}
                </ol>
              </div>
              <div>
                <p className="eyebrow"><span className="text-lime">Interacciones</span> · total (sesiones)</p>
                <ul className="mt-8 divide-y divide-paper/10 text-sm">
                  {d.interactions.length ? d.interactions.map((i) => (
                    <li key={i.name} className="flex justify-between gap-4 py-2.5"><span className="text-paper/85">{LABELS[i.name] ?? i.name}</span><span className="font-mono tabular-nums text-mute">{i.total} ({i.sessions})</span></li>
                  )) : <li className="py-2.5 text-mute">Aún sin datos.</li>}
                </ul>
              </div>
            </div>
          </section>
        </>
      )}

      <section className="border-t hairline py-24">
        <div className="container-x max-w-3xl space-y-4 text-paper/75">
          <p className="eyebrow">Cómo se mide</p>
          <p>Solo se registran eventos de visitas que aceptaron la medición en el aviso del sitio. Cada visita recibe un identificador aleatorio que dura lo que la pestaña. No se guardan IP, navegador, ubicación ni datos personales. Quien tiene activado Global Privacy Control no recibe el aviso ni se mide.</p>
          <p>Las cifras son de este sitio y de nada más: no son resultados de los proyectos ni de empresas donde trabajó Nelson.</p>
          <Link href="/privacidad" className="btn-ghost mt-4">Leer la política de privacidad →</Link>
        </div>
      </section>
    </>
  );
}
