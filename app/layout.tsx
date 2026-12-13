import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { Analytics } from "@/components/Analytics";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { XRayProvider } from "@/components/XRayProvider";
import { JsonLd } from "@/components/JsonLd";
import { graph, siteGraphNodes } from "@/lib/schema";

const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const plex = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.shortName}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.person, url: site.url }],
  creator: site.person,
  alternates: { canonical: "/" },
  openGraph: { type: "profile", locale: site.locale, url: "/", siteName: site.name, title: site.title, description: site.description, firstName: "Nelson", lastName: "González Rodríguez" },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#080808", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" className={`${space.variable} ${inter.variable} ${plex.variable}`} data-xray="off" suppressHydrationWarning>
      <head>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}.noscript-open{grid-template-rows:1fr!important}`}</style>
        </noscript>
      </head>
      <body className="grain min-h-screen">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-lime focus:px-4 focus:py-2 focus:text-ink">
          Saltar al contenido
        </a>
        <JsonLd data={graph(...siteGraphNodes())} />
        <XRayProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
          <Analytics />
        </XRayProvider>
      </body>
    </html>
  );
}
