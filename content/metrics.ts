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
  kind: MetricKind;
  verification: Verification;
  note?: string;
};

const REC = "2026-12-12";

export const metrics: Metric[] = [
  { id: "M-001", value: 15, suffix: " años", approx: true, label: "de experiencia en marketing digital", project: "Trayectoria", period: "≈ 2011 – presente", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-002", value: 25, valueMax: 50, prefix: "USD ", suffix: "K / mes", label: "de presupuesto publicitario gestionado para agencias", project: "Cuentas vía agencias", period: "Pendiente de precisar", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-003", value: 15, prefix: "USD ", suffix: "K / mes", label: "de facturación mensual alcanzada durante la pandemia", project: "BaseDeDatosChile", projectHref: "/proyectos/basededatoschile", period: "Pandemia (2020–2021)", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-004", value: 1000, prefix: "+", label: "clientes", project: "BaseDeDatosChile", projectHref: "/proyectos/basededatoschile", period: "Acumulado", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-005", value: 200, suffix: "K", approx: true, label: "seguidores en cuatro meses con crecimiento orgánico", project: "SinAdicciones", projectHref: "/proyectos/sinadicciones", period: "4 meses", source: "Reportado por Nelson (Meta Business Suite)", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada", note: "Seguidores acumulados entre plataformas." },
  { id: "M-006", value: 20, suffix: "K", approx: true, label: "suscriptores en seis meses", project: "SinAdicciones", projectHref: "/proyectos/sinadicciones", period: "6 meses", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-007", value: 1, prefix: "+", suffix: "M", label: "reproducciones en varios videos (cada uno)", project: "SinAdicciones", projectHref: "/proyectos/sinadicciones", period: "Pendiente de precisar", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-008", value: 50, prefix: "+", suffix: "K", label: "suscriptores", project: "TuCumpleañosFeliz", projectHref: "/proyectos/tucumpleanosfeliz", period: "Histórico", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-009", value: 2000, approx: true, label: "visitas diarias", project: "TuCumpleañosFeliz", projectHref: "/proyectos/tucumpleanosfeliz", period: "Histórico", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-010", value: 15, prefix: "+", suffix: "K", label: "suscriptores", project: "BaseDeDatosChile", projectHref: "/proyectos/basededatoschile", period: "Acumulado", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-011", value: 85, prefix: "+", suffix: "K", label: "suscripciones acumuladas entre tres proyectos", project: "SinAdicciones · BaseDeDatosChile · TuCumpleañosFeliz", period: "Acumulado", source: "Suma de cifras reportadas", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada", note: "No necesariamente usuarios únicos." },
  { id: "M-012", value: 1500, prefix: "USD ", suffix: " / mes", approx: true, label: "de inversión publicitaria en proyectos propios", project: "Proyectos propios", period: "Pendiente de precisar", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada" },
  { id: "M-013", value: 3, valueMax: 5, label: "profesionales liderados directamente", project: "Liderazgo", projectHref: "/liderazgo", period: "Pendiente de precisar", source: "Reportado por Nelson", recordedAt: REC, evidence: null, kind: "historica", verification: "reportada", note: "Coordinación indirecta de hasta 15 profesionales." },
];

/** Las 6 cifras que aparecen en la portada. */
export const headlineMetricIds = ["M-001", "M-002", "M-003", "M-004", "M-005", "M-011"];
