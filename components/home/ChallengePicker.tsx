"use client";
import Link from "next/link";
import { useState } from "react";
import { challenges, type Challenge } from "@/content/home";
import { getService } from "@/content/services";
import { getProject } from "@/content/projects";
import { track } from "@/lib/track";

/**
 * «¿Qué necesitas resolver?»: el visitante elige su problema y ve cómo se abordaría,
 * con qué forma de trabajo, qué recursos y qué proyecto propio lo respalda.
 * Escritorio: lista + panel lateral (todos los paneles en el HTML, indexables).
 * Móvil: acordeón, la respuesta se abre bajo el desafío elegido.
 */
export function ChallengePicker() {
  const [sel, setSel] = useState(challenges[0].id);

  const pick = (id: string) => {
    setSel(id);
    track("challenge_select", { id });
  };

  return (
    <div className="grid gap-px bg-paper/10 lg:grid-cols-12">
      <ul className="bg-ink p-3 md:p-4 lg:col-span-5" aria-label="Desafíos de tu empresa">
        {challenges.map((c, n) => {
          const on = c.id === sel;
          return (
            <li key={c.id}>
              <button
                type="button"
                aria-pressed={on}
                aria-controls={`desafio-${c.id}`}
                onClick={() => pick(c.id)}
                className={`group flex w-full items-baseline gap-4 border-l-2 px-4 py-4 text-left transition-colors md:py-5 ${on ? "border-lime bg-coal text-paper" : "border-transparent text-paper/65 hover:bg-coal/60 hover:text-paper"}`}
              >
                <span className={`font-mono text-[11px] ${on ? "text-lime" : "text-mute"}`}>0{n + 1}</span>
                <span className="font-display text-lg leading-snug md:text-xl">{c.label}</span>
                <span aria-hidden className={`ml-auto font-mono text-lime transition-transform lg:hidden ${on ? "rotate-45" : ""}`}>+</span>
              </button>
              {on && (
                <div className="border-l-2 border-lime bg-coal/40 lg:hidden">
                  <Body c={c} />
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <div className="hidden bg-ink lg:col-span-7 lg:block" aria-live="polite">
        {challenges.map((c) => (
          <section key={c.id} id={`desafio-${c.id}`} aria-label={c.label} hidden={c.id !== sel} className="h-full">
            <Body c={c} heading />
          </section>
        ))}
      </div>
    </div>
  );
}

function Body({ c, heading }: { c: Challenge; heading?: boolean }) {
  const service = getService(c.service);
  const project = getProject(c.proof.project);
  return (
    <div className={`flex h-full flex-col ${heading ? "p-10" : "px-4 pb-6 pt-2"}`}>
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Cómo lo abordaría</p>
      {heading && <h3 className="mt-3 font-display text-3xl leading-tight">{c.label}</h3>}
      <p className="mt-4 max-w-xl leading-relaxed text-paper/75">{c.approach}</p>

      <dl className="mt-8 grid gap-6 font-mono text-xs sm:grid-cols-2">
        <div>
          <dt className="uppercase tracking-[0.14em] text-mute">Forma de trabajo</dt>
          <dd className="mt-2 text-sm text-paper/90">
            {service ? <Link href={`/servicios/${service.slug}`} className="underline decoration-paper/30 underline-offset-4 hover:text-lime">{service.name}</Link> : null}
          </dd>
        </div>
        <div>
          <dt className="uppercase tracking-[0.14em] text-mute">Con qué</dt>
          <dd className="mt-2">
            <ul className="space-y-1 text-sm text-paper/90">{c.resources.map((r) => <li key={r}>{r}</li>)}</ul>
          </dd>
        </div>
        {project && (
          <div className="sm:col-span-2">
            <dt className="uppercase tracking-[0.14em] text-mute">Lo he hecho en un proyecto propio</dt>
            <dd className="mt-2 text-sm leading-relaxed text-paper/80">
              <Link href={`/proyectos/${project.slug}`} className="text-paper underline decoration-paper/30 underline-offset-4 hover:text-lime">{project.name}</Link> · {c.proof.why}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-auto flex flex-wrap items-center gap-4 pt-10">
        <Link href={`/agendar-reunion?modalidad=${c.modality}`} className="btn-primary" data-event="meeting_started" data-event-id={`desafio-${c.id}`}>
          Conversemos sobre esto <span aria-hidden>→</span>
        </Link>
        <span className="font-mono text-[11px] text-mute">Primera reunión · 30 minutos</span>
      </div>
    </div>
  );
}
