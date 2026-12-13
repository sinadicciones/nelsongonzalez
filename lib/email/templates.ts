/**
 * Plantillas de correo. Funciones puras: sin acceso a red ni a secretos.
 * Las usa el servidor para enviar y el simulador del laboratorio para previsualizar.
 * Cada correo incluye «Detrás de este email»: la automatización se explica a sí misma.
 */
import { getFlow, getInterest, interests as allInterests, type FlowId, type InterestId } from "@/content/automation";
import { getProject } from "@/content/projects";

export type Behind = {
  trigger: string;
  condition: string;
  segment: string;
  tech: string;
  objective: string;
  skills: string;
  variant: string;
};

export type EmailOut = { flow: FlowId; subject: string; preheader: string; html: string; text: string; behind: Behind };

type Base = { baseUrl: string; name?: string | null; unsubUrl?: string };

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const firstName = (n?: string | null) => (n ? n.trim().split(/\s+/)[0] : "");
const hi = (n?: string | null) => (firstName(n) ? `Hola, ${esc(firstName(n))}:` : "Hola:");
const hiText = (n?: string | null) => (firstName(n) ? `Hola, ${firstName(n)}:` : "Hola:");
const abs = (baseUrl: string, href: string) => (href.startsWith("http") ? href : `${baseUrl}${href}`);
const labels = (ids: InterestId[]) => ids.map((i) => getInterest(i)?.label).filter(Boolean).join(", ") || "sin intereses elegidos";

/** Variante A/B determinística por dirección (la misma persona ve siempre la misma). */
export function variantOf(email: string): "A" | "B" {
  let h = 0;
  for (const ch of email.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % 2 === 0 ? "A" : "B";
}

const TECH = "Next.js · Neon Postgres · Resend · Vercel Cron";

function behindRows(b: Behind) {
  const rows: [string, string][] = [
    ["Trigger", b.trigger],
    ["Condición", b.condition],
    ["Segmentación", b.segment],
    ["Tecnología", b.tech],
    ["Objetivo", b.objective],
    ["Skills", b.skills],
    ["Variante", b.variant],
  ];
  return rows
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;color:#8a8a8a;font:11px/1.5 ui-monospace,Menlo,monospace;text-transform:uppercase;letter-spacing:.08em;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:6px 0;color:#e8e8e3;font:13px/1.5 -apple-system,Segoe UI,Roboto,sans-serif">${esc(v)}</td></tr>`)
    .join("");
}

function layout({ code, preheader, body, behind, footer }: { code: string; preheader: string; body: string; behind: Behind; footer: string }) {
  return `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light dark"><title>The Nelson Experiment</title></head>
<body style="margin:0;padding:0;background:#f2f2ee">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2ee"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:580px">
<tr><td style="background:#0a0a0a;padding:18px 24px"><span style="color:#C1FF38;font:600 12px/1 ui-monospace,Menlo,monospace;letter-spacing:.18em">THE NELSON EXPERIMENT</span><span style="float:right;color:#8a8a8a;font:11px/1 ui-monospace,Menlo,monospace">FLOW-${esc(code)}</span></td></tr>
<tr><td style="background:#ffffff;padding:32px 24px;color:#141414;font:16px/1.6 -apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif">${body}</td></tr>
<tr><td style="background:#0a0a0a;padding:22px 24px">
<p style="margin:0 0 10px;color:#C1FF38;font:600 11px/1 ui-monospace,Menlo,monospace;letter-spacing:.18em">DETRÁS DE ESTE EMAIL</p>
<table role="presentation" cellpadding="0" cellspacing="0">${behindRows(behind)}</table>
</td></tr>
<tr><td style="padding:18px 24px;color:#6b6b6b;font:12px/1.6 -apple-system,Segoe UI,Roboto,sans-serif">${footer}</td></tr>
</table></td></tr></table></body></html>`;
}

const btn = (href: string, label: string) =>
  `<p style="margin:28px 0"><a href="${esc(href)}" style="display:inline-block;background:#0a0a0a;color:#C1FF38;text-decoration:none;font:600 15px/1 -apple-system,Segoe UI,Roboto,sans-serif;padding:14px 22px">${esc(label)}</a></p>`;

const marketingFooter = (unsubUrl?: string) =>
  `Recibes este correo porque te suscribiste y confirmaste en nelsongonzalez.online.${unsubUrl ? ` <a href="${esc(unsubUrl)}" style="color:#6b6b6b">Darme de baja</a>.` : ""}`;

const behindText = (b: Behind) =>
  `\n\n— DETRÁS DE ESTE EMAIL —\nTrigger: ${b.trigger}\nCondición: ${b.condition}\nSegmentación: ${b.segment}\nTecnología: ${b.tech}\nObjetivo: ${b.objective}\nSkills: ${b.skills}\nVariante: ${b.variant}`;

/* ───────── 000 · Confirmación (doble opt-in) ───────── */

export function confirmEmail({ baseUrl, name, confirmUrl, interests }: Base & { confirmUrl: string; interests: InterestId[] }): EmailOut {
  const f = getFlow("confirmacion");
  const behind: Behind = {
    trigger: f.trigger,
    condition: f.condition,
    segment: `Intereses declarados: ${labels(interests)}`,
    tech: TECH,
    objective: "Verificar que la dirección es tuya antes de enviarte cualquier otra cosa.",
    skills: "Email marketing · Privacidad por diseño",
    variant: "Única (los correos transaccionales no se testean)",
  };
  const body = `<p style="margin:0 0 16px">${hi(name)}</p>
<p style="margin:0 0 16px">Pediste unirte al experimento. Antes de enviarte nada, necesito saber que esta dirección es tuya.</p>
${btn(confirmUrl, "Confirmar mi suscripción")}
<p style="margin:0;color:#6b6b6b;font-size:14px">Si no fuiste tú, ignora este correo: sin confirmación no recibirás nada más. El enlace vence en 7 días.</p>`;
  return {
    flow: f.id,
    subject: "Confirma tu suscripción a The Nelson Experiment",
    preheader: "Un clic para confirmar. Sin confirmación, no recibirás nada más.",
    html: layout({ code: f.code, preheader: "Un clic para confirmar.", body, behind, footer: "Correo transaccional enviado por una solicitud hecha en nelsongonzalez.online." }),
    text: `${hiText(name)}\n\nPediste unirte al experimento. Confirma tu dirección aquí:\n${confirmUrl}\n\nSi no fuiste tú, ignora este correo. El enlace vence en 7 días.${behindText(behind)}`,
    behind,
  };
}

/* ───────── 001 · Bienvenida ───────── */

export function welcomeEmail({ baseUrl, name, interests, unsubUrl, variant }: Base & { interests: InterestId[]; variant: "A" | "B" }): EmailOut {
  const f = getFlow("bienvenida");
  const subject = variant === "A" ? "Ya eres parte del experimento" : "Este correo también es un experimento";
  const behind: Behind = {
    trigger: f.trigger,
    condition: f.condition,
    segment: `Intereses: ${labels(interests)}`,
    tech: TECH,
    objective: "Dar la bienvenida y anticipar qué llegará y cuándo, para que nada sea sorpresa.",
    skills: "Email marketing · Copywriting · Lifecycle marketing",
    variant: `${variant} · asunto «${subject}» (asignación determinística por dirección)`,
  };
  const body = `<p style="margin:0 0 16px">${hi(name)}</p>
<p style="margin:0 0 16px">Confirmaste. Bienvenida, bienvenido: desde este momento eres parte de una automatización real, y cada correo te va a mostrar cómo funciona por dentro.</p>
<p style="margin:0 0 16px"><strong>Qué viene:</strong></p>
<ul style="margin:0 0 16px;padding-left:20px"><li>En 2 días, contenido sobre <strong>${esc(labels(interests.slice(0, 2)))}</strong>.</li><li>En 5 días, el caso de estudio más cercano a lo que te interesa.</li><li>Y nada más. Tres correos en total.</li></ul>
<p style="margin:0 0 16px">Si en el camino quieres conversar sobre un proyecto, pedir una reunión detiene automáticamente el resto del flujo.</p>
${btn(`${baseUrl}/agendar-reunion`, "Agendar una reunión")}
<p style="margin:0">Nelson González Rodríguez</p>`;
  return {
    flow: f.id,
    subject,
    preheader: "Tres correos en total. Cada uno explica cómo funciona.",
    html: layout({ code: f.code, preheader: "Tres correos en total. Cada uno explica cómo funciona.", body, behind, footer: marketingFooter(unsubUrl) }),
    text: `${hiText(name)}\n\nConfirmaste. Desde este momento eres parte de una automatización real.\n\nQué viene:\n- En 2 días, contenido sobre ${labels(interests.slice(0, 2))}.\n- En 5 días, el caso de estudio más cercano a lo que te interesa.\n- Y nada más.\n\nAgendar una reunión: ${baseUrl}/agendar-reunion\n\nNelson González Rodríguez${behindText(behind)}${unsubUrl ? `\n\nDarme de baja: ${unsubUrl}` : ""}`,
    behind,
  };
}

/* ───────── 002 · Contenido personalizado ───────── */

export function contentEmail({ baseUrl, name, interests, unsubUrl }: Base & { interests: InterestId[] }): EmailOut {
  const f = getFlow("contenido");
  const it = getInterest(interests[0]) ?? allInterests[0];
  const extra = interests.slice(1, 3).map(getInterest).filter((x): x is NonNullable<typeof x> => !!x);
  const behind: Behind = {
    trigger: f.trigger,
    condition: f.condition,
    segment: interests.length ? `Primer interés elegido: ${it.label}${extra.length ? ` · también: ${extra.map((e) => e.label).join(", ")}` : ""}` : "Sin intereses: contenido por defecto (Growth)",
    tech: TECH,
    objective: "Entregar valor antes de pedir algo: contenido elegido por ti, no por un calendario editorial.",
    skills: "Segmentación · Content marketing · Personalización",
    variant: "Única",
  };
  const body = `<p style="margin:0 0 16px">${hi(name)}</p>
<p style="margin:0 0 8px;color:#6b6b6b;font:12px/1.4 ui-monospace,Menlo,monospace;text-transform:uppercase;letter-spacing:.1em">Porque elegiste ${esc(it.label)}</p>
<h1 style="margin:0 0 16px;font:600 26px/1.15 -apple-system,Segoe UI,Roboto,sans-serif">${esc(it.content.title)}</h1>
<p style="margin:0 0 16px">${esc(it.content.body)}</p>
${btn(abs(baseUrl, it.content.href), it.content.cta)}
${extra.length ? `<p style="margin:0 0 8px"><strong>También elegiste:</strong></p><ul style="margin:0 0 16px;padding-left:20px">${extra.map((e) => `<li><a href="${esc(abs(baseUrl, e.content.href))}" style="color:#141414">${esc(e.content.title)}</a></li>`).join("")}</ul>` : ""}
<p style="margin:0">Nelson</p>`;
  return {
    flow: f.id,
    subject: `${it.content.title} · elegido por ti`,
    preheader: `Porque marcaste ${it.label} al suscribirte.`,
    html: layout({ code: f.code, preheader: `Porque marcaste ${it.label} al suscribirte.`, body, behind, footer: marketingFooter(unsubUrl) }),
    text: `${hiText(name)}\n\nPorque elegiste ${it.label}:\n\n${it.content.title}\n${it.content.body}\n${abs(baseUrl, it.content.href)}\n\nNelson${behindText(behind)}${unsubUrl ? `\n\nDarme de baja: ${unsubUrl}` : ""}`,
    behind,
  };
}

/* ───────── 004 · Caso de estudio relevante ───────── */

export function caseEmail({ baseUrl, name, interests, unsubUrl }: Base & { interests: InterestId[] }): EmailOut {
  const f = getFlow("caso");
  const it = getInterest(interests[0]) ?? allInterests[0];
  const p = getProject(it.caseSlug)!;
  const url = `${baseUrl}/proyectos/${p.slug}`;
  const behind: Behind = {
    trigger: f.trigger,
    condition: f.condition,
    segment: `Interés «${it.label}» → caso ${p.name}`,
    tech: TECH,
    objective: "Pasar de la idea a la prueba: un proyecto real relacionado con lo que te interesa.",
    skills: "Storytelling · Segmentación · Marketing de contenidos",
    variant: "Única",
  };
  const body = `<p style="margin:0 0 16px">${hi(name)}</p>
<p style="margin:0 0 8px;color:#6b6b6b;font:12px/1.4 ui-monospace,Menlo,monospace;text-transform:uppercase;letter-spacing:.1em">Caso de estudio · ${esc(p.name)}</p>
<h1 style="margin:0 0 16px;font:600 26px/1.15 -apple-system,Segoe UI,Roboto,sans-serif">${esc(p.headline)}</h1>
<p style="margin:0 0 16px">${esc(it.caseWhy)}</p>
<p style="margin:0 0 16px;color:#444">${esc(p.problem.startsWith("Pendiente") ? p.summary : p.problem)}</p>
${btn(url, `Leer el caso ${p.name}`)}
<p style="margin:0 0 16px">Este es el último correo del flujo. Si te hizo sentido, conversemos.</p>
<p style="margin:0 0 16px"><a href="${esc(baseUrl)}/agendar-reunion" style="color:#141414">Agendar una reunión →</a></p>
<p style="margin:0">Nelson</p>`;
  return {
    flow: f.id,
    subject: `${p.name}: ${p.headline}`,
    preheader: "El último correo del flujo. Un caso real, relacionado con lo que elegiste.",
    html: layout({ code: f.code, preheader: "El último correo del flujo.", body, behind, footer: marketingFooter(unsubUrl) }),
    text: `${hiText(name)}\n\nCaso de estudio · ${p.name}\n${p.headline}\n\n${it.caseWhy}\n${url}\n\nAgendar una reunión: ${baseUrl}/agendar-reunion\n\nNelson${behindText(behind)}${unsubUrl ? `\n\nDarme de baja: ${unsubUrl}` : ""}`,
    behind,
  };
}

/* ───────── 003 · Carrito abandonado ───────── */

export function abandonEmail({ baseUrl, name, resumeUrl, optOutUrl, kind = "reunion" }: Base & { resumeUrl: string; optOutUrl: string; kind?: "reunion" | "entrevista" }): EmailOut {
  const f = getFlow("carrito");
  const meeting = kind === "reunion";
  const behind: Behind = {
    trigger: meeting ? f.trigger : "Solicitud de oportunidad profesional iniciada y no terminada",
    condition: f.condition,
    segment: meeting ? "Personas que contaron su proyecto y no eligieron horario" : "Personas que iniciaron una solicitud en /entrevista y no la terminaron",
    tech: TECH,
    objective: "Recuperar una conversión interrumpida, una sola vez y con permiso.",
    skills: "Marketing automation · Recuperación de carrito · CRO",
    variant: "Única",
  };
  const line = meeting
    ? "Esta vez no quedaron zapatillas en el carrito: quedó pendiente la conversación sobre tu proyecto. Ya tengo el contexto que me diste; solo falta elegir el horario."
    : "Esta vez no quedaron zapatillas en el carrito: quedó una solicitud a medio camino.";
  const cta = meeting ? "Elegir horario" : "Terminar la solicitud";
  const subject = meeting ? "¿Dejaste tu reunión a medio agendar?" : "¿Dejaste algo en el carrito?";
  const pre = meeting ? "Solo falta elegir el horario." : "Tu solicitud quedó a medio camino.";
  const body = `<p style="margin:0 0 16px">${hi(name)}</p>
<p style="margin:0 0 16px">Sí, acabas de activar una automatización de carrito abandonado.</p>
<p style="margin:0 0 16px">${line}</p>
<p style="margin:0 0 16px;font-size:20px"><strong>¿Continuamos donde quedamos?</strong></p>
${btn(resumeUrl, cta)}
<p style="margin:0;color:#6b6b6b;font-size:14px">Pediste este recordatorio en el formulario. Es el único: no recibirás otro.</p>`;
  return {
    flow: f.id,
    subject,
    preheader: pre,
    html: layout({ code: f.code, preheader: pre, body, behind, footer: `Recibes este único recordatorio porque lo autorizaste. <a href="${esc(optOutUrl)}" style="color:#6b6b6b">No quiero recordatorios</a>.` }),
    text: `${hiText(name)}\n\nSí, acabas de activar una automatización de carrito abandonado.\n${line}\n\n¿Continuamos donde quedamos?\n${resumeUrl}\n\nEs el único recordatorio.${behindText(behind)}\n\nNo quiero recordatorios: ${optOutUrl}`,
    behind,
  };
}

/* ───────── 005 · Solicitud recibida ───────── */

export function bookingConfirmEmail({ baseUrl, name, preferred, bookingUrl }: Base & { preferred?: string | null; bookingUrl?: string | null }): EmailOut {
  const f = getFlow("entrevista");
  const behind: Behind = {
    trigger: f.trigger,
    condition: "Formulario completo · se cancelan el recordatorio y los correos pendientes",
    segment: "Personas que solicitaron una entrevista",
    tech: TECH,
    objective: "Confirmar la recepción al instante y dejar claro el siguiente paso.",
    skills: "Customer experience · Automatización · Ventas consultivas",
    variant: "Única",
  };
  const body = `<p style="margin:0 0 16px">${hi(name)}</p>
<p style="margin:0 0 16px">Recibí tu solicitud de entrevista. Gracias por el interés: la voy a revisar personalmente y te responderé desde mi correo.</p>
${preferred ? `<p style="margin:0 0 16px"><strong>Disponibilidad que indicaste:</strong><br>${esc(preferred)}</p>` : ""}
${bookingUrl ? btn(bookingUrl, "Elegir un horario ahora") : ""}
<p style="margin:0 0 16px">Como solicitaste la entrevista, detuve los correos automáticos pendientes. A partir de aquí, la conversación es entre personas.</p>
<p style="margin:0">Nelson González Rodríguez</p>`;
  return {
    flow: f.id,
    subject: "Recibí tu solicitud de entrevista",
    preheader: "La revisaré personalmente. Detuve los correos automáticos pendientes.",
    html: layout({ code: f.code, preheader: "La revisaré personalmente.", body, behind, footer: `Correo transaccional enviado por tu solicitud en <a href="${esc(baseUrl)}" style="color:#6b6b6b">nelsongonzalez.online</a>.` }),
    text: `${hiText(name)}\n\nRecibí tu solicitud de entrevista. La revisaré personalmente y te responderé desde mi correo.${preferred ? `\n\nDisponibilidad: ${preferred}` : ""}${bookingUrl ? `\n\nElegir horario: ${bookingUrl}` : ""}\n\nDetuve los correos automáticos pendientes.\n\nNelson González Rodríguez${behindText(behind)}`,
    behind,
  };
}

/* ───────── 005-B · Aviso interno ───────── */

export type BookingData = { name: string; email: string; company?: string | null; role?: string | null; preferred?: string | null; message?: string | null; subscribed?: boolean };

export function notifyEmail(b: BookingData): EmailOut {
  const f = getFlow("aviso");
  const behind: Behind = {
    trigger: f.trigger,
    condition: "—",
    segment: b.subscribed ? "Suscriptor confirmado" : "No suscrito",
    tech: TECH,
    objective: "Que ninguna solicitud espere: aviso inmediato con todo el contexto.",
    skills: "Speed to lead",
    variant: "—",
  };
  const row = (k: string, v?: string | null) => (v ? `<tr><td style="padding:4px 12px 4px 0;color:#6b6b6b;vertical-align:top">${k}</td><td style="padding:4px 0">${esc(v)}</td></tr>` : "");
  const body = `<h1 style="margin:0 0 16px;font:600 22px/1.2 -apple-system,Segoe UI,Roboto,sans-serif">Nueva solicitud de entrevista</h1>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px">${row("Nombre", b.name)}${row("Correo", b.email)}${row("Empresa", b.company)}${row("Cargo", b.role)}${row("Disponibilidad", b.preferred)}${row("Mensaje", b.message)}</table>
<p style="margin:20px 0 0;color:#6b6b6b;font-size:14px">Responde este correo para escribirle directamente (reply-to).</p>`;
  return {
    flow: f.id,
    subject: `Entrevista: ${b.name}${b.company ? ` · ${b.company}` : ""}`,
    preheader: "Nueva solicitud desde nelsongonzalez.online",
    html: layout({ code: f.code, preheader: "Nueva solicitud", body, behind, footer: "Aviso interno." }),
    text: `Nueva solicitud de entrevista\nNombre: ${b.name}\nCorreo: ${b.email}\nEmpresa: ${b.company ?? "-"}\nCargo: ${b.role ?? "-"}\nDisponibilidad: ${b.preferred ?? "-"}\nMensaje: ${b.message ?? "-"}`,
    behind,
  };
}

/* ───────── 006 · Briefing comercial (interno) ───────── */

export type LeadBrief = {
  ref: string;
  modality: string;
  name: string;
  email: string;
  company: string;
  role?: string | null;
  phone?: string | null;
  website?: string | null;
  industry?: string | null;
  audience?: string | null;
  team?: string | null;
  needQuestion: string;
  need: string;
  challenge?: string | null;
  goal?: string | null;
  timeline?: string | null;
  budget?: string | null;
  workMode?: string | null;
  variant?: string | null;
};

export function leadBriefEmail(l: LeadBrief): EmailOut {
  const f = getFlow("briefing");
  const behind: Behind = {
    trigger: f.trigger,
    condition: f.condition,
    segment: l.modality,
    tech: "Next.js · Neon Postgres · Resend · Cal.com",
    objective: "Llegar a la reunión con el contexto ya leído: speed to lead y calificación previa.",
    skills: "Lead qualification · Sales intelligence · Marketing automation",
    variant: l.variant ?? "—",
  };
  const rows: [string, string | null | undefined][] = [
    ["Modalidad", l.modality],
    ["Nombre", l.name],
    ["Cargo", l.role],
    ["Empresa", l.company],
    ["Correo", l.email],
    ["Teléfono", l.phone],
    ["Sitio web", l.website],
    ["Industria", l.industry],
    ["Vende a", l.audience],
    ["Equipo de marketing", l.team],
    [l.needQuestion, l.need],
    ["Desafío principal", l.challenge],
    ["Objetivo", l.goal],
    ["Plazo", l.timeline],
    ["Presupuesto estimado", l.budget],
    ["Modalidad de trabajo", l.workMode],
  ];
  const row = ([k, v]: [string, string | null | undefined]) => (v ? `<tr><td style="padding:5px 12px 5px 0;color:#6b6b6b;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:5px 0;white-space:pre-wrap">${esc(v)}</td></tr>` : "");
  const body = `<h1 style="margin:0 0 6px;font:600 22px/1.2 -apple-system,Segoe UI,Roboto,sans-serif">Briefing: ${esc(l.company)}</h1>
<p style="margin:0 0 18px;color:#6b6b6b;font-size:14px">Formulario previo a la reunión · ref. ${esc(l.ref)} · todavía no confirma horario: si reserva, llegará el aviso de Cal.com.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px">${rows.map(row).join("")}</table>
<p style="margin:20px 0 0;color:#6b6b6b;font-size:14px">Responde este correo para escribirle directamente (reply-to).</p>`;
  return {
    flow: f.id,
    subject: `Briefing: ${l.company} · ${l.modality}`,
    preheader: `${l.name} · ${l.budget ?? "presupuesto sin indicar"}`,
    html: layout({ code: f.code, preheader: "Nuevo prospecto", body, behind, footer: "Aviso interno." }),
    text: `Briefing: ${l.company} (ref. ${l.ref})\n` + rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") + behindText(behind),
    behind,
  };
}

export type DiagnosisBrief = {
  ref: string;
  name: string;
  email: string;
  company?: string | null;
  answers: [string, string][];
  report: { context: string; challenge: string; opportunities: { title: string; why: string; actions: string[] }[]; modality: string; modalityWhy: string };
};

/** Aviso interno: diagnóstico con IA que el visitante decidió enviar a Nelson. */
export function diagnosisEmail(d: DiagnosisBrief): EmailOut {
  const f = getFlow("diagnostico");
  const behind: Behind = {
    trigger: f.trigger,
    condition: f.condition,
    segment: d.report.modality,
    tech: "Next.js · Gemini (salida estructurada) · Neon Postgres · Resend",
    objective: "Llegar a la reunión con el negocio y el desafío ya entendidos.",
    skills: "Lead qualification · IA aplicada · Marketing automation",
    variant: "—",
  };
  const row = ([k, v]: [string, string]) => `<tr><td style="padding:5px 12px 5px 0;color:#6b6b6b;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:5px 0;white-space:pre-wrap">${esc(v)}</td></tr>`;
  const who: [string, string][] = [["Nombre", d.name], ["Correo", d.email], ...(d.company ? [["Empresa", d.company] as [string, string]] : [])];
  const opps = d.report.opportunities.map((o, i) => `<p style="margin:12px 0 4px"><strong>${i + 1}. ${esc(o.title)}</strong></p><p style="margin:0 0 4px;color:#444">${esc(o.why)}</p><ul style="margin:0;padding-left:18px">${o.actions.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>`).join("");
  const body = `<h1 style="margin:0 0 6px;font:600 22px/1.2 -apple-system,Segoe UI,Roboto,sans-serif">Diagnóstico: ${esc(d.company || d.name)}</h1>
<p style="margin:0 0 18px;color:#6b6b6b;font-size:14px">Diagnóstico con IA · ref. ${esc(d.ref)} · todavía no agenda: si reserva, llegará el aviso de Cal.com.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px">${who.map(row).join("")}</table>
<h2 style="margin:22px 0 6px;font-size:16px">Respuestas</h2>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px">${d.answers.map(row).join("")}</table>
<h2 style="margin:22px 0 6px;font-size:16px">Diagnóstico preliminar</h2>
<p style="margin:0 0 8px">${esc(d.report.context)}</p>
<p style="margin:0 0 8px"><strong>Desafío:</strong> ${esc(d.report.challenge)}</p>
${opps}
<p style="margin:16px 0 0"><strong>Modalidad sugerida:</strong> ${esc(d.report.modality)}. ${esc(d.report.modalityWhy)}</p>
<p style="margin:20px 0 0;color:#6b6b6b;font-size:14px">Responde este correo para escribirle directamente (reply-to).</p>`;
  const text = `Diagnóstico: ${d.company || d.name} (ref. ${d.ref})\n` + who.map(([k, v]) => `${k}: ${v}`).join("\n") + "\n\nRespuestas\n" + d.answers.map(([k, v]) => `${k}: ${v}`).join("\n")
    + `\n\nDiagnóstico\n${d.report.context}\nDesafío: ${d.report.challenge}\n` + d.report.opportunities.map((o, i) => `${i + 1}. ${o.title}: ${o.why}\n  - ${o.actions.join("\n  - ")}`).join("\n")
    + `\nModalidad sugerida: ${d.report.modality}. ${d.report.modalityWhy}` + behindText(behind);
  return {
    flow: f.id,
    subject: `Diagnóstico: ${d.company || d.name} · ${d.report.modality}`,
    preheader: d.report.challenge.slice(0, 90),
    html: layout({ code: f.code, preheader: "Nuevo diagnóstico", body, behind, footer: "Aviso interno." }),
    text,
    behind,
  };
}

export type GeoAuditBrief = {
  ref: string;
  name: string;
  email: string;
  input: { brand: string; website: string; keywords: string[]; platform: string; city: string; country: string; business: string };
  checks: { label: string; status: string; detail: string }[];
  tech: number;
  presence: number | null;
  overall: number;
  answers: { query: string; mentioned: boolean; cited: boolean; companies: string[] }[];
  report: { summary: string; solutions: { title: string }[] } | null;
};

/** Aviso interno: auditoría de visibilidad en IA que el visitante decidió enviar a Nelson. */
export function geoAuditEmail(d: GeoAuditBrief): EmailOut {
  const f = getFlow("auditoria");
  const behind: Behind = {
    trigger: f.trigger,
    condition: f.condition,
    segment: d.input.platform,
    tech: "Next.js · lectura segura del sitio · ChatGPT y Gemini con búsqueda web · Neon Postgres · Resend",
    objective: "Llegar a la reunión con los problemas de visibilidad en IA ya medidos.",
    skills: "SEO técnico · GEO · Arquitectura de contenidos · IA aplicada",
    variant: "—",
  };
  const row = ([k, v]: [string, string]) => `<tr><td style="padding:5px 12px 5px 0;color:#6b6b6b;vertical-align:top;white-space:nowrap">${esc(k)}</td><td style="padding:5px 0;white-space:pre-wrap">${esc(v)}</td></tr>`;
  const who: [string, string][] = [["Nombre", d.name], ["Correo", d.email], ["Marca", d.input.brand], ["Sitio", d.input.website], ["Plataforma", d.input.platform], ["Palabras clave", d.input.keywords.join(", ")], ...(d.input.business ? [["Negocio", d.input.business] as [string, string]] : [])];
  const score = `Puntaje ${d.overall}/100 · técnico ${d.tech} · presencia ${d.presence ?? "sin medir"}`;
  const bad = d.checks.filter((c) => c.status === "fail" || c.status === "warn");
  const answers = d.answers.map((a) => `${a.mentioned ? "✓" : "✗"} ${a.query}${a.cited ? " (citada)" : ""} — recomendó: ${a.companies.join(", ") || "—"}`);
  const body = `<h1 style="margin:0 0 6px;font:600 22px/1.2 -apple-system,Segoe UI,Roboto,sans-serif">Auditoría IA: ${esc(d.input.brand)}</h1>
<p style="margin:0 0 18px;color:#6b6b6b;font-size:14px">${esc(score)} · ref. ${esc(d.ref)} · todavía no agenda.</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="font-size:15px">${who.map(row).join("")}</table>
<h2 style="margin:22px 0 6px;font-size:16px">Chequeos por mejorar</h2>
<ul style="margin:0;padding-left:18px">${bad.map((c) => `<li><strong>${esc(c.label)}:</strong> ${esc(c.detail)}</li>`).join("") || "<li>Ninguno</li>"}</ul>
<h2 style="margin:22px 0 6px;font-size:16px">Respuestas de la IA</h2>
<ul style="margin:0;padding-left:18px">${answers.map((a) => `<li>${esc(a)}</li>`).join("") || "<li>Sin medir</li>"}</ul>
${d.report ? `<h2 style="margin:22px 0 6px;font-size:16px">Diagnóstico</h2><p style="margin:0 0 8px">${esc(d.report.summary)}</p><ul style="margin:0;padding-left:18px">${d.report.solutions.map((s) => `<li>${esc(s.title)}</li>`).join("")}</ul>` : ""}
<p style="margin:20px 0 0;color:#6b6b6b;font-size:14px">Responde este correo para escribirle directamente (reply-to).</p>`;
  const text = `Auditoría IA: ${d.input.brand} (ref. ${d.ref})\n${score}\n` + who.map(([k, v]) => `${k}: ${v}`).join("\n")
    + "\n\nChequeos por mejorar\n" + bad.map((c) => `- ${c.label}: ${c.detail}`).join("\n")
    + "\n\nRespuestas de la IA\n" + answers.join("\n")
    + (d.report ? `\n\nDiagnóstico\n${d.report.summary}\n` + d.report.solutions.map((s) => `- ${s.title}`).join("\n") : "") + behindText(behind);
  return {
    flow: f.id,
    subject: `Auditoría IA: ${d.input.brand} · ${d.overall}/100`,
    preheader: d.report?.summary.slice(0, 90) ?? score,
    html: layout({ code: f.code, preheader: "Nueva auditoría de visibilidad en IA", body, behind, footer: "Aviso interno." }),
    text,
    behind,
  };
}
