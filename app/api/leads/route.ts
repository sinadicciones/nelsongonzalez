import { after } from "next/server";
import { audiences, budgetLabel, budgetOpen, budgets, industries, isModality, labelOf, LEAD_CONSENT, modalities, teams, timelines, workModes } from "@/content/leadForm";
import { leadBriefEmail } from "@/lib/email/templates";
import { ensureSchema, db } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";
import { cancel, processDue, schedule } from "@/lib/server/flows";
import { one, readBody, reply, sameOrigin } from "@/lib/server/http";
import { send } from "@/lib/server/mailer";
import { clean, cleanMultiline, clientIpHash, normEmail, rateLimit, token, validEmail } from "@/lib/server/security";

export const dynamic = "force-dynamic";

/** Solo valores de la lista; cualquier otro se descarta. */
const pick = (v: string, ids: string[]) => (ids.includes(v) ? v : null);
const url = (v: string) => {
  const s = clean(v, 200);
  if (!s) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    return /^https?:$/.test(u.protocol) && u.hostname.includes(".") ? u.toString().slice(0, 200) : null;
  } catch {
    return null;
  }
};

/**
 * Formulario previo a la reunión. Guarda el prospecto, envía el briefing a Nelson
 * y devuelve una referencia para continuar al calendario con los datos precargados.
 * No inicia comunicaciones de marketing: el consentimiento es solo para esta solicitud.
 */
export async function POST(req: Request) {
  const { body, isForm } = await readBody(req);
  const fail = (message: string, status = 400) => reply(req, isForm, { ok: false, message }, `/agendar-reunion?error=${encodeURIComponent(message)}`, status);
  if (!sameOrigin(req)) return fail("Origen no permitido.", 403);
  if (one(body, "website_hp")) return reply(req, isForm, { ok: true, ref: "" }, "/agendar-reunion");

  const modality = one(body, "modality");
  if (!isModality(modality)) return fail("Elige cómo te gustaría trabajar conmigo.");
  const m = modalities.find((x) => x.id === modality)!;

  const name = clean(one(body, "name"), 80);
  const email = normEmail(one(body, "email"));
  const company = clean(one(body, "company"), 120);
  const need = cleanMultiline(one(body, "need"), 1500);
  if (!name) return fail("Falta tu nombre.");
  if (!validEmail(email)) return fail("Revisa la dirección de correo.");
  if (!company) return fail("Falta el nombre de tu empresa.");
  if (!need) return fail("Cuéntame brevemente qué necesitas.");
  if (one(body, "consent") !== "on" && one(body, "consent") !== "true") return fail("Necesito tu autorización para usar estos datos en la reunión.");

  const lead = {
    modality,
    name,
    email,
    company,
    role: clean(one(body, "role"), 120) || null,
    phone: clean(one(body, "phone"), 40).replace(/[^\d+\s()-]/g, "") || null,
    website: url(one(body, "website")),
    industry: pick(one(body, "industry"), industries.map((o) => o.id)),
    audience: pick(one(body, "audience"), audiences.map((o) => o.id)),
    team: modality === "direccion" ? pick(one(body, "team"), teams.map((o) => o.id)) : null,
    need,
    challenge: cleanMultiline(one(body, "challenge"), 1500) || null,
    goal: clean(one(body, "goal"), 300) || null,
    timeline: pick(one(body, "timeline"), timelines.map((o) => o.id)),
    budget: pick(one(body, "budget"), [...budgets[modality].options, ...budgetOpen].map((o) => o.id)),
    workMode: pick(one(body, "work_mode"), workModes.map((o) => o.id)),
    variant: pick(one(body, "variant"), ["A", "B"]),
    reminder: one(body, "reminder") === "on" || one(body, "reminder") === "true",
  };

  // Sin base de datos el visitante igual puede agendar (el calendario no depende de esto).
  if (!configured().database) return reply(req, isForm, { ok: true, ref: "", stored: false }, "/agendar-reunion");

  await ensureSchema();
  if (!(await rateLimit(`lead:ip:${clientIpHash(req)}`, 6, 60))) return fail("Demasiados intentos. Prueba más tarde.", 429);

  const ref = token(12);
  await db()`insert into leads (token, modality, name, email, company, role, phone, website, industry, audience, team, need, challenge, goal, timeline, budget, work_mode, consent_text, variant, reminder_consent)
    values (${ref}, ${lead.modality}, ${lead.name}, ${lead.email}, ${lead.company}, ${lead.role}, ${lead.phone}, ${lead.website}, ${lead.industry}, ${lead.audience}, ${lead.team}, ${lead.need}, ${lead.challenge}, ${lead.goal}, ${lead.timeline}, ${lead.budget}, ${lead.workMode}, ${LEAD_CONSENT}, ${lead.variant}, ${lead.reminder})`;

  // La conversión detiene los correos de marketing pendientes para esta dirección.
  await cancel(email, ["contenido", "caso", "carrito"]);
  // Carrito abandonado: si lo autorizó, un único recordatorio a las 24 h por si no elige horario.
  if (lead.reminder) await schedule(email, "carrito", ref);
  after(() => processDue(3).catch(() => {}));

  if (env.notify) {
    const brief = leadBriefEmail({
      ref,
      modality: m.label,
      name: lead.name,
      email: lead.email,
      company: lead.company,
      role: lead.role,
      phone: lead.phone,
      website: lead.website,
      industry: labelOf(industries, lead.industry),
      audience: labelOf(audiences, lead.audience),
      team: labelOf(teams, lead.team),
      needQuestion: m.question,
      need: lead.need,
      challenge: lead.challenge,
      goal: lead.goal,
      timeline: labelOf(timelines, lead.timeline),
      budget: budgetLabel(modality, lead.budget),
      workMode: labelOf(workModes, lead.workMode),
      variant: lead.variant,
    });
    after(() => send({ to: env.notify, email: brief, idempotencyKey: `lead-${ref}`, replyTo: lead.email }).then(() => undefined).catch(() => {}));
  }
  return reply(req, isForm, { ok: true, ref, stored: true }, "/agendar-reunion");
}
