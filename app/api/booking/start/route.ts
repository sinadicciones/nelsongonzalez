import { after } from "next/server";
import { ensureSchema, db } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { cancel, processDue, schedule } from "@/lib/server/flows";
import { one, readBody, reply, sameOrigin } from "@/lib/server/http";
import { clean, clientIpHash, normEmail, rateLimit, token, validEmail } from "@/lib/server/security";

export const dynamic = "force-dynamic";

/** Paso 1 de la solicitud de entrevista: quién eres. */
export async function POST(req: Request) {
  const { body, isForm } = await readBody(req);
  const fail = (message: string, status = 400) => reply(req, isForm, { ok: false, message }, `/entrevista?error=${encodeURIComponent(message)}`, status);
  if (!sameOrigin(req)) return fail("Origen no permitido.", 403);
  if (!configured().database) return fail("La solicitud en línea todavía no está activa.", 503);
  if (one(body, "website")) return reply(req, isForm, { ok: true, token: "" }, "/entrevista");

  const name = clean(one(body, "name"), 80);
  const email = normEmail(one(body, "email"));
  const company = clean(one(body, "company"), 120) || null;
  const role = clean(one(body, "role"), 120) || null;
  const reminder = one(body, "reminder") === "on";
  if (!name) return fail("Falta tu nombre.");
  if (!validEmail(email)) return fail("Revisa la dirección de correo.");

  await ensureSchema();
  if (!(await rateLimit(`book:ip:${clientIpHash(req)}`, 8, 60))) return fail("Demasiados intentos. Prueba más tarde.", 429);

  const tok = token();
  await db()`insert into bookings (token, email, name, company, role, reminder_consent) values (${tok}, ${email}, ${name}, ${company}, ${role}, ${reminder})`;
  // Un solo recordatorio por persona: el inicio más reciente reemplaza a los anteriores.
  await cancel(email, ["carrito"]);
  if (reminder) await schedule(email, "carrito", tok);
  after(() => processDue(3).catch(() => {}));
  return reply(req, isForm, { ok: true, token: tok }, `/entrevista?b=${encodeURIComponent(tok)}`);
}
