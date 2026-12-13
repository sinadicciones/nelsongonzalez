import { after } from "next/server";
import { ensureSchema, db } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { getSubscriber, processDue, schedule, sendWelcome } from "@/lib/server/flows";
import { one, readBody, reply, sameOrigin } from "@/lib/server/http";
import { sha256 } from "@/lib/server/security";

export const dynamic = "force-dynamic";

/**
 * Confirmación del doble opt-in. Se hace con POST (botón en /confirmar) y no al abrir el enlace,
 * para que los escáneres de enlaces de los servidores de correo no confirmen por la persona.
 */
export async function POST(req: Request) {
  const { body, isForm } = await readBody(req);
  const fail = (message: string, status = 400) => {
    console.warn("[confirm] rechazado:", status, message);
    return reply(req, isForm, { ok: false, message }, `/confirmar?estado=${status === 410 ? "invalido" : "error"}`, status);
  };
  if (!sameOrigin(req)) return fail("Origen no permitido.", 403);
  if (!configured().database) return fail("No disponible.", 503);
  const tok = one(body, "t");
  if (!tok || tok.length > 100) return fail("Enlace inválido.");

  await ensureSchema();
  const sql = db();
  const [row] = (await sql`update subscribers set status = 'confirmed', confirmed_at = now(), confirm_hash = null, updated_at = now()
    where confirm_hash = ${sha256(tok)} and status = 'pending' and confirm_sent_at > now() - interval '7 days'
    returning email`) as { email: string }[];
  if (!row) return fail("El enlace ya se usó o venció.", 410);

  const s = (await getSubscriber(row.email))!;
  await sendWelcome(s);
  await sql`insert into flow_runs (email, flow, ref, status, scheduled_for, sent_at) values (${s.email}, 'bienvenida', '', 'sent', now(), now()) on conflict do nothing`;
  await schedule(s.email, "contenido");
  await schedule(s.email, "caso");
  after(() => processDue(3).catch(() => {}));
  return reply(req, isForm, { ok: true }, "/confirmar?estado=ok");
}
