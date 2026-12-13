import type { NextConfig } from "next";

const isProd = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    const headers = [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ];
    // Previews de Vercel nunca se indexan (control de indexación de entornos preview).
    if (!isProd) headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
    return [{ source: "/:path*", headers }];
  },
  async redirects() {
    return [
      { source: "/proyectos/bordame", destination: "/proyectos/borrame", permanent: true },
      { source: "/proyectos/borra-me", destination: "/proyectos/borrame", permanent: true },
      { source: "/about", destination: "/sobre-mi", permanent: true },
      // El asistente se integró al diagnóstico con IA.
      { source: "/lab/asistente", destination: "/diagnostico-ia", permanent: true },
      // Rutas estándar que los agentes revisan para verificar legitimidad (about/contact/privacy).
      { source: "/contact", destination: "/contacto", permanent: true },
      { source: "/privacy", destination: "/privacidad", permanent: true },
      { source: "/privacy-policy", destination: "/privacidad", permanent: true },
    ];
  },
};

export default nextConfig;
