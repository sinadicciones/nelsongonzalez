import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects, getProject } from "@/content/projects";
import { ProjectCase } from "@/components/ProjectCase";
import { AvizoraCase } from "@/components/avizora/AvizoraCase";
import { JsonLd } from "@/components/JsonLd";
import { graph, personId, projectApp, projectEntityId } from "@/lib/schema";
import { pageMeta } from "@/lib/meta";
import { site } from "@/content/site";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.seo.title, description: p.seo.description, path: `/proyectos/${p.slug}` });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const url = `${site.url}/proyectos/${p.slug}`;
  return (
    <>
      <JsonLd
        data={graph(
          { "@type": "WebPage", "@id": url, url, name: p.seo.title, description: p.seo.description, inLanguage: "es-CL", author: { "@id": personId }, about: { "@id": projectEntityId(p.slug) } },
          ...(projectApp(p) ? [projectApp(p)!] : []),
        )}
      />
      {p.slug === "avizora" ? <AvizoraCase /> : <ProjectCase p={p} />}
    </>
  );
}
