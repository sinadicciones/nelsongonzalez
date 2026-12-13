import { NextResponse } from "next/server";
import { ADMIN_COOKIE, SESSION_DAYS, checkEmail, checkPassword, sessionValue } from "@/lib/server/admin";
import { ensureSchema } from "@/lib/server/db";
import { configured } from "@/lib/server/env";
import { one, readBody, sameOrigin } from "@/lib/server/http";
import { clientIpHash, rateLimit } from "@/lib/server/security";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const back = (req: Request, error: string) => NextResponse.redirect(new URL(`/admin/login?error=${error}`, req.url), 303);

/** Inicio de sesión del panel. Formulario HTML (funciona sin JavaScript). 5 intentos cada 15 minutos por IP. */
export async function POST(req: Request) {
  if (!sameOrigin(req)) return back(req, "origen");
  if (!configured().admin || !configured().database) return back(req, "config");
  const { body } = await readBody(req);
  await ensureSchema();
  if (!(await rateLimit(`admin-login:${clientIpHash(req)}`, 5, 15))) return back(req, "intentos");
  const okEmail = checkEmail(one(body, "email").slice(0, 254));
  const okPass = await checkPassword(one(body, "password").slice(0, 200));
  if (!okEmail || !okPass) return back(req, "datos");
  const res = NextResponse.redirect(new URL("/admin", req.url), 303);
  res.cookies.set(ADMIN_COOKIE, sessionValue(), {
    httpOnly: true,
    // En Vercel siempre Secure. ADMIN_INSECURE_COOKIE=1 solo sirve para probar en http://localhost.
    secure: !!process.env.VERCEL || process.env.ADMIN_INSECURE_COOKIE !== "1",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 86_400,
  });
  return res;
}
