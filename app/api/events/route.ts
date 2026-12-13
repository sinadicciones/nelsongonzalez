import { NextResponse } from "next/server";
import { ALLOWED_EVENTS, ALLOWED_PROPS } from "@/content/measurement";
import { ensureSchema, db } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { sameOrigin } from "@/lib/server/http";
import { clientIpHash, rateLimit } from "@/lib/server/security";

export const dynamic = "force-dynamic";

const NAMES = new Set<string>(ALLOWED_EVENTS);
const SID_RE = /^[0-9a-f-]{36}$/;

/** Medición propia. Solo llega si la persona aceptó; no guarda IP, user agent ni datos personales. */
export async function POST(req: Request) {
  if (!sameOrigin(req) || !configured().database) return new NextResponse(null, { status: 204 });
  let body: { sid?: string; events?: { name?: string; path?: string; variant?: string | null; props?: Record<string, unknown> }[] };
  try {
    const raw = await req.text();
    if (raw.length > 20_000) return new NextResponse(null, { status: 413 });
    body = JSON.parse(raw);
  } catch {
    return new NextResponse(null, { status: 400 });
  }
  const sid = typeof body.sid === "string" && SID_RE.test(body.sid) ? body.sid : null;
  const events = Array.isArray(body.events) ? body.events.slice(0, 30) : [];
  if (!sid || !events.length) return new NextResponse(null, { status: 204 });

  await ensureSchema();
  if (!(await rateLimit(`ev:${clientIpHash(req)}`, 120, 10))) return new NextResponse(null, { status: 429 });

  const rows = events
    .filter((e) => typeof e.name === "string" && NAMES.has(e.name))
    .map((e) => {
      const props: Record<string, string | number | boolean> = {};
      for (const k of ALLOWED_PROPS) {
        const v = e.props?.[k];
        if (typeof v === "number" || typeof v === "boolean") props[k] = v;
        else if (typeof v === "string") props[k] = v.slice(0, 80);
      }
      const path = typeof e.path === "string" && e.path.startsWith("/") ? e.path.slice(0, 120).split("?")[0] : null;
      const variant = e.variant === "A" || e.variant === "B" ? e.variant : null;
      return { name: e.name!, path, variant, props: Object.keys(props).length ? JSON.stringify(props) : null };
    });
  if (!rows.length) return new NextResponse(null, { status: 204 });

  await db()`insert into events (sid, name, path, variant, props)
    select ${sid}, x.name, x.path, x.variant, x.props::jsonb
    from json_to_recordset(${JSON.stringify(rows)}::json) as x(name text, path text, variant text, props text)`;
  return new NextResponse(null, { status: 204 });
}
