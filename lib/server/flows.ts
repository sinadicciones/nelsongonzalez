import "server-only";
import { getFlow, type FlowId, type InterestId } from "@/content/automation";
import { site } from "@/content/site";
import { abandonEmail, caseEmail, contentEmail, welcomeEmail, type EmailOut } from "@/lib/email/templates";
import { db } from "./db";
import { baseUrl } from "./env";
import { send } from "./mailer";

const MARKETING_GAP_HOURS = 20;

export type Subscriber = {
  id: number; email: string; name: string | null; interests: InterestId[]; status: string;
  unsub_token: string; last_marketing_at: string | null; variant: string | null;
};

export const unsubLinks = (tok: string) => {
  const b = baseUrl();
  return { page: `${b}/baja?t=${encodeURIComponent(tok)}`, oneClick: `${b}/api/unsubscribe?t=${encodeURIComponent(tok)}` };
};

/** Programa un paso. Idempotente gracias a unique(email, flow, ref). */
export async function schedule(email: string, flow: FlowId, ref = "", minutes = getFlow(flow).delayMin) {
  await db()`insert into flow_runs (email, flow, ref, scheduled_for) values (${email}, ${flow}, ${ref}, now() + make_interval(mins => ${minutes})) on conflict (email, flow, ref) do nothing`;
}

/** Cancela pasos pendientes (p. ej. cuando la persona ya convirtió). */
export async function cancel(email: string, flowsToCancel: FlowId[]) {
  await db()`update flow_runs set status = 'cancelled' where email = ${email} and status = 'scheduled' and flow = any(${flowsToCancel})`;
}

export async function getSubscriber(email: string) {
  const rows = (await db()`select id, email, name, interests, status, unsub_token, last_marketing_at, variant from subscribers where email = ${email}`) as Subscriber[];
  return rows[0] ?? null;
}

/** Envía un correo de marketing a un suscriptor confirmado, respetando la frecuencia. */
async function sendMarketing(s: Subscriber, build: (u: string) => EmailOut, key: string) {
  const links = unsubLinks(s.unsub_token);
  const email = build(links.page);
  const r = await send({ to: s.email, email, idempotencyKey: key, unsubUrl: links.page, oneClickUrl: links.oneClick, variant: email.flow === "bienvenida" ? s.variant ?? undefined : undefined });
  if (r.ok) await db()`update subscribers set last_marketing_at = now(), updated_at = now() where id = ${s.id}`;
  return r;
}

export async function sendWelcome(s: Subscriber) {
  const variant = (s.variant === "B" ? "B" : "A") as "A" | "B";
  return sendMarketing(s, (u) => welcomeEmail({ baseUrl: baseUrl(), name: s.name, interests: s.interests, unsubUrl: u, variant }), `welcome-${s.id}`);
}

type Run = { id: number; email: string; flow: FlowId; ref: string; attempts: number };

/** Procesa los pasos vencidos. Lo llama el cron diario y, de forma oportunista, cada API. */
export async function processDue(limit = 20) {
  const sql = db();
  // Reclama los pasos de forma atómica para que dos procesos no envíen el mismo.
  const runs = (await sql`
    update flow_runs set status = 'processing', attempts = attempts + 1
    where id in (select id from flow_runs where status = 'scheduled' and scheduled_for <= now() order by scheduled_for limit ${limit} for update skip locked)
    returning id, email, flow, ref, attempts`) as Run[];
  const out = { processed: runs.length, sent: 0, skipped: 0, deferred: 0, failed: 0 };

  for (const run of runs) {
    try {
      const res = await processRun(run);
      out[res]++;
    } catch (e) {
      out.failed++;
      const retry = run.attempts < 3;
      await sql`update flow_runs set status = ${retry ? "scheduled" : "failed"}, scheduled_for = now() + interval '1 hour', last_error = ${(e as Error).message.slice(0, 300)} where id = ${run.id}`;
    }
  }
  return out;
}

async function processRun(run: Run): Promise<"sent" | "skipped" | "deferred" | "failed"> {
  const sql = db();
  const done = async (status: string, resendId: string | null = null) => {
    await sql`update flow_runs set status = ${status}, sent_at = ${status === "sent" ? new Date().toISOString() : null}, resend_id = ${resendId} where id = ${run.id}`;
  };

  if (run.flow === "carrito") {
    // Reunión: formulario enviado sin elegir horario. Si no, solicitud de /entrevista sin terminar.
    const [l] = (await sql`select token, name, email, booked_at, reminder_consent from leads where token = ${run.ref}`) as { token: string; name: string; email: string; booked_at: string | null; reminder_consent: boolean }[];
    const [b] = l ? [] : ((await sql`select token, name, email, status, reminder_consent from bookings where token = ${run.ref}`) as { token: string; name: string; email: string; status: string; reminder_consent: boolean }[]);
    if (l ? l.booked_at || !l.reminder_consent : !b || b.status !== "started" || !b.reminder_consent) return done("skipped").then(() => "skipped" as const);
    const c = (l ?? b)!;
    const kind = l ? "reunion" as const : "entrevista" as const;
    const sub = await getSubscriber(c.email);
    if (sub && (sub.status === "unsubscribed" || sub.status === "bounced" || sub.status === "complained")) return done("skipped").then(() => "skipped" as const);
    const base = baseUrl();
    const tok = encodeURIComponent(c.token);
    const resume = l ? `${base}/agendar-reunion?ref=${tok}` : `${base}/entrevista?b=${tok}`;
    const optOut = `${base}/baja?b=${tok}`;
    const email = abandonEmail({ baseUrl: base, name: c.name, resumeUrl: resume, optOutUrl: optOut, kind });
    const r = await send({ to: c.email, email, idempotencyKey: `abandon-${run.id}`, unsubUrl: optOut, oneClickUrl: `${base}/api/unsubscribe?b=${tok}` });
    if (!r.ok) throw new Error(r.error);
    // Pedido explícitamente: no se aplaza, pero cuenta para la frecuencia de los siguientes.
    if (sub) await sql`update subscribers set last_marketing_at = now() where id = ${sub.id}`;
    await done("sent", r.id);
    return "sent";
  }

  const s = await getSubscriber(run.email);
  if (!s || s.status !== "confirmed") return done("skipped").then(() => "skipped" as const);

  // Frecuencia: máximo un correo de marketing cada 20 horas.
  if (s.last_marketing_at && Date.now() - new Date(s.last_marketing_at).getTime() < MARKETING_GAP_HOURS * 3600_000) {
    const next = new Date(new Date(s.last_marketing_at).getTime() + MARKETING_GAP_HOURS * 3600_000).toISOString();
    await sql`update flow_runs set status = 'scheduled', scheduled_for = ${next}, attempts = attempts - 1 where id = ${run.id}`;
    return "deferred";
  }

  const base = baseUrl();
  const build =
    run.flow === "contenido" ? (u: string) => contentEmail({ baseUrl: base, name: s.name, interests: s.interests, unsubUrl: u })
    : run.flow === "caso" ? (u: string) => caseEmail({ baseUrl: base, name: s.name, interests: s.interests, unsubUrl: u })
    : run.flow === "bienvenida" ? (u: string) => welcomeEmail({ baseUrl: base, name: s.name, interests: s.interests, unsubUrl: u, variant: s.variant === "B" ? "B" : "A" })
    : null;
  if (!build) return done("skipped").then(() => "skipped" as const);
  const r = await sendMarketing(s, build, `${run.flow}-${run.id}`);
  if (!r.ok) throw new Error(r.error);
  await done("sent", r.id);
  return "sent";
}

/** Link de agendamiento externo, si Nelson lo configura. */
export const bookingUrl = () => site.bookingUrl;
