/**
 * Mapa de competencias. Niveles AUTOEVALUADOS por Nelson.
 * `icon` = slug de simple-icons cuando existe un logo oficial disponible.
 */

export type Level = "Experto" | "Avanzado" | "Intermedio" | "Básico" | "En proyectos";

export type Tool = { name: string; level: Level; icon?: string; area: Area; projects?: string[] };

export type Area =
  | "Growth & Acquisition"
  | "Inbound Marketing"
  | "Marketing Automation"
  | "Sales Intelligence"
  | "Data & Analytics"
  | "Artificial Intelligence"
  | "Digital Product Development"
  | "Ecommerce"
  | "Creative Direction"
  | "Strategic Leadership";

export const areas: { name: Area; blurb: string }[] = [
  { name: "Growth & Acquisition", blurb: "Adquisición pagada y orgánica, experimentación y CRO." },
  { name: "Inbound Marketing", blurb: "Atraer, convertir y fidelizar con contenido útil." },
  { name: "Marketing Automation", blurb: "Flujos, segmentación y email marketing." },
  { name: "Sales Intelligence", blurb: "Señales, scoring y prospección B2B." },
  { name: "Data & Analytics", blurb: "Medición, BI y datos aplicados al negocio." },
  { name: "Artificial Intelligence", blurb: "IA aplicada a productos, contenidos y operación." },
  { name: "Digital Product Development", blurb: "De la idea al producto funcionando." },
  { name: "Ecommerce", blurb: "Tiendas, conversión y operación comercial." },
  { name: "Creative Direction", blurb: "Storytelling, audiovisual e identidad." },
  { name: "Strategic Leadership", blurb: "Personas, propósito y resultados." },
];

export const tools: Tool[] = [
  // EXPERTO
  { name: "ActiveCampaign", level: "Experto", area: "Marketing Automation" },
  { name: "Brevo", level: "Experto", icon: "brevo", area: "Marketing Automation" },
  { name: "Email Marketing", level: "Experto", area: "Marketing Automation" },
  { name: "Emergent", level: "Experto", area: "Digital Product Development" },
  { name: "Google Search Console", level: "Experto", icon: "googlesearchconsole", area: "Growth & Acquisition" },
  { name: "HubSpot", level: "Experto", icon: "hubspot", area: "Inbound Marketing" },
  { name: "Inbound Marketing", level: "Experto", area: "Inbound Marketing" },
  { name: "Mailchimp", level: "Experto", icon: "mailchimp", area: "Marketing Automation" },
  { name: "Marketing Automation", level: "Experto", area: "Marketing Automation" },
  { name: "Marketing de Contenidos", level: "Experto", area: "Inbound Marketing" },
  { name: "SEO", level: "Experto", area: "Growth & Acquisition", projects: ["basededatoschile", "findatos", "avizora"] },
  { name: "Shopify", level: "Experto", icon: "shopify", area: "Ecommerce", projects: ["basededatoschile"] },
  { name: "Web Scraping", level: "Experto", area: "Sales Intelligence", projects: ["avizora"] },
  // AVANZADO
  { name: "Agentes de IA", level: "Avanzado", area: "Artificial Intelligence" },
  { name: "Business Intelligence", level: "Avanzado", area: "Data & Analytics" },
  { name: "CRO y A/B Testing", level: "Avanzado", area: "Growth & Acquisition" },
  { name: "Canva", level: "Avanzado", area: "Creative Direction" },
  { name: "ChatGPT y OpenAI API", level: "Avanzado", area: "Artificial Intelligence" },
  { name: "Claude", level: "Avanzado", icon: "claude", area: "Artificial Intelligence" },
  { name: "Codex", level: "Avanzado", area: "Artificial Intelligence" },
  { name: "Flow y Veo", level: "Avanzado", area: "Creative Direction" },
  { name: "Gemini", level: "Avanzado", icon: "googlegemini", area: "Artificial Intelligence" },
  { name: "Google Ads", level: "Avanzado", icon: "googleads", area: "Growth & Acquisition" },
  { name: "Google Analytics 4", level: "Avanzado", icon: "googleanalytics", area: "Data & Analytics" },
  { name: "Grok", level: "Avanzado", area: "Artificial Intelligence" },
  { name: "Integración de APIs", level: "Avanzado", area: "Digital Product Development" },
  { name: "Meta Ads", level: "Avanzado", icon: "meta", area: "Growth & Acquisition" },
  { name: "Prompt Engineering", level: "Avanzado", area: "Artificial Intelligence" },
  { name: "Remarketing", level: "Avanzado", area: "Growth & Acquisition" },
  { name: "Runway", level: "Avanzado", area: "Creative Direction" },
  { name: "Storytelling", level: "Avanzado", area: "Creative Direction" },
  { name: "TikTok Ads", level: "Avanzado", icon: "tiktok", area: "Growth & Acquisition" },
  { name: "UX/UI", level: "Avanzado", area: "Digital Product Development" },
  { name: "WooCommerce", level: "Avanzado", icon: "woocommerce", area: "Ecommerce" },
  { name: "WordPress", level: "Avanzado", icon: "wordpress", area: "Digital Product Development" },
  // INTERMEDIO
  { name: "Adobe Photoshop", level: "Intermedio", area: "Creative Direction" },
  { name: "Edición audiovisual", level: "Intermedio", area: "Creative Direction" },
  { name: "Excel", level: "Intermedio", area: "Data & Analytics" },
  { name: "GitHub", level: "Intermedio", icon: "github", area: "Digital Product Development" },
  { name: "Google Tag Manager", level: "Intermedio", icon: "googletagmanager", area: "Data & Analytics" },
  { name: "HeyGen", level: "Intermedio", area: "Creative Direction" },
  { name: "LinkedIn Ads", level: "Intermedio", area: "Growth & Acquisition" },
  { name: "Looker Studio", level: "Intermedio", icon: "looker", area: "Data & Analytics" },
  { name: "SQL y bases de datos", level: "Intermedio", area: "Data & Analytics" },
  { name: "Salesforce", level: "Intermedio", area: "Sales Intelligence" },
  { name: "Vercel / Railway", level: "Intermedio", icon: "vercel", area: "Digital Product Development" },
  // BÁSICO
  { name: "Make", level: "Básico", icon: "make", area: "Marketing Automation" },
  { name: "n8n", level: "Básico", icon: "n8n", area: "Marketing Automation" },
  // EN PROYECTOS
  { name: "Resend", level: "En proyectos", icon: "resend", area: "Marketing Automation" },
  { name: "MongoDB", level: "En proyectos", icon: "mongodb", area: "Digital Product Development" },
  { name: "APIs externas", level: "En proyectos", area: "Digital Product Development" },
];

export const levels: Level[] = ["Experto", "Avanzado", "Intermedio", "Básico", "En proyectos"];
