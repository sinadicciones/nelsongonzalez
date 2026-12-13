/**
 * Formulario previo a la reunión: qué necesita, su empresa y presupuesto estimado.
 * Las opciones viven aquí (editables sin tocar componentes) y el servidor valida contra ellas.
 * Los rangos de presupuesto son referenciales para calificar la conversación. Los servicios no publican precio
 * (content/services.ts): el presupuesto se conversa en la reunión.
 */

export type ModalityId = "direccion" | "proyecto" | "asesoria" | "orientacion";
export type Option = { id: string; label: string };

export const modalities: { id: ModalityId; n: string; label: string; hint: string; question: string; placeholder: string }[] = [
  {
    id: "direccion",
    n: "01",
    label: "Dirección de marketing externa",
    hint: "Un director de marketing sin incorporar una estructura ejecutiva completa.",
    question: "¿Qué necesitas que lidere o resuelva tu dirección de marketing?",
    placeholder: "Ej.: no tenemos estrategia clara, coordinar a la agencia, ordenar presupuesto y KPI…",
  },
  {
    id: "proyecto",
    n: "02",
    label: "Desarrollo de un proyecto o producto digital",
    hint: "De la idea a una solución funcionando: IA, plataformas, automatización, ecommerce.",
    question: "¿Qué necesitas construir?",
    placeholder: "Ej.: un asistente con IA para atender clientes, un dashboard comercial, migrar el ecommerce…",
  },
  {
    id: "asesoria",
    n: "03",
    label: "Asesoría estratégica",
    hint: "Sesiones para tomar mejores decisiones antes de invertir.",
    question: "¿Qué temas te gustaría abordar?",
    placeholder: "Ej.: evaluar si invertir en SEO o pauta, validar una idea, revisar la estrategia B2B…",
  },
  {
    id: "orientacion",
    n: "04",
    label: "Todavía no lo sé, necesito orientación",
    hint: "Cuéntame el desafío y lo ordenamos juntos.",
    question: "¿Qué está pasando en tu empresa que te gustaría cambiar?",
    placeholder: "Ej.: las ventas se estancaron y no sabemos si es un problema de marketing, de oferta o de datos…",
  },
];

export const industries: Option[] = [
  { id: "software", label: "Software y tecnología" },
  { id: "servicios-profesionales", label: "Servicios profesionales" },
  { id: "servicios-b2b", label: "Servicios B2B" },
  { id: "retail", label: "Retail" },
  { id: "ecommerce", label: "Ecommerce" },
  { id: "construccion", label: "Construcción e inmobiliaria" },
  { id: "financiero", label: "Servicios financieros y factoring" },
  { id: "educacion", label: "Educación" },
  { id: "salud", label: "Salud" },
  { id: "industria", label: "Industria y manufactura" },
  { id: "otra", label: "Otra" },
];

export const audiences: Option[] = [
  { id: "b2b", label: "A empresas (B2B)" },
  { id: "b2c", label: "A consumidores (B2C)" },
  { id: "ambos", label: "Ambos" },
];

/** Equipo actual (solo para dirección externa). */
export const teams: Option[] = [
  { id: "sin-equipo", label: "No tenemos equipo de marketing" },
  { id: "1-2", label: "1 a 2 personas" },
  { id: "3-plus", label: "3 o más personas" },
  { id: "agencia", label: "Trabajamos con agencias o freelancers" },
];

export const timelines: Option[] = [
  { id: "ya", label: "Lo antes posible" },
  { id: "1-3", label: "En 1 a 3 meses" },
  { id: "3-plus", label: "En más de 3 meses" },
  { id: "explorando", label: "Estoy explorando" },
];

export const workModes: Option[] = [
  { id: "remota", label: "Remota" },
  { id: "hibrida", label: "Híbrida" },
  { id: "presencial", label: "Presencial (Santiago o Viña del Mar)" },
  { id: "indiferente", label: "Me da lo mismo" },
];

/** Rangos de presupuesto por modalidad (CLP). Opcional: nunca bloquea el avance. */
export const budgets: Record<ModalityId, { unit: string; options: Option[] }> = {
  direccion: {
    unit: "mensual",
    options: [
      { id: "d-1", label: "Menos de $1.000.000 al mes" },
      { id: "d-2", label: "$1.000.000 a $2.500.000 al mes" },
      { id: "d-3", label: "$2.500.000 a $5.000.000 al mes" },
      { id: "d-4", label: "Más de $5.000.000 al mes" },
    ],
  },
  proyecto: {
    unit: "total del proyecto",
    options: [
      { id: "p-1", label: "Menos de $2.000.000" },
      { id: "p-2", label: "$2.000.000 a $6.000.000" },
      { id: "p-3", label: "$6.000.000 a $15.000.000" },
      { id: "p-4", label: "Más de $15.000.000" },
    ],
  },
  asesoria: {
    unit: "total",
    options: [
      { id: "a-1", label: "Menos de $500.000" },
      { id: "a-2", label: "$500.000 a $1.500.000" },
      { id: "a-3", label: "Más de $1.500.000" },
    ],
  },
  orientacion: {
    unit: "aproximado",
    options: [
      { id: "o-1", label: "Menos de $1.000.000" },
      { id: "o-2", label: "$1.000.000 a $5.000.000" },
      { id: "o-3", label: "Más de $5.000.000" },
    ],
  },
};

/** Siempre disponibles: el presupuesto nunca es obligatorio. */
export const budgetOpen: Option[] = [
  { id: "no-se", label: "Aún no lo sé" },
  { id: "conversar", label: "Prefiero conversarlo" },
];

export const LEAD_CONSENT =
  "Autorizo a Nelson González Rodríguez a usar estos datos para preparar y gestionar la reunión y contactarme sobre esta solicitud. No es una suscripción: no recibiré correos de marketing.";

export const labelOf = (list: Option[], id: string | null | undefined) => list.find((o) => o.id === id)?.label ?? null;
export const budgetLabel = (m: ModalityId, id: string | null | undefined) =>
  labelOf([...budgets[m].options, ...budgetOpen], id);
export const isModality = (v: unknown): v is ModalityId => typeof v === "string" && modalities.some((m) => m.id === v);
