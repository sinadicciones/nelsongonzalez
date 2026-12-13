import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";

export const metadata = { ...pageMeta({ title: "Darme de baja", description: "Deja de recibir correos de The Nelson Experiment.", path: "/baja", noindex: true }), referrer: "same-origin" as const };

export default async function Baja({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const t = typeof sp.t === "string" ? sp.t : null;
  const b = typeof sp.b === "string" ? sp.b : null;
  const estado = typeof sp.estado === "string" ? sp.estado : null;

  const view = estado === "ok"
    ? { kicker: "Baja procesada", title: "Listo. No recibirás más correos.", body: "También cancelé los envíos que estaban programados. Si algún día quieres volver, el formulario sigue en el laboratorio." }
    : estado === "recordatorio"
      ? { kicker: "Recordatorio cancelado", title: "No te enviaré el recordatorio.", body: "Tu solicitud sigue guardada por si quieres completarla." }
      : estado === "invalido"
        ? { kicker: "Enlace inválido", title: "No encontré esta suscripción.", body: "Puede que ya estuviera dada de baja." }
        : b
          ? { kicker: "Recordatorio", title: "¿Cancelar el recordatorio?", body: "No recibirás el correo para continuar tu solicitud de entrevista." }
          : { kicker: "Baja", title: "¿Dejar de recibir correos?", body: "Un clic y se cancelan todos los envíos pendientes. Sin preguntas." };

  return (
    <>
      <PageHero crumbs={[{ name: "Baja", path: "/baja" }]} kicker={view.kicker} title={view.title} intro={view.body} />
      <section className="pb-32">
        <div className="container-x">
          {(t || b) && !estado && (
            <form action="/api/unsubscribe" method="post">
              {t && <input type="hidden" name="t" value={t} />}
              {b && <input type="hidden" name="b" value={b} />}
              <button type="submit" className="btn-primary" data-event="unsubscribe">{b ? "Cancelar el recordatorio" : "Darme de baja"}</button>
            </form>
          )}
          {estado && <Link href="/" className="btn-ghost">Volver al inicio →</Link>}
        </div>
      </section>
    </>
  );
}
