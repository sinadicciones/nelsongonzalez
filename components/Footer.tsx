import { ConsentLink } from "./Analytics";
import Link from "next/link";
import { site, primaryCta } from "@/content/site";
import { projects } from "@/content/projects";
import { Monogram } from "./Monogram";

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
        <nav aria-label="Proyectos" className="md:col-span-3">
          <p className="eyebrow mb-4">Proyectos</p>
          <ul className="space-y-2 text-sm">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link className="link-u text-paper/80 hover:text-paper" href={`/proyectos/${p.slug}`}>{p.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Sitio" className="md:col-span-2">
          <p className="eyebrow mb-4">Sitio</p>
          <ul className="space-y-2 text-sm">
            {[["/sobre-mi", "Sobre mí"], ["/trayectoria", "Trayectoria"], ["/skills", "Skills"], ["/liderazgo", "Liderazgo"], ["/lab/resultados", "Experimentos y dashboard"], ["/activos-growth", "Activos de growth"], ["/insights", "Insights"], ["/contacto", "Contacto"], ...(site.careerOpportunities.open ? [["/entrevista", site.careerOpportunities.label]] : []), ["/privacidad", "Privacidad"]].map(([h, l]) => (
              <li key={h}><Link className="link-u text-paper/80 hover:text-paper" href={h}>{l}</Link></li>
            ))}
            <li><ConsentLink className="link-u text-left text-paper/80 hover:text-paper" /></li>
          </ul>
        </nav>
        <div className="md:col-span-2">
          <p className="eyebrow mb-4">Estado</p>
          <p className="font-mono text-xs leading-relaxed text-mute">Nueva etapa · Consultoría independiente.<br /><Link className="underline underline-offset-4 hover:text-lime" href="/diagnostico-ia">Diagnóstico con IA →</Link><br /><Link className="underline underline-offset-4 hover:text-lime" href="/auditoria-visibilidad-ia">Visibilidad en IA →</Link><br /><Link className="underline underline-offset-4 hover:text-lime" href="/lab/resultados">Resultados en vivo →</Link></p>
        </div>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t hairline py-6 font-mono text-[10px] uppercase tracking-[0.18em] text-mute sm:flex-row">
        <span>© {new Date().getFullYear()} {site.person}</span>
        <span>Estrategia. Creatividad. Tecnología. Datos.</span>
      </div>
    </footer>
  );
}
