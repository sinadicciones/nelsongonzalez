import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { ConsentLink } from "@/components/Analytics";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";
import { STORED } from "@/content/privacy";

export const metadata = pageMeta({
  title: "Privacidad",
  description: "Qué datos guarda The Nelson Experiment, para qué, con qué proveedores y cómo darte de baja: suscripciones, solicitudes de entrevista y experimento A/B.",
  path: "/privacidad",
});



export default function Privacidad() {
  return (
    <>
      <PageHero crumbs={[{ name: "Privacidad", path: "/privacidad" }]} kicker="Aviso de privacidad · borrador" title="Tus datos no son parte del experimento." />
      <section className="pb-32">
        <div className="container-x max-w-3xl space-y-6 text-lg leading-relaxed text-paper/80">
          <p><strong className="text-paper">Medición, solo si aceptas.</strong> Al entrar te pregunto si puedo medir tu visita. Si dices que no, o si tu navegador envía Global Privacy Control, no se registra nada. Si dices que sí, se guardan eventos anónimos: qué páginas viste, en qué hiciste clic y qué variante del experimento A/B te tocó, asociados a un identificador aleatorio que dura lo que tu pestaña. No se guarda tu IP, tu navegador ni tu ubicación. Con esos eventos se publican <Link href="/lab/resultados" className="underline underline-offset-4">resultados agregados</Link>. Puedes cambiar tu decisión cuando quieras en «Preferencias de medición», al pie de cada página.</p>
          <p><strong className="text-paper">Google Tag Manager y Google Analytics.</strong> Las herramientas de Google se cargan solo después de que aceptas la medición, con las señales de publicidad desactivadas (Consent Mode v2). Si luego revocas tu decisión, dejan de medir desde ese momento.</p>
          <p><strong className="text-paper">En tu navegador.</strong> La variante A/B asignada, tu decisión sobre la medición y la preferencia de Marketing X-Ray se guardan en el almacenamiento local de tu navegador, no en un servidor.</p>
          <p><strong className="text-paper">Qué se guarda en el servidor</strong> (medición aceptada, suscripción o solicitud de entrevista):</p>
          <div className="not-prose space-y-px bg-paper/10 text-base">
            {STORED.map((s) => (
              <div key={s.what} className="bg-ink p-5">
                <p className="font-display text-lg text-paper">{s.what}</p>
                <p className="mt-2 text-paper/75">{s.data}</p>
                <p className="mt-2 font-mono text-xs text-mute">Para qué: {s.why}</p>
                {s.keep && <p className="mt-1 font-mono text-xs text-mute">Se conserva: {s.keep}</p>}
              </div>
            ))}
          </div>
          <p><strong className="text-paper">Proveedores.</strong> Los datos se almacenan en una base de datos Postgres de Neon, los correos se envían con Resend y el sitio se aloja en Vercel. Si usas el <Link href="/diagnostico-ia" className="underline underline-offset-4">diagnóstico con IA</Link>, tus respuestas y tus preguntas se envían a Google (Gemini) solo para generar la respuesta; no escribas datos personales en ella. La <Link href="/auditoria-visibilidad-ia" className="underline underline-offset-4">auditoría de visibilidad en IA</Link> lee páginas públicas del sitio que indicas y envía a OpenAI (ChatGPT) y a Google (Gemini) preguntas con tus palabras clave y tu ciudad, sin tu nombre ni tu correo; el informe lo prepara Gemini. Si alguno de esos servicios no está disponible, se usa Anthropic (Claude) como respaldo. Si agendas una reunión en <Link href="/agendar-reunion" className="underline underline-offset-4">/agendar-reunion</Link>, el calendario de Cal.com se carga solo cuando lo pides y los datos que ingreses ahí (nombre, correo, notas) los trata Cal.com para gestionar la reserva, sus confirmaciones y recordatorios. No se venden ni se comparten con terceros para publicidad.</p>
          <p><strong className="text-paper">Cuánto tiempo se guardan.</strong> Las solicitudes de reunión y de entrevista, los diagnósticos, las auditorías de visibilidad en IA y el registro de envíos se eliminan automáticamente a los 12 meses. Una suscripción se conserva mientras esté activa y se elimina 12 meses después de darte de baja. Los eventos de medición son anónimos.</p>
          <p><strong className="text-paper">Doble opt-in y baja.</strong> No recibirás correos de marketing sin confirmar tu dirección. Cada correo trae un enlace de baja de un clic, que también cancela todos los envíos programados. El flujo completo son tres correos y se detiene solo si solicitas una entrevista.</p>
          <p><strong className="text-paper">Tus derechos.</strong> Puedes pedir acceso, corrección o eliminación de tus datos {site.contactEmail ? <>escribiendo a <a className="underline underline-offset-4" href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a></> : <>escribiendo por <a className="underline underline-offset-4" href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a></>}.</p>
          <p><strong className="text-paper">Demostraciones.</strong> El <Link href="/lab/automatizacion" className="underline underline-offset-4">simulador de flujos</Link> no envía nada ni guarda datos. Las demostraciones de inteligencia comercial usan ejemplos ficticios. No se muestran datos personales de ningún proyecto.</p>
          <ConsentLink className="btn-ghost" />
          <p className="font-mono text-xs text-mute">Este texto es un borrador y debe revisarse legalmente (Ley 19.628 y su actualización) antes de considerarse definitivo.</p>
        </div>
      </section>
    </>
  );
}
