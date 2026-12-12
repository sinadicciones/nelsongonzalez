import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta({
  title: "Privacidad",
  description: "Qué datos guarda The Nelson Experiment, para qué, con qué proveedores y cómo darte de baja: suscripciones, solicitudes de entrevista y experimento A/B.",
  path: "/privacidad",
});

const STORED = [
  { what: "Suscripción", data: "Correo, nombre (opcional), intereses, texto exacto del consentimiento y su fecha, estado (pendiente, confirmada, de baja).", why: "Enviarte los tres correos del flujo que pediste." },
  { what: "Solicitud de entrevista", data: "Nombre, correo, empresa, cargo, disponibilidad, mensaje y si autorizaste un recordatorio.", why: "Responder tu solicitud y, solo si lo autorizaste, recordártela una vez." },
  { what: "Registro de envíos", data: "A qué dirección se envió qué correo del flujo, cuándo y su identificador en Resend. No se guarda el contenido.", why: "No repetir envíos y respetar la frecuencia máxima." },
  { what: "Eventos de entrega", data: "Rebotes y reclamos informados por Resend.", why: "Dejar de escribir a direcciones que no existen o que marcaron spam." },
  { what: "Control de abuso", data: "Una huella irreversible (hash) de la IP, sin la IP. Se elimina a los 2 días.", why: "Limitar intentos automatizados en los formularios." },
];

export default function Privacidad() {
  return (
    <>
      <PageHero crumbs={[{ name: "Privacidad", path: "/privacidad" }]} kicker="Aviso de privacidad · borrador" title="Tus datos no son parte del experimento." />
      <section className="pb-32">
        <div className="container-x max-w-3xl space-y-6 text-lg leading-relaxed text-paper/80">
          <p><strong className="text-paper">Sin formularios, sin datos.</strong> Si solo navegas, este sitio no usa cookies de analítica ni de publicidad. El experimento A/B guarda únicamente la variante asignada (A o B) en el almacenamiento local de tu navegador, igual que la preferencia de Marketing X-Ray.</p>
          <p><strong className="text-paper">Si usas un formulario</strong> (suscripción o solicitud de entrevista), se guarda solo lo siguiente:</p>
          <div className="not-prose space-y-px bg-paper/10 text-base">
            {STORED.map((s) => (
              <div key={s.what} className="bg-ink p-5">
                <p className="font-display text-lg text-paper">{s.what}</p>
                <p className="mt-2 text-paper/75">{s.data}</p>
                <p className="mt-2 font-mono text-xs text-mute">Para qué: {s.why}</p>
              </div>
            ))}
          </div>
          <p><strong className="text-paper">Proveedores.</strong> Los datos se almacenan en una base de datos Postgres de Neon, los correos se envían con Resend y el sitio se aloja en Vercel. No se venden ni se comparten con terceros para publicidad.</p>
          <p><strong className="text-paper">Doble opt-in y baja.</strong> No recibirás correos de marketing sin confirmar tu dirección. Cada correo trae un enlace de baja de un clic, que también cancela todos los envíos programados. El flujo completo son tres correos y se detiene solo si solicitas una entrevista.</p>
          <p><strong className="text-paper">Tus derechos.</strong> Puedes pedir acceso, corrección o eliminación de tus datos {site.contactEmail ? <>escribiendo a <a className="underline underline-offset-4" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></> : <>escribiendo por <a className="underline underline-offset-4" href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a></>}.</p>
          <p><strong className="text-paper">Demostraciones.</strong> El <Link href="/lab/automatizacion" className="underline underline-offset-4">simulador de flujos</Link> no envía nada ni guarda datos. Las demostraciones de inteligencia comercial usan ejemplos ficticios. No se muestran datos personales de ningún proyecto.</p>
          <p className="font-mono text-xs text-mute">Este texto es un borrador y debe revisarse legalmente (Ley 19.628 y su actualización) antes de considerarse definitivo. Los plazos de conservación de suscripciones y solicitudes están pendientes de definir.</p>
        </div>
      </section>
    </>
  );
}
