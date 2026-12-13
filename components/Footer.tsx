import { ConsentLink } from "./Analytics";
import Link from "next/link";
import { site, primaryCta } from "@/content/site";
import { projects } from "@/content/projects";
import { Monogram } from "./Monogram";

const groups: { title: string; links: [string, string][] }[] = [
  { title: "Trabaja conmigo", links: [["/servicios", "Servicios"], [primaryCta.href, "Agendar una reunión"], ["/diagnostico-ia", "Diagnóstico con IA"], ["/auditoria-visibilidad-ia", "Visibilidad en IA"], ["/contacto", "Contacto"]] },
  { title: "Proyectos", links: projects.map((p) => [`/proyectos/${p.slug}`, p.name]) },
  { title: "Sobre mí", links: [["/sobre-mi", "Quién soy"], ["/trayectoria", "Trayectoria"], ["/skills", "Skills"], ["/liderazgo", "Liderazgo"]] },
  { title: "Laboratorio", links: [["/lab", "Laboratorio"], ["/lab/resultados", "Resultados en vivo"], ["/lab/automatizacion", "Automatización"], ["/activos-growth", "Activos de growth"], ["/insights", "Insights"]] },
];

export function Footer() {
  return (
    <footer className="border-t hairline pb-16 sm:pb-0">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Monogram className="h-8 w-auto text-paper" />
          <p className="mt-6 max-w-sm font-display text-2xl leading-tight text-paper">{site.tagline}</p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-mute">{site.role}.</p>
          <Link href={primaryCta.href} className="btn-primary mt-6 !px-4 !py-2.5 text-sm" data-event="meeting_started" data-event-id="footer">{primaryCta.long} →</Link>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            {site.name} · {site.person}
          </p>
          <a href={site.linkedin} target="_blank" rel="noopener me" className="mt-2 inline-block py-2 font-mono text-[11px] uppercase tracking-[0.18em] text-paper/80 hover:text-lime" data-event="linkedin_click">LinkedIn ↗</a>
        </div>
        <div className="grid grid-cols-2 gap-10 md:col-span-7 lg:grid-cols-4">
          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <p className="eyebrow mb-4">{g.title}</p>
              <ul className="space-y-2 text-sm">
                {g.links.map(([h, l]) => (
                  <li key={h}><Link className="link-u text-paper/80 hover:text-paper" href={h}>{l}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t hairline py-6 font-mono text-[10px] uppercase tracking-[0.18em] text-mute sm:flex-row">
        <span>© {new Date().getFullYear()} {site.person} · Estrategia. Creatividad. Tecnología. Datos.</span>
        <span className="flex flex-wrap gap-x-5 gap-y-2">
          <Link className="hover:text-paper" href="/privacidad">Privacidad</Link>
          <ConsentLink className="text-left uppercase hover:text-paper" />
          {site.careerOpportunities.open && <Link className="hover:text-paper" href="/entrevista">{site.careerOpportunities.label}</Link>}
        </span>
      </div>
    </footer>
  );
}
