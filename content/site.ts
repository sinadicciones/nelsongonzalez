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
  role: "Marketing Executive · Growth · Data · AI Innovation",
  title: "Nelson González Rodríguez | Marketing Digital, Growth, Data e Inteligencia Artificial",
  description:
    "Profesional chileno de marketing digital con 15 años de experiencia en inbound marketing, SEO, automatización, inteligencia comercial e inteligencia artificial. Descubre su trayectoria y proyectos.",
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
  /** Correo público de contacto. Pendiente de confirmar por Nelson antes de publicar. */
  contactEmail: null as string | null,
  /**
   * Perfiles oficiales confirmados. Se usan en JSON-LD `sameAs`.
   * Solo agregar perfiles verificados por Nelson.
   */
  sameAs: ["https://cl.linkedin.com/in/nelsongonzalezr"] as string[],
  linkedin: "https://cl.linkedin.com/in/nelsongonzalezr",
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
  { href: "/lab", label: "Laboratorio", soon: true },
  { href: "/insights", label: "Insights", soon: true },
  { href: "/contacto", label: "Contacto" },
] as const;

/** Páginas públicas activas en la Fase 1 (alimenta sitemap). */
export const publicRoutes = [
  { path: "/", priority: 1.0 },
  { path: "/sobre-mi", priority: 0.9 },
  { path: "/trayectoria", priority: 0.8 },
  { path: "/proyectos", priority: 0.9 },
  { path: "/skills", priority: 0.7 },
  { path: "/liderazgo", priority: 0.7 },
  { path: "/contacto", priority: 0.6 },
  { path: "/privacidad", priority: 0.2 },
] as const;
