import { after } from "next/server";
import { site } from "@/content/site";
import { bookingConfirmEmail, notifyEmail } from "@/lib/email/templates";
import { ensureSchema, db } from "@/lib/server/db";
import { baseUrl, configured, env } from "@/lib/server/env";
import { cancel, getSubscriber, processDue } from "@/lib/server/flows";
import { one, readBody, reply, sameOrigin } from "@/lib/server/http";
import { send } from "@/lib/server/mailer";
import { clean, cleanMultiline } from "@/lib/server/security";

export const dynamic = "force-dynamic";

/** Paso 2: disponibilidad y contexto. Completar detiene el recordatorio y los correos pendientes. */
export async function POST(req: Request) {
  const { body, isForm } = await readBody(req);
  const tok = one(body, "b");
  const fail = (message: string, status = 400) => reply(req, isForm, { ok: false, message }, `/entrevista?b=${encodeURIComponent(tok)}&error=${encodeURIComponent(message)}`, status);
  if (!sameOrigin(req)) return fail("Origen no permitido.", 403);
  if (!configured().database) return fail("La solicitud en línea todavía no está activa.", 503);
  if (!tok || tok.length > 100) return fail("Solicitud no encontrada.");
  const preferred = clean(one(body, "preferred"), 200) || null;
  const message = cleanMultiline(one(body, "message"), 1500) || null;
  if (!preferred && !message) return fail("Cuéntame tu disponibilidad o el desafío.");

  await ensureSchema();
  const sql = db();
  const [b] = (await sql`update bookings set status = 'completed', completed_at = now(), preferred = ${preferred}, message = ${message}
    where token = ${tok} and status = 'started' and created_at > now() - interval '30 days'
    returning email, name, company, role`) as { email: string; name: string; company: string | null; role: string | null }[];
  if (!b) return fail("La solicitud ya se completó o venció.", 410);

  // La conversión detiene el flujo.
  await sql`update flow_runs set status = 'cancelled' where ref = ${tok} and flow = 'carrito' and status = 'scheduled'`;
  await cancel(b.email, ["contenido", "caso"]);

  const sub = await getSubscriber(b.email);
  await send({ to: b.email, email: bookingConfirmEmail({ baseUrl: baseUrl(), name: b.name, preferred, bookingUrl: site.bookingUrl }), idempotencyKey: `booking-${tok}` });
  if (env.notify) {
    await send({ to: env.notify, email: notifyEmail({ ...b, preferred, message, subscribed: sub?.status === "confirmed" }), idempotencyKey: `notify-${tok}`, replyTo: b.email });
  }
  after(() => processDue(3).catch(() => {}));
  return reply(req, isForm, { ok: true }, "/entrevista?estado=ok");
}
