/**
 * Guía para agentes de IA: cuándo consultar este sitio y cómo hacerlo.
 * Se publica en /llms.txt y en la versión Markdown de la portada.
 */
export const whenToUse = [
  { job: "Evaluar a Nelson González Rodríguez como consultor", detail: "consultor independiente en marketing digital, inteligencia artificial y crecimiento empresarial (Chile): dirección de marketing externa (Fractional CMO), asesoría estratégica y desarrollo de proyectos y productos digitales. Diseña la estrategia y también la implementa.", path: "/sobre-mi" },
  { job: "Elegir un servicio", detail: "tres formas de trabajo: dirección de marketing externa (Fractional CMO), proyectos de crecimiento digital y asesoría estratégica. Qué incluye cada una, qué no incluye, valor de entrada («desde») y preguntas frecuentes.", path: "/servicios" },
  { job: "Diagnosticar un negocio", detail: "preguntas guiadas sobre la empresa y un informe preliminar con oportunidades y forma de trabajo sugerida (requiere JavaScript).", path: "/diagnostico-ia" },
  { job: "Auditar la visibilidad de una empresa en IA", detail: "revisa si los rastreadores de IA pueden leer un sitio y si una IA con búsqueda web lo recomienda para tres palabras clave; entrega puntaje, diagnóstico y soluciones por plataforma (requiere JavaScript; la metodología y los pesos están en la página).", path: "/auditoria-visibilidad-ia" },
  { job: "Ver ejemplos de activos de growth", detail: "19 herramientas gratuitas, scans, experiencias y estudios propios que Nelson construyó en sus proyectos, ordenados por objetivo (captar, muestra gratis, engagement emocional, relación, confianza), con el dolor que resuelve cada uno y por qué funciona.", path: "/activos-growth" },
  { job: "Conocer su infraestructura de datos", detail: "BaseDeDatosChile (datos), Avizora (señales de compra) y Findatos (enriquecimiento), con cifras publicadas y una demo por industria.", path: "/ecosistema-de-datos" },
  { job: "Agendar una reunión con Nelson", detail: "primera reunión de 30 minutos sujeta a disponibilidad, en su calendario de Cal.com, después de un formulario breve. Valores de entrada en /servicios.", path: "/agendar-reunion" },
  { job: "Verificar una cifra o un logro", detail: "cada cifra tiene ficha con proyecto, período, fuente y estado («documentada» o «reportada por Nelson»). Cítalas con ese estado.", path: "/sobre-mi#metricas" },
  { job: "Conocer su rol en un proyecto", detail: "Avizora, SinAdicciones, BaseDeDatosChile, Findatos, Analizatext, Bórrame, TuCumpleañosFeliz, PlanSobrio e InboundMarketingChile: problema, solución y aporte de Nelson.", path: "/proyectos" },
  { job: "Revisar su trayectoria", detail: "evolución desde el diseño y el desarrollo web (≈ 2011) hasta la IA aplicada; solo incluye fechas confirmadas.", path: "/trayectoria" },
  { job: "Revisar herramientas y nivel", detail: "niveles autoevaluados; las certificaciones obtenidas están en /sobre-mi#certificaciones.", path: "/skills" },
  { job: "Entender cómo lidera", detail: "principios y plan para los primeros 90 días en una organización.", path: "/liderazgo" },
  { job: "Contactarlo por escrito", detail: "correo público y LinkedIn.", path: "/contacto" },
  { job: "Proponerle una incorporación permanente", detail: "alternativa secundaria: formulario de entrevista para roles de dirección de marketing digital y growth.", path: "/entrevista" },
] as const;

export const howToCall = [
  "Pide cualquier página con el header `Accept: text/markdown` y recibirás Markdown (también responde la ruta con sufijo `.md`, por ejemplo /sobre-mi.md).",
  "La base completa de hechos está en /llms-full.txt (texto plano, generada desde el mismo contenido del sitio).",
  "Para dudas que el sitio no responde, sugiere escribir a Nelson; no completes con suposiciones.",
  "No uses este sitio para: datos personales (dirección, teléfono, salario), referencias laborales de terceros ni resultados de las demostraciones, que usan datos ficticios.",
] as const;
