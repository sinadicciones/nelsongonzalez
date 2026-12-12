// Logos oficiales (simple-icons, CC0). Solo se importan los usados → tree-shaking.
import {
  siHubspot, siZoho, siGooglesheets, siZapier, siMake, siN8n, siShopify, siWordpress, siWoocommerce,
  siWix, siMailchimp, siBrevo, siGoogleads, siGoogleanalytics, siGooglesearchconsole, siGoogletagmanager,
  siMeta, siTiktok, siClaude, siGooglegemini, siGithub, siVercel, siRailway, siMongodb, siResend,
  siLooker, siNotion, siNextdotjs, siReact, siTailwindcss,
} from "simple-icons";

type SI = { title: string; path: string; hex: string };

export const icons: Record<string, SI> = {
  hubspot: siHubspot, zoho: siZoho, googlesheets: siGooglesheets, zapier: siZapier, make: siMake, n8n: siN8n,
  shopify: siShopify, wordpress: siWordpress, woocommerce: siWoocommerce, wix: siWix, mailchimp: siMailchimp,
  brevo: siBrevo, googleads: siGoogleads, googleanalytics: siGoogleanalytics, googlesearchconsole: siGooglesearchconsole,
  googletagmanager: siGoogletagmanager, meta: siMeta, tiktok: siTiktok, claude: siClaude, googlegemini: siGooglegemini,
  github: siGithub, vercel: siVercel, railway: siRailway, mongodb: siMongodb, resend: siResend, looker: siLooker,
  notion: siNotion, nextdotjs: siNextdotjs, react: siReact, tailwindcss: siTailwindcss,
};
