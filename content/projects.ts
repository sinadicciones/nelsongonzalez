/**
 * Proyectos. Los campos `null` no se muestran:
 * el sitio nunca rellena huecos con datos inventados.
 */

export type ProjectStatus = "activo" | "histórico" | "en desarrollo" | "por confirmar";

export type PublishedFact = { value: string; label: string; source: string; checkedAt: string };

/** Video público de YouTube. Se carga solo al hacer clic (youtube-nocookie). */
export type ProjectVideo = { id: string; title: string; channel: string };

/** Perfil social oficial del proyecto. `followers` reportado por Nelson en `reportedAt`. */
export type ProjectSocial = { network: "Facebook" | "Instagram" | "TikTok" | "YouTube" | "LinkedIn"; handle: string; url: string; followers: number; reportedAt: string };

/** Pieza audiovisual producida por Nelson, alojada en el sitio. */
export type ProjectReel = {
  file: string;
  title: string;
  description: string;
  format: "vertical" | "cuadrado";
  width: number;
  height: number;
  duration: number;
  /** Solo cuando la pieza se generó con IA de imagen/video. */
  aiGenerated?: boolean;
};

/** Producto a la venta (marca blanca, licencia, etc.). Solo se muestra en proyectos que Nelson ofrece como producto. */
export type ProductSale = {
  eyebrow: string;
  title: string;
  intro: string;
  /** Precio referencial publicado por decisión de Nelson. */
  price: string;
  priceNote: string;
  audiences: { t: string; d: string }[];
  benefits: { t: string; d: string }[];
  forUsers: { t: string; d: string }[];
  includes: string[];
  faq: { q: string; a: string }[];
  demoUrl: string;
  demoShot: string | null;
  /** Mensaje prellenado para WhatsApp. */
  whatsappText: string;
  disclaimer: string;
};

export type Project = {
  slug: string;
  name: string;
  domain: string;
  url: string;
  tier: "insignia" | "complementario";
  status: ProjectStatus;
  role: string;
  /** Relación de Nelson con el proyecto: propio, agencia o cliente. */
  relation: "Proyecto propio (fundador)" | "Proyecto propio" | "Por confirmar";
  createdAt: string | null;
  category: string;
  headline: string;
  summary: string;
  problem: string;
  opportunity: string;
  valueProp: string;
  solution: string;
  contribution: string[];
  stack: string[] | null;
  commercial: string | null;
  funnel: string[] | null;
  monetization: string | null;
  skills: string[];
  /** `metric`: id en content/metrics.ts; su estado de verificación se muestra junto a la cifra. */
  reportedResults: { value: string; label: string; metric?: string }[];
  publishedFacts: PublishedFact[];
  learnings: string | null;
  screenshot: string | null;
  /** Fecha de la captura (DD-MM-AAAA). Por defecto, la de la revisión general. */
  screenshotDate?: string;
  /** Oferta comercial del proyecto como producto. */
  sale?: ProductSale;
  /** Nota visible sobre la URL (p. ej. sitio no activo). */
  urlNote?: string;
  videos?: ProjectVideo[];
  reels?: ProjectReel[];
  socials?: ProjectSocial[];
  seo: { title: string; description: string };
};

const CHECKED = "2026-12-12";
const CHECKED_DEC26 = "2026-12-26";

export const projects: Project[] = [
  {
    slug: "avizora",
    name: "Avizora",
    domain: "avizora.cl",
    url: "https://avizora.cl",
    tier: "insignia",
    status: "activo",
    role: "Fundador · Producto, datos y marketing",
    relation: "Proyecto propio (fundador)",
    createdAt: null,
    category: "Sales Intelligence B2B · SaaS",
    headline: "De vender datos a construir inteligencia comercial.",
    summary:
      "Un radar B2B que transforma acontecimientos empresariales en oportunidades comerciales contextualizadas.",
    problem:
      "Las empresas prospectan con bases de datos estáticas. Saber qué empresas existen no dice cuándo una propuesta puede ser relevante.",
    opportunity:
      "Cruzar fuentes públicas, automatización e IA para detectar señales comerciales: pasar de «¿a quién le vendo?» a «¿quién podría necesitar lo que vendo ahora, y por qué?».",
    valueProp: "Contactar con una razón concreta, en el momento adecuado y con una conversación relevante.",
    solution:
      "Plataforma de Sales Intelligence que monitorea acontecimientos empresariales, cruza fuentes, clasifica señales y entrega oportunidades según el perfil comercial de cada usuario.",
    contribution: [
      "Detección de la oportunidad y concepto de producto",
      "Arquitectura de datos y desarrollo asistido por IA",
      "Modelo de negocio SaaS y estrategia de precios",
      "Estrategia de adquisición: SEO, contenidos y landings por industria",
    ],
    stack: null,
    commercial: "Product-Led Growth: herramientas gratuitas, prueba de 7 días y planes por suscripción.",
    funnel: ["Descubrimiento", "Consideración", "Decisión", "Retención", "Expansión"],
    monetization: "Suscripción mensual o anual: Gratis, Pro, Business y Enterprise.",
    skills: ["Sales Intelligence", "Signal-Based Marketing", "Product-Led Growth", "SEO escalable", "SaaS", "IA aplicada"],
    reportedResults: [],
    publishedFacts: [
      { value: "836.697", label: "empresas indexadas (universo)", source: "Portada de avizora.cl", checkedAt: CHECKED },
      { value: "55.375", label: "señales detectadas en los últimos 90 días", source: "Portada de avizora.cl", checkedAt: CHECKED },
      { value: "29.228", label: "empresas con señales activas", source: "Portada de avizora.cl", checkedAt: CHECKED },
      { value: "17", label: "industrias con páginas especializadas", source: "Navegación de avizora.cl", checkedAt: CHECKED },
    ],
    learnings: null,
    screenshot: "/projects/avizora.webp",
    seo: {
      title: "Avizora: inteligencia comercial B2B",
      description:
        "Caso de estudio de Avizora.cl, plataforma de Sales Intelligence B2B creada por Nelson González Rodríguez: señales empresariales, datos, scoring y SEO escalable.",
    },
  },
  {
    slug: "sinadicciones",
    name: "SinAdicciones",
    domain: "sinadicciones.org",
    url: "https://sinadicciones.org",
    tier: "insignia",
    status: "activo",
    role: "Fundador · Growth, contenidos y producto",
    relation: "Proyecto propio (fundador)",
    createdAt: null,
    category: "Growth Marketing · Impacto social",
    headline: "Crecimiento orgánico con propósito.",
    summary:
      "Ecosistema digital de información, orientación y conexión con recursos especializados en recuperación de adicciones.",
    problem:
      "Las personas que enfrentan una adicción —y sus familias— no saben por dónde empezar, y la información disponible es dispersa o estigmatizante.",
    opportunity:
      "Una comunidad que necesita orientación sin juicios, y una oferta de centros y profesionales difícil de comparar.",
    valueProp: "Orientación gratuita, confidencial y sin juicios, conectada con recursos especializados.",
    solution:
      "Contenido diario, videos educativos, herramientas gratuitas, directorio de centros y profesionales, automatización de email, comunidades de WhatsApp y servicios de orientación y tratamiento online.",
    contribution: [
      "Estrategia de contenidos y producción audiovisual",
      "Construcción de comunidad y colaboraciones con influencers",
      "Diseño del Reto de 21 días y sus automatizaciones",
      "Desarrollo del directorio y las herramientas",
    ],
    stack: null,
    commercial: "Directorio de centros y profesionales, y servicios de orientación y tratamiento online.",
    funnel: ["Contenido", "Comunidad", "Herramienta gratuita", "Suscripción", "Contenido personalizado", "Orientación y servicios"],
    monetization: null,
    skills: ["Growth Marketing", "Content Marketing", "Community Building", "Inbound Marketing", "Automatización", "Storytelling"],
    reportedResults: [
      { value: "3.294", label: "cotizaciones reales de tratamiento en 12 meses (dashboard, dic 2026)", metric: "M-006" },
      { value: "≈ 200K", label: "seguidores en 6 meses (orgánico)", metric: "M-005" },
      { value: "+1M", label: "reproducciones en varios videos", metric: "M-007" },
      { value: "≈ 3.000", label: "participantes en el Reto de 21 días" },
    ],
    publishedFacts: [
      { value: "177+", label: "centros listados", source: "Portada de sinadicciones.org", checkedAt: CHECKED },
      { value: "9", label: "regiones con centros", source: "Portada de sinadicciones.org", checkedAt: CHECKED },
      { value: "La Hora", label: "«De la adicción al directorio más consultado de Chile» (abril 2026)", source: "lahora.cl · listado en sinadicciones.org/prensa", checkedAt: "2026-12-13" },
      { value: "Diario USACH", label: "«Crean sitio web con información sobre centros de rehabilitación, profesionales y talleres terapéuticos en Chile» (2026)", source: "diariousach.cl · listado en sinadicciones.org/prensa", checkedAt: "2026-12-13" },
      { value: "El Ciudadano", label: "Columna «La droga que el Estado no sabe tratar» (mayo 2026)", source: "elciudadano.com · listado en sinadicciones.org/prensa", checkedAt: "2026-12-13" },
    ],
    learnings: null,
    screenshot: "/projects/sinadicciones.webp",
    socials: [
      { network: "Facebook", handle: "SinAdiccionescl", url: "https://www.facebook.com/people/SinAdiccionescl/61585407995202/", followers: 167000, reportedAt: CHECKED },
      { network: "Instagram", handle: "@sinadicciones_org", url: "https://www.instagram.com/sinadicciones_org/", followers: 45000, reportedAt: CHECKED },
      { network: "TikTok", handle: "@sinadicciones.org", url: "https://www.tiktok.com/@sinadicciones.org", followers: 23000, reportedAt: CHECKED },
    ],
    reels: [
      { file: "sinadicciones-dos-lobos", title: "Los dos lobos", description: "Relato visual vertical de 60 segundos con imágenes generadas con IA, pensado para redes sociales.", format: "vertical", width: 576, height: 1024, duration: 60, aiGenerated: true },
    ],
    seo: {
      title: "SinAdicciones.org: growth e impacto social",
      description:
        "Cómo Nelson González Rodríguez construyó SinAdicciones.org: crecimiento orgánico, comunidad, contenido audiovisual, automatización y el Reto de 21 días.",
    },
  },
  {
    slug: "basededatoschile",
    name: "BaseDeDatosChile",
    domain: "basededatoschile.cl",
    url: "https://basededatoschile.cl",
    tier: "insignia",
    status: "activo",
    role: "Fundador · Ecommerce, SEO y gestión comercial",
    relation: "Proyecto propio (fundador)",
    createdAt: null,
    category: "Ecommerce B2B · Resultados comerciales",
    headline: "Convertir marketing en ingresos.",
    summary: "Plataforma de soluciones de información empresarial B2B: de Wix a Shopify y a una plataforma propia con IA.",
    problem: "Las empresas necesitaban nuevos canales digitales de adquisición comercial, sobre todo cuando la pandemia cerró los canales presenciales.",
    opportunity: "Una demanda creciente de información empresarial para prospección, con búsquedas competitivas aún poco trabajadas.",
    valueProp: "Información empresarial B2B lista para usar, segmentada por rubro, región y cargo.",
    solution: "Ecommerce B2B con estrategia SEO, inbound marketing, email marketing y automatización comercial.",
    contribution: [
      "Estrategia SEO y de contenidos",
      "Ecommerce y gestión comercial",
      "Email marketing y automatización",
      "Migración tecnológica: Wix → Shopify → plataforma propia con IA",
    ],
    stack: ["Wix", "Shopify", "Plataforma propia desarrollada con IA"],
    commercial: "Inbound + SEO + email marketing hacia equipos comerciales B2B.",
    funnel: null,
    monetization: "Venta de productos de información empresarial.",
    skills: ["SEO", "Ecommerce", "Inbound Marketing", "Email Marketing", "Gestión comercial", "Optimización de costos"],
    reportedResults: [
      { value: "8.818", label: "clientes con al menos una compra (Shopify, 2026)", metric: "M-004" },
      { value: "7.479", label: "suscriptores de email (Omnisend, dic 2026)", metric: "M-010" },
      { value: "5,15x", label: "ROAS en la campaña de Meta Ads con más inversión (nov 2023 – dic 2026)", metric: "M-014" },
    ],
    publishedFacts: [
      { value: "800.000+", label: "contactos verificados publicados en el sitio", source: "Metadatos de basededatoschile.cl", checkedAt: CHECKED },
    ],
    learnings:
      "Migrar a una plataforma propia reduce la dependencia de proveedores externos, pero no implica costo operativo cero: mover la plataforma también traslada responsabilidades.",
    screenshot: "/projects/basededatoschile.webp",
    reels: [
      { file: "basededatoschile-desafio-50000", title: "Desafío $50.000", description: "¿Qué negocio crearías con $50.000 e inteligencia artificial? Una base de datos, cinco ideas de negocio y cómo validarlas.", format: "vertical", width: 720, height: 1280, duration: 60 },
    ],
    seo: {
      title: "BaseDeDatosChile.cl: ecommerce B2B",
      description:
        "Caso de BaseDeDatosChile.cl: SEO, inbound marketing, ecommerce y la evolución Wix → Shopify → plataforma propia con IA. Por Nelson González Rodríguez.",
    },
  },
  {
    slug: "findatos",
    name: "Findatos",
    domain: "findatos.com",
    url: "https://findatos.com",
    tier: "complementario",
    status: "activo",
    role: "Fundador · Producto, SEO y monetización",
    relation: "Proyecto propio (fundador)",
    createdAt: null,
    category: "Data · Monetización por acceso",
    headline: "Búsqueda de información como producto digital.",
    summary: "Plataforma digital de búsqueda y acceso a información, con monetización por acceso y relación tecnológica con Avizora.",
    problem: "Encontrar información de contacto y de empresas en Chile era lento y fragmentado.",
    opportunity: "Búsquedas de alta intención —como «rutificador»— con demanda constante.",
    valueProp: "Búsqueda rápida con acceso pagado a la información.",
    solution: "Buscador con monetización por acceso, SEO orientado a búsquedas de intención e integración de datos.",
    contribution: ["Desarrollo de producto", "SEO y GEO", "Automatización e integración de datos", "Modelo de monetización"],
    stack: null,
    commercial: null,
    funnel: null,
    monetization: "Pago por acceso a la información.",
    skills: ["Product Development", "SEO", "GEO", "Integración de datos", "Monetización"],
    reportedResults: [],
    publishedFacts: [
      { value: "1,18 M", label: "empresas publicadas en el sitio", source: "Metadatos de findatos.com", checkedAt: CHECKED },
    ],
    learnings: null,
    screenshot: "/projects/findatos.webp",
    seo: {
      title: "Findatos.com: data, SEO y monetización",
      description: "Findatos.com, plataforma de búsqueda de información creada por Nelson González Rodríguez: producto, SEO, GEO y monetización.",
    },
  },
  {
    slug: "analizatext",
    name: "Analizatext",
    domain: "analizatext.com",
    url: "https://analizatext.com",
    tier: "complementario",
    status: "activo",
    role: "Fundador · Producto, IA y marketing",
    relation: "Proyecto propio (fundador)",
    createdAt: null,
    category: "IA aplicada a la comunicación",
    headline: "De una función genérica de IA a una experiencia especializada.",
    summary: "Plataforma de análisis de conversaciones: patrones comunicacionales, dinámicas y recomendaciones para comunicarse mejor.",
    problem: "Las herramientas de IA genéricas no ofrecen una experiencia pensada para entender conversaciones en español.",
    opportunity: "Un modelo de negocio internacional sin una versión especializada, visual y contextualizada para hispanohablantes.",
    valueProp: "Entender patrones de comunicación de forma visual y accesible.",
    solution: "Análisis de conversaciones, identificación de patrones, visualización de dinámicas grupales, recomendaciones e informes premium.",
    contribution: ["Detección de la oportunidad", "Diseño de producto y UX/UI", "Integración de IA", "Marketing emocional y contenido audiovisual con IA"],
    stack: null,
    commercial: "Adquisición por curiosidad emocional, identificación y entretenimiento social.",
    funnel: null,
    monetization: "Funcionalidades e informes premium.",
    skills: ["Product Development", "Marketing emocional", "UX/UI", "IA", "Monetización", "Producción creativa"],
    reportedResults: [{ value: "≈ USD 500", label: "inversión aproximada de desarrollo · ≈ 1 mes" }],
    publishedFacts: [],
    learnings: "Es una herramienta de comunicación y autoconocimiento. No es un diagnóstico psicológico ni reemplaza una terapia.",
    screenshot: "/projects/analizatext.webp",
    reels: [
      { file: "analizatext-ex", title: "Ex: «¿solo jaja?»", description: "Presentación de Lino, el personaje de marca, y de lo que mide en un chat: quién escribe primero, tiempos de respuesta y cambios de tono.", format: "cuadrado", width: 720, height: 720, duration: 36 },
      { file: "analizatext-quien-quiere-mas", title: "¿Quién quiere más a quién?", description: "Formato vertical para TikTok: el problema, el personaje y los pasos para subir un chat.", format: "vertical", width: 540, height: 960, duration: 30 },
    ],
    seo: {
      title: "Analizatext.com: IA aplicada a la comunicación",
      description: "Analizatext.com, plataforma de análisis de conversaciones con IA creada por Nelson González Rodríguez.",
    },
  },
  {
    slug: "borrame",
    name: "Bórrame",
    domain: "borra-me.com",
    url: "https://borra-me.com",
    tier: "complementario",
    status: "activo",
    role: "Fundador · Producto y automatización",
    relation: "Proyecto propio (fundador)",
    createdAt: null,
    category: "Privacidad digital · Innovación centrada en el usuario",
    headline: "Escuchar al usuario y convertirlo en producto.",
    summary: "Plataforma que facilita solicitudes relacionadas con la eliminación de información personal en Internet.",
    problem: "Las personas no saben por qué aparecen sus datos en Internet ni cómo pedir que los eliminen.",
    opportunity: "Una necesidad detectada al escuchar a usuarios de plataformas de datos.",
    valueProp: "Gestionar las solicitudes de eliminación en un solo lugar.",
    solution: "Automatización de solicitudes, integración de APIs, correos transaccionales y una experiencia de usuario simple.",
    contribution: ["Detección de la oportunidad", "Automatización de solicitudes", "Integración de APIs", "UX y correos transaccionales"],
    stack: null,
    commercial: null,
    funnel: [
      "Descubrimiento: ¿por qué aparecen mis datos en Internet?",
      "Consideración: ¿cómo solicito su eliminación?",
      "Decisión: Bórrame gestiona el proceso",
    ],
    monetization: "Pago único publicado en el sitio.",
    skills: ["Detección de oportunidades", "Automatización", "APIs", "UX", "Privacidad digital"],
    reportedResults: [{ value: "≈ USD 500", label: "inversión aproximada de desarrollo · ≈ 1 mes" }],
    publishedFacts: [],
    learnings: "Bórrame gestiona solicitudes; no puede garantizar la eliminación efectiva ni plazos legales, que dependen de cada tercero.",
    screenshot: "/projects/borrame.webp",
    reels: [
      { file: "borrame-molestia", title: "¿Tú les diste tu número?", description: "Un día de llamadas de spam convertido en el problema que resuelve Bórrame: solicitudes legales a bancos, telcos, AFP y más, en un solo pago.", format: "cuadrado", width: 720, height: 720, duration: 40 },
    ],
    seo: {
      title: "Bórrame (borra-me.com): privacidad digital",
      description: "Bórrame, plataforma para gestionar solicitudes de eliminación de datos personales, creada por Nelson González Rodríguez.",
    },
  },
  {
    slug: "tucumpleanosfeliz",
    name: "TuCumpleañosFeliz",
    domain: "tucumpleanosfeliz.cl",
    url: "https://tucumpleanosfeliz.cl",
    tier: "complementario",
    status: "histórico",
    role: "Fundador · Inbound, desarrollo y ventas",
    relation: "Proyecto propio (fundador)",
    createdAt: "Junio de 2015",
    urlNote: "Sitio ya no activo",
    category: "Inbound antes de la IA",
    headline: "Inbound marketing antes de la IA.",
    summary: "Directorio de proveedores y ofertas de cumpleaños que conectaba la demanda de las personas con empresas proveedoras.",
    problem: "Organizar un cumpleaños exigía buscar proveedores uno por uno.",
    opportunity: "Una fecha predecible y emocional: el cumpleaños.",
    valueProp: "Ofertas personalizadas según fecha e intereses.",
    solution: "Directorio de proveedores y captación de usuarios con ofertas personalizadas.",
    contribution: ["Estrategia inbound y SEO", "Coordinación de desarrollo", "Ventas a proveedores", "Gestión operativa y de equipo"],
    stack: null,
    commercial: "Venta de visibilidad a empresas proveedoras.",
    funnel: null,
    monetization: null,
    skills: ["Inbound Marketing", "SEO", "Liderazgo", "Ventas", "Gestión operativa"],
    reportedResults: [
      { value: "+50K", label: "suscriptores", metric: "M-008" },
      { value: "≈ 2.000", label: "visitas diarias", metric: "M-009" },
      { value: "≈ USD 10.000", label: "inversión aproximada · ≈ 3 meses de desarrollo" },
    ],
    publishedFacts: [
      { value: "Prensa", label: "Nota «El sitio web que junta los descuentos» en Las Últimas Noticias (septiembre de 2017): lo describe como el primer sitio dedicado a los cumpleaños en Chile, creado en junio de 2015", source: "Las Últimas Noticias · recorte entregado por Nelson", checkedAt: "2026-12-13" },
    ],
    learnings: "Fue la primera experiencia importante de liderazgo, coordinando desarrollo, ventas y operación al mismo tiempo.",
    screenshot: null,
    videos: [
      { id: "RFWXVGVNFL0", title: "Tu Cumpleaños Feliz - Directorio de ofertas de Cumpleaños", channel: "Tu cumpleaños feliz" },
      { id: "4MoADkmR_I8", title: "Tu cumpleaños feliz - Ofertas, descuentos y cosas gratis en tu cumpleaños", channel: "Tu cumpleaños feliz" },
      { id: "bhAkUB8Db7U", title: "Yerko Puchento recomienda Tu Cumpleaños Feliz", channel: "Tu cumpleaños feliz" },
    ],
    seo: {
      title: "TuCumpleañosFeliz: inbound antes de la IA",
      description: "Proyecto histórico de Nelson González Rodríguez: directorio de cumpleaños con más de 50.000 suscriptores reportados.",
    },
  },
  {
    slug: "plansobrio",
    name: "PlanSobrio",
    domain: "plansobrio.com",
    url: "https://www.plansobrio.com",
    tier: "complementario",
    status: "activo",
    role: "Fundador",
    relation: "Proyecto propio (fundador)",
    createdAt: "2026",
    category: "App · Conocer personas sobrias en Chile",
    headline: "Conocer personas por el plan, no por la copa.",
    summary: "App gratuita para conocer personas sobrias en Chile y hacer planes sin alcohol ni drogas: amistad, pareja o grupo. Propones algo concreto, como un café o una caminata, y la otra persona responde. Nace desde el ecosistema de SinAdicciones.org.",
    problem: "Para quien vive sin alcohol, la mayoría de los espacios para conocer gente giran en torno al trago: bares, fiestas y apps donde hay que explicar por qué no se toma.",
    opportunity: "Personas en recuperación, en sobriedad consciente o que simplemente no beben, sin una app chilena pensada para conocer gente desde un plan y no desde un bar.",
    valueProp: "Conectar por un plan concreto (un café, un cerro, el cine) y no solo por una foto, en un espacio donde nadie pregunta por qué no tomas.",
    solution: "App web gratuita, abierta en todo Chile: perfil por actividades y ciudad; propuestas de plan que la otra persona acepta, ajusta o rechaza; chat que se abre solo cuando ambas personas aceptan; planes en grupo con cupos; panoramas con cartelera de cine y eventos (por ahora en Santiago). Seguridad desde el diseño: fotos revisadas por el equipo, se muestra la ciudad y no la ubicación, bloqueo que cierra chat y planes, denuncias revisadas por una persona y recordatorio de juntarse en un lugar público.",
    contribution: ["Concepto y posicionamiento del producto", "Diseño de la experiencia y de las normas de seguridad", "Estrategia de captación: contenidos, páginas por ciudad y panoramas", "Conexión con el ecosistema SinAdicciones.org"],
    stack: null,
    commercial: null,
    funnel: ["Blog, páginas por ciudad y panoramas", "Registro gratuito", "Perfil por actividades y ciudad", "Plan propuesto", "Chat cuando ambas personas aceptan"],
    monetization: null,
    skills: ["Product Development", "Community Building", "Growth", "SEO local", "Marketing de contenidos"],
    reportedResults: [],
    publishedFacts: [
      { value: "3", label: "formas de conectar: amistad, pareja o grupo", source: "plansobrio.com", checkedAt: CHECKED_DEC26 },
      { value: "Todo Chile", label: "abierta de Arica a Punta Arenas, desde el navegador", source: "plansobrio.com", checkedAt: CHECKED_DEC26 },
      { value: "Gratis", label: "crear cuenta, proponer planes, conversar y sumarse a grupos · solo mayores de 18", source: "plansobrio.com", checkedAt: CHECKED_DEC26 },
    ],
    learnings: null,
    screenshot: "/projects/plansobrio.webp",
    screenshotDate: "26-12-2026",
    seo: {
      title: "PlanSobrio: conocer personas sobrias en Chile",
      description: "PlanSobrio, proyecto de Nelson González: app gratuita para conocer personas sobrias en Chile y hacer planes sin alcohol ni drogas.",
    },
  },
  {
    slug: "reaprende",
    name: "ReAprende",
    domain: "reaprende.app",
    url: "https://www.reaprende.app",
    tier: "complementario",
    status: "activo",
    role: "Fundador",
    relation: "Proyecto propio (fundador)",
    createdAt: "2026",
    category: "Web app · Educación en adicciones · Marca blanca",
    headline: "Aprender sobre la adicción como se aprende un idioma: de a poco y jugando.",
    summary: "Web app educativa con lecciones de cuatro minutos que se juegan, para comprender la adicción, reconocer patrones y practicar herramientas de recuperación. Se ofrece con la marca de centros terapéuticos, profesionales y creadores de contenido.",
    problem: "La información sobre adicciones suele llegar en textos largos, con culpa o en momentos de crisis. Entre una sesión y otra, la persona se queda sin un apoyo simple para seguir aprendiendo.",
    opportunity: "Los formatos de micro aprendizaje con juego funcionan para crear hábito. Nadie los había llevado a la recuperación en español, y centros y creadores necesitan una herramienta propia que complemente lo que ya hacen.",
    valueProp: "Lecciones cortas e interactivas, sin rachas que perder ni castigos, con contenido que cita sus fuentes y privacidad por diseño. Personalizable con tu marca.",
    solution: "Web app que funciona desde el navegador, con seis formatos de juego (el semáforo, elige tu camino, mito o realidad, conecta las piezas, ordena el camino y la voz interior) y una primera aventura, «El Mapa Inverso», de 6 territorios, 30 lecciones y 168 actividades. Para centros: versión con nombre, logotipo y colores propios, rutas asignables, administración de cupos y participación del grupo, nunca de una persona.",
    contribution: ["Concepto, producto y diseño de la experiencia", "Diseño de los formatos de juego y la ruta de aprendizaje", "Modelo de marca blanca para centros y creadores", "Privacidad por diseño y criterios de contenido con fuentes"],
    stack: ["Next.js", "Web app instalable (PWA)"],
    commercial: "Producto de marca blanca: cada centro, profesional o creador ofrece su propia versión con su marca, como complemento educativo de su servicio.",
    funnel: ["Lección de prueba sin registro", "Creación de cuenta", "Ruta de aprendizaje", "Herramientas guardadas"],
    monetization: "Implementación de versiones con marca propia para centros terapéuticos, profesionales y creadores de contenido.",
    skills: ["Product Development", "Gamificación", "UX Writing", "Diseño instruccional", "Privacidad por diseño"],
    reportedResults: [],
    publishedFacts: [
      { value: "30", label: "lecciones y 168 actividades en la primera aventura, en 6 territorios", source: "reaprende.app", checkedAt: CHECKED_DEC26 },
      { value: "6", label: "formatos de juego para aprender haciendo", source: "reaprende.app", checkedAt: CHECKED_DEC26 },
      { value: "4 min", label: "por lección · la prueba no pide registro", source: "reaprende.app", checkedAt: CHECKED_DEC26 },
    ],
    learnings: null,
    screenshot: "/projects/reaprende.webp",
    screenshotDate: "26-12-2026",
    sale: {
      eyebrow: "Producto · Tu propia app con tu marca",
      title: "Tu app de recuperación, con tu nombre, tu logo y tus colores.",
      intro: "ReAprende convierte lo que enseñas en lecciones de cuatro minutos que se juegan. Si tienes un centro de rehabilitación, eres terapeuta o creas contenido sobre recuperación, puedes ofrecer tu propia web app a tus pacientes o seguidores, sin desarrollarla desde cero.",
      price: "Desde USD 1.500",
      priceNote: "Valor referencial de una versión con tu marca. El precio final depende de la personalización que necesites; lo vemos juntos en una reunión.",
      audiences: [
        { t: "Centros de rehabilitación y comunidades terapéuticas", d: "Un complemento educativo entre sesiones, con tu marca, rutas asignadas y cupos para tus pacientes." },
        { t: "Influencers y creadores sobre recuperación", d: "Pasa de publicar contenido a entregar una herramienta: tu comunidad aprende contigo en tu propia app." },
        { t: "Terapeutas, consejeros y fundaciones", d: "Material interactivo para tus grupos o programas, sin depender de PDF ni de presentaciones." },
      ],
      benefits: [
        { t: "Confianza", d: "Una herramienta propia, seria y cuidada habla de tu servicio antes que tú. Las lecciones citan sus fuentes y muestran si ya fueron revisadas por profesionales." },
        { t: "Liderazgo", d: "Te diferencias de quienes solo informan: tu marca entrega una experiencia de aprendizaje que tus pacientes o seguidores usan día a día." },
        { t: "Complementa tu servicio", d: "El trabajo no se detiene al terminar la sesión o el video. Entre un encuentro y otro, la persona sigue aprendiendo y practicando herramientas." },
        { t: "Tu espacio, no el del algoritmo", d: "Tu comunidad aprende en una app con tu nombre, no en una red social donde compites por atención." },
        { t: "Sin instalar nada", d: "Funciona desde el navegador del teléfono o del computador, y se puede agregar a la pantalla de inicio como una app." },
        { t: "Privacidad que puedes defender", d: "Ves la participación del grupo, nunca la de una persona. Las reflexiones y herramientas de cada usuario son privadas." },
      ],
      forUsers: [
        { t: "Cuatro minutos bastan", d: "Lecciones cortas que se juegan, para avanzar sin agobio." },
        { t: "Sin rachas ni castigos", d: "Pueden parar un mes y volver: todo sigue donde lo dejaron." },
        { t: "Sin preguntas invasivas", d: "No se pregunta por consumo, diagnósticos ni recaídas." },
        { t: "Aprender haciendo", d: "Historias con decisiones, mitos y realidades, y ejercicios para reconocer emociones y pensamientos." },
      ],
      includes: [
        "Tu nombre, tu logotipo y tus colores",
        "La primera aventura completa: 6 territorios, 30 lecciones y 168 actividades",
        "Seis formatos de juego para aprender haciendo",
        "Rutas asignables y administración de cupos",
        "Vista de participación del grupo, sin datos individuales",
        "Funciona en teléfono y computador, sin descargas",
      ],
      faq: [
        { q: "¿Reemplaza la terapia o el tratamiento?", a: "No. ReAprende es una plataforma educativa que complementa el acompañamiento profesional. No constituye tratamiento médico ni psicológico." },
        { q: "¿Puedo ver lo que hace cada paciente o seguidor?", a: "No. Ves la participación del grupo, nunca la de una persona. Eso protege a quien aprende y te da una herramienta que puedes recomendar con tranquilidad." },
        { q: "¿Mis usuarios tienen que descargar algo?", a: "No. Funciona desde el navegador y se puede agregar a la pantalla de inicio del teléfono." },
        { q: "¿Puedo probarla antes?", a: "Sí. La lección de prueba no pide registro. Y en la reunión te muestro cómo se vería con tu marca." },
        { q: "¿Cuánto cuesta?", a: "Desde USD 1.500. El valor final depende de la personalización; te lo confirmo después de conocer tu caso." },
      ],
      demoUrl: "https://www.reaprende.app/demo",
      demoShot: "/projects/reaprende-demo.webp",
      whatsappText: "Hola Nelson, quiero conversar sobre ReAprende con mi marca.",
      disclaimer: "ReAprende es una plataforma educativa. Complementa el acompañamiento profesional y no constituye tratamiento médico ni psicológico.",
    },
    seo: {
      title: "ReAprende: web app de recuperación con tu marca",
      description: "ReAprende: lecciones de 4 minutos que se juegan para comprender la adicción. Ofrécela con tu marca en tu centro o comunidad. Desde USD 1.500.",
    },
  },
  {
    slug: "inbound-marketing-chile",
    name: "InboundMarketingChile",
    domain: "inboundmarketingchile.cl",
    url: "https://inboundmarketingchile.cl",
    tier: "complementario",
    status: "histórico",
    role: "Creador y autor",
    relation: "Proyecto propio",
    createdAt: null,
    urlNote: "Sitio no activo · blog personal",
    category: "Divulgación · Inbound marketing",
    headline: "Educar a un mercado antes de venderle.",
    summary: "Blog creado para divulgar y posicionar el inbound marketing en Chile cuando la metodología aún era poco conocida.",
    problem: "La metodología inbound era prácticamente desconocida en Chile.",
    opportunity: "Ser una de las primeras voces en español que la explicaran al mercado local.",
    valueProp: "Inbound marketing explicado para empresas chilenas.",
    solution: "Blog educativo, columnas en Startup Daily, charlas en la Universidad Mayor y contenidos para empresas.",
    contribution: ["Creación del blog y sus contenidos", "Columnas y charlas", "Posicionamiento orgánico"],
    stack: null,
    commercial: null,
    funnel: null,
    monetization: null,
    skills: ["Inbound Marketing", "Marketing de contenidos", "SEO", "Divulgación"],
    reportedResults: [],
    publishedFacts: [],
    learnings: "La inspiración llegó tras una conferencia de Brian Halligan, fundador de HubSpot, quien le entregó y autografió su libro.",
    screenshot: null,
    videos: [{ id: "s_k1GsPlrig", title: "Inbound Marketing Chile", channel: "Nelson González" }],
    seo: {
      title: "InboundMarketingChile: divulgar el inbound",
      description: "Proyecto histórico de Nelson González Rodríguez para educar al mercado chileno sobre inbound marketing.",
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const flagship = projects.filter((p) => p.tier === "insignia");
export const complementary = projects.filter((p) => p.tier === "complementario");
