/**
 * Caso de estudio Avizora.
 * Estados: "publicada" = anunciada públicamente en avizora.cl (consultado 2026-12-12);
 * "confirmar" = pendiente de verificación contra el backend.
 */

export type SourceStatus = "publicada" | "confirmar";

export const avizoraSources: { name: string; kind: string; signals: string[]; type: "oficial" | "servicio" | "categoría" | "sistema propio"; status: SourceStatus }[] = [
  { name: "Mercado Público", kind: "Licitaciones y adjudicaciones", signals: ["licitaciones ganadas", "órdenes de compra", "convenios marco"], type: "servicio", status: "publicada" },
  { name: "ChileCompra", kind: "Compras del Estado", signals: ["proveedores", "convenios marco", "adjudicaciones"], type: "oficial", status: "publicada" },
  { name: "Diario Oficial", kind: "Actos societarios y legales", signals: ["constituciones", "aumentos de capital", "modificaciones"], type: "oficial", status: "publicada" },
  { name: "SII", kind: "Datos tributarios abiertos", signals: ["actividad económica", "inicio de actividades"], type: "oficial", status: "publicada" },
  { name: "NIC Chile", kind: "Dominios .cl", signals: ["dominios nuevos", "renovaciones"], type: "servicio", status: "publicada" },
  { name: "SEIA", kind: "Proyectos ambientales", signals: ["EIA/DIA presentados", "aprobaciones"], type: "servicio", status: "publicada" },
  { name: "INAPI", kind: "Marcas y patentes", signals: ["nuevas marcas", "patentes"], type: "oficial", status: "publicada" },
  { name: "Dirección del Trabajo", kind: "Sanciones e infracciones", signals: ["multas", "infracciones"], type: "oficial", status: "publicada" },
  { name: "Boletín Concursal", kind: "Insolvencia y reorganización", signals: ["reorganizaciones", "liquidaciones"], type: "servicio", status: "publicada" },
  { name: "Registros municipales", kind: "Permisos y obras", signals: ["permisos de edificación", "recepción de obras"], type: "categoría", status: "publicada" },
  { name: "Sitios corporativos", kind: "Huella digital pública", signals: ["nueva web", "cambios de stack"], type: "categoría", status: "publicada" },
  { name: "CMF", kind: "Mercado financiero", signals: ["hechos esenciales"], type: "oficial", status: "publicada" },
  { name: "Findatos", kind: "Enriquecimiento", signals: ["datos de contacto institucional"], type: "sistema propio", status: "publicada" },
];

export const pipeline: { step: string; detail: string; status: "implementado" | "publicado" | "conceptual" }[] = [
  { step: "Fuentes de datos", detail: "Registros públicos y huella digital", status: "publicado" },
  { step: "Recopilación", detail: "Actualización anunciada cada 15 minutos", status: "publicado" },
  { step: "Normalización", detail: "Formatos y nombres heterogéneos → estructura común", status: "conceptual" },
  { step: "Identificación empresarial", detail: "Cruce de fuentes por RUT", status: "publicado" },
  { step: "Cruce de información", detail: "Convergencia multi-fuente", status: "publicado" },
  { step: "Detección de señales", detail: "Clasificación por tipo de acontecimiento", status: "publicado" },
  { step: "Scoring", detail: "Priorización de oportunidades", status: "conceptual" },
  { step: "IA", detail: "Interpretación y sugerencias contextualizadas", status: "conceptual" },
  { step: "Alertas", detail: "Alertas según perfil comercial", status: "publicado" },
  { step: "Equipos comerciales", detail: "CSV, API, Zapier y webhooks", status: "publicado" },
];

/** Cómo nace una señal en producción, descrito por Nelson (13-12-2026). */
export const signalRecipes: { signal: string; source: string; steps: string[] }[] = [
  { signal: "Dominio nuevo contactable", source: "NIC Chile", steps: ["La API de NIC Chile informa un dominio .cl nuevo.", "Un scraping periódico revisa si el sitio ya publica un email de contacto.", "Cuando aparece el email, se genera la señal «dominio nuevo contactable»."] },
  { signal: "Aumento de capital", source: "Diario Oficial", steps: ["Las publicaciones del Diario Oficial se leen por API y scraping.", "Un aumento de capital publicado genera la señal."] },
  { signal: "Empresa nueva", source: "Registro de empresas · Diario Oficial", steps: ["El registro de empresas nuevas se consulta por API y el Diario Oficial por scraping.", "Una empresa recién constituida genera la señal."] },
];

export const signalTypes = [
  { id: "nuevas", label: "Nuevas empresas", source: "Diario Oficial · SII", need: "Contabilidad, software, seguros, proveedores" },
  { id: "licitaciones", label: "Licitaciones adjudicadas", source: "Mercado Público", need: "Capital de trabajo, personal, materiales" },
  { id: "oc", label: "Órdenes de compra", source: "Mercado Público", need: "Logística, insumos, financiamiento" },
  { id: "inversion", label: "Proyectos de inversión", source: "SEIA", need: "Construcción, equipamiento, ingeniería" },
  { id: "capital", label: "Aumentos de capital", source: "Diario Oficial", need: "Expansión, equipamiento, servicios" },
  { id: "societarios", label: "Cambios societarios", source: "Diario Oficial", need: "Asesoría legal, contable, reorganización" },
  { id: "dominios", label: "Nuevos dominios", source: "NIC Chile", need: "Desarrollo web, marketing, software" },
  { id: "marcas", label: "Registro de marcas", source: "INAPI", need: "Branding, lanzamiento, packaging" },
  { id: "tecnologia", label: "Cambios tecnológicos", source: "Sitios corporativos", need: "Integraciones, soporte, migración" },
  { id: "permisos", label: "Permisos y proyectos públicos", source: "Registros municipales", need: "Constructoras, proveedores de obra" },
  { id: "financiamiento", label: "Necesidad potencial de financiamiento", source: "Convergencia de señales", need: "Factoring, crédito, leasing" },
  { id: "digital", label: "Señales de transformación digital", source: "Huella digital", need: "Consultoría, software, automatización" },
];

export const scoringFactors = [
  { id: "recencia", label: "Recencia", hint: "¿Qué tan reciente es el acontecimiento?" },
  { id: "relevancia", label: "Relevancia de la señal", hint: "¿Qué tan ligada está la señal a lo que vendes?" },
  { id: "rubro", label: "Coincidencia con el rubro", hint: "¿La empresa pertenece a tus industrias objetivo?" },
  { id: "region", label: "Región", hint: "¿Opera donde tú vendes?" },
  { id: "convergencia", label: "Convergencia", hint: "¿Hay varios acontecimientos sobre la misma empresa?" },
  { id: "perfil", label: "Perfil comercial", hint: "¿Coincide con tu cliente ideal (tamaño, tipo)?" },
] as const;

/** Demo interactiva: un mismo acontecimiento, múltiples oportunidades (hipótesis, no compras confirmadas). */
export const sellerProfiles = [
  { id: "software", label: "Software empresarial", read: "Un contrato nuevo suele traer más operación que coordinar: puede ser un buen momento para ofrecer gestión de proyectos, ERP o control de inventario.", angle: "«Vimos que se adjudicaron el contrato; así ayudamos a equipos que escalan operación en pocas semanas…»" },
  { id: "marketing", label: "Agencia de marketing", read: "Ganar una licitación es un hito comunicable. Puede ser el momento de fortalecer marca, casos de éxito y presencia para competir en las próximas.", angle: "«Felicitaciones por la adjudicación. ¿Lo están comunicando para posicionarse en las siguientes?»" },
  { id: "contable", label: "Servicios contables", read: "Más facturación y obligaciones con el Estado pueden aumentar la carga contable y tributaria.", angle: "«Un contrato público suma exigencias de facturación y cumplimiento; podemos anticiparlas…»" },
  { id: "factoring", label: "Factoring", read: "Los pagos del Estado pueden demorar: la ejecución del contrato podría requerir capital de trabajo.", angle: "«Si necesitan liquidez mientras el contrato se paga, podemos adelantar sus facturas…»" },
  { id: "construccion", label: "Construcción", read: "Si el contrato implica obras, la empresa adjudicada podría subcontratar especialidades.", angle: "«Somos especialistas en [partida]; podemos sumarnos como subcontrato…»" },
  { id: "seguros", label: "Seguros", read: "Los contratos públicos suelen exigir garantías y pólizas: posible necesidad de seguros y boletas de garantía.", angle: "«Para el contrato adjudicado, ¿ya resolvieron pólizas y garantías?»" },
  { id: "industrial", label: "Equipamiento industrial", read: "Ejecutar el contrato puede generar demanda de materiales, maquinaria y equipamiento.", angle: "«Si la ejecución requiere equipamiento, tenemos disponibilidad inmediata…»" },
  { id: "rrhh", label: "Recursos humanos", read: "Un contrato nuevo puede anticipar contrataciones para cumplir plazos.", angle: "«Si necesitan sumar personas para ejecutar el contrato, podemos acelerar el reclutamiento…»" },
] as const;

export const industries = [
  "Construcción", "Minería", "Agricultura", "Industria", "Salud", "Retail", "Transporte", "Tecnología",
  "Servicios profesionales", "Inmobiliario", "Gastronomía", "Educación", "Energía", "Finanzas", "Marketing",
  "Compliance y RRHH", "Factoring",
];

/** Planes y precios publicados en avizora.cl/precios (consultado 2026-12-12). Precios en CLP + IVA. */
export const plans = [
  { name: "Gratis", price: "$0", detail: "Búsquedas curadas y por texto libre, 5 resultados por búsqueda." },
  { name: "Pro", price: "$34.900 / mes + IVA", detail: "1 usuario, ficha 360, filtros, 50 contactos/mes, 2 alertas." },
  { name: "Business", price: "$99.000 / mes + IVA", detail: "Contactos y alertas ilimitados, CSV, API, Zapier, webhooks, multiusuario." },
  { name: "Enterprise", price: "A conversar", detail: "Feed de datos, API, onboarding dedicado y SLA." },
];

export const funnel = [
  { stage: "Descubrimiento", body: "Artículos sobre prospección, señales B2B, empresas nuevas, licitaciones e inteligencia comercial.", link: { label: "avizora.cl/blog", href: "https://avizora.cl/blog" } },
  { stage: "Consideración", body: "Landings por industria, buscador gratuito y ejemplos de oportunidades reales.", link: { label: "avizora.cl/herramientas/oportunidades", href: "https://avizora.cl/herramientas/oportunidades" } },
  { stage: "Decisión", body: "Registro, 7 días de acceso completo sin tarjeta y suscripción.", link: { label: "avizora.cl/precios", href: "https://avizora.cl/precios" } },
  { stage: "Retención", body: "Alertas relevantes, personalización y seguimiento de oportunidades.", link: null },
  { stage: "Expansión", body: "Planes para equipos comerciales, integraciones y servicios empresariales.", link: { label: "avizora.cl/proveedores", href: "https://avizora.cl/proveedores" } },
];

export const seoClusters = [
  "Cómo conseguir clientes B2B en Chile",
  "Empresas nuevas en Chile",
  "Empresas que ganaron licitaciones",
  "Clientes para agencias de marketing",
  "Clientes para factoring",
  "Prospección por industria",
  "Inteligencia comercial",
  "Señales de compra B2B",
];

/** Integraciones: "API/Zapier" = anunciadas vía API, Zapier o webhooks; "export" = vía CSV/Excel. Ninguna se presenta como integración directa nativa hasta comprobarla. */
export const integrations: { name: string; icon?: string; via: "API · Zapier" | "Export CSV" | "Webhooks" }[] = [
  { name: "HubSpot", icon: "hubspot", via: "API · Zapier" },
  { name: "Salesforce", via: "API · Zapier" },
  { name: "Pipedrive", via: "API · Zapier" },
  { name: "Zoho CRM", icon: "zoho", via: "API · Zapier" },
  { name: "Slack", via: "Webhooks" },
  { name: "Google Sheets", icon: "googlesheets", via: "Export CSV" },
  { name: "Excel", via: "Export CSV" },
  { name: "Zapier", icon: "zapier", via: "API · Zapier" },
  { name: "Make", icon: "make", via: "Webhooks" },
  { name: "Notion", icon: "notion", via: "API · Zapier" },
];

export const avizoraSkills = [
  "Sales Intelligence", "Signal-Based Marketing", "Account-Based Marketing", "Lead Scoring",
  "Data Engineering asistida por IA", "Inteligencia de mercado", "Integración de APIs",
  "Enriquecimiento de datos empresariales", "Business Intelligence", "Automatización comercial",
  "Desarrollo de SaaS", "Product-Led Growth", "Segmentación B2B", "Inbound Marketing",
  "SEO escalable", "GEO", "UX/UI", "Monetización", "Desarrollo de productos digitales",
  "IA aplicada a negocios",
];

export const metricDefinitions = [
  { term: "Universo empresarial", def: "Todas las empresas que podrían existir en las fuentes consultadas." },
  { term: "Empresas indexadas", def: "Empresas con ficha propia en Avizora. Cifra publicada: 836.697." },
  { term: "Empresas monitoreadas", def: "Empresas que el sistema revisa activamente. Otras páginas mencionan 1,7 millones; no se mezcla con la cifra anterior hasta validar su definición." },
  { term: "Empresas con señales", def: "Empresas con al menos un acontecimiento reciente. Cifra publicada: 29.228." },
  { term: "Total de señales", def: "Acontecimientos detectados en una ventana de tiempo. Cifra publicada: 55.375 en 90 días." },
  { term: "Fuentes conectadas", def: "Fuentes integradas en producción: 8, según Nelson (13-12-2026). La portada de avizora.cl menciona 12; la lista de esta página incluye también categorías y sistemas propios." },
  { term: "Frecuencia de actualización", def: "Varía por fuente. La portada anuncia revisiones cada 15 minutos." },
];
