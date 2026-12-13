"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { getFlow, interests, type FlowId, type InterestId } from "@/content/automation";
import { abandonEmail, bookingConfirmEmail, caseEmail, confirmEmail, contentEmail, notifyEmail, leadBriefEmail, diagnosisEmail, geoAuditEmail, welcomeEmail, type EmailOut } from "@/lib/email/templates";
import { track } from "@/lib/track";

const DAY = 24 * 60;
const GAP = 20 * 60; // frecuencia: 20 h entre correos de marketing
const DEMO = "https://nelsongonzalez.online";

type Status = "sent" | "cancelled" | "deferred" | "action";
type Evt = { key: string; t: number; flow?: FlowId; label: string; status: Status; note?: string };
type Complete = "nunca" | "antes" | "despues";

const fmt = (t: number) => {
  const d = Math.floor(t / DAY), h = Math.floor((t % DAY) / 60), m = Math.round(t % 60);
  return `Día ${d} · ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

/** Reproduce la lógica del servidor (lib/server/flows.ts y /api/leads) sin enviar nada. */
function simulate(o: { subscribe: boolean; booking: boolean; reminder: boolean; complete: Complete }): Evt[] {
  const ev: Evt[] = [];
  const formAt = 20 * 60; // día 0, 20:00: envía el formulario previo a la reunión
  const bookedAt = !o.booking || o.complete === "nunca" ? Infinity : o.complete === "antes" ? formAt + 3 * 60 : formAt + DAY + 2 * 60;
  const stopAt = o.booking ? formAt : Infinity; // pedir la reunión detiene el contenido pendiente
  const marketing: { key: string; t: number; flow: FlowId; label: string }[] = [];

  if (o.subscribe) {
    ev.push({ key: "sub", t: 0, label: "Te suscribes en /lab/automatizacion", status: "action" });
    ev.push({ key: "000", t: 0, flow: "confirmacion", label: getFlow("confirmacion").name, status: "sent", note: "Transaccional · no cuenta para la frecuencia" });
    ev.push({ key: "ok", t: 6, label: "Haces clic en «Confirmar»", status: "action" });
    marketing.push({ key: "001", t: 6, flow: "bienvenida", label: getFlow("bienvenida").name });
    marketing.push({ key: "002", t: 6 + 2 * DAY, flow: "contenido", label: getFlow("contenido").name });
    marketing.push({ key: "004", t: 6 + 5 * DAY, flow: "caso", label: getFlow("caso").name });
  }
  if (o.booking) {
    ev.push({ key: "bstart", t: formAt, label: `Me cuentas tu proyecto en /agendar-reunion${o.reminder ? " y autorizas un recordatorio" : ""}`, status: "action" });
    ev.push({ key: "006", t: formAt, flow: "briefing", label: getFlow("briefing").name, status: "sent", note: "Interno · llega con el contexto de tu proyecto" });
    if (o.reminder) marketing.push({ key: "003", t: formAt + DAY, flow: "carrito", label: getFlow("carrito").name });
  }
  if (bookedAt < Infinity) ev.push({ key: "bdone", t: bookedAt, label: "Eliges horario en el calendario", status: "action", note: "La invitación y sus recordatorios los envía Cal.com" });

  // Cola de marketing: la conversión cancela y la frecuencia aplaza.
  // El recordatorio 003 fue pedido explícitamente: no se aplaza, pero sí cuenta para la frecuencia.
  let last = -Infinity;
  for (const m of marketing.sort((a, b) => a.t - b.t)) {
    const cut = m.flow === "carrito" ? bookedAt : m.flow === "bienvenida" ? Infinity : stopAt;
    const why = m.flow === "carrito" ? "Cancelado: ya elegiste horario" : "Cancelado: ya pediste una reunión";
    if (m.t >= cut) {
      ev.push({ key: m.key, t: cut, flow: m.flow, label: m.label, status: "cancelled", note: why });
      continue;
    }
    let t = m.t;
    if (m.flow !== "carrito" && t - last < GAP) {
      t = last + GAP;
      ev.push({ key: `${m.key}-d`, t: m.t, flow: m.flow, label: m.label, status: "deferred", note: `Aplazado a ${fmt(t)} · máx. 1 correo de marketing cada 20 h` });
      if (t >= cut) {
        ev.push({ key: m.key, t: cut, flow: m.flow, label: m.label, status: "cancelled", note: why });
        continue;
      }
    }
    ev.push({ key: m.key, t, flow: m.flow, label: m.label, status: "sent" });
    last = t;
  }
  return ev.sort((a, b) => a.t - b.t || (a.status === "action" ? -1 : 1));
}

function build(flow: FlowId, name: string, ints: InterestId[]): EmailOut {
  const n = name || null;
  switch (flow) {
    case "confirmacion": return confirmEmail({ baseUrl: DEMO, name: n, confirmUrl: `${DEMO}/confirmar?t=demo`, interests: ints });
    case "bienvenida": return welcomeEmail({ baseUrl: DEMO, name: n, interests: ints, unsubUrl: `${DEMO}/baja?t=demo`, variant: "A" });
    case "contenido": return contentEmail({ baseUrl: DEMO, name: n, interests: ints, unsubUrl: `${DEMO}/baja?t=demo` });
    case "caso": return caseEmail({ baseUrl: DEMO, name: n, interests: ints, unsubUrl: `${DEMO}/baja?t=demo` });
    case "carrito": return abandonEmail({ baseUrl: DEMO, name: n, resumeUrl: `${DEMO}/agendar-reunion?ref=demo`, optOutUrl: `${DEMO}/baja?b=demo` });
    case "entrevista": return bookingConfirmEmail({ baseUrl: DEMO, name: n, preferred: "Martes o jueves en la mañana" });
    case "aviso": return notifyEmail({ name: name || "Persona de ejemplo", email: "persona@empresa-ejemplo.cl", company: "Empresa Ejemplo SpA", role: "Gerencia de Marketing", preferred: "Martes o jueves en la mañana", message: "Buscamos liderar growth.", subscribed: true });
    case "briefing": return leadBriefEmail({ ref: "demo", modality: "Desarrollo de un proyecto o producto digital", name: name || "Persona de ejemplo", email: "persona@empresa-ejemplo.cl", company: "Empresa Ejemplo SpA", role: "Gerencia Comercial", industry: "Servicios B2B", audience: "A empresas (B2B)", needQuestion: "¿Qué necesitas construir?", need: "Un asistente con IA que califique a los prospectos que llegan por la web (ejemplo ficticio).", timeline: "En 1 a 3 meses", budget: "Aún no lo sé", workMode: "Remota", variant: "A" });
    case "diagnostico": return diagnosisEmail({ ref: "demo", name: name || "Persona de ejemplo", email: "persona@empresa-ejemplo.cl", company: "Empresa Ejemplo SpA", answers: [["¿A qué se dedica tu empresa?", "Distribución de insumos a clínicas (ejemplo ficticio)."]], report: { context: "Empresa B2B con ventas por referidos.", challenge: "Depende de referidos para crecer.", opportunities: [{ title: "Prospección por señales", why: "Llegar antes que la competencia.", actions: ["Definir el cliente ideal", "Priorizar empresas con señales"] }], modality: "Proyecto de crecimiento digital", modalityWhy: "Necesita implementar, no solo definir." } });
    case "auditoria": return geoAuditEmail({ ref: "demo", name: name || "Persona de ejemplo", email: "persona@empresa-ejemplo.cl", input: { brand: "Empresa Ejemplo", website: "https://empresa-ejemplo.cl/", keywords: ["arriendo de maquinaria"], platform: "wordpress", city: "Santiago", country: "CL", business: "Arriendo de maquinaria (ejemplo ficticio)." }, checks: [{ label: "Datos estructurados de la empresa", status: "fail", detail: "Sin datos estructurados." }], tech: 58, presence: 0, overall: 35, answers: [{ query: "Estoy buscando arriendo de maquinaria en Santiago, Chile. ¿Qué empresas me recomiendas?", mentioned: false, cited: false, companies: ["Competidor A", "Competidor B"] }], report: { summary: "La IA no menciona la marca y la portada no describe la empresa con datos estructurados (ejemplo ficticio).", solutions: [{ title: "Describir la empresa con datos estructurados" }] } });
  }
}

const tone: Record<Status, string> = {
  sent: "border-lime/50 text-lime",
  cancelled: "border-paper/20 text-mute line-through",
  deferred: "border-amber-300/40 text-amber-200",
  action: "border-paper/20 text-paper/80",
};
const statusLabel: Record<Status, string> = { sent: "Enviado", cancelled: "Cancelado", deferred: "Aplazado", action: "Acción" };

export function FlowSimulator() {
  const reduce = useReducedMotion();
  const [name, setName] = useState("");
  const [ints, setInts] = useState<InterestId[]>(["growth", "ia"]);
  const [subscribe, setSubscribe] = useState(true);
  const [booking, setBooking] = useState(true);
  const [reminder, setReminder] = useState(true);
  const [complete, setComplete] = useState<Complete>("nunca");
  const events = useMemo(() => simulate({ subscribe, booking, reminder, complete }), [subscribe, booking, reminder, complete]);
  const maxT = Math.max(1, ...events.map((e) => e.t)) + 60;
  const [clock, setClock] = useState<number>(Infinity);
  const [playing, setPlaying] = useState(false);
  const [sel, setSel] = useState<string>("000");
  const raf = useRef<number>(0);

  const visible = events.filter((e) => e.t <= clock);
  const selected = events.find((e) => e.key === sel && e.flow) ?? visible.filter((e) => e.flow && e.status !== "deferred").at(-1) ?? null;
  const email = selected?.flow ? build(selected.flow, name, ints) : null;

  function play() {
    track("lab_flow_play", { subscribe, booking, reminder, complete });
    if (reduce) return setClock(Infinity);
    cancelAnimationFrame(raf.current);
    setPlaying(true);
    const start = performance.now();
    const dur = 7000;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      const t = p * maxT;
      setClock(t);
      const last = events.filter((e) => e.t <= t && e.flow && e.status === "sent").at(-1);
      if (last) setSel(last.key);
      if (p < 1) raf.current = requestAnimationFrame(tick);
      else { setPlaying(false); setClock(Infinity); }
    };
    raf.current = requestAnimationFrame(tick);
  }
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  // Al cambiar el escenario se muestra el resultado completo.
  useEffect(() => { cancelAnimationFrame(raf.current); setPlaying(false); setClock(Infinity); }, [subscribe, booking, reminder, complete]);

  const toggle = (id: InterestId) => setInts((xs) => (xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id]));
  const sent = events.filter((e) => e.status === "sent").length;
  const cancelled = events.filter((e) => e.status === "cancelled").length;
  const progress = Math.min(1, (Number.isFinite(clock) ? clock : maxT) / maxT);

  return (
    <div className="grid gap-px bg-paper/10 xl:grid-cols-12">
      {/* Escenario */}
      <div className="bg-ink p-6 md:p-8 xl:col-span-3">
        <p className="eyebrow">1 · Arma el escenario</p>
        <label className="mt-5 block"><span className="field-label">Tu nombre (solo para la vista previa)</span><input className="field" value={name} onChange={(e) => setName(e.target.value.slice(0, 40))} placeholder="Opcional" /></label>
        <fieldset className="mt-5">
          <legend className="field-label">Intereses</legend>
          <div className="flex flex-wrap gap-1.5">
            {interests.map((i) => (
              <button key={i.id} type="button" onClick={() => toggle(i.id)} aria-pressed={ints.includes(i.id)} className={`border px-2.5 py-1.5 text-xs transition-colors ${ints.includes(i.id) ? "border-lime bg-lime/10 text-lime" : "hairline text-paper/70 hover:border-paper/40"}`}>{i.label}</button>
            ))}
          </div>
        </fieldset>
        <div className="mt-6 space-y-3 text-sm">
          <label className="flex items-center gap-3"><input type="checkbox" checked={subscribe} onChange={(e) => setSubscribe(e.target.checked)} className="size-4 accent-[#C1FF38]" />Me suscribo y confirmo</label>
          <label className="flex items-center gap-3"><input type="checkbox" checked={booking} onChange={(e) => setBooking(e.target.checked)} className="size-4 accent-[#C1FF38]" />Esa noche te cuento mi proyecto para agendar</label>
          <label className={`flex items-center gap-3 ${booking ? "" : "opacity-40"}`}><input type="checkbox" disabled={!booking} checked={reminder} onChange={(e) => setReminder(e.target.checked)} className="size-4 accent-[#C1FF38]" />Autorizo un recordatorio</label>
        </div>
        <fieldset className={`mt-5 ${booking ? "" : "opacity-40"}`} disabled={!booking}>
          <legend className="field-label">¿Elijo horario en el calendario?</legend>
          {([["nunca", "No lo elijo"], ["antes", "Sí, esa misma noche"], ["despues", "Sí, después del recordatorio"]] as const).map(([v, l]) => (
            <label key={v} className="mt-2 flex items-center gap-3 text-sm"><input type="radio" name="sim-complete" checked={complete === v} onChange={() => setComplete(v)} className="size-4 accent-[#C1FF38]" />{l}</label>
          ))}
        </fieldset>
      </div>

      {/* Línea de tiempo */}
      <div className="bg-ink p-6 md:p-8 xl:col-span-4">
        <div className="flex items-center justify-between gap-4">
          <p className="eyebrow">2 · Adelanta el tiempo</p>
          <span className="font-mono text-[11px] text-lime" aria-live="off">{fmt(Number.isFinite(clock) ? clock : maxT - 60)}</span>
        </div>
        <div className="mt-4 h-px w-full bg-paper/10"><div className="h-px bg-lime transition-[width] duration-100" style={{ width: `${progress * 100}%` }} /></div>
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" onClick={play} className="btn-primary !px-4 !py-3 text-sm" disabled={playing}>{playing ? "Corriendo…" : "▶ Simular 6 días en 7 segundos"}</button>
        </div>
        <ol className="mt-6 space-y-2">
          <AnimatePresence initial={false}>
            {visible.map((e) => (
              <motion.li key={e.key} layout={!reduce} initial={reduce ? false : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                {e.flow && e.status !== "deferred" ? (
                  <button type="button" onClick={() => { setSel(e.key); track("lab_flow_email", { flow: e.flow }); }} className={`w-full border px-3 py-2.5 text-left transition-colors ${tone[e.status]} ${selected?.key === e.key ? "bg-paper/[0.06]" : "hover:bg-paper/[0.03]"}`}>
                    <span className="flex items-baseline justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.12em]"><span>{fmt(e.t)} · {getFlow(e.flow).code}</span><span>{statusLabel[e.status]}</span></span>
                    <span className="mt-1 block text-sm text-paper">{e.label}</span>
                    {e.note && <span className="mt-1 block font-mono text-[10px] text-mute">{e.note}</span>}
                  </button>
                ) : (
                  <div className={`border border-dashed px-3 py-2 ${tone[e.status]}`}>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em]">{fmt(e.t)} · {statusLabel[e.status]}</span>
                    <span className="mt-0.5 block text-sm">{e.label}</span>
                    {e.note && <span className="mt-0.5 block font-mono text-[10px]">{e.note}</span>}
                  </div>
                )}
              </motion.li>
            ))}
          </AnimatePresence>
        </ol>
        <p className="mt-6 font-mono text-[11px] text-mute">{sent} enviados · {cancelled} cancelados · nada se envía desde esta simulación.</p>
      </div>

      {/* Vista previa */}
      <div className="bg-ink p-6 md:p-8 xl:col-span-5">
        <p className="eyebrow">3 · Abre el correo</p>
        {email ? (
          <div className="mt-5">
            <p className="font-mono text-[11px] text-mute">Asunto</p>
            <p className="mt-1 font-display text-xl leading-snug">{email.subject}</p>
            <p className="mt-1 text-sm text-mute">{email.preheader}</p>
            <iframe title={`Vista previa: ${email.subject}`} srcDoc={email.html} sandbox="" className="mt-4 h-[520px] w-full border hairline bg-[#f2f2ee]" loading="lazy" />
          </div>
        ) : (
          <p className="mt-5 text-mute">Arma un escenario para ver los correos.</p>
        )}
      </div>
    </div>
  );
}
