import { after } from "next/server";
import { engineLabel, overallScore, presenceScore, type Check, type GeoAnswer, type GeoInput, type GeoReport } from "@/content/geo";
import { geoAuditEmail } from "@/lib/email/templates";
import { ensureSchema, db } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";
import { one, readBody, reply, sameOrigin } from "@/lib/server/http";
import { send } from "@/lib/server/mailer";
import { clean, clientIpHash, normEmail, rateLimit, validEmail } from "@/lib/server/security";

export const dynamic = "force-dynamic";

const PATH = "/auditoria-visibilidad-ia";

/** Envía a Nelson una auditoría ya hecha, con el nombre y el correo que el visitante entrega (solo viajan en el correo). */
export async function POST(req: Request) {
  const { body, isForm } = await readBody(req);
  const failMsg = (message: string, status = 400) => reply(req, isForm, { ok: false, message }, PATH, status);
  if (!sameOrigin(req)) return failMsg("Origen no permitido.", 403);
  if (one(body, "website_hp")) return reply(req, isForm, { ok: true }, PATH);

  const ref = clean(one(body, "ref"), 40);
  const name = clean(one(body, "name"), 80);
  const email = normEmail(one(body, "email"));
  if (!name) return failMsg("Falta tu nombre.");
  if (!validEmail(email)) return failMsg("Revisa la dirección de correo.");
  if (one(body, "consent") !== "on" && one(body, "consent") !== "true") return failMsg("Necesito tu autorización para enviarle la auditoría a Nelson.");
  if (!configured().database || !env.notify) return failMsg("El envío no está disponible ahora. Puedes agendar directamente.", 503);

  await ensureSchema();
  if (!(await rateLimit(`geo-send:${clientIpHash(req)}`, 4, 60))) return failMsg("Demasiados intentos. Prueba más tarde.", 429);
  const rows = (await db()`update geo_audits set sent_at = now() where token = ${ref} and sent_at is null and created_at > now() - interval '2 days'
    returning input, scan, answers, report`) as { input: GeoInput; scan: { checks: Check[]; tech: number }; answers: (GeoAnswer | null)[]; report: GeoReport | null }[];
  if (!rows.length) return failMsg("Esta auditoría ya se envió o expiró.", 409);
  const { input, scan, answers, report } = rows[0];
  const presence = presenceScore(answers);

  const mail = geoAuditEmail({ ref, name, email, input, checks: scan.checks, tech: scan.tech, presence, overall: overallScore(scan.tech, presence), answers: answers.filter((a): a is GeoAnswer => !!a && !a.error).map((a) => ({ ...a, query: a.engine ? `[${engineLabel[a.engine]}] ${a.query}` : a.query })), report });
  after(() => send({ to: env.notify, email: mail, idempotencyKey: `geo-${ref}`, replyTo: email }).then(() => undefined).catch(() => {}));
  return reply(req, isForm, { ok: true }, PATH);
}
