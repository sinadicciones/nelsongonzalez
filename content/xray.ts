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
    name: "Hero · propuesta de valor comercial",
    objective: "Que un empresario entienda en 5 segundos qué hace Nelson y por qué agendar una reunión.",
    strategy: "Posicionamiento por capacidad de ejecución: asesorar y también implementar. Un CTA principal, uno secundario con IA y uno discreto a proyectos.",
    tech: ["Next.js (SSG)", "Motion", "localStorage (asignación A/B)", "Eventos propios con consentimiento"],
    skills: ["Copywriting", "Posicionamiento", "CRO", "UX/UI"],
    hypothesis: "Una propuesta centrada en capacidad de ejecución podría generar una respuesta diferente a una centrada en resultados empresariales.",
    kpi: "Clic en agendar reunión por sesión expuesta",
    events: ["experiment_exposure", "meeting_started", "hero_ai_click"],
    funnel: "Atracción",
    status: "Implementado",
    experiment: "EXP-002",
  },
  "MANIFIESTO-001": {
    id: "MANIFIESTO-001",
    name: "Manifiesto",
    objective: "Reencuadrar la visita: no es un folleto de servicios, es una demostración de cómo trabaja Nelson.",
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
  "SERV-001": {
    id: "SERV-001",
    name: "Tres servicios",
    objective: "Que cada visitante encuentre su forma de trabajo y agende con la modalidad ya elegida.",
    strategy: "Tres tarjetas paralelas (dirigir, construir, decidir) y una salida para quien no sabe cuál necesita. Precio «desde» visible para filtrar y preparar la reunión; el rango exacto se indica, opcional, en el formulario.",
    tech: ["Next.js (SSG)", "schema.org Service", "Parámetro ?modalidad en el formulario"],
    skills: ["Diseño de oferta", "Copywriting", "CRO"],
    hypothesis: "Preseleccionar la modalidad reduce el abandono del primer paso del formulario.",
    kpi: "Clics a agendar por servicio",
    events: ["meeting_started", "lead_started"],
    funnel: "Consideración",
    status: "Implementado",
  },
  "ECO-001": {
    id: "ECO-001",
    name: "Ecosistema de datos",
    objective: "Mostrar que la estrategia viene con infraestructura propia para ejecutarla.",
    strategy: "Tres plataformas reales con captura, cifras publicadas y aplicaciones; una demo de siete pasos por industria (ejemplo ficticio) y un bloque breve de uso responsable.",
    tech: ["Next.js (SSG)", "Capturas reales", "Motion"],
    skills: ["Sales Intelligence", "Data-Driven Marketing", "Diseño de oferta"],
    hypothesis: "Ver la infraestructura propia aumenta las reuniones agendadas desde esta página.",
    kpi: "Clics a agendar desde el ecosistema",
    events: ["ecosystem_industry", "meeting_started"],
    funnel: "Consideración",
    status: "Implementado",
  },
  "CTA-001": {
    id: "CTA-001",
    name: "¿Hacemos match?",
    objective: "Convertir la visita en una reunión agendada.",
    strategy: "Cierre emocional + CTA único y claro hacia el calendario.",
    tech: ["Magnetic CTA", "Cal.com"],
    skills: ["CRO", "Copywriting"],
    kpi: "Clics en agendar reunión",
    events: ["meeting_started"],
    funnel: "Conversión",
    status: "Parcial",
  },
  "LOGOS-001": {
    id: "LOGOS-001",
    name: "Stack en movimiento",
    objective: "Mostrar de un vistazo las plataformas que Nelson usa en el día a día.",
    strategy: "Reconocimiento rápido: logos oficiales en un carrusel continuo, sin niveles inventados.",
    tech: ["simple-icons (SVG)", "Animación CSS", "prefers-reduced-motion"],
    skills: ["Stack de marketing", "UX/UI"],
    kpi: "Clics a /skills",
    events: [],
    funnel: "Marca",
    status: "Implementado",
  },
  "AI-001": {
    id: "AI-001",
    name: "Impacto de la IA",
    objective: "Explicar con un caso propio cómo la IA cambió el costo de construir productos.",
    strategy: "Comparación antes/después con cifras reportadas y una advertencia explícita de método.",
    tech: ["Contadores animados", "Motion"],
    skills: ["IA aplicada", "Product Development", "Data storytelling"],
    kpi: "Clics a Analizatext y Bórrame",
    events: [],
    funnel: "Consideración",
    status: "Implementado",
  },
  "TIMELINE-001": {
    id: "TIMELINE-001",
    name: "Trayectoria en capítulos",
    objective: "Leer una carrera no lineal como una historia con hilo conductor.",
    strategy: "Narrativa por capítulos, cada uno enlazado a su página y a los proyectos que lo prueban.",
    tech: ["Contenido tipado", "Enlaces internos con ancla"],
    skills: ["Storytelling", "Marca personal", "SEO (enlazado interno)"],
    kpi: "Clics a /trayectoria",
    events: [],
    funnel: "Consideración",
    status: "Implementado",
  },
  "LEAD-001": {
    id: "LEAD-001",
    name: "Valores de liderazgo",
    objective: "Anticipar la pregunta de una gerencia: ¿cómo lidera a un equipo?",
    strategy: "Siete valores breves y un puente al plan de 90 días.",
    tech: ["HTML semántico", "Motion"],
    skills: ["Liderazgo", "Copywriting"],
    kpi: "Clics al plan de 90 días",
    events: [],
    funnel: "Consideración",
    status: "Implementado",
  },
  "EXP-002-INFO": {
    id: "EXP-002-INFO",
    name: "Transparencia del experimento",
    objective: "Que el visitante sepa que participa en un test, qué variante ve y qué se mide.",
    strategy: "Experimentación ética: hipótesis, métricas y estado declarados, sin cloaking. EXP-001 (etapa laboral) queda archivado y no se mezcla.",
    tech: ["localStorage", "Parámetro ?variante (excluido de la muestra)", "Ventanas por experimento"],
    skills: ["CRO", "Experimentación", "Ética de datos"],
    hypothesis: "Una propuesta centrada en capacidad de ejecución podría generar una respuesta diferente a una centrada en resultados empresariales.",
    kpi: "Clic en agendar reunión por variante (en vivo en /lab/resultados)",
    events: ["experiment_exposure", "meeting_started"],
    funnel: "Consideración",
    status: "Implementado",
    experiment: "EXP-002",
  },
  "PILLARS-001": {
    id: "PILLARS-001",
    name: "Cuatro pilares conectados",
    objective: "Explicar en un vistazo que estrategia, creatividad, tecnología y datos funcionan como un solo sistema.",
    strategy: "Visualización de ecosistema: nodos, flujos y tipografía cinética. Texto completo en el HTML para buscadores y agentes.",
    tech: ["SVG animado (SMIL + CSS)", "Motion", "prefers-reduced-motion"],
    skills: ["Dirección creativa", "Data visualization", "UX/UI", "Posicionamiento"],
    kpi: "Interacción con los pilares",
    events: ["pillar_focus"],
    funnel: "Marca",
    status: "Implementado",
  },
  "TIMELINE-PAGE": {
    id: "TIMELINE-PAGE",
    name: "Capítulos de carrera",
    objective: "Profundizar cada etapa con su aprendizaje y sus proyectos.",
    strategy: "Una URL con anclas por capítulo: citable por buscadores y fácil de compartir.",
    tech: ["SSG", "Anclas", "BreadcrumbList"],
    skills: ["Storytelling", "Arquitectura de información"],
    kpi: "Clics a proyectos desde la trayectoria",
    events: [],
    funnel: "Consideración",
    status: "Implementado",
  },
  "SKILLS-001": {
    id: "SKILLS-001",
    name: "Explorador de skills",
    objective: "Separar competencias de herramientas y dejar filtrar por área y nivel.",
    strategy: "Autoevaluación declarada como tal; nada de barras de porcentaje inventadas.",
    tech: ["React (estado local)", "simple-icons"],
    skills: ["UX/UI", "Arquitectura de información"],
    kpi: "Uso de filtros",
    events: [],
    funnel: "Consideración",
    status: "Implementado",
  },
  "PLAN90-001": {
    id: "PLAN90-001",
    name: "Primeros 90 días",
    objective: "Que una gerencia imagine a Nelson trabajando en su empresa.",
    strategy: "Plan concreto por fases con entregables: entender, potenciar y ejecutar.",
    tech: ["Tabs accesibles (ARIA)", "Motion"],
    skills: ["Planificación estratégica", "Liderazgo"],
    kpi: "Clics al CTA después del plan",
    events: [],
    funnel: "Conversión",
    status: "Implementado",
  },
  "FAQ-001": {
    id: "FAQ-001",
    name: "Preguntas frecuentes",
    objective: "Dar respuestas autocontenidas que Google y las IA puedan citar.",
    strategy: "GEO: preguntas reales de selección, respuestas con cifras y fuentes, marcadas como FAQPage.",
    tech: ["FAQPage (JSON-LD)", "details/summary", "HTML indexable"],
    skills: ["GEO", "SEO", "Copywriting"],
    kpi: "Apariciones en respuestas de IA y fragmentos destacados",
    events: [],
    funnel: "Consideración",
    status: "Implementado",
  },
  "EXP-404": {
    id: "EXP-404",
    name: "Experimento fallido",
    objective: "Convertir un error en un momento de marca y devolver al visitante al sitio.",
    strategy: "Humor coherente con el concepto «laboratorio» y dos salidas claras.",
    tech: ["Video generado con IA (Higgsfield)", "MP4/WebM en loop", "noindex"],
    skills: ["Dirección creativa", "UX writing"],
    kpi: "Clics de recuperación desde la 404",
    events: [],
    funnel: "Retención",
    status: "Implementado",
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

/* ───────── Fichas generadas a partir de cada proyecto ───────── */
import type { Project } from "./projects";

const slugId = (p: Project) => p.slug.toUpperCase().replace(/[^A-Z0-9]+/g, "-");

export function projectXray(p: Project, kind: "case" | "evidence" | "reels" | "videos" | "socials"): XRayEntry {
  const id = slugId(p);
  switch (kind) {
    case "case":
      return {
        id: `${id}-CASE`, name: `Caso ${p.name}`,
        objective: "Explicar problema, oportunidad y solución en el orden en que se decide.",
        strategy: "Estructura de caso de estudio: problema → oportunidad → propuesta → solución → aporte.",
        tech: ["SSG", "WebPage + JSON-LD", "BreadcrumbList"],
        skills: p.skills, kpi: "Tiempo en el caso", events: ["project_view"], funnel: "Consideración", status: "Implementado",
      };
    case "evidence":
      return {
        id: `${id}-EVIDENCE`, name: "Resultados y evidencia",
        objective: "Separar lo que Nelson reporta de lo que se puede comprobar en una fuente pública.",
        strategy: "Cada cifra declara su origen: «reportada por Nelson» o fuente pública con fecha.",
        tech: ["Contenido tipado (reportedResults / publishedFacts)"],
        skills: ["Transparencia de datos", "Data storytelling"], kpi: "Confianza (reuniones agendadas)", events: [], funnel: "Consideración", status: "Implementado",
      };
    case "reels":
      return {
        id: `${id}-VIDEO`, name: "Contenido audiovisual",
        objective: "Demostrar capacidad de producir contenido que explica un producto en segundos.",
        strategy: "Formatos nativos de redes (vertical y cuadrado), alojados en el sitio y cargados solo al reproducir.",
        tech: ["H.264 + AAC (faststart)", "Póster WebP", "preload=none"],
        skills: ["Guion", "Edición de video", "Contenido para redes", "Copywriting"], kpi: "Reproducciones por visita", events: ["reel_play"], funnel: "Consideración", status: "Implementado",
      };
    case "videos":
      return {
        id: `${id}-ARCHIVE`, name: "Archivo en YouTube",
        objective: "Mostrar cómo se comunicaba un proyecto histórico.",
        strategy: "Embebido liviano: miniatura local y YouTube sin cookies solo al hacer clic.",
        tech: ["youtube-nocookie", "Carga diferida"],
        skills: ["Contenido audiovisual", "Inbound Marketing"], kpi: "Reproducciones", events: ["video_play"], funnel: "Consideración", status: "Implementado",
      };
    case "socials":
      return {
        id: `${id}-SOCIAL`, name: "Comunidad en redes",
        objective: "Dimensionar la comunidad construida y enlazar los perfiles oficiales.",
        strategy: "Prueba social con fuente y fecha; perfiles declarados como sameAs para consolidar la entidad.",
        tech: ["sameAs (JSON-LD)", "Contenido tipado"],
        skills: ["Community Building", "Growth Marketing", "Social Media"], kpi: "Clics a perfiles oficiales", events: ["social_profile_click"], funnel: "Consideración", status: "Implementado",
      };
  }
}
