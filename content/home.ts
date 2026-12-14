/**
 * Portada comercial en 10 bloques (reestructuración del 14-12-2026).
 * Una sola fuente para el HTML, la versión Markdown para agentes y las fichas X-Ray.
 *
 * Reglas: sin resultados prometidos ni clientes inventados. Las plataformas del ecosistema
 * se usan según el alcance acordado de cada proyecto y la normativa aplicable; no están incluidas
 * por defecto en un servicio. Datos empresariales y datos personales se tratan por separado.
 */
import type { ModalityId } from "./leadForm";

export const homeHero = {
  /** Eslogan permanente (fuera del A/B). */
  slogan: "No solo te asesoro. También lo hago.",
  description:
    "Consultoría en marketing digital, inteligencia artificial y crecimiento empresarial. 15 años de experiencia y un ecosistema propio de plataformas para captar clientes, automatizar procesos y desarrollar nuevas oportunidades de negocio.",
  /** Línea bajo los CTA: aclara que los «datos» son empresariales y que las plataformas son propias. */
  ecosystemLabel: "Plataformas propias de datos empresariales e inteligencia comercial",
};

/** Bloque 2 · «¿Qué necesitas resolver en tu empresa?» */
export type Challenge = {
  id: string;
  /** Cómo lo diría el empresario. */
  label: string;
  /** Cómo lo abordaría Nelson (sin prometer resultados). */
  approach: string;
  /** Qué se usa: plataformas del ecosistema, IA, medición… */
  resources: string[];
  /** Servicio sugerido (slug de content/services.ts) y modalidad del formulario. */
  service: string;
  modality: ModalityId;
  /** Proyecto propio que demuestra la capacidad (slug de content/projects.ts). */
  proof: { project: string; why: string };
};

export const challenges: Challenge[] = [
  {
    id: "clientes-b2b",
    label: "Necesito conseguir más clientes empresa",
    approach: "Definir a qué empresas venderles, dimensionar ese mercado y priorizar a las que hoy muestran una señal de compra. Después, una oferta de entrada y un seguimiento medido de punta a punta.",
    resources: ["BaseDeDatosChile · segmentación de mercados", "Avizora · señales comerciales", "Automatización del seguimiento"],
    service: "direccion-de-marketing",
    modality: "direccion",
    proof: { project: "avizora", why: "Inteligencia comercial B2B que construí: detecta señales y las convierte en oportunidades priorizadas." },
  },
  {
    id: "medicion",
    label: "Invierto en marketing y no sé qué funciona",
    approach: "Ordenar la medición antes de invertir más: objetivos, eventos, atribución y un tablero que conecte campañas con ventas. Con eso se decide qué escalar y qué cortar.",
    resources: ["Medición y dashboards", "Experimentos A/B", "Optimización por ROAS"],
    service: "direccion-de-marketing",
    modality: "direccion",
    proof: { project: "basededatoschile", why: "Ecommerce B2B propio, gestionado con medición y optimización por retorno." },
  },
  {
    id: "direccion",
    label: "Mi marketing no tiene una dirección clara",
    approach: "Asumir la dirección de marketing de forma externa: prioridades por período, presupuesto, coordinación de equipo y agencias, y una revisión periódica de resultados.",
    resources: ["Plan de marketing por período", "KPI y tablero de seguimiento", "Coordinación de equipo y agencias"],
    service: "direccion-de-marketing",
    modality: "direccion",
    proof: { project: "sinadicciones", why: "Contenido, comunidad y SEO conectados con un proceso de cotización medible." },
  },
  {
    id: "ia",
    label: "Quiero aplicar inteligencia artificial en mi empresa",
    approach: "Elegir un proceso concreto donde la IA aporte —atención, venta, análisis o contenido—, construir una solución acotada, medirla y recién ahí ampliarla. Siempre con revisión humana.",
    resources: ["Asistentes y flujos con IA", "Automatización", "Integración con tus herramientas"],
    service: "proyectos-digitales",
    modality: "proyecto",
    proof: { project: "analizatext", why: "Una herramienta con IA especializada, construida y lanzada como producto propio." },
  },
  {
    id: "producto",
    label: "Tengo una idea de producto o plataforma digital",
    approach: "Validar la idea con un producto real de alcance acotado: lo mínimo para que un cliente lo use y pague, con medición desde el primer día.",
    resources: ["Desarrollo de producto digital", "Pagos y planes", "Captación y lanzamiento"],
    service: "proyectos-digitales",
    modality: "proyecto",
    proof: { project: "findatos", why: "Un buscador de información empresarial convertido en producto con planes de acceso." },
  },
  {
    id: "decidir",
    label: "Debo decidir dónde invertir antes de gastar",
    approach: "Una mirada externa antes de comprometer presupuesto: revisar la estrategia, comparar alternativas y dejar claro qué conviene probar primero y cómo se va a medir.",
    resources: ["Revisión de estrategia", "Priorización de canales", "Plan de pruebas"],
    service: "asesoria-estrategica",
    modality: "asesoria",
    proof: { project: "borrame", why: "Una necesidad detectada escuchando a usuarios, lanzada con una inversión de desarrollo acotada (≈ USD 500, cifra reportada)." },
  },
];

/** Bloque 4 · The Growth Engine: el ecosistema como sistema conectado. */
export type EngineNode = { id: string; name: string; role: string; text: string; own: boolean; href?: string };

export const engineNodes: EngineNode[] = [
  { id: "estrategia", name: "Estrategia", role: "El punto de partida", text: "Objetivos, mercado, oferta y prioridades. Todo lo demás se ordena a partir de aquí.", own: false },
  { id: "basededatoschile", name: "BaseDeDatosChile", role: "Mercado", text: "Identificación y segmentación de mercados empresariales por industria, región y tamaño.", own: true, href: "/proyectos/basededatoschile" },
  { id: "avizora", name: "Avizora", role: "Señales", text: "Detección y contextualización de señales comerciales: qué empresas muestran hoy una razón para comprar.", own: true, href: "/proyectos/avizora" },
  { id: "findatos", name: "Findatos", role: "Contexto", text: "Investigación e integración de información empresarial. Alimenta el enriquecimiento de las fichas de Avizora.", own: true, href: "/proyectos/findatos" },
  { id: "ia", name: "Inteligencia artificial", role: "Análisis", text: "Desarrollo, análisis, personalización y automatización con IA, siempre con revisión humana.", own: false },
  { id: "automatizacion", name: "Marketing digital y automatización", role: "Ejecución", text: "Adquisición, conversión y seguimiento: campañas, contenidos, páginas y flujos que trabajan solos.", own: false },
  { id: "resultados", name: "Resultados comerciales", role: "Medición", text: "Reuniones, oportunidades y ventas medidas por segmento. Lo que funciona vuelve a la estrategia.", own: false },
];

export const engineCopy = {
  title: "Un ecosistema propio de datos, inteligencia comercial y tecnología.",
  intro: "BaseDeDatosChile, Avizora y Findatos no son solo proyectos de mi portafolio: son recursos que puedo poner al servicio de tu estrategia de crecimiento, conectados con IA, marketing digital y medición.",
  scope: "El uso de cada plataforma depende del alcance acordado en cada proyecto y de la normativa aplicable; no viene incluido por defecto en un servicio. Datos empresariales y datos personales se tratan por separado, y nada se comparte de forma automática entre plataformas ni con clientes.",
};
