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
  role: "Marketing Executive · Growth · Data · AI Innovation",
  title: "Nelson González Rodríguez | Marketing Digital, Growth e IA",
  description:
    "Marketer chileno con 15 años en inbound, SEO, automatización, inteligencia comercial e IA. Fundador de Avizora y SinAdicciones. Trayectoria y proyectos.",
  tagline: "Pienso como estratega. Creo como emprendedor. Ejecuto con tecnología. Lidero con empatía.",
  /** Indicador configurable de disponibilidad laboral. */
  availability: {
    open: true,
    label: "Disponible para nuevos desafíos profesionales",
  },
  /** Fotografía real de Nelson. Reemplazar `src` por la foto oficial (blanco y negro) en /public. */
  portrait: {
    src: "/nelson/portrait-bw.webp" as string | null,
    alt: "Nelson González Rodríguez, retrato en blanco y negro",
  },
  /** Visibilidad de la sección «La persona detrás del profesional» (administrable). */
  showPersonalStory: true,
  /** Link de agendamiento (Cal.com, Calendly, Google Calendar). Pendiente de configurar. */
  bookingUrl: null as string | null,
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
    "Desarrollo de productos digitales",
    "Creatividad",
  ],
} as const;

export const nav = [
  { href: "/trayectoria", label: "Trayectoria" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/skills", label: "Skills" },
  { href: "/lab", label: "Laboratorio" },
  { href: "/insights", label: "Insights", soon: true },
  { href: "/contacto", label: "Contacto" },
] as const;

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
  { path: "/lab/asistente", priority: 0.7 },
  { path: "/contacto", priority: 0.6 },
  { path: "/privacidad", priority: 0.2 },
] as const;
