import type { MetadataRoute } from "next";
import { publicRoutes, site } from "@/content/site";
import { projects } from "@/content/projects";
import { services } from "@/content/services";
import { publishedInsights } from "@/content/insights";

const LAST_MOD = new Date("2026-12-12");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publicRoutes.map((r) => ({ url: `${site.url}${r.path === "/" ? "" : r.path}`, lastModified: LAST_MOD, priority: r.priority })),
    ...services.map((s) => ({ url: `${site.url}/servicios/${s.slug}`, lastModified: LAST_MOD, priority: 0.8 })),
    ...projects.map((p) => ({ url: `${site.url}/proyectos/${p.slug}`, lastModified: LAST_MOD, priority: p.tier === "insignia" ? 0.9 : 0.6 })),
    // Insights: el índice y cada artículo entran al sitemap solo cuando hay artículos publicados.
    ...(publishedInsights().length ? [{ url: `${site.url}/insights`, lastModified: new Date(publishedInsights()[0].publishedAt!), priority: 0.7 }] : []),
    ...publishedInsights().map((i) => ({ url: `${site.url}/insights/${i.slug}`, lastModified: new Date(i.updatedAt ?? i.publishedAt!), priority: 0.7 })),
  ];
}
