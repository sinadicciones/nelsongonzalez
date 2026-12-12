/**
 * Marketing X-Ray: la ficha técnica detrás de cada componente.
 * `status` dice la verdad sobre lo que funciona hoy.
 */

export type XRayEntry = {
  id: string;
  name: string;
  objective: string;
  strategy: string;
  tech: string[];
  skills: string[];
  hypothesis?: string;
  kpi: string;
  events: string[];
  funnel: "Atracción" | "Consideración" | "Conversión" | "Retención" | "Marca";
  status: "Implementado" | "Parcial" | "Planificado";
  experiment?: string;
};

export const xray: Record<string, XRayEntry> = {
  "HERO-001": {
    id: "HERO-001",
    name: "Hero · propuesta de valor",
    objective: "Que un reclutador entienda en 5 segundos quién es Nelson y qué rol busca.",
    strategy: "Posicionamiento de marca personal con la creatividad como atributo central.",
    tech: ["Next.js (SSG)", "Motion", "localStorage (asignación A/B)"],
    skills: ["Copywriting", "Branding", "CRO", "UX/UI"],
    hypothesis: "Una propuesta basada en creatividad genera una respuesta distinta a una centrada en resultados.",
    kpi: "CTR del CTA principal",
    events: ["hero_view", "hero_cta_click", "experiment_exposure"],
    funnel: "Atracción",
    status: "Parcial",
    experiment: "EXP-001",
  },
  "MANIFIESTO-001": {
    id: "MANIFIESTO-001",
    name: "Manifiesto",
    objective: "Reencuadrar la visita: no es un CV, es una campaña funcionando.",
    strategy: "Storytelling con revelación progresiva para sostener la atención.",
    tech: ["Motion (scroll-linked)", "HTML semántico indexable"],
    skills: ["Storytelling", "Dirección creativa"],
    kpi: "Profundidad de scroll",
    events: ["manifesto_view"],
    funnel: "Marca",
    status: "Implementado",
  },
  "SCENE-001": {
    id: "SCENE-001",
    name: "En escena",
    objective: "Mostrar a la persona real detrás de la marca y su faceta de divulgador.",
    strategy: "Prueba social visual: fotografía y video reales en B/N, sin retoque generativo.",
    tech: ["next/image (AVIF/WebP)", "Video H.264 silencioso en loop", "Parallax con Motion"],
    skills: ["Dirección de arte", "Storytelling", "Marca personal"],
    kpi: "Scroll hasta la sección de resultados",
    events: ["video_start"],
    funnel: "Marca",
    status: "Implementado",
  },
  "METRICS-001": {
    id: "METRICS-001",
    name: "Resultados con evidencia",
    objective: "Generar confianza con cifras trazables, no con adjetivos.",
    strategy: "Cada número tiene ficha: proyecto, período, fuente y estado de verificación.",
    tech: ["Contadores animados", "Contenido tipado"],
    skills: ["Data storytelling", "Transparencia"],
    kpi: "Clics a fichas de evidencia",
    events: ["metric_evidence_open"],
    funnel: "Consideración",
    status: "Implementado",
  },
  "PROJECTS-001": {
    id: "PROJECTS-001",
    name: "Portafolio",
    objective: "Demostrar que Nelson construye negocios, no solo campañas.",
    strategy: "Casos de estudio indexables con URL propia, enlazados entre sí.",
    tech: ["Rutas estáticas por proyecto", "next/image", "JSON-LD"],
    skills: ["Product Development", "SEO", "Storytelling"],
    kpi: "Vistas de proyecto por sesión",
    events: ["project_view"],
    funnel: "Consideración",
    status: "Implementado",
  },
  "AVIZORA-DEMO": {
    id: "AVIZORA-DEMO",
    name: "Demo · una señal, muchas oportunidades",
    objective: "Que el visitante experimente segmentación e inteligencia comercial.",
    strategy: "Personalización: la misma señal se reinterpreta según lo que vende el visitante.",
    tech: ["React (estado local)", "Motion"],
    skills: ["Segmentación", "ABM", "Creatividad comercial", "Personalización"],
    hypothesis: "Interactuar con la demo aumenta el interés por el caso completo.",
    kpi: "Interacciones con la demo",
    events: ["avizora_demo_interaction"],
    funnel: "Consideración",
    status: "Implementado",
  },
  "AVIZORA-SCORE": {
    id: "AVIZORA-SCORE",
    name: "Demo · lead scoring",
    objective: "Explicar cómo varias señales ayudan a priorizar.",
    strategy: "Modelo ilustrativo y transparente (no es el algoritmo real ni una probabilidad).",
    tech: ["React", "SVG"],
    skills: ["Lead Scoring", "Business Intelligence"],
    kpi: "Interacciones con los factores",
    events: ["avizora_demo_interaction"],
    funnel: "Consideración",
    status: "Implementado",
  },
  "AVIZORA-SOURCES": {
    id: "AVIZORA-SOURCES",
    name: "Grafo de fuentes",
    objective: "Visualizar la arquitectura de datos detrás de Avizora.",
    strategy: "Diferenciar fuentes publicadas de fuentes por confirmar.",
    tech: ["SVG animado", "Motion"],
    skills: ["Data Engineering", "Arquitectura de información"],
    kpi: "Tiempo en sección",
    events: ["avizora_case_view"],
    funnel: "Consideración",
    status: "Implementado",
  },
  "CTA-001": {
    id: "CTA-001",
    name: "¿Hacemos match?",
    objective: "Convertir la visita en una conversación.",
    strategy: "Cierre emocional + CTA único y claro.",
    tech: ["Magnetic CTA", "Agendamiento (pendiente)"],
    skills: ["CRO", "Copywriting"],
    kpi: "Entrevistas iniciadas",
    events: ["interview_started", "interview_booked"],
    funnel: "Conversión",
    status: "Parcial",
  },
  "SEO-001": {
    id: "SEO-001",
    name: "SEO & GEO",
    objective: "Consolidar la entidad «Nelson González Rodríguez».",
    strategy: "HTML estático, metadatos por URL, JSON-LD Person/ProfilePage y enlaces internos.",
    tech: ["SSG", "sitemap.xml", "robots.txt", "JSON-LD", "Open Graph"],
    skills: ["SEO técnico", "GEO", "Arquitectura de información"],
    kpi: "Impresiones por búsquedas de marca (Search Console)",
    events: [],
    funnel: "Atracción",
    status: "Implementado",
  },
};
