/**
 * Certificaciones obtenidas por Nelson (perfil de LinkedIn, entregado el 13-12-2026).
 * Se muestran sin fecha, a pedido de Nelson. Varias son de emisión anual y ya no están vigentes:
 * por eso el sitio dice «obtenidas», nunca «vigentes».
 * `icon` = clave en lib/icons.ts; sin logo oficial disponible se muestra el nombre del emisor.
 */
export type Certification = { name: string; issuer: string; icon?: string };

export const certifications: Certification[] = [
  { name: "Inbound Certification", issuer: "HubSpot", icon: "hubspot" },
  { name: "Email Marketing", issuer: "HubSpot Academy", icon: "hubspot" },
  { name: "Content Marketing", issuer: "HubSpot Academy", icon: "hubspot" },
  { name: "HubSpot Design", issuer: "HubSpot", icon: "hubspot" },
  { name: "Google AdWords", issuer: "Google", icon: "googleads" },
  { name: "Google Analytics", issuer: "Google", icon: "googleanalytics" },
  { name: "Bing Ads", issuer: "Microsoft" },
  { name: "SEO Expert Quiz", issuer: "Moz" },
  { name: "Data Integration Expert", issuer: "Windsor.ai" },
];
