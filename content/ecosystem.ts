/**
 * Ecosistema de datos (Fase D de la reorientación comercial).
 * Plataformas propias de Nelson y cómo se aplican en un proyecto.
 * Cifras: solo las publicadas en cada sitio (ver `publishedFacts` en content/projects.ts).
 * Integraciones: solo la conocida (Findatos alimenta el enriquecimiento de Avizora).
 */

export const ecosystemPage = {
  title: "Otros consultores te ayudan a diseñar una estrategia. Yo también tengo la infraestructura para ejecutarla.",
  intro: "Un ecosistema propio de datos, inteligencia comercial y tecnología al servicio del crecimiento empresarial.",
};

export type Platform = {
  slug: "basededatoschile" | "avizora" | "findatos";
  name: string;
  role: string;
  what: string;
  uses: string[];
};

export const platforms: Platform[] = [
  {
    slug: "basededatoschile",
    name: "BaseDeDatosChile",
    role: "Datos",
    what: "Bases de datos empresariales de Chile, segmentadas por industria, región y tamaño.",
    uses: ["Identificación de mercados", "Segmentación", "Investigación de industrias", "Dimensionamiento de mercado", "Adquisición B2B", "Campañas comerciales"],
  },
  {
    slug: "avizora",
    name: "Avizora",
    role: "Inteligencia comercial",
    what: "Detecta señales de compra en empresas chilenas: dominios nuevos, aumentos de capital, empresas recién constituidas y más.",
    uses: ["Detección de oportunidades", "Signal-Based Marketing", "Lead scoring", "Account-Based Marketing", "Alertas comerciales", "Contexto con IA"],
  },
  {
    slug: "findatos",
    name: "Findatos",
    role: "Enriquecimiento",
    what: "Información empresarial consolidada desde fuentes públicas. Alimenta el enriquecimiento de las fichas de Avizora.",
    uses: ["Investigación empresarial", "Enriquecimiento de datos", "Cruce de fuentes", "Apoyo a la inteligencia comercial"],
  },
];

/** Uso responsable: breve, sin afirmaciones legales genéricas. */
export const responsibleUse = [
  "Datos empresariales y datos personales se tratan por separado.",
  "Cada uso parte de una finalidad definida y de una base de licitud evaluada caso a caso.",
  "Se respetan los derechos de los titulares.",
  "Nada se comparte de forma automática entre plataformas ni con clientes.",
];
export const responsibleUseNote = "Este resumen no constituye asesoría legal.";

/** Demo conceptual: siete pasos aplicados a una industria. Ejemplo ficticio. */
export const steps = [
  { id: "estrategia", label: "Estrategia" },
  { id: "datos", label: "Datos" },
  { id: "inteligencia", label: "Inteligencia comercial" },
  { id: "tecnologia", label: "Tecnología" },
  { id: "automatizacion", label: "Automatización" },
  { id: "medicion", label: "Medición" },
  { id: "optimizacion", label: "Optimización" },
] as const;
export type StepId = (typeof steps)[number]["id"];

type Industry = { id: string; label: string; target: string; signal: string; offer: string; kpi: string };

export const industries: Industry[] = [
  { id: "software", label: "Software", target: "empresas medianas que aún gestionan ventas en planillas", signal: "aumento de capital reciente", offer: "una demo de 20 minutos", kpi: "demos agendadas" },
  { id: "servicios-profesionales", label: "Servicios profesionales", target: "empresas que recién inician actividades", signal: "inicio de actividades", offer: "un diagnóstico sin costo", kpi: "reuniones calificadas" },
  { id: "retail", label: "Retail", target: "marcas que lanzan su tienda online", signal: "dominio nuevo contactable", offer: "una auditoría de su ecommerce", kpi: "propuestas enviadas" },
  { id: "construccion", label: "Construcción", target: "inmobiliarias y constructoras con proyectos nuevos", signal: "permiso de edificación aprobado", offer: "una cotización en 48 horas", kpi: "cotizaciones solicitadas" },
  { id: "factoring", label: "Factoring", target: "pymes con crecimiento acelerado", signal: "aumento de capital reciente", offer: "una simulación de financiamiento", kpi: "simulaciones completadas" },
  { id: "ecommerce", label: "Ecommerce", target: "tiendas que pasan de redes sociales a sitio propio", signal: "dominio nuevo contactable", offer: "una guía de primeras ventas", kpi: "conversión a cliente" },
  { id: "educacion", label: "Educación", target: "organismos y empresas que licitan capacitación", signal: "licitación publicada", offer: "un plan de capacitación", kpi: "reuniones con RR. HH." },
  { id: "tecnologia", label: "Tecnología", target: "empresas que modernizan su infraestructura", signal: "nueva web o cambio de stack", offer: "un levantamiento técnico", kpi: "oportunidades abiertas" },
  { id: "servicios-b2b", label: "Servicios B2B", target: "empresas nuevas que necesitan proveedores", signal: "empresa recién constituida", offer: "un paquete de bienvenida", kpi: "primeras compras" },
];

/** Texto de cada paso para una industria (ejemplo ficticio). */
export function stepText(step: StepId, i: Industry): string {
  switch (step) {
    case "estrategia": return `Definir a quién vender: ${i.target}. Una oferta de entrada: ${i.offer}.`;
    case "datos": return `Dimensionar el mercado y segmentarlo por región y tamaño con BaseDeDatosChile.`;
    case "inteligencia": return `Priorizar a quienes muestran una señal de compra en Avizora: ${i.signal}.`;
    case "tecnologia": return `Conectar la lista priorizada con el CRM y una página de destino específica.`;
    case "automatizacion": return `Secuencia de contacto y seguimiento automático según la respuesta.`;
    case "medicion": return `Medir ${i.kpi} por segmento y por señal.`;
    case "optimizacion": return `Reforzar las señales y segmentos que convierten; descartar el resto.`;
  }
}
