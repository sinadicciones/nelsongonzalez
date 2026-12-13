import Link from "next/link";
import { AdminNav } from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/server/admin";
import { loadAdminStats, PERIODS, type AdminStats, type Period } from "@/lib/server/admin-stats";
import { configured } from "@/lib/server/env";

export const dynamic = "force-dynamic";

const fmt = (n: number) => n.toLocaleString("es-CL");
const when = (d: string) => new Date(d).toLocaleString("es-CL", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "America/Santiago" });
const rate = (a: number, b: number) => (b ? `${((a / b) * 100).toLocaleString("es-CL", { maximumFractionDigits: 1 })} %` : "—");

const EVENT_LABELS: Record<string, string> = {
  meeting_started: "Inicia agendar reunión", meeting_calendar_load: "Carga el calendario", meeting_booked: "Reunión agendada",
  lead_started: "Inicia formulario", lead_submitted: "Envía formulario", business_diagnosis_started: "Inicia diagnóstico IA",
  business_diagnosis_completed: "Completa diagnóstico IA", geo_audit_started: "Inicia auditoría IA", geo_audit_scanned: "Auditoría: sitio leído",
  geo_audit_completed: "Auditoría completa", tool_click: "Clic en herramienta", growth_asset_open: "Abre activo growth",
  hero_cta_click: "CTA del hero", booking_calendar_click: "Clic en calendario", contact_email_click: "Clic en correo",
  linkedin_click: "Clic en LinkedIn", assistant_question: "Pregunta al asistente", xray_toggle: "Activa X-Ray",
};

function Card({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="border hairline p-5">
      <p className="eyebrow">{label}</p>
      <p className="mt-2 font-display text-3xl">{value}</p>
      {note && <p className="mt-1 text-xs text-mute">{note}</p>}
    </div>
  );
}

function Table({ head, rows, empty = "Sin datos en el periodo." }: { head: string[]; rows: (string | number)[][]; empty?: string }) {
  if (!rows.length) return <p className="text-sm text-mute">{empty}</p>;
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[480px] text-left text-sm">
        <thead><tr className="border-b hairline text-mute">{head.map((h) => <th key={h} className="py-2 pr-4 font-normal">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i} className="border-b hairline last:border-0">{r.map((c, j) => <td key={j} className="py-2 pr-4 align-top text-paper/85">{c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  );
}

function Block({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  return (
    <section className="border hairline p-6">
      <h2 className="text-xl">{title}</h2>
      {note && <p className="mt-1 text-xs text-mute">{note}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Daily({ data }: { data: AdminStats["daily"] }) {
  if (!data.length) return <p className="text-sm text-mute">Sin visitas medidas en el periodo.</p>;
  const max = Math.max(1, ...data.map((d) => d.sessions));
  return (
    <div>
      <div className="flex h-40 items-end gap-[3px]" role="img" aria-label="Sesiones por día">
        {data.map((d) => (
          <div key={d.day} className="group relative flex-1 bg-lime/80 transition-colors hover:bg-lime" style={{ height: `${Math.max(3, (d.sessions / max) * 100)}%` }}>
            <span className="pointer-events-none absolute -top-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap bg-coal px-2 py-1 text-xs group-hover:block">{d.day.slice(5)} · {d.sessions}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between text-xs text-mute"><span>{data[0].day}</span><span>{data[data.length - 1].day}</span></div>
    </div>
  );
}

export default async function AdminHome({ searchParams }: { searchParams: Promise<{ dias?: string }> }) {
  await requireAdmin();
  const { dias } = await searchParams;
  const days = (PERIODS.find((p) => String(p) === dias) ?? 30) as Period;
  let s: AdminStats | null = null;
  let failed = false;
  if (configured().database) {
    try { s = await loadAdminStats(days); } catch (e) { failed = true; console.warn("[admin] stats", (e as Error)?.message); }
  }
  const c = configured();
  return (
    <>
      <AdminNav current="/admin" />
      <div className="container-x space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl">Estadísticas del sitio</h1>
            <p className="mt-2 max-w-2xl text-sm text-mute">Medición propia del sitio. Las visitas solo cuentan si la persona aceptó la medición (banner de cookies); el resto (leads, auditorías, reservas) se cuenta siempre. Para canales y adquisición, GA4.</p>
          </div>
          <div className="flex gap-2">
            {PERIODS.map((p) => (
              <Link key={p} href={`/admin?dias=${p}`} className={`border px-3 py-1.5 text-sm ${p === days ? "border-lime text-lime" : "hairline text-paper/75"}`}>{p} días</Link>
            ))}
          </div>
        </div>

        {!s ? (
          <p className="border hairline p-6 text-paper/80">{failed ? "No se pudieron leer los datos. Revisa la conexión con la base de datos." : "La base de datos no está configurada."}</p>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              <Card label="Sesiones medidas" value={fmt(s.totals.sessions)} note={`Periodo anterior: ${fmt(s.totals.prevSessions)}`} />
              <Card label="Páginas vistas" value={fmt(s.totals.pageviews)} note={s.totals.sessions ? `${(s.totals.pageviews / s.totals.sessions).toLocaleString("es-CL", { maximumFractionDigits: 1 })} por sesión` : undefined} />
              <Card label="Sesiones con intención" value={fmt(s.totals.engaged)} note={`${rate(s.totals.engaged, s.totals.sessions)} · agendar, formulario, diagnóstico o auditoría`} />
              <Card label="Leads" value={fmt(s.funnel.leads)} note={`Reservas completadas: ${fmt(s.funnel.bookings_done)}`} />
            </div>

            <Block title="Sesiones por día"><Daily data={s.daily} /></Block>

            <Block title="Embudo comercial" note="Cantidades del periodo. Diagnósticos y auditorías no requieren consentimiento de medición.">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-6">
                <Card label="Diagnósticos IA" value={fmt(s.funnel.diagnoses)} />
                <Card label="Auditorías IA" value={fmt(s.funnel.audits)} note={`Enviadas por correo: ${fmt(s.funnel.audits_sent)}`} />
                <Card label="Leads" value={fmt(s.funnel.leads)} />
                <Card label="Reservas iniciadas" value={fmt(s.funnel.bookings_started)} />
                <Card label="Reservas completas" value={fmt(s.funnel.bookings_done)} note={rate(s.funnel.bookings_done, s.funnel.bookings_started)} />
                <Card label="Suscriptores" value={fmt(s.funnel.subs_active)} note={`Nuevos: ${fmt(s.funnel.subs_new)}`} />
              </div>
            </Block>

            <div className="grid gap-8 lg:grid-cols-2">
              <Block title="Páginas más vistas">
                <Table head={["Página", "Vistas", "Sesiones"]} rows={s.pages.map((p) => [p.path, fmt(p.views), fmt(p.sessions)])} />
              </Block>
              <Block title="Interacciones">
                <Table head={["Evento", "Total", "Sesiones"]} rows={s.events.map((e) => [EVENT_LABELS[e.name] ?? e.name, fmt(e.total), fmt(e.sessions)])} />
              </Block>
            </div>

            <Block title="Clics en llamadas a la acción" note="Por identificador del botón (data-event-id).">
              <Table head={["Botón", "Evento", "Clics"]} rows={s.ctas.map((x) => [x.id, EVENT_LABELS[x.name] ?? x.name, fmt(x.total)])} />
            </Block>

            <Block title="Últimos leads" note="Datos personales: solo visibles en este panel.">
              <Table head={["Fecha", "Nombre", "Empresa", "Correo", "Modalidad", "Necesidad", "Estado"]}
                rows={s.leads.map((l) => [when(l.created_at), l.name, l.website ? `${l.company} · ${l.website}` : l.company, l.email, l.modality, l.need.slice(0, 120), l.status])} empty="Todavía no hay leads." />
            </Block>

            <div className="grid gap-8 lg:grid-cols-2">
              <Block title="Últimas reservas">
                <Table head={["Fecha", "Nombre", "Empresa", "Estado"]} rows={s.bookings.map((b) => [when(b.created_at), b.name, b.company ?? "—", b.status])} empty="Sin reservas." />
              </Block>
              <Block title="Últimas auditorías de visibilidad IA">
                <Table head={["Fecha", "Marca", "Sitio", "Correo"]} rows={s.audits.map((a) => [when(a.created_at), a.brand, a.website, a.sent ? "Enviada" : "—"])} empty="Sin auditorías." />
              </Block>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <Block title="Uso de IA" note="Asistente, diagnóstico y auditoría (dx = diagnóstico; geo = auditoría).">
                <Table head={["Herramienta", "Estado", "Llamadas", "Tokens entrada", "Tokens salida"]} rows={s.ai.map((a) => [a.tool, a.status, fmt(a.calls), fmt(a.input), fmt(a.output)])} />
              </Block>
              <Block title="Correos">
                <Table head={["Estado", "Total"]} rows={[...s.emails.map((e) => [`Envío: ${e.status}`, fmt(e.total)]), ...s.emailEvents.map((e) => [`Evento: ${e.type}`, fmt(e.total)])]} />
              </Block>
            </div>
          </>
        )}

        <Block title="Conexiones" note="Solo indica si la variable existe; nunca muestra valores.">
          <div className="flex flex-wrap gap-2 text-sm">
            {Object.entries(c).map(([k, v]) => <span key={k} className={`border px-2 py-1 ${v ? "border-lime/50 text-lime" : "hairline text-mute"}`}>{k}: {v ? "sí" : "no"}</span>)}
          </div>
        </Block>
      </div>
    </>
  );
}
