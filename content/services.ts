/**
 * Servicios (Fase B). Contenido base: el detalle fino se conversa en la reunión.
 * Reglas: solo precio «desde» (aprobado por Nelson, 13-12-2026, para filtrar y preparar la reunión),
 * sin duraciones inventadas, sin resultados prometidos.
 * La evidencia enlaza a proyectos propios y métricas existentes (nunca a casos de clientes inventados).
 */
import type { ModalityId } from "./leadForm";

export type Service = {
  slug: string;
  modality: ModalityId;
  name: string;
  /** Nombre alternativo para búsquedas (p. ej. Fractional CMO). */
  alias?: string;
  kicker: string;
  headline: string;
  summary: string;
  forWho: string[];
  signals: string[];
  includes: string[];
  deliverables: string[];
  steps: { t: string; d: string }[];
  notIncluded: string[];
  format: string;
  /** Precio de entrada en CLP. El valor final se define en la propuesta escrita. */
  priceFrom: { amount: number; unit: string };
  /** Proyectos propios que demuestran la capacidad. */
  proof: { project: string; why: string }[];
  /** Métricas relacionadas (ids de content/metrics.ts). */
  metrics: string[];
};

export const services: Service[] = [
  {
    slug: "direccion-de-marketing",
    modality: "direccion",
    name: "Dirección de marketing externa",
    alias: "Fractional CMO",
    kicker: "Fractional CMO",
    headline: "Un director de marketing, sin sumar una estructura ejecutiva completa.",
    summary: "Lidero el marketing de tu empresa con una dedicación mensual acordada: prioridades, presupuesto, equipo, agencias y métricas, conectados con las ventas.",
    forWho: [
      "Empresas que ya venden y necesitan ordenar su marketing para crecer.",
      "Equipos pequeños o agencias que trabajan sin una dirección clara.",
      "Fundadores que hoy toman solos las decisiones de marketing.",
      "Empresas B2B que quieren unir captación, datos y ventas.",
    ],
    signals: [
      "Invierten en publicidad, pero no saben con claridad qué funciona.",
      "Tienen agencias o freelancers, pero nadie los coordina.",
      "Las ventas dependen casi solo de referidos.",
      "Los datos de marketing y ventas están dispersos.",
    ],
    includes: [
      "Diagnóstico inicial de marketing, ventas y datos.",
      "Plan de marketing con prioridades por período.",
      "Definición de KPI y un tablero de seguimiento.",
      "Coordinación del equipo interno, agencias y freelancers.",
      "Dirección de campañas, contenidos, SEO y publicidad digital.",
      "Revisión periódica de resultados y presupuesto.",
      "Incorporación de IA y automatización donde aporte.",
    ],
    deliverables: [
      "Diagnóstico escrito con hallazgos y prioridades.",
      "Plan de marketing y calendario de prioridades.",
      "Tablero de KPI.",
      "Reuniones de seguimiento periódicas.",
      "Resumen mensual de avances, decisiones y próximos pasos.",
    ],
    steps: [
      { t: "Reunión inicial", d: "30 minutos para entender el negocio y el desafío." },
      { t: "Diagnóstico", d: "Revisión de marketing, ventas, datos y equipo." },
      { t: "Plan", d: "Prioridades, KPI y presupuesto acordados." },
      { t: "Dirección mensual", d: "Ejecución coordinada, medición y ajustes." },
    ],
    notIncluded: [
      "No reemplaza a todo un equipo de ejecución: si hace falta producir más, se suma equipo interno, agencia o freelancers.",
      "La inversión en medios (pauta) se paga aparte, directamente a las plataformas.",
      "No se prometen cifras fijas: se definen metas, se miden y se ajustan.",
    ],
    priceFrom: { amount: 1000000, unit: "al mes" },
    format: "Dedicación mensual acordada. La intensidad (horas, reuniones, presencia) se define en la reunión según el tamaño del desafío.",
    proof: [
      { project: "basededatoschile", why: "Ecommerce B2B con SEO, email marketing y publicidad medida por ROAS." },
      { project: "sinadicciones", why: "Contenido y comunidad convertidos en solicitudes reales de cotización." },
      { project: "avizora", why: "Producto y adquisición diseñados en conjunto (Product-Led Growth)." },
    ],
    metrics: ["M-014", "M-006", "M-002"],
  },
  {
    slug: "proyectos-digitales",
    modality: "proyecto",
    name: "Proyectos de crecimiento digital",
    kicker: "De la idea al producto",
    headline: "De la idea a una solución funcionando.",
    summary: "Diseño y construyo proyectos digitales con alcance definido: plataformas, asistentes con IA, automatizaciones, ecommerce, dashboards y sitios pensados para captar clientes.",
    forWho: [
      "Empresas con una idea o necesidad concreta que nadie ha construido todavía.",
      "Equipos que quieren aplicar IA a la atención, la venta o la operación.",
      "Negocios que necesitan migrar o mejorar su ecommerce o su sitio.",
      "Áreas comerciales que necesitan datos útiles en un solo lugar.",
    ],
    signals: [
      "Un proceso repetitivo consume horas del equipo.",
      "El sitio no genera contactos ni ventas.",
      "Tienen datos, pero nadie los usa para decidir.",
      "Una idea lleva meses esperando por falta de equipo técnico.",
    ],
    includes: [
      "Definición de alcance, objetivos y forma de medir el éxito.",
      "Diseño de la experiencia y del mensaje.",
      "Desarrollo e integración: IA, APIs, CRM, pagos y analítica.",
      "Medición desde el primer día.",
      "Puesta en marcha y traspaso documentado.",
    ],
    deliverables: [
      "Propuesta con alcance, etapas e inversión antes de empezar.",
      "La solución funcionando en producción.",
      "Documentación y traspaso.",
      "Plan de medición.",
    ],
    steps: [
      { t: "Reunión inicial", d: "Qué necesitas construir y para qué." },
      { t: "Propuesta", d: "Alcance, etapas e inversión por escrito." },
      { t: "Construcción", d: "Avances visibles por etapa." },
      { t: "Lanzamiento", d: "Puesta en marcha, medición y traspaso." },
    ],
    notIncluded: [
      "Los costos de terceros (hosting, licencias, APIs, pauta) se presupuestan aparte.",
      "El mantenimiento posterior se acuerda por separado.",
      "No se empieza sin un alcance escrito y aprobado.",
    ],
    priceFrom: { amount: 2000000, unit: "por proyecto" },
    format: "Proyecto con alcance, etapas e inversión definidos antes de empezar.",
    proof: [
      { project: "avizora", why: "SaaS de inteligencia comercial B2B sobre fuentes públicas." },
      { project: "analizatext", why: "Herramienta con IA desarrollada en cerca de un mes." },
      { project: "borrame", why: "Servicio digital con flujo guiado y pago único." },
      { project: "plansobrio", why: "App de comunidad con registro, perfiles y planes compartidos." },
    ],
    metrics: ["M-006"],
  },
  {
    slug: "asesoria-estrategica",
    modality: "asesoria",
    name: "Asesoría estratégica",
    kicker: "Antes de invertir",
    headline: "Decidir mejor antes de invertir.",
    summary: "Sesiones puntuales para revisar una estrategia, validar una idea o decidir dónde poner el presupuesto, con una mirada externa que combina marketing, datos y tecnología.",
    forWho: [
      "Empresas que van a tomar una decisión de inversión en marketing o tecnología.",
      "Fundadores que quieren validar una idea antes de construirla.",
      "Equipos que necesitan una segunda opinión sobre su estrategia o sus campañas.",
    ],
    signals: [
      "No saben si invertir en SEO, en pauta o en otra cosa.",
      "Tienen una idea de producto digital y quieren saber si vale la pena.",
      "Quieren usar IA, pero no saben por dónde empezar.",
      "Las campañas o el embudo no rinden y no saben por qué.",
    ],
    includes: [
      "Revisión previa del material que compartas.",
      "Sesiones de trabajo sobre el tema acordado.",
      "Recomendaciones priorizadas y accionables.",
    ],
    deliverables: [
      "Resumen escrito con hallazgos y próximos pasos priorizados.",
    ],
    steps: [
      { t: "Reunión inicial", d: "Definimos el tema y lo que necesitas decidir." },
      { t: "Revisión", d: "Analizo el material, los datos y el contexto." },
      { t: "Sesión", d: "Trabajamos las opciones y sus riesgos." },
      { t: "Recomendación", d: "Próximos pasos priorizados, por escrito." },
    ],
    notIncluded: [
      "No incluye ejecución: si se necesita, puede continuar como proyecto o dirección externa.",
      "No es una auditoría legal ni contable.",
    ],
    priceFrom: { amount: 500000, unit: "por asesoría" },
    format: "Una o varias sesiones, según el tema.",
    proof: [
      { project: "inbound-marketing-chile", why: "Divulgación de inbound marketing cuando la metodología era poco conocida en Chile." },
      { project: "tucumpleanosfeliz", why: "Validación de un modelo de directorio antes de la era de la IA." },
      { project: "basededatoschile", why: "Evolución de Wix a Shopify y a una plataforma propia." },
    ],
    metrics: ["M-001"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const serviceByModality = (m: ModalityId) => services.find((s) => s.modality === m);

/** Preguntas frecuentes comerciales. */
export const serviceFaq: { q: string; a: string }[] = [
  { q: "¿Cómo empezamos?", a: "Completas un formulario breve (qué necesitas, tu empresa y tu desafío) y eliges un horario para una primera reunión de unos 30 minutos. Llego a esa reunión con tu contexto ya leído." },
  { q: "¿Cuánto cuesta?", a: "Cada servicio indica su valor de entrada: dirección de marketing externa desde $1.000.000 al mes, proyectos desde $2.000.000 y asesoría desde $500.000, todos más IVA. El valor final depende del alcance: después de la reunión te envío una propuesta escrita con alcance, etapas e inversión." },
  { q: "¿Qué pasa después de la primera reunión?", a: "Si tiene sentido trabajar juntos, te envío una propuesta escrita: asesoría, un proyecto concreto o dirección externa de marketing, con alcance, etapas e inversión. Si no, te lo digo y, cuando puedo, te oriento hacia otra alternativa." },
  { q: "¿Trabajas con mi equipo o con mi agencia?", a: "Sí. En la dirección externa coordino al equipo interno, agencias y freelancers. En los proyectos me integro con quienes ya trabajan en tu empresa." },
  { q: "¿Trabajas de forma remota?", a: "Sí. También puede ser híbrido o presencial en Santiago o Viña del Mar, según lo que necesite el proyecto." },
  { q: "¿Con qué tipo de empresas trabajas?", a: "Con empresas que venden a otras empresas (B2B) o a consumidores (B2C), de distintas industrias. Lo importante es que haya un desafío comercial claro." },
  { q: "¿Prometes resultados?", a: "No prometo cifras fijas. Defino metas medibles, mido desde el primer día y ajusto. Los resultados de mis propios proyectos están publicados con su fuente y su nivel de evidencia." },
  { q: "¿Puedes aplicar IA en mi empresa?", a: "Sí, cuando aporta. Uso IA en mis propios productos (Analizatext, Bórrame, el diagnóstico con IA de este sitio) y la aplico a atención, contenidos, análisis de datos y automatización, siempre con revisión humana." },
];

/** «¿Qué podemos construir para tu empresa?» por proyecto. */
export const projectOffers: Record<string, { title: string; text: string; service: string }> = {
  avizora: { title: "Un sistema de inteligencia comercial B2B.", text: "Detectar señales en fuentes públicas y convertirlas en oportunidades priorizadas para tu equipo de ventas.", service: "proyectos-digitales" },
  sinadicciones: { title: "Contenido y comunidad que terminan en solicitudes reales.", text: "Una estrategia de contenido, comunidad y herramientas gratuitas conectada con un proceso de cotización medible.", service: "direccion-de-marketing" },
  basededatoschile: { title: "Un ecommerce B2B que se mide por resultados.", text: "SEO, email marketing y publicidad optimizada por ROAS, con la plataforma adecuada para cada etapa.", service: "direccion-de-marketing" },
  findatos: { title: "Un producto de datos con monetización por acceso.", text: "Buscador, planes y pago para convertir información en un modelo de ingresos.", service: "proyectos-digitales" },
  analizatext: { title: "Una herramienta con IA lanzada en semanas.", text: "Validar una idea con un producto real y un costo de desarrollo acotado.", service: "proyectos-digitales" },
  borrame: { title: "Un trámite complejo convertido en un flujo simple.", text: "Un servicio digital con pasos guiados, pago y comunicación clara de lo que incluye y lo que no.", service: "proyectos-digitales" },
  tucumpleanosfeliz: { title: "Un directorio que conecta demanda con proveedores.", text: "Captar a las personas con contenido útil y vender visibilidad a las empresas que las atienden.", service: "asesoria-estrategica" },
  plansobrio: { title: "Una app de comunidad con un lanzamiento medible.", text: "Registro, perfiles y conexión entre usuarios, lanzada con landing, contenido y un embudo claro.", service: "proyectos-digitales" },
  "inbound-marketing-chile": { title: "Posicionar a tu empresa como referente de un tema.", text: "Una estrategia de contenido para liderar una conversación donde todavía no hay referentes.", service: "asesoria-estrategica" },
};

/** «Desde $1.000.000 al mes» (formato chileno). */
export const priceLabel = (s: Service) => `Desde $${s.priceFrom.amount.toLocaleString("es-CL")} ${s.priceFrom.unit} + IVA`;
