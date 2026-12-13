"use client";
import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

type CalApi = ((...args: unknown[]) => void) & { ns?: Record<string, (...args: unknown[]) => void>; q?: unknown[]; loaded?: boolean };
declare global {
  interface Window { Cal?: CalApi }
}

const NS = "reunion";

/**
 * Calendario de Cal.com que se carga solo al hacer clic (no se contacta a terceros antes).
 * La confirmación que se muestra viene del propio Cal.com (evento bookingSuccessful): no se simula.
 */
type Prefill = { name?: string; email?: string; notes?: string };

export function CalEmbed({ calLink, url, prefill, autoLoad = false, onBooked }: { calLink: string; url: string; prefill?: Prefill; autoLoad?: boolean; onBooked?: () => void }) {
  const [state, setState] = useState<"idle" | "loading" | "ready" | "booked" | "error">(autoLoad ? "loading" : "idle");
  const config = { layout: "month_view", theme: "dark", ...(prefill?.name ? { name: prefill.name } : {}), ...(prefill?.email ? { email: prefill.email } : {}), ...(prefill?.notes ? { notes: prefill.notes } : {}) };
  const qs = new URLSearchParams(Object.entries({ name: prefill?.name ?? "", email: prefill?.email ?? "", notes: prefill?.notes ?? "" }).filter(([, v]) => v)).toString();
  const direct = qs ? `${url}?${qs}` : url;
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state !== "loading" || box.current?.childElementCount) return;
    const w = window;
    // Snippet oficial de Cal.com (embed.js), escrito en forma legible.
    if (!w.Cal) {
      const cal = function (...args: unknown[]) {
        const c = w.Cal!;
        if (!c.loaded) {
          c.ns = {};
          c.q = c.q || [];
          const sc = document.createElement("script");
          sc.src = "https://app.cal.com/embed/embed.js";
          sc.async = true;
          sc.onerror = () => setState("error");
          document.head.appendChild(sc);
          c.loaded = true;
        }
        if (args[0] === "init") {
          const api = function (...a: unknown[]) { (api as CalApi).q!.push(a); } as CalApi;
          api.q = [];
          const ns = args[1];
          if (typeof ns === "string") {
            c.ns![ns] = c.ns![ns] || api;
            (c.ns![ns] as CalApi).q!.push(args);
            c.q!.push(["initNamespace", ns]);
          } else c.q!.push(args);
          return;
        }
        c.q!.push(args);
      } as CalApi;
      w.Cal = cal;
    }
    w.Cal!("init", NS, { origin: "https://cal.com" });
    const api = w.Cal!.ns![NS];
    api("inline", { elementOrSelector: "#cal-inline", calLink, config });
    api("ui", { theme: "dark", cssVarsPerTheme: { dark: { "cal-brand": "#C1FF38" } }, hideEventTypeDetails: false, layout: "month_view" });
    const booked = () => {
      setState("booked");
      track("meeting_booked", { id: "cal" });
      onBooked?.();
    };
    api("on", { action: "linkReady", callback: () => setState((s) => (s === "loading" ? "ready" : s)) });
    api("on", { action: "bookingSuccessful", callback: booked });
    api("on", { action: "bookingSuccessfulV2", callback: booked });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, calLink]);

  return (
    <div>
      {state === "idle" && (
        <div className="flex min-h-[420px] flex-col items-start justify-center gap-6 border hairline bg-coal/60 p-8 md:p-12">
          <p className="font-display text-3xl leading-tight">Elige el día y la hora que te acomode.</p>
          <p className="max-w-md text-sm leading-relaxed text-mute">El calendario lo provee Cal.com y se carga solo cuando lo pides. Ahí ingresas tu nombre y correo; Cal.com te envía la confirmación y los recordatorios.</p>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="btn-primary" onClick={() => { setState("loading"); track("meeting_calendar_load", { id: "cal" }); }}>
              Ver horarios disponibles <span aria-hidden>→</span>
            </button>
            <a href={direct} target="_blank" rel="noopener" className="btn-ghost" data-event="booking_calendar_click">Abrir en Cal.com ↗</a>
          </div>
        </div>
      )}
      {(state === "loading" || state === "ready") && (
        <div className="relative">
          {state === "loading" && <p className="absolute inset-x-0 top-6 text-center font-mono text-xs uppercase tracking-[0.16em] text-mute" role="status">Cargando calendario…</p>}
          <div id="cal-inline" ref={box} className="min-h-[640px] w-full overflow-auto" />
          <p className="mt-4 font-mono text-[11px] text-mute">¿No carga? <a href={direct} target="_blank" rel="noopener" className="underline hover:text-lime">Abre el calendario en Cal.com ↗</a></p>
        </div>
      )}
      {state === "booked" && (
        <div className="border border-lime/40 bg-lime/[0.05] p-8 md:p-12" role="status">
          <p className="eyebrow text-lime">Reserva recibida por Cal.com</p>
          <p className="mt-4 font-display text-3xl leading-tight">Nos vemos pronto.</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-mute">Revisa tu correo: la confirmación, el enlace de la reunión y las opciones para reagendar o cancelar llegan directamente desde Cal.com.</p>
        </div>
      )}
      {state === "error" && (
        <div className="border hairline bg-coal/60 p-8 md:p-12" role="alert">
          <p className="font-display text-2xl">No pude cargar el calendario aquí.</p>
          <p className="mt-3 text-sm text-mute">Puede ser un bloqueador o la conexión. Puedes agendar directamente en Cal.com:</p>
          <a href={direct} target="_blank" rel="noopener" className="btn-primary mt-6" data-event="booking_calendar_click">Abrir el calendario ↗</a>
        </div>
      )}
    </div>
  );
}
