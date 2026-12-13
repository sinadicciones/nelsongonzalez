import "server-only";
import { site } from "@/content/site";

/** Lectura centralizada de variables de entorno. Nunca se exponen sus valores. */
export const env = {
  databaseUrl: process.env.DATABASE_URL || process.env.POSTGRES_URL || process.env.NEON_DATABASE_URL || "",
  resendKey: process.env.RESEND_API_KEY || "",
  from: process.env.RESEND_FROM || "",
  replyTo: process.env.RESEND_REPLY_TO || "",
  notify: process.env.NOTIFY_EMAIL || "",
  cronSecret: process.env.CRON_SECRET || "",
  webhookSecret: process.env.RESEND_WEBHOOK_SECRET || "",
  ipSalt: process.env.IP_HASH_SALT || "the-nelson-experiment",
  /** En producción y en previews los envíos son reales; EMAIL_DRY_RUN=1 los desactiva. */
  dryRun: process.env.EMAIL_DRY_RUN === "1",
  /** Fase 5 · Asistente con IA. */
  anthropicKey: process.env.ANTHROPIC_API_KEY || "",
  /** Tope global de preguntas por día (control de costo). */
  assistantDailyCap: Math.max(0, Number(process.env.ASSISTANT_DAILY_CAP ?? 200) || 0),
  /** ASSISTANT_DISABLED=1 apaga el asistente sin redeploy de código. */
  assistantDisabled: process.env.ASSISTANT_DISABLED === "1",
};

/** URL base para los enlaces de los correos. */
export function baseUrl() {
  if (process.env.APP_URL) return process.env.APP_URL.replace(/\/$/, "");
  if (process.env.VERCEL_ENV === "production") return site.url;
  const host = process.env.VERCEL_BRANCH_URL || process.env.VERCEL_URL;
  return host ? `https://${host}` : "http://localhost:3000";
}

export const configured = () => ({
  database: !!env.databaseUrl,
  resend: !!env.resendKey,
  from: !!env.from,
  replyTo: !!env.replyTo,
  notify: !!env.notify,
  cron: !!env.cronSecret,
  webhook: !!env.webhookSecret,
  assistant: !!env.anthropicKey && !env.assistantDisabled,
});
