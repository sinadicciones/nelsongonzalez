import type { MetadataRoute } from "next";
import { publicRoutes, site } from "@/content/site";
import { projects } from "@/content/projects";

const LAST_MOD = new Date("2026-12-12");

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...publicRoutes.map((r) => ({ url: `${site.url}${r.path === "/" ? "" : r.path}`, lastModified: LAST_MOD, priority: r.priority })),
    ...projects.map((p) => ({ url: `${site.url}/proyectos/${p.slug}`, lastModified: LAST_MOD, priority: p.tier === "insignia" ? 0.9 : 0.6 })),
  ];
}
