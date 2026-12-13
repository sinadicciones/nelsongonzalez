import { NextResponse } from "next/server";
import { adminRequest } from "@/lib/server/admin";
import { db, ensureSchema } from "@/lib/server/db";
import { sameOrigin } from "@/lib/server/http";

export const dynamic = "force-dynamic";

/** Borra un prospecto (y todo lo guardado sobre él). */
export async function DELETE(req: Request, ctx: { params: Promise<{ id: string }> }) {
  if (!adminRequest(req)) return NextResponse.json({ error: "sesion" }, { status: 401 });
  if (!sameOrigin(req)) return NextResponse.json({ error: "origen" }, { status: 403 });
  const id = Number((await ctx.params).id);
  if (!Number.isInteger(id) || id <= 0) return NextResponse.json({ error: "id" }, { status: 400 });
  await ensureSchema();
  await db()`delete from prospects where id = ${id}`;
  return NextResponse.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
