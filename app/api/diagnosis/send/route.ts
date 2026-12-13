import { after } from "next/server";
import { answerText, modalityLabel, questions, type DxAnswers, type DxReport } from "@/content/diagnosis";
import { diagnosisEmail } from "@/lib/email/templates";
import { ensureSchema, db } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";
import { one, readBody, reply, sameOrigin } from "@/lib/server/http";
import { send } from "@/lib/server/mailer";
import { clean, clientIpHash, normEmail, rateLimit, validEmail } from "@/lib/server/security";

export const dynamic = "force-dynamic";

/**
 * Envía a Nelson un diagnóstico ya generado, con el nombre y el correo que el visitante entrega.
 * Los datos de contacto viajan solo en el correo: no se guardan en la base.
 */
export async function POST(req: Request) {
  const { body, isForm } = await readBody(req);
  const fail = (message: string, status = 400) => reply(req, isForm, { ok: false, message }, "/diagnostico-ia", status);
  if (!sameOrigin(req)) return fail("Origen no permitido.", 403);
  if (one(body, "website_hp")) return reply(req, isForm, { ok: true }, "/diagnostico-ia");

  const ref = clean(one(body, "ref"), 40);
  const name = clean(one(body, "name"), 80);
  const email = normEmail(one(body, "email"));
  const company = clean(one(body, "company"), 120) || null;
  if (!name) return fail("Falta tu nombre.");
  if (!validEmail(email)) return fail("Revisa la dirección de correo.");
  if (one(body, "consent") !== "on" && one(body, "consent") !== "true") return fail("Necesito tu autorización para enviarle el diagnóstico a Nelson.");
  if (!configured().database || !env.notify) return fail("El envío no está disponible ahora. Puedes agendar directamente.", 503);

  await ensureSchema();
  if (!(await rateLimit(`dx-send:${clientIpHash(req)}`, 4, 60))) return fail("Demasiados intentos. Prueba más tarde.", 429);
  const rows = (await db()`update diagnoses set sent_at = now() where token = ${ref} and sent_at is null and created_at > now() - interval '2 days' returning answers, report`) as { answers: DxAnswers; report: DxReport }[];
  if (!rows.length) return fail("Este diagnóstico ya se envió o expiró.", 409);
  const { answers, report } = rows[0];

  const mail = diagnosisEmail({
    ref, name, email, company,
    answers: questions.filter((q) => answers[q.id]).map((q) => [q.q, answerText(q, answers[q.id])]),
    report: { ...report, modality: modalityLabel[report.modality] ?? report.modality },
  });
  after(() => send({ to: env.notify, email: mail, idempotencyKey: `dx-${ref}`, replyTo: email }).then(() => undefined).catch(() => {}));
  return reply(req, isForm, { ok: true }, "/diagnostico-ia");
}
