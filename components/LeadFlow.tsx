"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  audiences, budgetLabel, budgetOpen, budgets, industries, labelOf, LEAD_CONSENT, modalities, teams, timelines, workModes, isModality, type ModalityId,
} from "@/content/leadForm";
import { serviceByModality, BUDGET_LABEL } from "@/content/services";
import { ACTIVE_EXPERIMENT, EXPERIMENTS } from "@/content/measurement";
import { track } from "@/lib/track";
import { CalEmbed } from "./CalEmbed";

type Data = Record<string, string>;
const STEPS = ["Cómo trabajamos", "Tu empresa", "Tu desafío", "Agenda"];
const EXP_KEY = EXPERIMENTS.find((e) => e.id === ACTIVE_EXPERIMENT)!.storageKey;

/**
 * Antes del calendario: qué necesita, su empresa y presupuesto estimado.
 * Al enviar se guarda el prospecto, Nelson recibe el briefing y el calendario
 * se abre con nombre, correo y un resumen ya cargados.
 */
export function LeadFlow({ calLink, bookingUrl, careerOpen }: { calLink: string; bookingUrl: string; careerOpen: boolean }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<Data>({});
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [ref, setRef] = useState<string>("");
  const [resumed, setResumed] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const modality = data.modality as ModalityId | undefined;
  const m = modalities.find((x) => x.id === modality);

  // Llegada desde el recordatorio (?ref=…): el contexto ya está guardado, se abre directo el calendario.
  // Llegada desde /servicios: ?modalidad=… preselecciona la modalidad y abre el paso «Tu empresa».
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const back = sp.get("ref");
    if (back && /^[\w-]{6,40}$/.test(back)) {
      setRef(back);
      setResumed(true);
      setStep(3);
      track("lead_resumed");
      return;
    }
    const q = sp.get("modalidad");
    if (!isModality(q)) return;
    setData((d) => (d.modality ? d : { ...d, modality: q }));
    setStep((s) => (s === 0 ? 1 : s));
    track("lead_started", { id: q });
  }, []);

  useEffect(() => {
    if (step > 0) top.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }, [step, reduce]);

  const collect = (form: HTMLFormElement) => {
    const fd = new FormData(form);
    const next: Data = { ...data };
    fd.forEach((v, k) => { if (typeof v === "string") next[k] = v; });
    if (!fd.has("consent") && form.querySelector('[name="consent"]')) next.consent = "";
    if (!fd.has("reminder") && form.querySelector('[name="reminder"]')) next.reminder = "";
    setData(next);
    return next;
  };

  const choose = (id: ModalityId) => {
    setData((d) => ({ ...d, modality: id, budget: d.modality === id ? d.budget ?? "" : "" }));
    track("lead_started", { id });
    setStep(1);
  };

  const toStep3 = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    collect(ev.currentTarget);
    track("lead_step", { id: "empresa" });
    setStep(2);
  };

  const submit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const all = collect(ev.currentTarget);
    setSending(true);
    setError(null);
    try {
      const variant = localStorage.getItem(EXP_KEY);
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...all, consent: all.consent === "on", reminder: all.reminder === "on", variant }) });
      const r = (await res.json().catch(() => ({ ok: false }))) as { ok: boolean; message?: string; ref?: string };
      if (!r.ok) {
        setError(r.message ?? "No pude guardar el formulario. Prueba de nuevo.");
        return;
      }
      setRef(r.ref ?? "");
      track("lead_submitted", { id: all.modality });
      setStep(3);
    } catch {
      setError("No pude conectar. Revisa tu conexión y prueba de nuevo.");
    } finally {
      setSending(false);
    }
  };

  const markBooked = () => {
    if (ref) fetch("/api/leads/booked", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ref }), keepalive: true }).catch(() => {});
  };

  const notes = m
    ? [
        `Modalidad: ${m.label}`,
        `Empresa: ${data.company}${data.website ? ` (${data.website})` : ""}`,
        data.industry && `Industria: ${labelOf(industries, data.industry)}`,
        `${m.question} ${data.need ?? ""}`,
        data.budget && `Presupuesto estimado: ${budgetLabel(m.id, data.budget)}`,
        data.timeline && `Plazo: ${labelOf(timelines, data.timeline)}`,
        data.work_mode && `Modalidad de trabajo: ${labelOf(workModes, data.work_mode)}`,
        ref && `Ref. ${ref}`,
      ].filter(Boolean).join("\n").slice(0, 900)
    : "";

  const v = (k: string) => data[k] ?? "";
  const anim = reduce ? {} : { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: -12 }, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] as const } };

  return (
    <div ref={top} className="scroll-mt-32">
      <ol className="mb-10 grid grid-cols-4 gap-px bg-paper/10 font-mono text-[10px] uppercase tracking-[0.14em] sm:text-[11px]">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined} className={`bg-ink px-3 py-3 ${i === step ? "text-lime" : i < step ? "text-paper/70" : "text-mute"}`}>
            <span className="block">{String(i + 1).padStart(2, "0")}</span>
            <span className="hidden sm:block">{s}</span>
          </li>
        ))}
      </ol>

      {error && <p role="alert" className="mb-6 font-mono text-xs text-[#ff8a7a]">{error}</p>}

      <AnimatePresence mode="wait">
        {step === 0 && (
          <motion.div key="s0" {...anim}>
            <h2 className="font-display text-3xl leading-tight md:text-4xl">¿Cómo te gustaría trabajar conmigo?</h2>
            <p className="mt-3 text-sm text-mute">Elige la opción más cercana. Puedes cambiarla después.</p>
            <ul className="mt-8 grid gap-px bg-paper/10 sm:grid-cols-2">
              {modalities.map((x) => (
                <li key={x.id} className="bg-ink">
                  <button type="button" onClick={() => choose(x.id)} aria-pressed={modality === x.id} className={`group flex h-full w-full flex-col p-6 text-left transition-colors hover:bg-coal ${modality === x.id ? "bg-coal" : ""}`}>
                    <span className="font-mono text-xs text-lime">{x.n}</span>
                    <span className="mt-4 font-display text-2xl leading-tight transition-colors group-hover:text-lime">{x.label}</span>
                    <span className="mt-3 text-sm leading-relaxed text-mute">{x.hint}</span>
                    {serviceByModality(x.id) && <span className="mt-3 font-mono text-[11px] text-paper/70">{BUDGET_LABEL}</span>}
                    <span className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-mute group-hover:text-lime">Elegir →</span>
                  </button>
                </li>
              ))}
            </ul>
            {careerOpen && <p className="mt-6 text-xs text-mute">¿Buscas incorporarme de forma permanente a tu equipo? <Link href="/entrevista" className="underline underline-offset-4 hover:text-lime">Oportunidades profesionales</Link>.</p>}
          </motion.div>
        )}

        {step === 1 && m && (
          <motion.form key="s1" {...anim} onSubmit={toStep3} className="space-y-6">
            <div>
              <p className="eyebrow text-lime">{m.label}</p>
              <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">Cuéntame de ti y de tu empresa.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="field-label">Nombre *</span><input className="field" name="name" required maxLength={80} autoComplete="name" defaultValue={v("name")} /></label>
              <label className="block"><span className="field-label">Correo profesional *</span><input className="field" type="email" name="email" required maxLength={254} autoComplete="email" defaultValue={v("email")} /></label>
              <label className="block"><span className="field-label">Empresa *</span><input className="field" name="company" required maxLength={120} autoComplete="organization" defaultValue={v("company")} /></label>
              <label className="block"><span className="field-label">Cargo</span><input className="field" name="role" maxLength={120} autoComplete="organization-title" defaultValue={v("role")} /></label>
              <label className="block"><span className="field-label">Página web</span><input className="field" name="website" maxLength={200} inputMode="url" placeholder="tuempresa.cl" defaultValue={v("website")} /></label>
              <label className="block"><span className="field-label">Teléfono (opcional)</span><input className="field" type="tel" name="phone" maxLength={40} autoComplete="tel" defaultValue={v("phone")} /></label>
              <label className="block"><span className="field-label">Industria *</span>
                <select className="field" name="industry" required defaultValue={v("industry")}>
                  <option value="" disabled>Elige una</option>
                  {industries.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </label>
              <label className="block"><span className="field-label">¿A quién le vendes?</span>
                <select className="field" name="audience" defaultValue={v("audience")}>
                  <option value="">Elige una</option>
                  {audiences.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary">Continuar →</button>
              <button type="button" className="font-mono text-xs uppercase tracking-[0.16em] text-mute hover:text-lime" onClick={(e) => { collect(e.currentTarget.form!); setStep(0); }}>← Cambiar modalidad</button>
            </div>
          </motion.form>
        )}

        {step === 2 && m && (
          <motion.form key="s2" {...anim} onSubmit={submit} className="space-y-6">
            <div>
              <p className="eyebrow text-lime">{m.label} · {data.company}</p>
              <h2 className="mt-3 font-display text-3xl leading-tight md:text-4xl">¿Qué necesitas?</h2>
            </div>
            <label className="block"><span className="field-label">{m.question} *</span><textarea className="field min-h-32" name="need" required maxLength={1500} placeholder={m.placeholder} defaultValue={v("need")} /></label>
            {m.id === "direccion" && (
              <label className="block"><span className="field-label">¿Cómo es hoy tu equipo de marketing?</span>
                <select className="field" name="team" defaultValue={v("team")}>
                  <option value="">Elige una</option>
                  {teams.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </label>
            )}
            <label className="block"><span className="field-label">¿Qué te gustaría lograr en los próximos meses?</span><input className="field" name="goal" maxLength={300} placeholder="Ej.: duplicar las reuniones comerciales, lanzar el producto, ordenar el marketing" defaultValue={v("goal")} /></label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block"><span className="field-label">Presupuesto estimado ({budgets[m.id].unit})</span>
                <select className="field" name="budget" defaultValue={v("budget")}>
                  <option value="">Prefiero no indicarlo ahora</option>
                  {budgets[m.id].options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                  {budgetOpen.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </label>
              <label className="block"><span className="field-label">¿Para cuándo?</span>
                <select className="field" name="timeline" defaultValue={v("timeline")}>
                  <option value="">Elige una</option>
                  {timelines.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </label>
              <label className="block sm:col-span-2"><span className="field-label">Modalidad de trabajo preferida</span>
                <select className="field" name="work_mode" defaultValue={v("work_mode")}>
                  <option value="">Elige una</option>
                  {workModes.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
                </select>
              </label>
            </div>
            <p className="text-xs text-mute">El presupuesto es opcional y referencial: sirve para proponerte algo realista, no para descartar tu solicitud.</p>
            <div className="hp" aria-hidden><label>No completar <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" /></label></div>
            <label className="flex items-start gap-3 text-sm text-paper/75">
              <input type="checkbox" name="reminder" className="mt-1 size-4 accent-[#C1FF38]" defaultChecked={v("reminder") === "on"} />
              <span>Opcional: si no alcanzo a elegir horario, recuérdamelo una sola vez por correo en 24 horas.</span>
            </label>
            <label className="flex items-start gap-3 text-sm text-paper/75">
              <input type="checkbox" name="consent" required className="mt-1 size-4 accent-[#C1FF38]" defaultChecked={v("consent") === "on"} />
              <span>{LEAD_CONSENT} <Link href="/privacidad" className="underline underline-offset-4">Privacidad</Link>.</span>
            </label>
            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" className="btn-primary" disabled={sending}>{sending ? "Guardando…" : "Continuar a la agenda →"}</button>
              <button type="button" className="font-mono text-xs uppercase tracking-[0.16em] text-mute hover:text-lime" onClick={(e) => { collect(e.currentTarget.form!); setStep(1); }}>← Volver</button>
            </div>
          </motion.form>
        )}

        {step === 3 && resumed && !m && (
          <motion.div key="s3r" {...anim}>
            <div className="mb-8 border border-lime/30 bg-lime/[0.04] p-5">
              <p className="eyebrow text-lime">Retomemos</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/80">Ya tengo el contexto que me enviaste. Solo falta elegir el horario.</p>
            </div>
            <CalEmbed calLink={calLink} url={bookingUrl} prefill={{ notes: `Ref. ${ref}` }} autoLoad onBooked={markBooked} />
          </motion.div>
        )}

        {step === 3 && m && (
          <motion.div key="s3" {...anim}>
            <div className="mb-8 border border-lime/30 bg-lime/[0.04] p-5">
              <p className="eyebrow text-lime">Listo, {data.name?.split(" ")[0]}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/80">Ya tengo el contexto de {data.company}. Elige el horario: tu nombre, correo y un resumen de lo que me contaste quedan cargados en la reserva.</p>
            </div>
            <CalEmbed calLink={calLink} url={bookingUrl} prefill={{ name: data.name, email: data.email, notes }} autoLoad onBooked={markBooked} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
