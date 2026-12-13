import { db } from "@/lib/server/db";

/** Plazo de conservación publicado en /privacidad. Cambiarlo aquí exige cambiar también content/privacy.ts. */
export const RETENTION_MONTHS = 12;

/**
 * Elimina los datos personales que superaron el plazo de conservación.
 * Se ejecuta una vez al día desde el cron. Las suscripciones activas se conservan mientras sigan activas.
 */
export async function purgeExpired() {
  const sql = db();
  const n = (r: unknown) => (Array.isArray(r) ? r.length : 0);
  const leads = n(await sql`delete from leads where created_at < now() - interval '12 months' returning id`);
  const bookings = n(await sql`delete from bookings where created_at < now() - interval '12 months' returning id`);
  const diagnoses = n(await sql`delete from diagnoses where created_at < now() - interval '12 months' returning id`);
  const geoAudits = n(await sql`delete from geo_audits where created_at < now() - interval '12 months' returning id`);
  const subscribers = n(await sql`delete from subscribers
    where (status = 'unsubscribed' and coalesce(unsubscribed_at, updated_at) < now() - interval '12 months')
       or (status = 'pending' and created_at < now() - interval '12 months')
    returning id`);
  const flowRuns = n(await sql`delete from flow_runs where status <> 'scheduled' and created_at < now() - interval '12 months' returning id`);
  const emailLog = n(await sql`delete from email_log where created_at < now() - interval '12 months' returning id`);
  const emailEvents = n(await sql`delete from email_events where created_at < now() - interval '12 months' returning id`);
  // Prospectos (panel privado): datos de empresas y, si Nelson lo anotó, un contacto. Mismo plazo.
  const prospects = n(await sql`delete from prospects where updated_at < now() - interval '12 months' returning id`);
  return { prospects, leads, bookings, diagnoses, geoAudits, subscribers, flowRuns, emailLog, emailEvents };
}
