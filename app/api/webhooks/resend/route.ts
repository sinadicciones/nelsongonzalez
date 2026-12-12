import { NextResponse } from "next/server";
import { ensureSchema, db } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";
import { verifySvix } from "@/lib/server/security";

export const dynamic = "force-dynamic";

type ResendEvent = { type: string; data?: { email_id?: string; to?: string[] } };

/** Eventos de Resend: un rebote o un reclamo dan de baja la dirección y cancelan lo pendiente. */
export async function POST(req: Request) {
  const raw = await req.text();
  if (!env.webhookSecret || !verifySvix(raw, req.headers, env.webhookSecret)) return NextResponse.json({ ok: false }, { status: 401 });
  if (!configured().database) return NextResponse.json({ ok: false }, { status: 503 });
  let evt: ResendEvent;
  try {
    evt = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  await ensureSchema();
  const sql = db();
  const svixId = req.headers.get("svix-id");
  const to = (evt.data?.to ?? []).map((e) => e.toLowerCase());
  const inserted = (await sql`insert into email_events (svix_id, type, resend_id, email) values (${svixId}, ${evt.type}, ${evt.data?.email_id ?? null}, ${to[0] ?? null}) on conflict (svix_id) do nothing returning id`) as unknown[];
  if (!inserted.length) return NextResponse.json({ ok: true, duplicate: true });

  const status = evt.type === "email.bounced" ? "bounced" : evt.type === "email.complained" ? "complained" : null;
  if (status && to.length) {
    await sql`update subscribers set status = ${status}, updated_at = now() where email = any(${to})`;
    await sql`update flow_runs set status = 'cancelled' where email = any(${to}) and status = 'scheduled'`;
  }
  return NextResponse.json({ ok: true });
}
