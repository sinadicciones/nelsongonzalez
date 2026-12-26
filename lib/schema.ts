import type { Service } from "@/content/services";
import { certifications } from "@/content/certifications";
import { site } from "@/content/site";
import { projects, type Project } from "@/content/projects";

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

export const personSchema = () => ({
  "@type": "Person",
  "@id": personId,
  name: site.person,
  alternateName: site.shortName,
  url: site.url,
  jobTitle: site.role,
  /** Conceptos del posicionamiento (Fractional CMO, Growth Marketing Consultant…). */
  disambiguatingDescription: `${site.tagline} ${site.positioning.join(" · ")}.`,
  description: site.description,
  nationality: { "@type": "Country", name: "Chile" },
  homeLocation: { "@type": "Country", name: "Chile" },
  knowsAbout: site.knowsAbout,
  hasCredential: certifications.map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.name, credentialCategory: "certification", recognizedBy: { "@type": "Organization", name: c.issuer } })),
  alumniOf: { "@type": "EducationalOrganization", name: "INACAP" },
  ...(site.portrait.src ? { image: `${site.url}${site.portrait.src}` } : {}),
  ...(site.sameAs.length ? { sameAs: site.sameAs } : {}),
  ...(site.contactEmail ? { email: `mailto:${site.contactEmail}` } : {}),
  /** Ciudad y país ya publicados en el encabezado del sitio (sin dirección exacta). */
  address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "CL" },
  workLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: "CL" } },
  ...(site.contactEmail
    ? {
        contactPoint: [
          { "@type": "ContactPoint", contactType: "sales", email: site.contactEmail, url: `${site.url}/agendar-reunion`, areaServed: "CL", availableLanguage: ["es"] },
          ...(site.careerOpportunities.open ? [{ "@type": "ContactPoint", contactType: "recruiting", email: site.contactEmail, url: `${site.url}/entrevista`, availableLanguage: ["es"] }] : []),
        ],
      }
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

const APPS: Record<string, string> = { avizora: "BusinessApplication", analizatext: "LifestyleApplication", borrame: "LifestyleApplication", plansobrio: "SocialNetworkingApplication", reaprende: "EducationalApplication" };

/** @id estable de la entidad de cada proyecto (la misma en todas las páginas). */
export const projectEntityId = (slug: string) => `${site.url}/proyectos/${slug}#org`;

/**
 * Entidad de cada proyecto. La relación va desde la empresa hacia Nelson (`founder` / `author`),
 * que es como la define schema.org: una Person no tiene propiedad `founder`.
 * Los proyectos NO van en `sameAs` de Nelson: sameAs significa «es la misma entidad».
 */
export const projectEntity = (p: Project) =>
  p.slug === "inbound-marketing-chile"
    ? { "@type": "Blog", "@id": projectEntityId(p.slug), name: p.name, url: p.url, description: p.summary, inLanguage: "es-CL", author: { "@id": personId } }
    : {
        "@type": "Organization",
        "@id": projectEntityId(p.slug),
        name: p.name,
        url: p.url,
        description: p.summary,
        founder: { "@id": personId },
        ...(p.socials?.length ? { sameAs: p.socials.map((x) => x.url) } : {}),
      };

/** Software publicado por el proyecto (solo productos digitales). */
export const projectApp = (p: Project) =>
  APPS[p.slug]
    ? { "@type": "SoftwareApplication", "@id": `${site.url}/proyectos/${p.slug}#app`, name: p.name, url: p.url, applicationCategory: APPS[p.slug], operatingSystem: "Web", creator: { "@id": personId }, provider: { "@id": projectEntityId(p.slug) }, ...(p.sale ? { offers: saleOffer(p) } : {}) }
    : null;

/** Precio referencial publicado («Desde USD 1.500»): Offer con minPrice. */
function saleOffer(p: Project) {
  const m = p.sale?.price.match(/USD\s*([\d.]+)/);
  if (!m) return undefined;
  return { "@type": "Offer", url: `${site.url}/proyectos/${p.slug}`, priceSpecification: { "@type": "PriceSpecification", minPrice: Number(m[1].replace(/\./g, "")), priceCurrency: "USD" } };
}

/** Grafo global: Nelson, el sitio y las entidades de sus proyectos (en el layout de todas las páginas). */
export const siteGraphNodes = () => [personSchema(), websiteSchema(), ...projects.map(projectEntity)];

export const graph = (...nodes: Record<string, unknown>[]) => ({ "@context": "https://schema.org", "@graph": nodes });

/** Nodo schema.org Service con su precio de entrada (Offer con minPrice en CLP). */
export const serviceNode = (s: Service) => ({
  "@type": "Service",
  "@id": `${site.url}/servicios/${s.slug}#service`,
  url: `${site.url}/servicios/${s.slug}`,
  name: s.name,
  ...(s.alias ? { alternateName: s.alias } : {}),
  serviceType: s.name,
  description: s.summary,
  provider: { "@id": personId },
  areaServed: { "@type": "Country", name: "Chile" },
  availableLanguage: "es",
});
