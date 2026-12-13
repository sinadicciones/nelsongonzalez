"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  audiences, countries, engineLabel, fixes, fixFor, geoPage, hostOf, norm, otherAssistants, overallScore, platforms, presenceScore, scoreBand, yesNo,
  type Check, type Engine, type GeoAnswer, type GeoInput, type GeoReport, type Platform, type Slot,
} from "@/content/geo";
import { track } from "@/lib/track";

const CONSENT = "Autorizo a Nelson González Rodríguez a recibir esta auditoría con mi nombre y correo para preparar una posible reunión. No es una suscripción.";
const BOOK = "/agendar-reunion?modalidad=proyecto";

type Scan = { ref: string; checks: Check[]; tech: number; partial: boolean; detected: Platform | null; queries: string[]; finalUrl: string; ai: boolean; slots?: Slot[]; report?: boolean };
type AskState = { status: "wait" | "done" | "error"; answer?: GeoAnswer; why?: string };
type Phase = "form" | "scanning" | "results" | "error" | "limit" | "unreachable";

const empty: GeoInput = { brand: "", website: "", keywords: ["", "", ""], country: "CL", city: "", platform: "no-se", audience: "", industry: "", business: "", competitors: ["", "", ""], content: "", googleProfile: "" };

const post = (url: string, body: unknown) => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

export function GeoAudit() {
  const [f, setF] = useState<GeoInput>(empty);
  const [more, setMore] = useState(false);
  const [phase, setPhase] = useState<Phase>("form");
  const [scan, setScan] = useState<Scan | null>(null);
  const [asks, setAsks] = useState<AskState[]>([]);
  const [report, setReport] = useState<GeoReport | null>(null);
  const [why, setWhy] = useState("");
  const [reportState, setReportState] = useState<"idle" | "wait" | "done" | "error" | "off">("idle");
  const top = useRef<HTMLDivElement>(null);

  // Permite enlazar con datos precargados: /auditoria-visibilidad-ia?sitio=empresa.cl&marca=Empresa
  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    const sitio = p.get("sitio") ?? "";
    const marca = p.get("marca") ?? "";
    if (sitio || marca) setF((x) => ({ ...x, website: sitio.slice(0, 200), brand: marca.slice(0, 80) }));
  }, []);

  const set = <K extends keyof GeoInput>(k: K, v: GeoInput[K]) => setF((x) => ({ ...x, [k]: v }));
  const setList = (k: "keywords" | "competitors", n: number, v: string) => setF((x) => ({ ...x, [k]: x[k].map((o, j) => (j === n ? v : o)) }));

  async function run(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const hp = new FormData(e.currentTarget).get("url_hp");
    const input = { ...f, keywords: f.keywords.map((k) => k.trim()).filter(Boolean), competitors: f.competitors.map((c) => c.trim()).filter(Boolean) };
    setPhase("scanning");
    setReport(null);
    setReportState("idle");
    track("geo_audit_started", { status: input.platform });
    top.current?.scrollIntoView({ block: "start" });
    let s: Scan;
    try {
      const res = await post("/api/geo/scan", { input, url_hp: hp });
      if (res.status === 429) return setPhase("limit");
      if (res.status === 422) { setWhy(((await res.json().catch(() => ({}))) as { message?: string }).message ?? ""); return setPhase("unreachable"); }
      if (!res.ok) return setPhase("error");
      s = (await res.json()) as Scan;
    } catch {
      return setPhase("error");
    }
    setScan(s);
    setPhase("results");
    track("geo_audit_scanned", { status: String(s.tech) });
    if (!s.ai) { setReportState("off"); return; }

    const slots = s.slots ?? s.queries.map((_, q) => ({ q, engine: "claude" as const }));
    setAsks(slots.map(() => ({ status: "wait" })));
    const answers = await Promise.all(slots.map(async (_, i) => {
      try {
        const r = await post("/api/geo/ask", { ref: s.ref, i });
        if (!r.ok) {
          const e = (await r.json().catch(() => ({}))) as { error?: string; detail?: string };
          setAsks((a) => a.map((x, j) => (j === i ? { status: "error", why: [e.error, e.detail].filter(Boolean).join(" · ") } : x)));
          return null;
        }
        const { answer } = (await r.json()) as { answer: GeoAnswer };
        setAsks((a) => a.map((x, j) => (j === i ? { status: "done", answer } : x)));
        return answer;
      } catch {
        setAsks((a) => a.map((x, j) => (j === i ? { status: "error" } : x)));
        return null;
      }
    }));
    if (s.report === false) { setReportState("off"); track("geo_audit_completed", { status: String(overallScore(s.tech, presenceScore(answers))) }); return; }
    setReportState("wait");
    try {
      const r = await post("/api/geo/report", { ref: s.ref });
      if (!r.ok) throw new Error();
      setReport(((await r.json()) as { report: GeoReport }).report);
      setReportState("done");
      track("geo_audit_completed", { status: String(overallScore(s.tech, presenceScore(answers))) });
    } catch {
      setReportState("error");
    }
  }

  if (phase === "form") return <div ref={top} className="scroll-mt-28"><Form f={f} more={more} setMore={setMore} set={set} setList={setList} onSubmit={run} /></div>;

  if (phase !== "results" || !scan) {
    return (
      <div ref={top} className="scroll-mt-28 border hairline bg-coal p-8 md:p-12" aria-live="polite">
        {phase === "scanning" && <Wait label="Revisando tu sitio" text="Leyendo tu portada, robots.txt, sitemap y llms.txt…" />}
        {phase === "unreachable" && <Msg title="No pude abrir ese sitio." text={`${why} Revisa que la dirección esté bien escrita.`} onBack={() => setPhase("form")} />}
        {phase === "limit" && <Msg title="Llegaste al límite de auditorías por ahora." text="Prueba más tarde o conversemos directamente." onBack={() => setPhase("form")} />}
        {phase === "error" && <Msg title="No se pudo completar la revisión." text="Intenta de nuevo en unos minutos o agenda una reunión." onBack={() => setPhase("form")} />}
      </div>
    );
  }

  const answers = asks.map((a) => a.answer ?? null);
  const presence = presenceScore(answers);
  const pending = asks.some((a) => a.status === "wait");
  const overall = overallScore(scan.tech, presence);
  const host = hostOf(scan.finalUrl);
  const slots = scan.slots ?? scan.queries.map((_, q) => ({ q, engine: "claude" as Engine }));
  const engines = [...new Set(slots.map((x) => x.engine))];
  const perEngine = engines.map((e) => {
    const done = asks.filter((a, i) => slots[i]?.engine === e && a.status === "done");
    return { e, asked: done.length, mentions: done.filter((a) => a.answer?.mentioned).length };
  });

  return (
    <div ref={top} className="scroll-mt-28 space-y-px" aria-live="polite">
      <ScoreCard overall={overall} tech={scan.tech} presence={presence} pending={pending} partial={scan.partial} host={host} brand={f.brand} mentions={answers.filter((a) => a?.mentioned).length} asked={asks.filter((a) => a.status === "done").length} perEngine={perEngine} />

      {asks.length > 0 && (
        <section className="bg-ink p-7 md:p-10">
          <p className="eyebrow">Qué respondieron {engines.map((e) => engineLabel[e]).join(" y ")} cuando un cliente preguntó</p>
          <p className="mt-2 max-w-3xl text-sm text-mute">Preguntas reales, en este momento, con búsqueda web y sin nombrar tu marca.</p>
          <div className="mt-6 space-y-px">
            {scan.queries.map((q, qi) => (
              <div key={qi} className="bg-paper/10">
                <p className="bg-ink pb-3 pt-5 text-sm leading-relaxed text-paper/85"><span className="font-mono text-xs text-lime">0{qi + 1}</span> «{q}»</p>
                <div className={`grid gap-px ${engines.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {slots.map((x, i) => (x.q === qi ? <AnswerCard key={i} engine={x.engine} a={asks[i] ?? { status: "wait" }} brand={f.brand} /> : null))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {asks.length > 0 && !pending && (
        <section className="border border-lime/40 bg-coal p-7 md:p-10">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">¿Y las otras IA?</p>
          <p className="mt-3 max-w-3xl font-display text-[clamp(1.5rem,3vw,2.2rem)] leading-tight">Esto es lo que dicen {engines.map((e) => engineLabel[e]).join(" y ")}. ¿Quieres saber qué dicen las otras IA? Hablemos.</p>
          <p className="mt-3 max-w-2xl text-mute">{otherAssistants.slice(0, -1).join(", ")} y {otherAssistants[otherAssistants.length - 1]} usan otros modelos y otras fuentes, y pueden recomendar a empresas distintas. En una reunión revisamos tu marca en todas y armamos el plan para aparecer.</p>
          <Link href={BOOK} className="btn-primary mt-6" data-event="meeting_started" data-event-id="geo-otras-ia">Quiero saber qué dicen las otras IA →</Link>
        </section>
      )}

      <section className="bg-ink p-7 md:p-10">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <p className="eyebrow">Preparación técnica · {scan.tech}/100</p>
          {scan.detected && <p className="font-mono text-[11px] text-mute">Plataforma detectada: {platforms.find((p) => p.id === scan.detected)?.label}</p>}
        </div>
        <ul className="mt-6 divide-y divide-paper/10 border-y hairline">
          {scan.checks.map((c) => <CheckRow key={c.id} c={c} platform={f.platform !== "no-se" ? f.platform : scan.detected ?? "no-se"} />)}
        </ul>
      </section>

      <ReportBlock state={reportState} r={report} />

      <div className="bg-lime p-7 text-ink md:p-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em]">Siguiente paso</p>
        <p className="mt-4 max-w-3xl font-display text-[clamp(1.8rem,4vw,3.2rem)] leading-tight">Ya sabes qué falta. ¿Te ayudo a implementarlo?</p>
        <p className="mt-4 max-w-2xl text-ink/80">Corrijo lo técnico, ordeno la arquitectura de contenidos para las preguntas de tus clientes y medimos si la IA empieza a recomendarte.</p>
        <Link href={BOOK} className="mt-8 inline-flex items-center gap-2 bg-ink px-6 py-3.5 font-medium text-lime hover:bg-coal" data-event="meeting_started" data-event-id="geo-report">Agenda una reunión con Nelson <span aria-hidden>→</span></Link>
      </div>

      <SendToNelson refId={scan.ref} />
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4">
        <p className="max-w-3xl font-mono text-[10px] text-mute">{geoPage.disclaimer}</p>
        <button type="button" className="font-mono text-xs text-mute underline underline-offset-4 hover:text-lime" onClick={() => { setPhase("form"); setScan(null); setAsks([]); }}>Hacer otra auditoría</button>
      </div>
    </div>
  );
}

/* ───────── Formulario ───────── */

function Form({ f, more, setMore, set, setList, onSubmit }: {
  f: GeoInput; more: boolean; setMore: (v: boolean) => void;
  set: <K extends keyof GeoInput>(k: K, v: GeoInput[K]) => void; setList: (k: "keywords" | "competitors", n: number, v: string) => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}) {
  const kwOk = f.keywords.some((k) => k.trim());
  return (
    <form onSubmit={onSubmit} className="border hairline bg-coal p-6 md:p-10">
      <input type="text" name="url_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block"><span className="field-label">Sitio web *</span><input className="field" name="sitio" required inputMode="url" placeholder="tuempresa.cl" maxLength={200} value={f.website} onChange={(e) => set("website", e.target.value)} /></label>
        <label className="block"><span className="field-label">Marca o empresa *</span><input className="field" name="marca" required minLength={2} maxLength={80} placeholder="Nombre con que te conocen" value={f.brand} onChange={(e) => set("brand", e.target.value)} /></label>
      </div>
      <fieldset className="mt-6">
        <legend className="field-label">Tres servicios o productos, como los buscaría un cliente *</legend>
        <div className="grid gap-3 md:grid-cols-3">
          {f.keywords.map((k, n) => (
            <input key={n} className="field" aria-label={`Palabra clave ${n + 1}`} maxLength={80} required={n === 0} placeholder={["ej.: arriendo de maquinaria", "ej.: mantención de grúas", "ej.: venta de repuestos"][n]} value={k} onChange={(e) => setList("keywords", n, e.target.value)} />
          ))}
        </div>
      </fieldset>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <label className="block"><span className="field-label">País</span>
          <select className="field" value={f.country} onChange={(e) => set("country", e.target.value)}>{countries.map((c) => <option key={c.code} value={c.code} className="bg-ink">{c.label}</option>)}</select>
        </label>
        <label className="block"><span className="field-label">Ciudad o zona (opcional)</span><input className="field" maxLength={60} placeholder="ej.: Santiago" value={f.city} onChange={(e) => set("city", e.target.value)} /></label>
      </div>

      <button type="button" onClick={() => setMore(!more)} aria-expanded={more} className="mt-8 flex w-full items-center justify-between border-t hairline pt-5 text-left">
        <span><span className="font-display text-lg">Datos de tu negocio</span> <span className="font-mono text-[11px] text-lime">recomendado</span><span className="mt-1 block text-sm text-mute">Plataforma, público y competidores: el diagnóstico y las soluciones serán más precisos.</span></span>
        <span className="font-mono text-xl text-lime" aria-hidden>{more ? "−" : "+"}</span>
      </button>
      {more && (
        <div className="mt-6 space-y-6">
          <div className="grid gap-5 md:grid-cols-2">
            <label className="block"><span className="field-label">¿En qué está hecho tu sitio?</span>
              <select className="field" value={f.platform} onChange={(e) => set("platform", e.target.value as Platform)}>{platforms.map((p) => <option key={p.id} value={p.id} className="bg-ink">{p.label}</option>)}</select>
            </label>
            <label className="block"><span className="field-label">Industria</span><input className="field" maxLength={80} placeholder="ej.: construcción" value={f.industry} onChange={(e) => set("industry", e.target.value)} /></label>
          </div>
          <Choice label="¿A quién le vendes?" options={audiences} value={f.audience} onChange={(v) => set("audience", v as GeoInput["audience"])} />
          <label className="block"><span className="field-label">Cuéntame de tu negocio</span>
            <textarea className="field min-h-28" maxLength={600} placeholder="Qué vendes, a quién, en qué te diferencias. Sin datos personales." value={f.business} onChange={(e) => set("business", e.target.value)} />
          </label>
          <fieldset>
            <legend className="field-label">Competidores (opcional)</legend>
            <div className="grid gap-3 md:grid-cols-3">
              {f.competitors.map((c, n) => <input key={n} className="field" aria-label={`Competidor ${n + 1}`} maxLength={80} placeholder={`Competidor ${n + 1}`} value={c} onChange={(e) => setList("competitors", n, e.target.value)} />)}
            </div>
          </fieldset>
          <div className="grid gap-6 md:grid-cols-2">
            <Choice label="¿Publicas contenido o tienes blog?" options={yesNo} value={f.content} onChange={(v) => set("content", v as GeoInput["content"])} />
            <Choice label="¿Tienes perfil de empresa en Google?" options={yesNo} value={f.googleProfile} onChange={(v) => set("googleProfile", v as GeoInput["googleProfile"])} />
          </div>
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <button type="submit" disabled={!kwOk} className="btn-primary">Auditar mi visibilidad en IA <span aria-hidden>→</span></button>
        <p className="font-mono text-[11px] text-mute">Gratis · sin registro · 1 a 2 minutos</p>
      </div>
    </form>
  );
}

function Choice({ label, options, value, onChange }: { label: string; options: readonly { id: string; label: string }[]; value: string; onChange: (v: string) => void }) {
  return (
    <fieldset>
      <legend className="field-label">{label}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(value === o.id ? "" : o.id)}
            className={`border px-4 py-2.5 text-sm transition-colors ${value === o.id ? "border-lime bg-lime text-ink" : "hairline text-paper/80 hover:border-lime"}`}>{o.label}</button>
        ))}
      </div>
    </fieldset>
  );
}

/* ───────── Resultados ───────── */

function ScoreCard({ overall, tech, presence, pending, partial, host, brand, mentions, asked, perEngine }: { overall: number; tech: number; presence: number | null; pending: boolean; partial: boolean; host: string; brand: string; mentions: number; asked: number; perEngine: { e: Engine; asked: number; mentions: number }[] }) {
  const pct = Math.max(0, Math.min(100, overall));
  return (
    <section className="bg-coal p-7 md:p-12">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Visibilidad en IA · {host}</p>
      <div className="mt-6 grid items-center gap-10 md:grid-cols-[auto_1fr]">
        <div className="relative size-40 shrink-0" role="img" aria-label={`Puntaje ${overall} de 100`}>
          <svg viewBox="0 0 36 36" className="size-40 -rotate-90"><circle cx="18" cy="18" r="15.9" fill="none" stroke="currentColor" strokeOpacity=".12" strokeWidth="2.4" /><circle cx="18" cy="18" r="15.9" fill="none" stroke="#C1FF38" strokeWidth="2.4" strokeDasharray={`${pct} 100`} pathLength={100} /></svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center"><span className="font-display text-5xl">{overall}</span><span className="font-mono text-[10px] uppercase tracking-[0.16em] text-mute">{pending ? "calculando" : scoreBand(overall)}</span></div>
        </div>
        <div>
          <p className="font-display text-[clamp(1.6rem,3.4vw,2.6rem)] leading-tight">{pending ? `Preguntando a ${perEngine.map((x) => engineLabel[x.e]).join(" y ") || "la IA"} por ${brand}…` : presence === null ? `${brand}: preparación técnica de ${tech}/100.` : mentions ? `${brand} apareció en ${mentions} de ${asked} respuestas.` : `Ni ${perEngine.map((x) => engineLabel[x.e]).join(" ni ")} mencionaron a ${brand}.`}</p>
          {!pending && presence !== null && perEngine.length > 0 && (
            <ul className="mt-3 flex flex-wrap gap-2 font-mono text-[11px]">
              {perEngine.filter((x) => x.asked).map((x) => <li key={x.e} className={`border px-2 py-1 ${x.mentions ? "border-lime/60 text-lime" : "border-red-300/40 text-red-200"}`}>{engineLabel[x.e]}: {x.mentions}/{x.asked}</li>)}
            </ul>
          )}
          <dl className="mt-6 grid grid-cols-3 gap-px bg-paper/10 text-center">
            <div className="bg-ink p-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Técnico</dt><dd className="mt-1 font-display text-2xl">{tech}</dd></div>
            <div className="bg-ink p-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Presencia</dt><dd className="mt-1 font-display text-2xl">{presence ?? "—"}</dd></div>
            <div className="bg-ink p-4"><dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">Menciones</dt><dd className="mt-1 font-display text-2xl">{asked ? `${mentions}/${asked}` : "—"}</dd></div>
          </dl>
          <p className="mt-3 font-mono text-[10px] text-mute">Puntaje = 60 % técnico + 40 % presencia.{partial ? " Técnico parcial: no se pudo leer la portada." : ""} <a href="#como-se-calcula" className="underline underline-offset-2">Cómo se calcula</a></p>
        </div>
      </div>
    </section>
  );
}

function AnswerCard({ engine, a, brand }: { engine: Engine; a: AskState; brand: string }) {
  const [open, setOpen] = useState(false);
  const x = a.answer;
  return (
    <div className="flex flex-col bg-coal p-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-paper">{engineLabel[engine]}</p>
      {a.status === "wait" && <div className="mt-5"><Bar /><p className="mt-3 font-mono text-[11px] text-mute">{engineLabel[engine]} está buscando en la web…</p></div>}
      {a.status === "error" && <p className="mt-5 font-mono text-xs text-mute">No se pudo consultar a {engineLabel[engine]} esta vez.{a.why ? <span className="mt-1 block text-[10px] text-paper/40">Código: {a.why}</span> : null}</p>}
      {x && (
        <>
          <div className="mt-5 flex flex-wrap gap-2 font-mono text-[11px]">
            <Badge ok={x.mentioned}>{x.mentioned ? "Te menciona" : "No te menciona"}</Badge>
            <Badge ok={x.cited}>{x.cited ? "Cita tu sitio" : "No cita tu sitio"}</Badge>
            {!x.cited && x.seen && <Badge ok>Te vio en la búsqueda</Badge>}
          </div>
          {x.companies.length > 0 && (
            <>
              <p className="mt-5 field-label !mb-2">Recomendó</p>
              <ol className="space-y-1 text-sm">{x.companies.map((c, n) => <li key={c + n} className={norm(c).includes(norm(brand)) ? "text-lime" : "text-paper/80"}><span className="font-mono text-xs text-mute">{n + 1}.</span> {c}</li>)}</ol>
            </>
          )}
          {x.competitors.length > 0 && <p className="mt-3 text-xs text-mute">Tus competidores nombrados: {x.competitors.join(", ")}</p>}
          {x.sources.length > 0 && <p className="mt-4 text-xs leading-relaxed text-mute">Fuentes: {x.sources.slice(0, 6).join(" · ")}</p>}
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-auto pt-5 text-left font-mono text-xs text-lime underline-offset-4 hover:underline">{open ? "Ocultar respuesta" : "Ver respuesta completa"}</button>
          {open && <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-paper/75">{x.text}</p>}
        </>
      )}
    </div>
  );
}

const Badge = ({ ok, children }: { ok: boolean; children: React.ReactNode }) => (
  <span className={`border px-2 py-1 ${ok ? "border-lime/60 text-lime" : "border-red-300/40 text-red-200"}`}>{ok ? "✓" : "✕"} {children}</span>
);

const icon: Record<Check["status"], { t: string; c: string; label: string }> = {
  ok: { t: "✓", c: "text-lime", label: "Bien" },
  warn: { t: "!", c: "text-amber-300", label: "Mejorable" },
  fail: { t: "✕", c: "text-red-300", label: "Falta" },
  na: { t: "–", c: "text-mute", label: "Sin medir" },
};

function CheckRow({ c, platform }: { c: Check; platform: Platform }) {
  const [open, setOpen] = useState(c.status === "fail");
  const bad = c.status === "fail" || c.status === "warn";
  const on = fixFor(c.id, platform);
  return (
    <li className="py-4">
      <div className="flex items-start gap-4">
        <span className={`mt-0.5 w-5 shrink-0 text-center font-mono text-lg ${icon[c.status].c}`} aria-label={icon[c.status].label}>{icon[c.status].t}</span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <p className="font-medium">{c.label}</p>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-mute">peso {c.weight}</span>
          </div>
          <p className="mt-1 text-sm text-mute [overflow-wrap:anywhere]">{c.detail}</p>
          {bad && <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-2 py-1 font-mono text-xs text-lime underline-offset-4 hover:underline">{open ? "Ocultar solución" : "Cómo resolverlo"}</button>}
          {bad && open && (
            <div className="mt-3 border-l-2 border-lime/50 pl-4 text-sm leading-relaxed">
              <p className="text-mute">{fixes[c.id].why}</p>
              <p className="mt-2 text-paper/85">{fixes[c.id].fix}</p>
              {on && <p className="mt-2 text-paper/85"><span className="font-mono text-[11px] text-lime">{platforms.find((p) => p.id === platform)?.label}:</span> {on}</p>}
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

const impactTone = { alta: "text-red-200 border-red-300/40", media: "text-amber-200 border-amber-300/40", baja: "text-paper/70 border-paper/20" } as const;

function ReportBlock({ state, r }: { state: "idle" | "wait" | "done" | "error" | "off"; r: GeoReport | null }) {
  if (state === "idle") return null;
  if (state === "off" || state === "error") {
    return (
      <section className="bg-ink p-7 md:p-10">
        <p className="eyebrow">Diagnóstico</p>
        <p className="mt-3 max-w-3xl text-paper/80">{state === "off" ? "La consulta a la IA no está disponible en este momento. Los chequeos técnicos de arriba ya incluyen cómo resolver cada punto." : "No se pudo generar el diagnóstico con IA. Los chequeos técnicos de arriba ya incluyen cómo resolver cada punto."}</p>
      </section>
    );
  }
  if (state === "wait" || !r) return <section className="bg-ink p-7 md:p-10"><Wait label="Diagnóstico" text="Cruzando lo técnico con las respuestas de la IA y preparando las soluciones…" /></section>;
  return (
    <>
      <section className="bg-coal p-7 md:p-12">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">Diagnóstico</p>
        <p className="mt-4 max-w-3xl font-display text-[clamp(1.4rem,2.8vw,2.2rem)] leading-snug">{r.summary}</p>
        <ul className="mt-8 grid gap-px bg-paper/10 md:grid-cols-2">
          {r.diagnosis.map((d) => (
            <li key={d.area + d.finding} className="bg-ink p-6">
              <div className="flex items-center justify-between gap-3"><p className="font-display text-lg">{d.area}</p><span className={`border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] ${impactTone[d.impact]}`}>Impacto {d.impact}</span></div>
              <p className="mt-2 text-sm leading-relaxed text-mute">{d.finding}</p>
            </li>
          ))}
        </ul>
      </section>
      <section className="bg-ink p-7 md:p-10">
        <p className="eyebrow">La solución, paso a paso</p>
        <ol className="mt-6 grid gap-px bg-paper/10 lg:grid-cols-2">
          {r.solutions.map((s, n) => (
            <li key={s.title} className="bg-coal p-6">
              <div className="flex items-start justify-between gap-3"><p className="font-display text-xl leading-tight"><span className="font-mono text-xs text-lime">0{n + 1}</span> {s.title}</p><span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-mute">esfuerzo {s.effort}</span></div>
              <p className="mt-2 text-sm text-mute">{s.why}</p>
              <ul className="mt-4 space-y-2 text-sm text-paper/85">{s.steps.map((x) => <li key={x} className="flex gap-2"><span className="text-lime" aria-hidden>→</span>{x}</li>)}</ul>
              {s.onPlatform && <p className="mt-4 border-t hairline pt-3 text-sm text-paper/75"><span className="font-mono text-[11px] text-lime">En tu plataforma:</span> {s.onPlatform}</p>}
            </li>
          ))}
        </ol>
      </section>
      <section className="grid gap-px bg-paper/10 md:grid-cols-2">
        <div className="bg-ink p-7 md:p-10">
          <p className="eyebrow">Arquitectura de contenidos</p>
          <p className="mt-2 text-sm text-mute">Preguntas que tus clientes le hacen a la IA y la página que debería responderlas.</p>
          <ul className="mt-5 space-y-4">{r.contentPlan.map((c) => <li key={c.question}><p className="text-paper/90">«{c.question}»</p><p className="mt-1 text-sm text-mute">→ {c.page}</p></li>)}</ul>
        </div>
        <div className="bg-ink p-7 md:p-10">
          <p className="eyebrow">Menciones fuera de tu sitio</p>
          <p className="mt-2 text-sm text-mute">La IA confía en lo que otros dicen de ti.</p>
          <ul className="mt-5 space-y-3 text-paper/85">{r.offsite.map((o) => <li key={o} className="flex gap-2"><span className="text-lime" aria-hidden>→</span>{o}</li>)}</ul>
        </div>
      </section>
    </>
  );
}

/* ───────── Piezas ───────── */

const Bar = () => <div className="h-1 w-full overflow-hidden bg-paper/10"><div className="h-full w-1/3 bg-lime motion-safe:animate-[dxbar_1.4s_ease-in-out_infinite]" /></div>;

function Wait({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-lime">{label}</p>
      <p className="mt-4 font-display text-2xl">{text}</p>
      <div className="mt-6 max-w-md"><Bar /></div>
    </div>
  );
}

function Msg({ title, text, onBack }: { title: string; text: string; onBack: () => void }) {
  return (
    <div>
      <p className="font-display text-3xl">{title}</p>
      <p className="mt-3 text-mute">{text}</p>
      <div className="mt-8 flex flex-wrap gap-4"><Link href={BOOK} className="btn-primary">Agendar una reunión <span aria-hidden>→</span></Link><button type="button" onClick={onBack} className="btn-ghost">Volver</button></div>
    </div>
  );
}

function SendToNelson({ refId }: { refId: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/geo/send", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; message?: string };
      if (res.ok && data.ok) setState("sent");
      else { setState("error"); setMsg(data.message ?? "No se pudo enviar."); }
    } catch {
      setState("error");
      setMsg("No se pudo enviar.");
    }
  }
  if (state === "sent") return <div className="bg-coal p-7 md:p-10"><p className="font-display text-2xl">Listo. Nelson la recibió.</p><p className="mt-2 text-mute">Cuando agendes, llegará con tu auditoría leída.</p></div>;
  return (
    <form onSubmit={submit} className="bg-coal p-7 md:p-10">
      <p className="font-display text-2xl">¿Quieres que Nelson la revise antes de la reunión?</p>
      <p className="mt-2 text-sm text-mute">Opcional. Se la envío con tus datos de contacto.</p>
      <input type="hidden" name="ref" value={refId} />
      <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <label className="block"><span className="field-label">Nombre *</span><input className="field" name="name" required maxLength={80} autoComplete="name" /></label>
        <label className="block"><span className="field-label">Correo *</span><input className="field" type="email" name="email" required maxLength={254} autoComplete="email" /></label>
      </div>
      <label className="mt-5 flex items-start gap-3 text-sm text-mute"><input type="checkbox" name="consent" value="true" required className="mt-1 accent-[#C1FF38]" />{CONSENT}</label>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "sending"} className="btn-ghost">{state === "sending" ? "Enviando…" : "Enviar a Nelson"}</button>
        {state === "error" && <p className="text-sm text-red-300" role="alert">{msg}</p>}
      </div>
    </form>
  );
}
