import { ConsentLink } from "./Analytics";
import Link from "next/link";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { Monogram } from "./Monogram";

export function Footer() {
  return (
    <footer className="border-t hairline">
      <div className="container-x grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Monogram className="h-8 w-auto text-paper" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-mute">{site.tagline}</p>
          <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-mute">
            {site.name} · {site.person}
          </p>
          <a href={site.linkedin} target="_blank" rel="noopener me" className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-paper/80 hover:text-lime" data-event="linkedin_click">LinkedIn ↗</a>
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
            {[["/sobre-mi", "Sobre mí"], ["/trayectoria", "Trayectoria"], ["/skills", "Skills"], ["/liderazgo", "Liderazgo"], ["/contacto", "Contacto"], ["/privacidad", "Privacidad"]].map(([h, l]) => (
              <li key={h}><Link className="link-u text-paper/80 hover:text-paper" href={h}>{l}</Link></li>
            ))}
            <li><ConsentLink className="link-u text-left text-paper/80 hover:text-paper" /></li>
          </ul>
        </nav>
        <div className="md:col-span-2">
          <p className="eyebrow mb-4">Estado</p>
          <p className="font-mono text-xs leading-relaxed text-mute">Fase 5 · Asistente con IA (en prueba).<br /><Link className="underline underline-offset-4 hover:text-lime" href="/lab/asistente">Pregúntale al sitio →</Link><br /><Link className="underline underline-offset-4 hover:text-lime" href="/lab/resultados">Resultados en vivo →</Link></p>
        </div>
      </div>
      <div className="container-x flex flex-col justify-between gap-2 border-t hairline py-6 font-mono text-[10px] uppercase tracking-[0.18em] text-mute sm:flex-row">
        <span>© {new Date().getFullYear()} {site.person}</span>
        <span>No quiero que leas lo que sé hacer. Quiero que lo experimentes.</span>
      </div>
    </footer>
  );
}
