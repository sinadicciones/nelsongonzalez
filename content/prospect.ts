/**
 * Escáner de prospectos (panel privado /admin/prospectos).
 * Funciones puras: leen el HTML ya descargado y devuelven la «huella digital» del sitio
 * y las oportunidades candidatas, cada una con la evidencia que la sostiene.
 * Regla: «no detectado» no es lo mismo que «no existe». Los textos lo dicen así.
 */
import { analyzeHtml } from "./geo.ts";

type Rule = [label: string, re: RegExp];

const PLATFORMS: Rule[] = [
  ["WordPress", /wp-content|wp-includes|content="WordPress/i],
  ["WooCommerce", /woocommerce/i],
  ["Elementor", /elementor/i],
  ["Shopify", /cdn\.shopify\.com|Shopify\.theme/i],
  ["Wix", /static\.wixstatic\.com|content="Wix\.com/i],
  ["Webflow", /data-wf-site|webflow\.(com|io)/i],
  ["Squarespace", /static1\.squarespace\.com|squarespace-cdn/i],
  ["VTEX", /vtex(commerce|assets|\.com)/i],
  ["Jumpseller", /jumpseller/i],
  ["PrestaShop", /prestashop/i],
  ["Magento", /mage\/cookies|Magento_/i],
  ["HubSpot CMS", /hs-sites\.com|hubspotusercontent/i],
  ["Framer", /framerusercontent|framer\.com\/m\//i],
  ["Next.js", /\/_next\/static|__NEXT_DATA__/],
  ["Bootic", /bootic/i],
  ["Tiendanube", /tiendanube|nuvemshop/i],
];

const TRACKING: Rule[] = [
  ["Google Analytics 4", /gtag\/js\?id=G-|['"]G-[A-Z0-9]{6,}['"]/],
  ["Universal Analytics (descontinuado)", /['"]UA-\d{4,}-\d+['"]|google-analytics\.com\/analytics\.js/],
  ["Google Tag Manager", /googletagmanager\.com\/gtm\.js|GTM-[A-Z0-9]{4,}/],
  ["Google Ads", /['"]AW-\d{6,}['"]|googleadservices\.com/],
  ["Píxel de Meta", /connect\.facebook\.net\/[^"']*fbevents\.js|fbq\(\s*['"]init/],
  ["Píxel de TikTok", /analytics\.tiktok\.com|ttq\.load/],
  ["LinkedIn Insight", /snap\.licdn\.com|_linkedin_partner_id/],
  ["Pinterest Tag", /s\.pinimg\.com\/ct\/core\.js|pintrk\(/],
  ["Microsoft Clarity", /clarity\.ms\/tag/],
  ["Hotjar", /static\.hotjar\.com|hotjar\.com\/c\/hotjar/],
];

const MARKETING: Rule[] = [
  ["Mailchimp", /mailchimp|list-manage\.com|chimpstatic/i],
  ["Klaviyo", /klaviyo/i],
  ["HubSpot", /js\.hs-scripts\.com|js\.hsforms\.net|hs-analytics/i],
  ["ActiveCampaign", /activehosted\.com|trackcmp\.net/i],
  ["Brevo", /sibforms\.com|sendinblue|brevo\.com/i],
  ["MailerLite", /mailerlite/i],
  ["RD Station", /rdstation/i],
  ["Doppler", /fromdoppler/i],
];

const CHAT: Rule[] = [
  ["Tawk.to", /embed\.tawk\.to/i],
  ["Intercom", /widget\.intercom\.io|intercomcdn/i],
  ["Crisp", /client\.crisp\.chat/i],
  ["Zendesk", /static\.zdassets\.com/i],
  ["JivoChat", /jivosite|jivochat/i],
  ["Drift", /js\.driftt\.com/i],
  ["Chat de HubSpot", /js\.usemessages\.com/i],
  ["Tidio", /code\.tidio\.co/i],
  ["ManyChat", /manychat/i],
];

const BOOKING: Rule[] = [
  ["Calendly", /calendly\.com/i],
  ["Cal.com", /cal\.com\//i],
  ["AgendaPro", /agendapro/i],
  ["Reservo", /reservo\.cl/i],
  ["Google Calendar (citas)", /calendar\.app\.google|calendar\.google\.com\/calendar\/appointments/i],
];

const SOCIAL: Rule[] = [
  ["Instagram", /instagram\.com\/(?!p\/)[\w.]+/i],
  ["Facebook", /facebook\.com\/(?!sharer|tr\b|plugins)[\w.-]+/i],
  ["LinkedIn", /linkedin\.com\/(company|in)\//i],
  ["TikTok", /tiktok\.com\/@/i],
  ["YouTube", /youtube\.com\/(@|c\/|channel\/|user\/)/i],
  ["X / Twitter", /(twitter|x)\.com\/(?!intent|share)\w+/i],
];

/** Solo direcciones de rol (contacto@, ventas@...). Las que parecen de una persona no se guardan. */
const ROLE_EMAIL = /^(contacto|contact|info|hola|hello|ventas|venta|sales|comercial|administracion|admin|soporte|support|atencion|clientes|marketing|prensa|reservas|consultas|cotizaciones|tienda|pedidos)@/i;

const matchAll = (html: string, rules: Rule[]) => rules.filter(([, re]) => re.test(html)).map(([l]) => l);

export type SiteExtras = {
  robotsFound: boolean;
  aiAgentsBlocked: string[];
  sitemap: boolean;
  llms: boolean;
};

export type Fingerprint = {
  url: string;
  finalUrl: string;
  domain: string;
  fetchedWith: string;
  status: number | null;
  https: boolean;
  title: string;
  description: string;
  lang: string;
  h1: number;
  headings: string[];
  words: number;
  canonical: boolean;
  og: boolean;
  viewport: boolean;
  noindex: boolean;
  jsonLdTypes: string[];
  platforms: string[];
  tracking: string[];
  marketing: string[];
  chat: string[];
  booking: string[];
  socials: string[];
  whatsapp: boolean;
  phone: boolean;
  forms: number;
  emailField: boolean;
  newsletter: boolean;
  ecommerce: boolean;
  blog: boolean;
  images: number;
  imagesNoAlt: number;
  businessEmails: string[];
  excerpt: string;
} & SiteExtras;

const stripTags = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

export function fingerprint(html: string, meta: { url: string; finalUrl: string; status: number | null; fetchedWith: string }, extras: SiteExtras): Fingerprint {
  const h = html.slice(0, 1_500_000);
  const base = analyzeHtml(h, [], "");
  let domain = "";
  try { domain = new URL(meta.finalUrl || meta.url).hostname.replace(/^www\./, ""); } catch { /* URL ya validada antes */ }
  const imgs = [...h.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const body = h.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<svg[\s\S]*?<\/svg>/gi, " ").replace(/<head[\s\S]*?<\/head>/i, " ");
  const headings = [...body.matchAll(/<h[1-3][^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map((m) => stripTags(m[1])).filter((t) => t.length > 2 && t.length < 160);
  const emails = [...new Set([...h.matchAll(/(?:mailto:)?([a-z0-9._%+-]{2,40}@[a-z0-9.-]+\.[a-z]{2,})/gi)].map((m) => m[1].toLowerCase()))];
  const hrefs = [...h.matchAll(/href\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
  const socialLinks = hrefs.join(" ");
  return {
    url: meta.url,
    finalUrl: meta.finalUrl,
    domain,
    fetchedWith: meta.fetchedWith,
    status: meta.status,
    https: (meta.finalUrl || meta.url).startsWith("https:"),
    title: base.title.slice(0, 200),
    description: base.description.slice(0, 300),
    lang: base.lang,
    h1: base.h1,
    headings: [...new Set(headings)].slice(0, 14),
    words: base.words,
    canonical: base.canonical,
    og: base.og,
    viewport: /<meta[^>]+name=["']viewport["']/i.test(h),
    noindex: /noindex/.test(base.robotsMeta),
    jsonLdTypes: base.jsonLdTypes,
    platforms: matchAll(h, PLATFORMS),
    tracking: matchAll(h, TRACKING),
    marketing: matchAll(h, MARKETING),
    chat: matchAll(h, CHAT),
    booking: matchAll(h, BOOKING),
    socials: matchAll(socialLinks, SOCIAL),
    whatsapp: /wa\.me\/|api\.whatsapp\.com|web\.whatsapp\.com\/send|whatsapp:\/\//i.test(h),
    phone: /href=["']tel:/i.test(h),
    forms: (h.match(/<form\b/gi) ?? []).length,
    emailField: /<input[^>]+type=["']email["']/i.test(h),
    newsletter: /newsletter|suscr[ií]bete|suscribirse|bolet[ií]n/i.test(body),
    ecommerce: /add[_-]to[_-]cart|agregar al carro|añadir al carrito|carrito de compras|\/cart\b|\/carrito|woocommerce-cart|shopify\.cart|"@type"\s*:\s*"Product"/i.test(h),
    blog: hrefs.some((x) => /\/(blog|noticias|articulos|recursos|novedades)(\/|$)/i.test(x)),
    images: imgs.length,
    imagesNoAlt: imgs.filter((t) => !/\balt\s*=\s*["'][^"']+["']/i.test(t)).length,
    businessEmails: emails.filter((e) => ROLE_EMAIL.test(e) && !/\.(png|jpe?g|webp|gif|svg)$/.test(e)).slice(0, 4),
    excerpt: stripTags(body).slice(0, 3500),
    ...extras,
  };
}

/* ───────── Oportunidades candidatas ───────── */

export type ServiceSlug = "direccion-de-marketing" | "proyectos-digitales" | "asesoria-estrategica";

export type Candidate = {
  id: string;
  area: "Medición" | "Publicidad" | "SEO" | "Visibilidad en IA" | "Conversión" | "Relación" | "Contenido" | "Técnico";
  title: string;
  evidence: string;
  service: ServiceSlug;
  /** Páginas del sitio de Nelson relacionadas (la IA elige una para el email). */
  links: string[];
  weight: number;
};

export function candidates(f: Fingerprint): Candidate[] {
  const out: Candidate[] = [];
  const add = (c: Candidate) => out.push(c);
  const ga4 = f.tracking.includes("Google Analytics 4");
  const gtm = f.tracking.includes("Google Tag Manager");
  const adPixels = f.tracking.filter((t) => /Meta|TikTok|LinkedIn|Google Ads|Pinterest/.test(t));
  const hasCapture = f.forms > 0 || f.whatsapp || f.booking.length > 0 || f.chat.length > 0;

  if (!ga4 && !gtm) add({ id: "medicion", area: "Medición", title: "No se detectó analítica web", evidence: "En la página leída no aparece Google Analytics 4 ni Google Tag Manager.", service: "direccion-de-marketing", links: ["/lab/resultados", "/servicios/direccion-de-marketing"], weight: 9 });
  else if (f.tracking.some((t) => t.startsWith("Universal Analytics")) && !ga4) add({ id: "ua", area: "Medición", title: "Analítica antigua (Universal Analytics)", evidence: "El sitio carga Universal Analytics, que Google dejó de procesar; no se detectó GA4.", service: "direccion-de-marketing", links: ["/lab/resultados"], weight: 8 });
  if (!adPixels.length && (f.ecommerce || hasCapture)) add({ id: "pixeles", area: "Publicidad", title: "Sin píxeles de publicidad detectados", evidence: `${f.ecommerce ? "Vende en línea" : "Capta contactos"}, pero no se detectó píxel de Meta, TikTok, LinkedIn ni Google Ads: si invierte en anuncios, no puede medir ni remarketear.`, service: "direccion-de-marketing", links: ["/servicios/direccion-de-marketing", "/lab/inteligencia-comercial"], weight: 7 });
  if (!f.ecommerce && !hasCapture && !f.phone) add({ id: "captacion", area: "Conversión", title: "No hay una vía clara para contactar o comprar", evidence: "En la portada no se detectaron formularios, WhatsApp, agenda, chat ni teléfono clicable.", service: "proyectos-digitales", links: ["/servicios/proyectos-digitales", "/activos-growth"], weight: 9 });
  else if (!f.whatsapp && !f.booking.length && !f.chat.length && f.lang.toLowerCase().startsWith("es")) add({ id: "contacto-rapido", area: "Conversión", title: "Falta un canal de contacto inmediato", evidence: "No se detectó WhatsApp, chat ni agenda en línea; el contacto depende de formularios o correo.", service: "proyectos-digitales", links: ["/servicios/proyectos-digitales", "/agendar-reunion"], weight: 5 });
  if (!f.marketing.length && !f.newsletter) add({ id: "relacion", area: "Relación", title: "No se detectó captura de correos ni email marketing", evidence: "No aparece newsletter ni herramientas como Mailchimp, Klaviyo, HubSpot o Brevo: cada visita que se va no deja una forma de volver a contactarla.", service: "proyectos-digitales", links: ["/lab/automatizacion", "/activos-growth"], weight: f.ecommerce ? 8 : 6 });
  if (f.ecommerce && !f.marketing.some((m) => /Klaviyo|Mailchimp|HubSpot|ActiveCampaign|Brevo|Doppler/.test(m))) add({ id: "carritos", area: "Relación", title: "Tienda sin automatización de correos detectada", evidence: "Tiene carrito, pero no se detectó una herramienta de email marketing para recuperar carritos o recompra.", service: "proyectos-digitales", links: ["/lab/automatizacion"], weight: 7 });
  const seo: string[] = [];
  if (!f.title || f.title.length < 15) seo.push("título ausente o muy corto");
  if (!f.description) seo.push("sin meta descripción");
  if (f.h1 !== 1) seo.push(f.h1 === 0 ? "sin H1" : `${f.h1} H1 en la portada`);
  if (!f.sitemap) seo.push("sin sitemap");
  if (!f.jsonLdTypes.length) seo.push("sin datos estructurados");
  if (!f.canonical) seo.push("sin canonical");
  if (f.noindex) seo.unshift("la portada tiene noindex");
  if (seo.length >= 2 || f.noindex) add({ id: "seo", area: "SEO", title: "Base de SEO incompleta", evidence: `Detectado: ${seo.join(", ")}.`, service: "proyectos-digitales", links: ["/servicios/proyectos-digitales", "/auditoria-visibilidad-ia"], weight: f.noindex ? 10 : 4 + seo.length });
  if (f.aiAgentsBlocked.length || !f.llms) add({ id: "ia", area: "Visibilidad en IA", title: f.aiAgentsBlocked.length ? "Bloquea a buscadores de IA" : "Sin señales para asistentes de IA", evidence: f.aiAgentsBlocked.length ? `Su robots.txt bloquea a: ${f.aiAgentsBlocked.join(", ")}. ChatGPT o Gemini pueden no leer el sitio al recomendar proveedores.` : "No publica llms.txt. Cuando un cliente pregunta a ChatGPT o Gemini por proveedores, no hay un resumen pensado para esas IA.", service: "proyectos-digitales", links: ["/auditoria-visibilidad-ia"], weight: f.aiAgentsBlocked.length ? 7 : 3 });
  if (f.words < 250 && !f.blog) add({ id: "contenido", area: "Contenido", title: "Poco contenido para posicionar", evidence: `La portada tiene cerca de ${f.words} palabras y no se detectó blog o sección de recursos.`, service: "direccion-de-marketing", links: ["/activos-growth", "/servicios/direccion-de-marketing"], weight: 5 });
  else if (!f.blog) add({ id: "blog", area: "Contenido", title: "Sin blog o recursos detectados", evidence: "No se encontró enlace a blog, noticias o recursos desde la portada.", service: "direccion-de-marketing", links: ["/activos-growth"], weight: 3 });
  if (!f.https) add({ id: "https", area: "Técnico", title: "El sitio no usa HTTPS", evidence: "La dirección final se sirve sin HTTPS: los navegadores lo marcan como no seguro.", service: "proyectos-digitales", links: ["/servicios/proyectos-digitales"], weight: 9 });
  if (!f.viewport) add({ id: "movil", area: "Técnico", title: "Posible problema en celulares", evidence: "No se detectó la etiqueta viewport, necesaria para que el sitio se adapte al celular.", service: "proyectos-digitales", links: ["/servicios/proyectos-digitales"], weight: 6 });
  if (f.images >= 6 && f.imagesNoAlt / f.images > 0.4) add({ id: "alt", area: "SEO", title: "Imágenes sin texto alternativo", evidence: `${f.imagesNoAlt} de ${f.images} imágenes no tienen texto alternativo.`, service: "proyectos-digitales", links: ["/servicios/proyectos-digitales"], weight: 2 });
  if (!f.socials.length) add({ id: "redes", area: "Relación", title: "Sin redes sociales enlazadas", evidence: "La portada no enlaza perfiles de Instagram, Facebook, LinkedIn, TikTok ni YouTube.", service: "direccion-de-marketing", links: ["/servicios/direccion-de-marketing"], weight: 3 });
  if (!out.length) add({ id: "estrategia", area: "Medición", title: "Base técnica completa: siguiente nivel es estrategia", evidence: "Se detectaron analítica, captación y SEO básicos. La oportunidad está en estrategia, contenido y crecimiento, no en lo técnico.", service: "asesoria-estrategica", links: ["/servicios/asesoria-estrategica", "/servicios/direccion-de-marketing"], weight: 4 });
  return out.sort((a, b) => b.weight - a.weight);
}

/* ───────── Email ───────── */

export type ProspectEmail = { subjects: string[]; body: string; link: string; opportunities: string[] };

/** Abre la ventana de redacción de Gmail con todo precargado. No envía nada. */
export function gmailComposeUrl(o: { to?: string; subject: string; body: string; account?: string }) {
  const p = new URLSearchParams({ view: "cm", fs: "1", su: o.subject, body: o.body });
  if (o.to) p.set("to", o.to);
  if (o.account) p.set("authuser", o.account);
  return `https://mail.google.com/mail/?${p.toString()}`;
}

export function mailtoUrl(o: { to?: string; subject: string; body: string }) {
  return `mailto:${encodeURIComponent(o.to ?? "")}?subject=${encodeURIComponent(o.subject)}&body=${encodeURIComponent(o.body)}`;
}

/** URL validada de un prospecto (http/https, con dominio). */
export function prospectUrl(v: unknown): string | null {
  const s = typeof v === "string" ? v.trim().slice(0, 300) : "";
  if (!s) return null;
  try {
    const u = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    if (!/^https?:$/.test(u.protocol) || !u.hostname.includes(".") || u.username || u.password) return null;
    u.hash = "";
    return u.toString();
  } catch {
    return null;
  }
}
