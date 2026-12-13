import { ensureSchema, db } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { readBody, reply, one } from "@/lib/server/http";

export const dynamic = "force-dynamic";

/**
 * Baja. Acepta:
 *  - POST de un clic (RFC 8058) desde el cliente de correo: ?t=… con cuerpo List-Unsubscribe=One-Click.
 *  - POST del formulario de /baja.
 * `t` = token de suscriptor · `b` = token de una solicitud de reunión o de entrevista (solo cancela el recordatorio).
 */
export async function POST(req: Request) {
  const url = new URL(req.url);
  const { body, isForm } = await readBody(req);
  const oneClick = one(body, "List-Unsubscribe") === "One-Click";
  const t = url.searchParams.get("t") || one(body, "t");
  const b = url.searchParams.get("b") || one(body, "b");
  const fail = () => (oneClick ? new Response("Invalid", { status: 400 }) : reply(req, isForm, { ok: false }, "/baja?estado=invalido", 400));
  if (!configured().database || (!t && !b) || (t ?? b).length > 100) return fail();

  await ensureSchema();
  const sql = db();
  let found = false;
  if (t) {
    const rows = (await sql`update subscribers set status = 'unsubscribed', unsubscribed_at = now(), updated_at = now() where unsub_token = ${t} and status <> 'unsubscribed' returning email`) as { email: string }[];
    const exists = rows.length || ((await sql`select 1 from subscribers where unsub_token = ${t}`) as unknown[]).length;
    if (rows[0]) await sql`update flow_runs set status = 'cancelled' where email = ${rows[0].email} and status = 'scheduled'`;
    found = !!exists;
  } else if (b) {
    const rows = [
      ...((await sql`update leads set reminder_consent = false where token = ${b} returning email`) as { email: string }[]),
      ...((await sql`update bookings set reminder_consent = false where token = ${b} returning email`) as { email: string }[]),
    ];
    if (rows[0]) await sql`update flow_runs set status = 'cancelled' where ref = ${b} and flow = 'carrito' and status = 'scheduled'`;
    found = rows.length > 0;
  }
  if (!found) return fail();
  if (oneClick) return new Response("OK", { status: 200 });
  return reply(req, isForm, { ok: true }, `/baja?estado=${b ? "recordatorio" : "ok"}`);
}
