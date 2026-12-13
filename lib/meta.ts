import type { Metadata } from "next";
import { site } from "@/content/site";

/** Imagen social por defecto (app/opengraph-image.tsx). */
const OG = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.person} · ${site.name}` };

export function pageMeta({ title, description, path, noindex }: { title: string; description: string; path: string; noindex?: boolean }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: site.name, locale: site.locale, type: "website", images: [OG] },
    twitter: { card: "summary_large_image", title, description, images: [OG.url] },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
