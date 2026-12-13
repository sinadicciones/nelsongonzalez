"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { diagnosisPage, modalityLabel, visibleQuestions, MAX_TEXT, type DxAnswers, type DxReport } from "@/content/diagnosis";
import { projects } from "@/content/projects";
import { track } from "@/lib/track";
import { Assistant } from "@/components/assistant/Assistant";

const DX_CONSENT = "Autorizo a Nelson González Rodríguez a recibir este diagnóstico con mi nombre y correo para preparar una posible reunión. No es una suscripción.";

const WAIT = ["Leyendo tus respuestas…", "Buscando oportunidades para tu negocio…", "Relacionando con proyectos y capacidades…", "Preparando tus próximos pasos…"];

type Phase = "ask" | "loading" | "report" | "unavailable" | "error";

const ASK_BEFORE = [
  "¿Qué hace Nelson exactamente?",
  "¿Qué es un director de marketing externo?",
  "¿Qué es Avizora y para qué le sirve a una empresa?",
  "¿Qué proyectos ha construido con IA?",
];
const ASK_AFTER = [
  "¿Por dónde empezarías en mi caso?",
  "¿Qué proyecto de Nelson se parece más a mi caso?",
  "¿Cómo sería trabajar con Nelson en esto?",
];

/** Diagnóstico + asistente: primero analiza el negocio; el chat resuelve dudas del informe o sobre Nelson. */
export function DiagnosisTool() {
  const [dx, setDx] = useState<string | undefined>();
  return (
    <div className="space-y-16">
      <DiagnosisFlow onReport={setDx} />
      <section id="preguntar" className="scroll-mt-28">
        <p className="eyebrow">{dx ? "¿Dudas sobre tu diagnóstico?" : "¿Prefieres preguntar primero?"}</p>
        <p className="mt-3 max-w-2xl text-mute">{dx ? "Pregúntame sobre el informe, sobre los proyectos de Nelson o cómo trabajaría contigo." : "Pregúntame por la experiencia, los proyectos o los servicios de Nelson."}</p>
        <div className="mt-6">
          <Assistant
            key={dx ?? "base"}
            dxRef={dx}
            suggestions={dx ? ASK_AFTER : ASK_BEFORE}
            title={dx ? "Conozco tu diagnóstico" : "Pregunta lo que necesites saber"}
            intro="Respondo solo con lo que este sitio publica. Si un dato no está, te lo digo."
          />
        </div>
        <p className="mt-4 font-mono text-[11px] leading-relaxed text-mute">Respuestas generadas por IA a partir del contenido del sitio. Pueden contener errores: confírmalo con Nelson.</p>
      </section>
    </div>
  );
}

function DiagnosisFlow({ onReport }: { onReport: (ref: string) => void }) {
  const reduce = useReducedMotion();
  const [answers, setAnswers] = useState<DxAnswers>({});
  const [i, setI] = useState(0);
  const [phase, setPhase] = useState<Phase>("ask");
  const [report, setReport] = useState<DxReport | null>(null);
  const [ref, setRef] = useState("");
  const [wait, setWait] = useState(0);
  const started = useRef(false);
  const top = useRef<HTMLDivElement>(null);

  const qs = visibleQuestions(answers);
  const q = qs[Math.min(i, qs.length - 1)];
  const v = answers[q.id];
  const filled = Array.isArray(v) ? v.length > 0 : !!(v && String(v).trim());
  const canNext = filled || !!q.optional;

  useEffect(() => {
    if (phase !== "loading") return;
    const t = setInterval(() => setWait((w) => Math.min(w + 1, WAIT.length - 1)), 6000);
    return () => clearInterval(t);
  }, [phase]);

  const set = (val: string | string[]) => {
    if (!started.current) { started.current = true; track("business_diagnosis_started"); }
    setAnswers((a) => ({ ...a, [q.id]: val }));
  };

  async function generate() {
    setPhase("loading");
    setWait(0);
    top.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    try {
      const res = await fetch("/api/diagnosis", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ answers }) });
      if (res.status === 503) return setPhase("unavailable");
      if (!res.ok) return setPhase("error");
      const data = (await res.json()) as { ref: string; report: DxReport };
      setReport(data.report);
      setRef(data.ref);
      onReport(data.ref);
      setPhase("report");
      track("business_diagnosis_completed", { status: data.report.modality });
    } catch {
      setPhase("error");
    }
  }

  const next = () => (i < qs.length - 1 ? setI(i + 1) : generate());
  const looking = typeof answers.looking === "string" ? answers.looking : "orientacion";
  const bookHref = (m: string) => `/agendar-reunion?modalidad=${m}`;

  if (phase === "report" && report) return <div ref={top} className="scroll-mt-28"><Report r={report} refId={ref} bookHref={bookHref(report.modality)} /></div>;

  if (phase !== "ask") {
    return (
      <div ref={top} className="scroll-mt-28 border hairline bg-coal p-8 md:p-12" aria-live="polite">
        {phase === "loading" && (
          <>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Analizando</p>
            <p className="mt-4 font-display text-3xl">{WAIT[wait]}</p>
            <div className="mt-8 h-px w-full overflow-hidden bg-paper/10"><div className={`h-px w-1/3 bg-lime ${reduce ? "" : "animate-[dxbar_1.6s_ease-in-out_infinite]"}`} /></div>
            <p className="mt-4 text-sm text-mute">Puede tardar hasta un minuto.</p>
          </>
        )}
        {(phase === "unavailable" || phase === "error") && (
          <>
            <p className="font-display text-3xl">{phase === "unavailable" ? "El diagnóstico con IA no está disponible en este momento." : "No pude completar el diagnóstico."}</p>
            <p className="mt-4 max-w-xl text-mute">Agenda una reunión y lo vemos juntos con lo que me contaste.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={bookHref(looking)} className="btn-primary" data-event="meeting_started" data-event-id="diagnosis-fallback">Agenda una reunión con Nelson <span aria-hidden>→</span></Link>
              {phase === "error" && <button type="button" onClick={generate} className="btn-ghost">Intentar de nuevo</button>}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div ref={top} className="scroll-mt-28 border hairline bg-coal p-6 md:p-12">
      <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-mute">
        <span>Pregunta {i + 1} de {qs.length}</span>
        <span className="text-lime">{Math.round((i / qs.length) * 100)}%</span>
      </div>
      <div className="mt-3 h-px bg-paper/10"><div className="h-px bg-lime transition-all duration-500" style={{ width: `${(i / qs.length) * 100}%` }} /></div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={q.id} initial={reduce ? false : { opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={reduce ? undefined : { opacity: 0, x: -16 }} transition={{ duration: 0.25 }} className="mt-10">
          <label htmlFor={`dx-${q.id}`} className="block font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight">{q.q}</label>
          {(q.hint || q.optional) && <p className="mt-2 text-sm text-mute">{q.hint ?? "Opcional."}</p>}
          <div className="mt-8">
            {q.kind === "text" && (
              <textarea
                id={`dx-${q.id}`}
                className="field min-h-28"
                maxLength={MAX_TEXT}
                placeholder={q.placeholder}
                value={(v as string) ?? ""}
                onChange={(e) => set(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && canNext) next(); }}
                autoFocus
              />
            )}
            {q.kind !== "text" && (
              <div className="flex flex-wrap gap-2" role="group" aria-labelledby={`dx-${q.id}`} id={`dx-${q.id}`}>
                {q.options!.map((o) => {
                  const on = q.kind === "multi" ? ((v as string[]) ?? []).includes(o.id) : v === o.id;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        if (q.kind === "multi") {
                          const cur = (v as string[]) ?? [];
                          set(on ? cur.filter((x) => x !== o.id) : [...cur, o.id]);
                        } else {
                          set(o.id);
                          if (i < qs.length - 1) setTimeout(() => setI((n) => n + 1), reduce ? 0 : 180);
                        }
                      }}
                      className={`border px-4 py-2.5 text-left text-sm transition-colors ${on ? "border-lime bg-lime text-ink" : "hairline text-paper/80 hover:border-paper/50 hover:text-paper"}`}
                    >
                      {o.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-10 flex items-center justify-between gap-4">
        <button type="button" onClick={() => setI(Math.max(0, i - 1))} disabled={i === 0} className="py-3 pr-4 font-mono text-xs text-mute hover:text-paper disabled:opacity-0">← Atrás</button>
        <button type="button" onClick={next} disabled={!canNext} className="btn-primary disabled:cursor-not-allowed disabled:opacity-40">
          {i < qs.length - 1 ? (filled || !q.optional ? "Siguiente" : "Omitir") : "Ver mi diagnóstico"} <span aria-hidden>→</span>
        </button>
      </div>
      <p className="mt-8 font-mono text-[10px] text-mute">No necesitas dejar tus datos para ver el diagnóstico.</p>
    </div>
  );
}

function Report({ r, refId, bookHref }: { r: DxReport; refId: string; bookHref: string }) {
  const cases = r.cases.map((s) => projects.find((p) => p.slug === s)).filter((p) => !!p);
  return (
    <div className="space-y-px">
      <div className="bg-coal p-7 md:p-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Diagnóstico preliminar</p>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-paper/85">{r.context}</p>
        <p className="mt-8 eyebrow">Principal desafío</p>
        <p className="mt-3 max-w-3xl font-display text-3xl leading-tight">{r.challenge}</p>
      </div>

      <div className="grid gap-px bg-paper/10 md:grid-cols-3">
        {r.opportunities.map((o, n) => (
          <div key={o.title} className="bg-ink p-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Oportunidad 0{n + 1}</p>
            <p className="mt-3 font-display text-2xl leading-tight">{o.title}</p>
            <p className="mt-3 text-sm leading-relaxed text-mute">{o.why}</p>
            <ul className="mt-5 space-y-2 text-sm text-paper/80">{o.actions.map((a) => <li key={a} className="flex gap-2"><span className="text-lime" aria-hidden>→</span>{a}</li>)}</ul>
          </div>
        ))}
      </div>

      <div className="grid gap-px bg-paper/10 md:grid-cols-2">
        <div className="bg-ink p-7">
          <p className="eyebrow">Soluciones posibles</p>
          <ul className="mt-4 space-y-2 text-paper/80">{r.solutions.map((s) => <li key={s}>— {s}</li>)}</ul>
          {r.platforms && <p className="mt-6 text-sm leading-relaxed text-mute"><Link href="/ecosistema-de-datos" className="text-lime hover:underline">Ecosistema de datos</Link>: {r.platforms}</p>}
        </div>
        <div className="bg-ink p-7">
          <p className="eyebrow">Cómo puede ayudar Nelson</p>
          <ul className="mt-4 flex flex-wrap gap-2">{r.skills.map((s) => <li key={s} className="border hairline px-2.5 py-1 font-mono text-[11px] text-paper/75">{s}</li>)}</ul>
          {cases.length > 0 && (
            <>
              <p className="mt-6 eyebrow">Proyectos relacionados</p>
              <ul className="mt-3 flex flex-wrap gap-3 font-mono text-xs">{cases.map((p) => <li key={p!.slug}><Link href={`/proyectos/${p!.slug}`} className="text-lime underline-offset-4 hover:underline">{p!.name} →</Link></li>)}</ul>
            </>
          )}
        </div>
      </div>

      <div className="grid gap-px bg-paper/10 md:grid-cols-2">
        <div className="bg-ink p-7">
          <p className="eyebrow">Forma de trabajo sugerida</p>
          <p className="mt-3 font-display text-2xl">{modalityLabel[r.modality]}</p>
          <p className="mt-2 text-sm text-mute">{r.modalityWhy}</p>
        </div>
        <div className="bg-ink p-7">
          <p className="eyebrow">Próximos pasos</p>
          <ol className="mt-4 space-y-2 text-paper/80">{r.nextSteps.map((s, n) => <li key={s}><span className="font-mono text-xs text-lime">0{n + 1}</span> {s}</li>)}</ol>
        </div>
      </div>

      <div className="bg-lime p-7 text-ink md:p-12">
        <p className="max-w-3xl font-display text-[clamp(1.8rem,4vw,3.2rem)] leading-tight">{diagnosisPage.closing}</p>
        <Link href={bookHref} className="mt-8 inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-medium text-lime hover:bg-coal" data-event="meeting_started" data-event-id="diagnosis-report">Agenda una reunión con Nelson <span aria-hidden>→</span></Link>
      </div>

      <SendToNelson refId={refId} />
      <p className="pt-4 font-mono text-[10px] text-mute">{diagnosisPage.disclaimer}</p>
    </div>
  );
}

function SendToNelson({ refId }: { refId: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const fd = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/diagnosis/send", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(Object.fromEntries(fd)) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && data.ok) setState("sent");
      else { setState("error"); setMsg(data.message ?? "No se pudo enviar."); }
    } catch {
      setState("error");
      setMsg("No se pudo enviar.");
    }
  }
  if (state === "sent") return <div className="bg-coal p-7 md:p-10"><p className="font-display text-2xl">Listo. Nelson lo recibió.</p><p className="mt-2 text-mute">Cuando agendes, llegará con tu caso leído.</p></div>;
  return (
    <form onSubmit={submit} className="bg-coal p-7 md:p-10">
      <p className="font-display text-2xl">¿Quieres que Nelson lo lea antes de la reunión?</p>
      <p className="mt-2 text-sm text-mute">Opcional. Se lo envío con tus datos de contacto.</p>
      <input type="hidden" name="ref" value={refId} />
      <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <label className="block"><span className="field-label">Nombre *</span><input className="field" name="name" required maxLength={80} autoComplete="name" /></label>
        <label className="block"><span className="field-label">Correo *</span><input className="field" type="email" name="email" required maxLength={254} autoComplete="email" /></label>
        <label className="block"><span className="field-label">Empresa</span><input className="field" name="company" maxLength={120} autoComplete="organization" /></label>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm text-mute"><input type="checkbox" name="consent" value="true" required className="mt-1 accent-[#C1FF38]" />{DX_CONSENT}</label>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="btn-ghost">{state === "sending" ? "Enviando…" : "Enviar a Nelson"}</button>
        {state === "error" && <p className="text-sm text-red-300" role="alert">{msg}</p>}
      </div>
    </form>
  );
}
