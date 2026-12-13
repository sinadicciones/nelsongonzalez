import { ensureSchema, db } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { one, readBody, reply, sameOrigin } from "@/lib/server/http";

export const dynamic = "force-dynamic";

/** Marca el prospecto como «reunión agendada» cuando Cal.com confirma la reserva en el navegador. */
export async function POST(req: Request) {
  const { body, isForm } = await readBody(req);
  if (!sameOrigin(req)) return reply(req, isForm, { ok: false }, "/agendar-reunion", 403);
  const ref = one(body, "ref");
  if (!configured().database || !ref || ref.length > 40) return reply(req, isForm, { ok: false }, "/agendar-reunion", 400);
  await ensureSchema();
  await db()`update leads set status = 'reunion', booked_at = coalesce(booked_at, now())
    where token = ${ref} and created_at > now() - interval '2 days'`;
  await db()`update flow_runs set status = 'cancelled' where flow = 'carrito' and ref = ${ref} and status = 'scheduled'`;
  return reply(req, isForm, { ok: true }, "/agendar-reunion");
}
