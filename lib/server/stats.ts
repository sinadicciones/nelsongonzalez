import "server-only";
import { EXPERIMENTS } from "@/content/measurement";
import { ensureSchema, db } from "./db";
import { configured } from "./env";

const n = (v: unknown) => Number(v ?? 0);

export type Dashboard = Awaited<ReturnType<typeof loadDashboard>>;

/** Agregados para /lab/resultados. Nunca devuelve filas individuales. */
export async function loadDashboard() {
  if (!configured().database) return null;
  await ensureSchema();
  const sql = db();

  const [totals] = (await sql`select min(created_at) as since, count(distinct sid) as sessions,
      count(*) filter (where name = 'page_view') as pageviews from events`) as { since: string | null; sessions: string; pageviews: string }[];

  const pages = (await sql`select path, count(distinct sid) as sessions from events where name = 'page_view' and path is not null
      group by path order by 2 desc limit 8`) as { path: string; sessions: string }[];

  const interactions = (await sql`select name, count(*) as total, count(distinct sid) as sessions from events
      where name not in ('page_view', 'experiment_exposure') group by name order by 2 desc limit 14`) as { name: string; total: string; sessions: string }[];

  const experiments = [];
  for (const e of EXPERIMENTS) {
    const goals = [e.primary.event, ...e.secondary.map((s) => s.event)];
    // Ventana del experimento: tras `endedAt` no se cuentan exposiciones ni conversiones.
    const until = e.endedAt ?? "9999-12-31T00:00:00Z";
    const exposed = (await sql`select variant, count(distinct sid) as n from events
      where name = 'experiment_exposure' and variant in ('A', 'B') and props->>'experiment' = ${e.id}
        and created_at < ${until}::timestamptz group by variant`) as { variant: "A" | "B"; n: string }[];
    const conv = (await sql`
      with exp as (select distinct sid, variant from events where name = 'experiment_exposure' and variant in ('A', 'B')
        and props->>'experiment' = ${e.id} and created_at < ${until}::timestamptz)
      select exp.variant, ev.name, count(distinct ev.sid) as c
      from exp join events ev on ev.sid = exp.sid and ev.name = any(${goals}) and ev.created_at < ${until}::timestamptz
      group by 1, 2`) as { variant: "A" | "B"; name: string; c: string }[];
    experiments.push({
      ...e,
      data: (["A", "B"] as const).map((v) => ({
        variant: v,
        exposed: n(exposed.find((r) => r.variant === v)?.n),
        conversions: Object.fromEntries(goals.map((g) => [g, n(conv.find((r) => r.variant === v && r.name === g)?.c)])) as Record<string, number>,
      })),
    });
  }

  // Automatización (Fase 4). Se excluyen las direcciones de prueba de Resend.
  const [auto] = (await sql`select
      (select count(*) from subscribers where email not like '%@resend.dev') as subs,
      (select count(*) from subscribers where email not like '%@resend.dev' and confirmed_at is not null) as confirmed,
      (select count(*) from subscribers where status = 'unsubscribed') as unsubscribed,
      (select count(*) from bookings where email not like '%@resend.dev') as booking_started,
      (select count(*) from bookings where email not like '%@resend.dev' and status = 'completed') as booking_completed,
      (select count(*) from flow_runs where flow = 'carrito' and status = 'sent') as carts_sent,
      ((select count(*) from bookings b where b.status = 'completed' and exists (select 1 from flow_runs r where r.flow = 'carrito' and r.ref = b.token and r.status = 'sent' and r.sent_at < b.completed_at))
        + (select count(*) from leads l where l.booked_at is not null and exists (select 1 from flow_runs r where r.flow = 'carrito' and r.ref = l.token and r.status = 'sent' and r.sent_at < l.booked_at))) as carts_recovered,
      (select count(*) from email_log where status = 'sent') as emails_sent`) as Record<string, string>[];

  return {
    since: totals?.since ?? null,
    sessions: n(totals?.sessions),
    pageviews: n(totals?.pageviews),
    pages: pages.map((p) => ({ path: p.path, sessions: n(p.sessions) })),
    interactions: interactions.map((i) => ({ name: i.name, total: n(i.total), sessions: n(i.sessions) })),
    experiments,
    automation: Object.fromEntries(Object.entries(auto ?? {}).map(([k, v]) => [k, n(v)])) as Record<"subs" | "confirmed" | "unsubscribed" | "booking_started" | "booking_completed" | "carts_sent" | "carts_recovered" | "emails_sent", number>,
    generatedAt: new Date().toISOString(),
  };
}
