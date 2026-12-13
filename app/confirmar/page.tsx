import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/meta";

export const metadata = { ...pageMeta({ title: "Confirmar suscripción", description: "Confirma tu suscripción a The Nelson Experiment.", path: "/confirmar", noindex: true }), referrer: "same-origin" as const };

export default async function Confirmar({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const t = typeof sp.t === "string" ? sp.t : null;
  const estado = typeof sp.estado === "string" ? sp.estado : null;
  const enviado = sp.enviado === "1";

  const view = estado === "ok"
    ? { kicker: "Flujo 001 activado", title: "Confirmado. Ya eres parte del experimento.", body: "Te acabo de enviar la bienvenida. En 2 días llega el contenido que elegiste y en 5 días, un caso de estudio. Cada correo explica por qué te llegó." }
    : estado === "error"
      ? { kicker: "No se pudo confirmar", title: "Algo falló al confirmar.", body: "Vuelve a abrir el enlace del correo y pulsa el botón otra vez. Si se repite, escríbeme a contratame@nelsongonzalez.online." }
    : estado === "invalido"
      ? { kicker: "Enlace inválido", title: "Este enlace ya se usó o venció.", body: "Si quieres suscribirte, vuelve a enviar el formulario y te llegará un enlace nuevo." }
      : enviado
        ? { kicker: "Flujo 000 activado", title: "Revisa tu correo.", body: "Te envié un enlace para confirmar. Sin ese clic no recibirás nada más: así funciona un doble opt-in." }
        : { kicker: "Doble opt-in", title: "Un clic más.", body: "Confirma que quieres recibir los correos. Lo pido con un botón, no al abrir el enlace, para que ningún filtro automático confirme por ti." };

  return (
    <>
      <PageHero crumbs={[{ name: "Automatización", path: "/lab/automatizacion" }, { name: "Confirmar", path: "/confirmar" }]} kicker={view.kicker} title={view.title} intro={view.body} />
      <section className="pb-32">
        <div className="container-x">
          {t && !estado && (
            <form action="/api/subscribe/confirm" method="post">
              <input type="hidden" name="t" value={t} />
              <button type="submit" className="btn-primary" data-event="subscribe_confirm">Confirmar mi suscripción →</button>
            </form>
          )}
          {(estado || enviado) && <Link href="/lab/automatizacion" className="btn-ghost">Ver el flujo completo →</Link>}
        </div>
      </section>
    </>
  );
}
