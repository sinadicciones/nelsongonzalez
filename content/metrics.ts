/**
 * Métricas profesionales históricas.
 * Cada cifra lleva su ficha de evidencia. Nada se marca como "auditada"
 * hasta que exista documentación revisada.
 */

export type MetricKind = "historica" | "actual" | "estimada" | "auditada";
export type Verification = "reportada" | "documentada" | "verificada";

export type Metric = {
  id: string;
  value: number;
  /** Valor máximo cuando la cifra es un rango. */
  valueMax?: number;
  prefix?: string;
  suffix?: string;
  approx?: boolean;
  label: string;
  project: string;
  projectHref?: string;
  period: string;
  source: string;
  /** Fecha en que la cifra fue registrada en este sitio. */
  recordedAt: string;
  evidence: string | null;
  /** Enlace a la evidencia (captura en /evidencias o URL pública). */
  evidenceUrl?: string;
  kind: MetricKind;
  verification: Verification;
  note?: string;
};

const REC = "2026-12-12";
const REC2 = "2026-12-13";

export const metrics: Metric[] = [
  { id: "M-001", value: 15, suffix: " años", approx: true, label: "de experiencia en marketing digital", project: "Trayectoria", period: "≈ 2011 – presente", source: "Reportado por Nelson · trayectoria pública en LinkedIn", recordedAt: REC, evidence: "Perfil público de LinkedIn", evidenceUrl: "https://www.linkedin.com/in/nelsongonzalezr/", kind: "historica", verification: "reportada" },
  { id: "M-002", value: 25, valueMax: 50, prefix: "USD ", suffix: "K / mes", label: "de presupuesto publicitario gestionado para agencias", project: "Cuentas vía agencias", period: "≈ 2016", source: "Reportado por Nelson", recordedAt: REC, evidence: "No disponible", kind: "historica", verification: "reportada", note: "Trabajo realizado en agencia hace unos diez años; no se conserva documentación." },
  { id: "M-003", value: 15, prefix: "USD ", suffix: "K / mes", label: "de facturación mensual alcanzada durante la pandemia", project: "BaseDeDatosChile", projectHref: "/proyectos/basededatoschile", period: "Pandemia (2020–2021)", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-004", value: 1000, prefix: "+", label: "clientes", project: "BaseDeDatosChile", projectHref: "/proyectos/basededatoschile", period: "Acumulado desde ≈ 2020", source: "Reportado por Nelson · registro de clientes de Shopify", recordedAt: REC, evidence: "Exportación de clientes de Shopify entregada por Nelson. No se publica: contiene datos personales.", kind: "historica", verification: "reportada" },
  { id: "M-005", value: 200, suffix: "K", approx: true, label: "seguidores con crecimiento orgánico", project: "SinAdicciones", projectHref: "/proyectos/sinadicciones", period: "Pendiente de precisar (≈ 4–6 meses)", source: "Reportado por Nelson (perfiles sociales del proyecto)", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada", note: "Seguidores acumulados entre plataformas." },
  { id: "M-006", value: 3294, label: "cotizaciones reales de tratamiento en los últimos 12 meses", project: "SinAdicciones", projectHref: "/proyectos/sinadicciones", period: "13-12-2025 – 12-12-2026 (365 días)", source: "Dashboard de cotizaciones de SinAdicciones", recordedAt: REC2, evidence: "Captura del dashboard (sin datos personales)", evidenceUrl: "/evidencias/sinadicciones-cotizaciones.webp", kind: "actual", verification: "documentada", note: "2.874 personas distintas. Excluye pruebas. Las cotizaciones empiezan a registrarse en marzo–abril de 2026." },
  { id: "M-007", value: 1, prefix: "+", suffix: "M", label: "reproducciones en varios videos (cada uno)", project: "SinAdicciones", projectHref: "/proyectos/sinadicciones", period: "Primeros meses de la comunidad", source: "Reportado por Nelson", recordedAt: REC, evidence: "Ejemplo: reel público en Instagram", evidenceUrl: "https://www.instagram.com/reel/DcvuJPgRNzV/", kind: "historica", verification: "reportada" },
  { id: "M-008", value: 50, prefix: "+", suffix: "K", label: "suscriptores", project: "TuCumpleañosFeliz", projectHref: "/proyectos/tucumpleanosfeliz", period: "Desde 2015 · plataforma ya no activa", source: "Reportado por Nelson", recordedAt: REC, evidence: "No disponible", kind: "historica", verification: "reportada", note: "La plataforma ya no existe y no se conservan sus métricas." },
  { id: "M-009", value: 2000, approx: true, label: "visitas diarias", project: "TuCumpleañosFeliz", projectHref: "/proyectos/tucumpleanosfeliz", period: "Desde 2015 · plataforma ya no activa", source: "Reportado por Nelson", recordedAt: REC, evidence: "No disponible", kind: "historica", verification: "reportada", note: "La plataforma ya no existe y no se conservan sus métricas." },
  { id: "M-010", value: 7479, label: "suscriptores de email", project: "BaseDeDatosChile", projectHref: "/proyectos/basededatoschile", period: "Acumulado al 13-12-2026", source: "Omnisend", recordedAt: REC2, evidence: "Captura de Omnisend (sin datos de contactos)", evidenceUrl: "/evidencias/basededatoschile-omnisend.webp", kind: "actual", verification: "documentada", note: "9.566 contactos en total; 1.094 suscriptores SMS y 843 de notificaciones push." },
  { id: "M-011", value: 57, prefix: "+", suffix: "K", label: "suscripciones acumuladas entre dos proyectos", project: "TuCumpleañosFeliz · BaseDeDatosChile", period: "Acumulado", source: "Suma de M-008 (reportada) y M-010 (documentada)", recordedAt: REC2, evidence: null, kind: "historica", verification: "reportada", note: "No necesariamente usuarios únicos." },
  { id: "M-012", value: 1500, prefix: "USD ", suffix: " / mes", approx: true, label: "de inversión publicitaria en proyectos propios", project: "Proyectos propios", period: "≈ 2020 – presente, sumando todos los proyectos", source: "Reportado por Nelson · Meta Ads", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-013", value: 3, valueMax: 5, label: "profesionales liderados directamente", project: "Liderazgo", projectHref: "/liderazgo", period: "Pendiente de precisar", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada", note: "Coordinación indirecta de hasta 15 profesionales." },
  { id: "M-014", value: 5.15, suffix: "x", label: "ROAS en la campaña de Meta Ads con más inversión", project: "BaseDeDatosChile", projectHref: "/proyectos/basededatoschile", period: "12-11-2023 – 12-12-2026", source: "Administrador de anuncios de Meta (columnas Shopify e-commerce)", recordedAt: REC2, evidence: "Captura del administrador de anuncios", evidenceUrl: "/evidencias/basededatoschile-meta-ads.webp", kind: "actual", verification: "documentada", note: "ROAS = valor de conversión atribuido por Meta ÷ inversión. Es atribución publicitaria, no venta contable. Otra campaña de la cuenta llega a 6,69x." },
];

/** Las 6 cifras de la portada: resultados de proyectos, priorizando las documentadas. */
export const headlineMetricIds = ["M-006", "M-014", "M-010", "M-004", "M-005", "M-007"];
