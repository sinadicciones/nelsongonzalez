/**
 * Configuración central del sitio.
 * Fase 1: el contenido vive en archivos TypeScript tipados (versionados en Git).
 * Fase posterior: estos mismos tipos se convierten en el esquema del CMS / panel /admin.
 */

export const site = {
  name: "THE NELSON EXPERIMENT",
  person: "Nelson González Rodríguez",
  shortName: "Nelson González",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://nelsongonzalez.online").replace(/\/$/, ""),
  locale: "es_CL",
  country: "Chile",
  /** Ciudad publicada en el encabezado. */
  city: "Santiago",
  /** Etiqueta superior del hero. */
  eyebrow: "Independent Digital Consultant / Chile",
  /** Posicionamiento profesional (JSON-LD jobTitle, Markdown, asistente). */
  role: "Consultor en Marketing Digital, Inteligencia Artificial y Crecimiento Empresarial",
  /** Rol breve que acompaña al nombre en el H1 de la portada. */
  shortRole: "Consultor de marketing digital e IA en Chile",
  /** Conceptos complementarios del posicionamiento. */
  positioning: ["Fractional CMO", "Director de Marketing Externo", "Growth Marketing Consultant", "Digital Business Builder", "Sales Intelligence", "AI-Driven Business Strategy"],
  title: "Nelson González | Consultor de Marketing Digital e IA en Chile",
  description:
    "Consultor de marketing digital e IA en Chile con 15 años de experiencia: dirección de marketing externa, inteligencia comercial B2B, implementación de IA y un ecosistema propio de datos.",
  tagline: "No solo te asesoro. También lo hago.",
  /** Propuesta de valor ampliada. */
  valueProp: "No solamente diseño estrategias. Tengo las herramientas, los datos, la experiencia y la tecnología para hacerlas realidad.",
  /** Indicador configurable de disponibilidad comercial (franja superior). */
  availability: {
    open: true,
    label: "Disponible para nuevos proyectos y dirección externa de marketing",
    short: "Disponible · nuevos proyectos",
  },
  /**
   * Alternativa secundaria: incorporación permanente a un equipo.
   * `open: false` oculta los enlaces a /entrevista (la página sigue publicada e indexable).
   */
  careerOpportunities: {
    open: true,
    label: "Oportunidades profesionales",
    note: "También evalúo incorporarme de forma permanente a un equipo, si el desafío lo justifica.",
  },
  /** Fotografía real de Nelson. Reemplazar `src` por la foto oficial (blanco y negro) en /public. */
  portrait: {
    src: "/nelson/portrait-bw.webp" as string | null,
    alt: "Nelson González Rodríguez, retrato en blanco y negro",
  },
  /** Visibilidad de la sección «La persona detrás del profesional» (administrable). */
  showPersonalStory: true,
  /** Agendamiento de la primera reunión (Cal.com, confirmado por Nelson). */
  bookingUrl: "https://cal.com/nelson-gonzalez-rodriguez/30min" as string | null,
  /** Enlace del evento en Cal.com (usuario/evento), para el calendario embebido. */
  calLink: "nelson-gonzalez-rodriguez/30min" as string | null,
  /** WhatsApp público (confirmado por Nelson). `number` sin «+» ni espacios, para wa.me. */
  whatsapp: {
    number: "56939014212",
    display: "+56 9 3901 4212",
    message: "Hola Nelson, quisiera consultar por un proyecto.",
  } as { number: string; display: string; message: string } | null,
  /** Correo público de contacto (confirmado por Nelson). */
  contactEmail: "contratame@nelsongonzalez.online" as string | null,
  /**
   * Perfiles oficiales confirmados. Se usan en JSON-LD `sameAs`.
   * Solo agregar perfiles verificados por Nelson.
   */
  sameAs: ["https://cl.linkedin.com/in/nelsongonzalezr"] as string[],
  linkedin: "https://cl.linkedin.com/in/nelsongonzalezr",
  /** Google Tag Manager (público, no es secreto). Se carga solo tras el consentimiento. */
  gtmId: (process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-W8V42M9H") as string | null,
  /** Cargos que evaluaría en caso de incorporación permanente (alternativa secundaria). */
  targetRoles: [
    "Subgerente de Marketing Digital",
    "Jefe de Marketing Digital",
    "Head of Growth",
    "Head of Digital Marketing",
    "Líder de Innovación Digital",
    "Líder de Transformación Digital",
    "Marketing Automation Manager",
  ],
  knowsAbout: [
    "Marketing digital",
    "Consultoría de marketing digital",
    "Dirección de marketing externa (Fractional CMO)",
    "Estrategia de crecimiento empresarial",
    "Inbound marketing",
    "Growth marketing",
    "SEO",
    "Generative Engine Optimization",
    "Marketing automation",
    "Email marketing",
    "Inteligencia comercial B2B",
    "Sales intelligence",
    "Ecommerce",
    "Inteligencia artificial aplicada a negocios",
    "Implementación de inteligencia artificial en empresas",
    "Desarrollo de productos digitales",
    "Creatividad",
  ],
} as const;

/** Herramientas gratuitas: menú «Herramientas», portada y páginas de servicio. */
export const freeTools = [
  { href: "/auditoria-visibilidad-ia", label: "Auditoría de visibilidad en IA", short: "Visibilidad en IA", hint: "¿Te recomienda la IA cuando tus clientes preguntan? Puntaje, diagnóstico y solución.", cta: "Auditar mi sitio" },
  { href: "/diagnostico-ia", label: "Diagnóstico con IA", short: "Diagnóstico con IA", hint: "Oportunidades de crecimiento para tu negocio, a partir de tus respuestas.", cta: "Hacer el diagnóstico" },
] as const;

/** Vitrina de activos de growth: va en el menú Herramientas, después de las herramientas. */
export const growthShowcase = { href: "/activos-growth", label: "Activos digitales de growth", short: "Activos de growth", hint: "19 herramientas, experiencias y estudios que construí para captar y enganchar, y por qué funcionan.", cta: "Ver los activos" } as const;

export type NavItem = { href: string; label: string; items?: readonly { href: string; label: string; hint: string }[] };

export const nav: NavItem[] = [
  { href: "/servicios", label: "Servicios" },
  { href: freeTools[0].href, label: "Herramientas", items: [...freeTools, growthShowcase] },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/ecosistema-de-datos", label: "Ecosistema" },
  { href: "/lab", label: "Laboratorio" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
];

/** CTA principal del sitio: visible siempre en la navegación (y en móvil). */
export const primaryCta = { href: "/agendar-reunion", label: "Agendar reunión", long: "Agenda una reunión conmigo" } as const;

/** Páginas públicas indexables (alimenta sitemap). */
export const publicRoutes = [
  { path: "/", priority: 1.0 },
  { path: "/sobre-mi", priority: 0.9 },
  { path: "/trayectoria", priority: 0.8 },
  { path: "/proyectos", priority: 0.9 },
  { path: "/skills", priority: 0.7 },
  { path: "/liderazgo", priority: 0.7 },
  { path: "/lab", priority: 0.8 },
  { path: "/lab/inteligencia-comercial", priority: 0.7 },
  { path: "/lab/automatizacion", priority: 0.7 },
  { path: "/lab/resultados", priority: 0.6 },
  { path: "/servicios", priority: 0.9 },
  { path: "/ecosistema-de-datos", priority: 0.8 },
  { path: "/diagnostico-ia", priority: 0.8 },
  { path: "/auditoria-visibilidad-ia", priority: 0.8 },
  { path: "/activos-growth", priority: 0.8 },
  { path: "/agendar-reunion", priority: 0.9 },
  { path: "/contacto", priority: 0.6 },
  { path: "/entrevista", priority: 0.4 },
  { path: "/privacidad", priority: 0.2 },
] as const;
