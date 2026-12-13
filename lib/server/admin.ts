import "server-only";
import { createHmac, scrypt as scryptCb, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { configured, env } from "./env";

const scrypt = promisify(scryptCb) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>;

export const ADMIN_COOKIE = "ne_admin";
export const SESSION_DAYS = 7;

/** Compara la contraseña con ADMIN_PASSWORD_HASH (formato «scrypt$sal$hash», ambos en base64url). */
export async function checkPassword(password: string) {
  const [alg, salt, hash] = env.adminPasswordHash.split("$");
  if (alg !== "scrypt" || !salt || !hash) return false;
  const want = Buffer.from(hash, "base64url");
  const got = await scrypt(password.normalize("NFKC"), Buffer.from(salt, "base64url"), want.length || 32);
  return want.length > 0 && got.length === want.length && timingSafeEqual(got, want);
}

export function checkEmail(email: string) {
  const a = Buffer.from(email.trim().toLowerCase());
  const b = Buffer.from(env.adminEmail);
  return a.length === b.length && timingSafeEqual(a, b);
}

const sign = (payload: string) => createHmac("sha256", env.adminSecret).update(payload).digest("base64url");

/** Cookie de sesión: «expira.firma». Sin datos personales dentro. */
export function sessionValue(now = Date.now()) {
  const exp = String(now + SESSION_DAYS * 86_400_000);
  return `${exp}.${sign(`admin:${exp}`)}`;
}

function validSession(v: string | undefined) {
  if (!v || !configured().admin) return false;
  const [exp, sig] = v.split(".");
  if (!exp || !sig || !(Number(exp) > Date.now())) return false;
  const a = Buffer.from(sig), b = Buffer.from(sign(`admin:${exp}`));
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Para páginas del panel: sin sesión, al login. */
export async function requireAdmin() {
  const jar = await cookies();
  if (!validSession(jar.get(ADMIN_COOKIE)?.value)) redirect("/admin/login");
}

export async function isAdmin() {
  const jar = await cookies();
  return validSession(jar.get(ADMIN_COOKIE)?.value);
}

/** Para las API del panel. */
export function adminRequest(req: Request) {
  const raw = req.headers.get("cookie") ?? "";
  const v = raw.split(/;\s*/).find((c) => c.startsWith(`${ADMIN_COOKIE}=`))?.slice(ADMIN_COOKIE.length + 1);
  return validSession(v ? decodeURIComponent(v) : undefined);
}
