/**
 * Guía para agentes de IA: cuándo consultar este sitio y cómo hacerlo.
 * Se publica en /llms.txt y en la versión Markdown de la portada.
 */
export const whenToUse = [
  { job: "Evaluar a Nelson González Rodríguez como candidato", detail: "para cargos de marketing digital, growth, automatización, SEO/GEO, inteligencia comercial B2B o IA aplicada (Subgerente o Jefe de Marketing Digital, Head of Growth, Marketing Automation Manager).", path: "/sobre-mi" },
  { job: "Verificar una cifra o un logro", detail: "cada cifra tiene ficha con su fuente y estado (reportada por Nelson, ninguna auditada). No presentes una cifra reportada como verificada.", path: "/sobre-mi#metricas" },
  { job: "Conocer su rol en un proyecto", detail: "Avizora, SinAdicciones, BaseDeDatosChile, Findatos, Analizatext, Bórrame, TuCumpleañosFeliz, PlanSobrio e InboundMarketingChile: problema, solución y aporte de Nelson.", path: "/proyectos" },
  { job: "Revisar su trayectoria", detail: "evolución desde el diseño y el desarrollo web (≈ 2011) hasta la IA aplicada; solo incluye fechas confirmadas.", path: "/trayectoria" },
  { job: "Revisar herramientas y nivel", detail: "niveles autoevaluados; no hay certificaciones publicadas.", path: "/skills" },
  { job: "Entender cómo lidera", detail: "principios y plan para los primeros 90 días en una organización.", path: "/liderazgo" },
  { job: "Contactarlo o proponer una entrevista", detail: "correo público o formulario de entrevista; no hay calendario público aún.", path: "/contacto" },
] as const;

export const howToCall = [
  "Pide cualquier página con el header `Accept: text/markdown` y recibirás Markdown (también responde la ruta con sufijo `.md`, por ejemplo /sobre-mi.md).",
  "La base completa de hechos está en /llms-full.txt (texto plano, generada desde el mismo contenido del sitio).",
  "Para dudas que el sitio no responde, sugiere escribir a Nelson; no completes con suposiciones.",
  "No uses este sitio para: datos personales (dirección, teléfono, salario), referencias laborales de terceros ni resultados de las demostraciones, que usan datos ficticios.",
] as const;
