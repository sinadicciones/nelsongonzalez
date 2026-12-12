"use client";
import { useEffect, useState } from "react";
import { CONSENT_TEXT, interests } from "@/content/automation";
import { track } from "@/lib/track";

/** Suscripción real con doble opt-in. Funciona sin JavaScript (POST normal al mismo endpoint). */
export function SubscribeForm({ source = "lab-automatizacion" }: { source?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const e = new URLSearchParams(location.search).get("error");
    if (e) { setState("error"); setMsg(e); }
  }, []);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const body = { email: fd.get("email"), name: fd.get("name"), website: fd.get("website"), consent: fd.get("consent") === "on", source, interests: fd.getAll("interests") };
    setState("sending");
    track("subscribe_submit", { interests: body.interests.length });
    try {
      const res = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = (await res.json()) as { ok: boolean; message: string };
      setState(data.ok ? "ok" : "error");
      setMsg(data.message);
      track(data.ok ? "subscribe_success" : "subscribe_error", { status: res.status });
    } catch {
      setState("error");
      setMsg("No pude conectar. Prueba de nuevo.");
    }
  }

  if (state === "ok") {
    return (
      <div role="status" className="border border-lime/40 bg-lime/5 p-8">
        <p className="eyebrow text-lime">Flujo 000 activado</p>
        <p className="mt-4 font-display text-3xl leading-tight">Revisa tu correo.</p>
        <p className="mt-4 text-paper/75">Te envié un enlace para confirmar. Sin ese clic no recibirás nada más: así funciona un doble opt-in.</p>
      </div>
    );
  }

  return (
    <form action="/api/subscribe" method="post" onSubmit={onSubmit} className="space-y-6" noValidate={false}>
      <input type="hidden" name="source" value={source} />
      <div className="hp" aria-hidden><label>No completar <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block"><span className="field-label">Nombre (opcional)</span><input className="field" name="name" maxLength={80} autoComplete="given-name" placeholder="Cómo te llamo" /></label>
        <label className="block"><span className="field-label">Email</span><input className="field" type="email" name="email" required maxLength={254} autoComplete="email" placeholder="tu@empresa.cl" /></label>
      </div>
      <fieldset>
        <legend className="field-label">¿Qué te interesa? (personaliza los correos)</legend>
        <div className="flex flex-wrap gap-2">
          {interests.map((i) => (
            <label key={i.id} className="cursor-pointer border hairline px-3 py-2 text-sm text-paper/80 transition-colors has-[:checked]:border-lime has-[:checked]:bg-lime/10 has-[:checked]:text-lime has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-lime">
              <input type="checkbox" name="interests" value={i.id} className="sr-only" />
              {i.label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex items-start gap-3 text-sm text-paper/75">
        <input type="checkbox" name="consent" required className="mt-1 size-4 accent-[#C1FF38]" />
        <span>{CONSENT_TEXT} <a href="/privacidad" className="underline underline-offset-4">Privacidad</a>.</span>
      </label>
      {state === "error" && <p role="alert" className="font-mono text-xs text-[#ff8a7a]">{msg}</p>}
      <button type="submit" className="btn-primary" disabled={state === "sending"} data-event="subscribe_click">
        {state === "sending" ? "Enviando…" : "Unirme al experimento →"}
      </button>
    </form>
  );
}
