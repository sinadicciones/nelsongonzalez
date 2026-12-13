import { site } from "@/content/site";
import type { Project } from "@/content/projects";

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

export const personSchema = () => ({
  "@type": "Person",
  "@id": personId,
  name: site.person,
  alternateName: site.shortName,
  url: site.url,
  jobTitle: "Ejecutivo de Marketing Digital · Growth · Data · IA",
  description: site.description,
  nationality: { "@type": "Country", name: "Chile" },
  homeLocation: { "@type": "Country", name: "Chile" },
  knowsAbout: site.knowsAbout,
  alumniOf: { "@type": "EducationalOrganization", name: "INACAP" },
  founder: [
    { "@type": "Organization", name: "Avizora", url: "https://avizora.cl" },
    { "@type": "Organization", name: "SinAdicciones", url: "https://sinadicciones.org" },
    { "@type": "Organization", name: "BaseDeDatosChile", url: "https://basededatoschile.cl" },
    { "@type": "Organization", name: "Findatos", url: "https://findatos.com" },
  ],
  ...(site.portrait.src ? { image: `${site.url}${site.portrait.src}` } : {}),
  ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  ...(site.contactEmail ? { email: `mailto:${site.contactEmail}` } : {}),
  /** Ciudad y país ya publicados en el encabezado del sitio (sin dirección exacta). */
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "CL" },
  workLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "CL" } },
  ...(site.contactEmail
    ? { contactPoint: { "@type": "ContactPoint", contactType: "recruiting", email: site.contactEmail, url: `${site.url}/contacto`, availableLanguage: ["es"] } }
    : {}),
});

export const websiteSchema = () => ({
  "@type": "WebSite",
  "@id": websiteId,
  url: site.url,
  name: site.name,
  inLanguage: "es-CL",
  publisher: { "@id": personId },
});

export const breadcrumbSchema = (items: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
});

export const projectSchema = (p: Project) => ({
  "@type": p.slug === "avizora" || p.slug === "analizatext" || p.slug === "borrame" ? "SoftwareApplication" : "Organization",
  name: p.name,
  url: p.url,
  description: p.summary,
  founder: { "@id": personId },
  ...(p.socials?.length ? { sameAs: p.socials.map((x) => x.url) } : {}),
  ...(p.slug === "avizora" ? { applicationCategory: "BusinessApplication", operatingSystem: "Web" } : {}),
  ...(p.slug === "analizatext" || p.slug === "borrame" ? { applicationCategory: "LifestyleApplication", operatingSystem: "Web" } : {}),
});

export const graph = (...nodes: Record<string, unknown>[]) => ({ "@context": "https://schema.org", "@graph": nodes });
