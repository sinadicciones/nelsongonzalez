import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/server/admin";
import { configured } from "@/lib/server/env";

export const dynamic = "force-dynamic";

const ERRORS: Record<string, string> = {
  datos: "Correo o contraseña incorrectos.",
  intentos: "Demasiados intentos. Espera 15 minutos.",
  origen: "Solicitud no permitida. Recarga la página.",
  config: "El panel no está configurado en el servidor.",
};

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isAdmin()) redirect("/admin");
  const { error } = await searchParams;
  const ready = configured().admin;
  return (
    <section className="container-x max-w-md">
      <p className="eyebrow text-lime">Panel privado</p>
      <h1 className="mt-3 font-display text-4xl">Entrar</h1>
      {!ready && <p className="mt-6 border border-lime/40 p-4 text-sm text-paper/80">Faltan ADMIN_EMAIL, ADMIN_PASSWORD_HASH o ADMIN_SESSION_SECRET (mínimo 32 caracteres) en las variables de entorno.</p>}
      {error && ERRORS[error] && <p role="alert" className="mt-6 border border-red-400/50 p-4 text-sm text-red-200">{ERRORS[error]}</p>}
      <form action="/api/admin/login" method="post" className="mt-8 space-y-5">
        <label className="block">
          <span className="field-label">Correo</span>
          <input className="field" type="email" name="email" autoComplete="username" required />
        </label>
        <label className="block">
          <span className="field-label">Contraseña</span>
          <input className="field" type="password" name="password" autoComplete="current-password" required />
        </label>
        <button className="btn-primary w-full justify-center" disabled={!ready}>Entrar</button>
      </form>
    </section>
  );
}
