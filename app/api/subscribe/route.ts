import { after } from "next/server";
import { CONSENT_TEXT, interestIds, type InterestId } from "@/content/automation";
import { confirmEmail, variantOf } from "@/lib/email/templates";
import { ensureSchema, db } from "@/lib/server/db";
import { baseUrl, configured } from "@/lib/server/env";
import { processDue } from "@/lib/server/flows";
import { many, one, readBody, reply, sameOrigin } from "@/lib/server/http";
import { send } from "@/lib/server/mailer";
import { clean, clientIpHash, normEmail, rateLimit, sha256, token, validEmail } from "@/lib/server/security";

export const dynamic = "force-dynamic";

const OK = { ok: true, message: "Revisa tu correo: te envié un enlace para confirmar." };

export async function POST(req: Request) {
  const { body, isForm } = await readBody(req);
  const back = "/confirmar?enviado=1";
  const from = clean(one(body, "source"), 40) === "home" ? "/" : "/lab/automatizacion";
  const fail = (message: string, status = 400) => reply(req, isForm, { ok: false, message }, `${from}?error=${encodeURIComponent(message)}#suscribirse`, status);

  if (!sameOrigin(req)) return fail("Origen no permitido.", 403);
  if (!configured().database || !configured().resend || !configured().from) return fail("La suscripción todavía no está activa.", 503);
  // Honeypot: los bots llenan el campo oculto; respondemos como si todo estuviera bien.
  if (one(body, "website")) return reply(req, isForm, OK, back);

  const email = normEmail(one(body, "email"));
  const name = clean(one(body, "name"), 80) || null;
  const interests = many(body, "interests").filter((i): i is InterestId => (interestIds as string[]).includes(i)).slice(0, 7);
  if (!validEmail(email)) return fail("Revisa la dirección de correo.");
  if (one(body, "consent") !== "on") return fail("Necesito tu consentimiento para enviarte correos.");

  await ensureSchema();
  const sql = db();
  if (!(await rateLimit(`sub:ip:${clientIpHash(req)}`, 5, 60)) || !(await rateLimit(`sub:email:${sha256(email)}`, 3, 60 * 24))) {
    return fail("Demasiados intentos. Prueba más tarde.", 429);
  }

  const [existing] = (await sql`select id, status, confirm_sent_at from subscribers where email = ${email}`) as { id: number; status: string; confirm_sent_at: string | null }[];
  // Mismo mensaje en todos los casos: no revelamos si una dirección ya está suscrita.
  if (existing && (existing.status === "confirmed" || existing.status === "bounced" || existing.status === "complained")) return reply(req, isForm, OK, back);

  const confirmTok = token();
  const unsubTok = token();
  if (existing) {
    await sql`update subscribers set name = coalesce(${name}, name), interests = ${interests}, status = 'pending', confirm_hash = ${sha256(confirmTok)}, confirm_sent_at = now(), consent_text = ${CONSENT_TEXT}, consent_at = now(), updated_at = now() where id = ${existing.id}`;
  } else {
    await sql`insert into subscribers (email, name, interests, status, confirm_hash, confirm_sent_at, unsub_token, consent_text, source, variant)
      values (${email}, ${name}, ${interests}, 'pending', ${sha256(confirmTok)}, now(), ${unsubTok}, ${CONSENT_TEXT}, ${clean(one(body, "source"), 40) || "lab-automatizacion"}, ${variantOf(email)})`;
  }

  const confirmUrl = `${baseUrl()}/confirmar?t=${encodeURIComponent(confirmTok)}`;
  const r = await send({ to: email, email: confirmEmail({ baseUrl: baseUrl(), name, confirmUrl, interests }), idempotencyKey: `confirm-${sha256(confirmTok)}` });
  if (!r.ok) return fail("No pude enviar el correo de confirmación. Prueba en unos minutos.", 502);

  after(() => processDue(3).catch(() => {}));
  return reply(req, isForm, OK, back);
}
