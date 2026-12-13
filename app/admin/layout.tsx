import type { Metadata } from "next";

/** Panel privado: fuera de buscadores, sitemap, llms.txt y Markdown para agentes. */
export const metadata: Metadata = {
  title: "Panel",
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="pt-28 pb-24 md:pt-32">{children}</div>;
}
