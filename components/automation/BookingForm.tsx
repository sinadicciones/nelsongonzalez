"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { REMINDER_TEXT } from "@/content/automation";
import { track } from "@/lib/track";

type Props = { token?: string | null; done?: boolean; error?: string | null; bookingUrl?: string | null };

/** Solicitud de entrevista en dos pasos. El paso 1 sin terminar activa el flujo 003, solo si se autoriza. */
export function BookingForm({ token: initialToken, done: initialDone, error: initialError, bookingUrl }: Props) {
  const [token, setToken] = useState(initialToken ?? null);
  const [done, setDone] = useState(!!initialDone);
  const [error, setError] = useState(initialError ?? null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    track(token ? "interview_resume" : "interview_form_view");
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function post(url: string, body: Record<string, unknown>) {
    setSending(true);
    setError(null);
    try {
      const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = (await res.json()) as { ok: boolean; message?: string; token?: string };
      if (!data.ok) setError(data.message ?? "Algo falló.");
      return data;
    } catch {
      setError("No pude conectar. Prueba de nuevo.");
      return { ok: false } as const;
    } finally {
      setSending(false);
    }
  }

  async function step1(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const r = await post("/api/booking/start", { name: fd.get("name"), email: fd.get("email"), company: fd.get("company"), role: fd.get("role"), reminder: fd.get("reminder") === "on", website: fd.get("website") });
    if (r.ok && "token" in r && r.token) {
      setToken(r.token);
      history.replaceState(null, "", `/entrevista?b=${encodeURIComponent(r.token)}`);
      track("interview_started", { reminder: fd.get("reminder") === "on" });
    }
  }

  async function step2(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const r = await post("/api/booking/complete", { b: token, preferred: fd.get("preferred"), message: fd.get("message") });
    if (r.ok) {
      setDone(true);
      history.replaceState(null, "", "/entrevista?estado=ok");
      track("interview_completed");
    }
  }

  const steps = (
    <ol className="mb-10 flex gap-px bg-paper/10 font-mono text-[11px] uppercase tracking-[0.14em]">
      {["Quién eres", "Disponibilidad", "Listo"].map((s, i) => {
        const cur = done ? 2 : token ? 1 : 0;
        return <li key={s} className={`flex-1 bg-ink px-4 py-3 ${i === cur ? "text-lime" : i < cur ? "text-paper/70" : "text-mute"}`} aria-current={i === cur ? "step" : undefined}>{String(i + 1).padStart(2, "0")} · {s}</li>;
      })}
    </ol>
  );

  if (done) {
    return (
      <div>
        {steps}
        <div role="status" className="border border-lime/40 bg-lime/5 p-8">
          <p className="eyebrow text-lime">Flujo 005 activado</p>
          <p className="mt-4 font-display text-3xl leading-tight">Recibí tu solicitud.</p>
          <p className="mt-4 text-paper/75">Te llegará una confirmación por correo y la revisaré personalmente. Como completaste la solicitud, se cancelaron el recordatorio y cualquier correo automático pendiente.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            {bookingUrl && <a href={bookingUrl} target="_blank" rel="noopener" className="btn-primary" data-event="booking_calendar_click">Elegir un horario ahora →</a>}
            <Link href="/lab/automatizacion" className="btn-ghost">Ver cómo funciona →</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {steps}
      {error && <p role="alert" className="mb-6 font-mono text-xs text-[#ff8a7a]">{error}</p>}
      {!token ? (
        <form action="/api/booking/start" method="post" onSubmit={step1} className="space-y-6">
          <div className="hp" aria-hidden><label>No completar <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="field-label">Nombre</span><input className="field" name="name" required maxLength={80} autoComplete="name" /></label>
            <label className="block"><span className="field-label">Email</span><input className="field" type="email" name="email" required maxLength={254} autoComplete="email" /></label>
            <label className="block"><span className="field-label">Empresa</span><input className="field" name="company" maxLength={120} autoComplete="organization" /></label>
            <label className="block"><span className="field-label">Cargo</span><input className="field" name="role" maxLength={120} autoComplete="organization-title" /></label>
          </div>
          <label className="flex items-start gap-3 text-sm text-paper/75">
            <input type="checkbox" name="reminder" className="mt-1 size-4 accent-[#C1FF38]" />
            <span>{REMINDER_TEXT} <span className="text-mute">(Opcional. Así se activa el flujo «carrito abandonado».)</span></span>
          </label>
          <button type="submit" className="btn-primary" disabled={sending}>{sending ? "Guardando…" : "Continuar →"}</button>
        </form>
      ) : (
        <form action="/api/booking/complete" method="post" onSubmit={step2} className="space-y-6">
          <input type="hidden" name="b" value={token} />
          <label className="block"><span className="field-label">¿Cuándo te acomoda conversar?</span><input className="field" name="preferred" maxLength={200} placeholder="Ej.: martes o jueves en la mañana" /></label>
          <label className="block"><span className="field-label">El rol o el desafío</span><textarea className="field min-h-36" name="message" maxLength={1500} placeholder="Cuéntame brevemente qué buscan" /></label>
          <p className="text-sm text-mute">Si cierras esta página ahora y autorizaste el recordatorio, en 24 horas recibirás un único correo para continuar.</p>
          <button type="submit" className="btn-primary" disabled={sending}>{sending ? "Enviando…" : "Enviar solicitud →"}</button>
        </form>
      )}
    </div>
  );
}
