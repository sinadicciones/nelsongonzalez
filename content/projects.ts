/**
 * Proyectos. Los campos `null` se muestran como "Pendiente de confirmar":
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
  /** Nota visible sobre la URL (p. ej. sitio no activo). */
  urlNote?: string;
  videos?: ProjectVideo[];
  reels?: ProjectReel[];
  socials?: ProjectSocial[];
  seo: { title: string; description: string };
};

const CHECKED = "2026-12-12";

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
    reportedResults: [{ value: "Top 3", label: "en «rutificador» y «rutificador de empresas» (pendiente de respaldo)" }],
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
    url: "https://plansobrio.com/promocion",
    tier: "complementario",
    status: "activo",
    role: "Fundador",
    relation: "Proyecto propio",
    createdAt: null,
    category: "App · Comunidad sin alcohol ni drogas",
    headline: "Conocer personas por el plan, no por la copa.",
    summary: "App para conocer personas que viven sin alcohol ni drogas: citas, amistad, apoyo entre pares y grupos con planes reales. Nace desde el ecosistema de SinAdicciones.org.",
    problem: "Para quien vive sin alcohol, la mayoría de los espacios para conocer gente giran en torno al trago: bares, fiestas y apps donde hay que explicar por qué no se toma.",
    opportunity: "Una comunidad hispanohablante que busca vínculos sanos (personas en recuperación, sobriedad consciente o simple preferencia) sin una app pensada para ella.",
    valueProp: "Match por afinidad de planes, no solo por foto: café, caminatas, ferias, cine o conversar online, en un entorno sin alcohol ni drogas.",
    solution: "App gratuita en beta abierta con cuatro modos de conexión (citas, amistad, apoyo y grupos), comunidad moderada, información sensible privada por defecto, reporte y bloqueo en un clic, y enlaces visibles a líneas de ayuda.",
    contribution: ["Concepto y posicionamiento del producto", "Estrategia de captación y contenidos", "Conexión con el ecosistema SinAdicciones.org"],
    stack: null,
    commercial: null,
    funnel: ["Contenido y blog", "Landing de promoción", "Registro gratuito", "Perfil y modo de conexión", "Plan compartido"],
    monetization: null,
    skills: ["Product Development", "Community Building", "Growth", "Marketing de contenidos"],
    reportedResults: [],
    publishedFacts: [
      { value: "22", label: "países de Latinoamérica y España con disponibilidad declarada", source: "plansobrio.com/promocion", checkedAt: CHECKED },
      { value: "4", label: "modos de conexión: citas, amistad, apoyo y grupos", source: "plansobrio.com/promocion", checkedAt: CHECKED },
      { value: "Gratis", label: "beta abierta · solo mayores de 18 años", source: "plansobrio.com/promocion", checkedAt: CHECKED },
    ],
    learnings: null,
    screenshot: "/projects/plansobrio.webp",
    seo: {
      title: "PlanSobrio: conocer gente sin alcohol ni drogas",
      description: "PlanSobrio, proyecto de Nelson González Rodríguez: app gratuita de citas, amistad, apoyo y grupos sin alcohol ni drogas, en beta abierta en 22 países.",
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
