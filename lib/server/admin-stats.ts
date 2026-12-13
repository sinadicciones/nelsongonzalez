import "server-only";
import { db, ensureSchema } from "./db";

const n = (v: unknown) => Number(v ?? 0);
const TEST = "%@resend.dev";

export const PERIODS = [7, 30, 90] as const;
export type Period = (typeof PERIODS)[number];

/** Estadísticas del panel privado. Solo lectura. Incluye filas individuales (leads, reservas): nunca usar fuera de /admin. */
export async function loadAdminStats(days: Period) {
  await ensureSchema();
  const sql = db();
  const since = `${days} days`;

  const [t] = (await sql`select
      count(distinct sid) as sessions,
      count(*) filter (where name = 'page_view') as pageviews,
      count(distinct sid) filter (where name in ('meeting_started', 'lead_started', 'business_diagnosis_started', 'geo_audit_started', 'booking_calendar_click', 'contact_email_click')) as engaged
    from events where created_at > now() - ${since}::interval`) as Record<string, string>[];

  const [prev] = (await sql`select count(distinct sid) as sessions from events
    where created_at <= now() - ${since}::interval and created_at > now() - (${since}::interval * 2)`) as Record<string, string>[];

  const daily = (await sql`select to_char(date_trunc('day', created_at at time zone 'America/Santiago'), 'YYYY-MM-DD') as day,
      count(distinct sid) as sessions, count(*) filter (where name = 'page_view') as pageviews
    from events where created_at > now() - ${since}::interval group by 1 order by 1`) as { day: string; sessions: string; pageviews: string }[];

  const pages = (await sql`select path, count(*) as views, count(distinct sid) as sessions from events
    where name = 'page_view' and path is not null and path not like '/admin%' and created_at > now() - ${since}::interval
    group by path order by 3 desc limit 15`) as { path: string; views: string; sessions: string }[];

  const events = (await sql`select name, count(*) as total, count(distinct sid) as sessions from events
    where name not in ('page_view', 'experiment_exposure') and created_at > now() - ${since}::interval
    group by name order by 2 desc limit 20`) as { name: string; total: string; sessions: string }[];

  const ctas = (await sql`select coalesce(props->>'id', '(sin id)') as id, name, count(*) as total from events
    where name in ('hero_cta_click', 'meeting_started', 'booking_calendar_click', 'tool_click', 'contact_email_click', 'linkedin_click') and created_at > now() - ${since}::interval
    group by 1, 2 order by 3 desc limit 12`) as { id: string; name: string; total: string }[];

  const [f] = (await sql`select
      (select count(*) from diagnoses where created_at > now() - ${since}::interval) as diagnoses,
      (select count(*) from geo_audits where created_at > now() - ${since}::interval) as audits,
      (select count(*) from geo_audits where sent_at is not null and created_at > now() - ${since}::interval) as audits_sent,
      (select count(*) from leads where email not like ${TEST} and created_at > now() - ${since}::interval) as leads,
      (select count(*) from bookings where email not like ${TEST} and created_at > now() - ${since}::interval) as bookings_started,
      (select count(*) from bookings where email not like ${TEST} and status = 'completed' and created_at > now() - ${since}::interval) as bookings_done,
      (select count(*) from subscribers where email not like ${TEST} and created_at > now() - ${since}::interval) as subs_new,
      (select count(*) from subscribers where email not like ${TEST} and status = 'confirmed') as subs_active,
      (select count(*) from prospects) as prospects`) as Record<string, string>[];

  const leads = (await sql`select created_at, name, company, email, modality, need, status, website from leads
    where email not like ${TEST} order by created_at desc limit 15`) as { created_at: string; name: string; company: string; email: string; modality: string; need: string; status: string; website: string | null }[];

  const bookings = (await sql`select created_at, name, company, email, status from bookings
    where email not like ${TEST} order by created_at desc limit 10`) as { created_at: string; name: string; company: string | null; email: string; status: string }[];

  const audits = (await sql`select created_at, input->>'brand' as brand, input->>'website' as website, sent_at is not null as sent from geo_audits
    order by created_at desc limit 10`) as { created_at: string; brand: string; website: string; sent: boolean }[];

  const ai = (await sql`select coalesce(split_part(model, ':', 1), '?') as tool, status, count(*) as calls,
      sum(input_tokens) as input, sum(output_tokens) as output
    from assistant_log where created_at > now() - ${since}::interval group by 1, 2 order by 3 desc limit 20`) as { tool: string; status: string; calls: string; input: string; output: string }[];

  const emails = (await sql`select status, count(*) as total from email_log where created_at > now() - ${since}::interval group by 1 order by 2 desc`) as { status: string; total: string }[];
  const emailEvents = (await sql`select type, count(*) as total from email_events where created_at > now() - ${since}::interval group by 1 order by 2 desc`) as { type: string; total: string }[];

  return {
    days,
    totals: { sessions: n(t.sessions), pageviews: n(t.pageviews), engaged: n(t.engaged), prevSessions: n(prev.sessions) },
    daily: daily.map((d) => ({ day: d.day, sessions: n(d.sessions), pageviews: n(d.pageviews) })),
    pages: pages.map((p) => ({ path: p.path, views: n(p.views), sessions: n(p.sessions) })),
    events: events.map((e) => ({ name: e.name, total: n(e.total), sessions: n(e.sessions) })),
    ctas: ctas.map((c) => ({ id: c.id, name: c.name, total: n(c.total) })),
    funnel: Object.fromEntries(Object.entries(f).map(([k, v]) => [k, n(v)])) as Record<string, number>,
    leads,
    bookings,
    audits,
    ai: ai.map((a) => ({ tool: a.tool, status: a.status, calls: n(a.calls), input: n(a.input), output: n(a.output) })),
    emails: emails.map((e) => ({ status: e.status, total: n(e.total) })),
    emailEvents: emailEvents.map((e) => ({ type: e.type, total: n(e.total) })),
  };
}
export type AdminStats = Awaited<ReturnType<typeof loadAdminStats>>;
