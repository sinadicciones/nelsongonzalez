import { PageHero } from "@/components/PageHero";
import { XRay } from "@/components/XRay";
import { BookingForm } from "@/components/automation/BookingForm";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/meta";

export const metadata = { ...pageMeta({ title: "Oportunidades profesionales: solicitar una entrevista", description: "¿Buscas incorporar a Nelson González Rodríguez a tu equipo? Solicita una entrevista de 30 minutos para roles de dirección de marketing digital, growth e innovación.", path: "/entrevista" }), referrer: "same-origin" as const };

export default async function Entrevista({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const s = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : null);
  const token = s("b");
  return (
    <>
      <PageHero crumbs={[{ name: "Contacto", path: "/contacto" }, { name: "Oportunidades profesionales", path: "/entrevista" }]} kicker="Oportunidades profesionales" title="¿Quieres sumarme a tu equipo?" intro="Mi foco hoy es la consultoría y la dirección externa de marketing, pero evalúo incorporarme de forma permanente si el desafío lo justifica. Dos pasos. Si te interrumpen en el camino y lo autorizas, te recordaré una sola vez. Sí: es una automatización de carrito abandonado." />
      <section className="pb-32">
        <div className="container-x max-w-3xl">
          <XRay entry={{ id: "BOOK-001", name: "Solicitud de entrevista", objective: "Convertir interés en una conversación con el contexto necesario.", strategy: "Formulario en dos pasos: el primero compromete, el segundo da contexto. Recuperación con permiso.", tech: ["Route Handlers", "Neon Postgres", "Resend", "Vercel Cron"], skills: ["CRO", "Marketing automation", "Recuperación de carrito"], hypothesis: "Dividir el formulario reduce el abandono y permite recuperar a quien no termina.", kpi: "Solicitudes completadas / iniciadas", events: ["interview_started", "interview_completed", "interview_resume"], funnel: "Conversión", status: "Parcial" }}>
            <div className="bg-ink p-6 md:p-10">
              <BookingForm token={token} done={s("estado") === "ok"} error={s("error")} bookingUrl={site.bookingUrl} />
            </div>
          </XRay>
        </div>
      </section>
    </>
  );
}
