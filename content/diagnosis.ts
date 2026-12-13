/**
 * Diagnóstico con IA (Fase E de la reorientación comercial).
 * Preguntas progresivas, una por una. El informe se genera solo con lo que el visitante responde:
 * no se visita su sitio web ni se consultan fuentes externas.
 * El informe no incluye precios: termina en el CTA de agendar.
 */

export type DxOption = { id: string; label: string };
export type DxQuestion = {
  id: string;
  q: string;
  hint?: string;
  kind: "text" | "single" | "multi";
  options?: DxOption[];
  placeholder?: string;
  optional?: boolean;
  /** Se muestra solo si la condición se cumple con las respuestas previas. */
  when?: (a: DxAnswers) => boolean;
};
export type DxAnswers = Record<string, string | string[]>;

export const diagnosisPage = {
  title: "Descubre qué podemos hacer por tu empresa.",
  intro: "Cuéntame sobre tu negocio. Mi asistente de inteligencia artificial analizará tus desafíos y te mostrará oportunidades de crecimiento, automatización e innovación que podemos explorar juntos.",
  closing: "Ya identificamos algunas oportunidades. Ahora conversemos sobre cómo hacerlas realidad.",
  disclaimer: "Evaluación preliminar basada solo en lo que me contaste. No garantiza resultados.",
};

export const looking: DxOption[] = [
  { id: "asesoria", label: "Asesoría para decidir" },
  { id: "proyecto", label: "Que lo implementen" },
  { id: "direccion", label: "Dirección de marketing permanente" },
  { id: "orientacion", label: "No lo sé todavía" },
];

export const questions: DxQuestion[] = [
  { id: "business", q: "¿A qué se dedica tu empresa?", kind: "text", placeholder: "Ej.: distribuimos insumos médicos a clínicas en la zona central." },
  { id: "audience", q: "¿A quién le vendes?", kind: "single", options: [{ id: "b2b", label: "A empresas" }, { id: "b2c", label: "A consumidores" }, { id: "ambos", label: "A ambos" }] },
  {
    id: "challenge",
    q: "¿Cuál es tu principal desafío hoy?",
    kind: "single",
    options: [
      { id: "clientes", label: "Conseguir más clientes" },
      { id: "b2b", label: "Llegar a empresas correctas" },
      { id: "orden", label: "Ordenar el marketing" },
      { id: "automatizar", label: "Automatizar procesos" },
      { id: "producto", label: "Lanzar un producto digital" },
      { id: "ia", label: "Usar IA en el negocio" },
      { id: "no-se", label: "No lo tengo claro" },
    ],
  },
  { id: "unclear", q: "¿Qué te quita más tiempo o te preocupa más del negocio hoy?", kind: "text", placeholder: "Cuéntalo con tus palabras.", when: (a) => a.challenge === "no-se" },
  { id: "detail", q: "Cuéntame un poco más de ese desafío.", kind: "text", optional: true, placeholder: "Qué has probado, qué no funcionó…", when: (a) => !!a.challenge && a.challenge !== "no-se" },
  { id: "goal", q: "¿Qué te gustaría mejorar en los próximos meses?", kind: "text", placeholder: "Ej.: duplicar las reuniones comerciales, dejar de depender de referidos…" },
  { id: "team", q: "¿Cuentas con un equipo de marketing?", kind: "single", options: [{ id: "no", label: "No" }, { id: "1-2", label: "1 a 2 personas" }, { id: "3-plus", label: "3 o más" }, { id: "agencia", label: "Agencia o freelancers" }] },
  {
    id: "tools",
    q: "¿Qué herramientas usas hoy?",
    hint: "Puedes elegir varias.",
    kind: "multi",
    optional: true,
    options: [
      { id: "crm", label: "CRM" },
      { id: "email", label: "Email marketing" },
      { id: "ecommerce", label: "Tienda online" },
      { id: "ads", label: "Publicidad digital" },
      { id: "analytics", label: "Analítica" },
      { id: "ia", label: "Herramientas de IA" },
      { id: "planillas", label: "Planillas" },
    ],
  },
  { id: "looking", q: "¿Qué buscas?", kind: "single", options: looking },
];

export const visibleQuestions = (a: DxAnswers) => questions.filter((q) => !q.when || q.when(a));

/** Límites de las respuestas (se aplican también en el servidor). */
export const MAX_TEXT = 600;

/** Texto legible de una respuesta (para el prompt y el correo). */
export function answerText(q: DxQuestion, v: string | string[] | undefined): string {
  if (v == null || (Array.isArray(v) && !v.length) || v === "") return "";
  if (q.kind === "text") return String(v);
  const ids = Array.isArray(v) ? v : [v];
  return ids.map((id) => q.options?.find((o) => o.id === id)?.label).filter(Boolean).join(", ");
}

/** Normaliza y valida: descarta opciones inexistentes y preguntas que no corresponden. */
export function sanitizeAnswers(raw: unknown): DxAnswers | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const out: DxAnswers = {};
  for (const q of questions) {
    const v = r[q.id];
    if (q.kind === "text") {
      if (typeof v === "string") {
        const s = v.replace(/[\u0000-\u0009\u000b-\u001f\u007f]/g, " ").trim().slice(0, MAX_TEXT);
        if (s) out[q.id] = s;
      }
    } else if (q.kind === "single") {
      if (typeof v === "string" && q.options!.some((o) => o.id === v)) out[q.id] = v;
    } else if (Array.isArray(v)) {
      const ids = v.filter((x): x is string => typeof x === "string" && q.options!.some((o) => o.id === x));
      if (ids.length) out[q.id] = [...new Set(ids)];
    }
  }
  for (const q of questions) {
    if (q.when && !q.when(out)) delete out[q.id];
    else if (!q.optional && !out[q.id]) return null;
  }
  return out;
}

/** Informe que devuelve el modelo (validado con JSON Schema). */
export type DxReport = {
  context: string;
  challenge: string;
  opportunities: { title: string; why: string; actions: string[] }[];
  solutions: string[];
  platforms: string;
  skills: string[];
  cases: string[];
  modality: "direccion" | "proyecto" | "asesoria" | "orientacion";
  modalityWhy: string;
  nextSteps: string[];
};

export const modalityLabel: Record<DxReport["modality"], string> = {
  direccion: "Dirección de marketing externa",
  proyecto: "Proyecto de crecimiento digital",
  asesoria: "Asesoría estratégica",
  orientacion: "Conversación de orientación",
};
