"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { gmailComposeUrl, mailtoUrl, type Candidate, type Fingerprint, type ProspectEmail } from "@/content/prospect";

type Opp = Candidate & { why: string };
type Analysis = { business: { name: string; what: string; audience: string; sector: string; country: string }; summary: string; opportunities: Opp[]; angle: string };
export type Loaded = { id: number; url: string; contactName: string; contactEmail: string; notes: string; fingerprint: Fingerprint; analysis: Analysis; candidates: Candidate[]; email: ProspectEmail | null; credits: number };
type Recent = { id: number; domain: string; name: string; contact: string | null; hasEmail: boolean; created_at: string };

const STEPS = ["Abriendo el sitio con un navegador real…", "Esperando que carguen los scripts (píxeles, chat, analítica)…", "Leyendo robots.txt, sitemap y llms.txt…", "Armando la huella digital…", "Buscando oportunidades con evidencia…"];

function Chips({ label, items, empty = "No detectado" }: { label: string; items: string[]; empty?: string }) {
  return (
    <div>
      <p className="field-label">{label}</p>
      <div className="flex flex-wrap gap-1.5">
        {items.length ? items.map((i) => <span key={i} className="border border-lime/40 px-2 py-0.5 text-xs text-lime">{i}</span>) : <span className="border hairline px-2 py-0.5 text-xs text-mute">{empty}</span>}
      </div>
    </div>
  );
}

const yes = (v: boolean, a = "Sí", b = "No detectado") => (v ? a : b);

function Copy({ text, label = "Copiar" }: { text: string; label?: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button type="button" className="border hairline px-3 py-1.5 text-xs hover:border-lime hover:text-lime"
      onClick={async () => { await navigator.clipboard.writeText(text).catch(() => {}); setOk(true); setTimeout(() => setOk(false), 1500); }}>
      {ok ? "Copiado ✓" : label}
    </button>
  );
}

export function ProspectTool({ initial, recent, account }: { initial: Loaded | null; recent: Recent[]; account: string }) {
  const router = useRouter();
  const [url, setUrl] = useState(initial?.url ?? "");
  const [contactName, setContactName] = useState(initial?.contactName ?? "");
  const [contactEmail, setContactEmail] = useState(initial?.contactEmail ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");
  const [data, setData] = useState<Loaded | null>(initial);
  const [busy, setBusy] = useState<"" | "scan" | "email">("");
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [aiNote, setAiNote] = useState("");
  const [selected, setSelected] = useState<string[]>(initial?.email?.opportunities ?? initial?.analysis.opportunities.slice(0, 2).map((o) => o.id) ?? []);
  const [tone, setTone] = useState<"tu" | "usted">("tu");
  const [extra, setExtra] = useState("");
  const [email, setEmail] = useState<ProspectEmail | null>(initial?.email ?? null);
  const [subject, setSubject] = useState(0);
  const [body, setBody] = useState(initial?.email?.body ?? "");

  useEffect(() => {
    if (busy !== "scan") return;
    setStep(0);
    const t = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 6000);
    return () => clearInterval(t);
  }, [busy]);

  async function scan(e: React.FormEvent) {
    e.preventDefault();
    setBusy("scan"); setError(""); setAiNote(""); setEmail(null); setBody("");
    try {
      const r = await fetch("/api/admin/prospects", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ url, contactName, contactEmail, notes }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 401) { router.push("/admin/login"); return; }
      if (!r.ok) { setError(`${j.message ?? "No se pudo escanear."}${j.detail ? ` (${j.detail})` : ""}`); return; }
      const loaded: Loaded = { id: j.id, url, contactName, contactEmail, notes, fingerprint: j.fingerprint, analysis: j.analysis, candidates: j.candidates, email: null, credits: j.credits };
      setData(loaded);
      setSelected(j.analysis.opportunities.slice(0, 2).map((o: Opp) => o.id));
      if (j.aiError) setAiNote(`La interpretación con IA no estuvo disponible (${j.aiError}): se muestran las oportunidades por reglas.`);
      // La URL queda con el id: recargar o compartir la pestaña abre este mismo prospecto.
      router.replace(`/admin/prospectos?id=${j.id}`, { scroll: false });
    } catch {
      setError("Se cortó la conexión. Intenta de nuevo.");
    } finally {
      setBusy("");
    }
  }

  async function generate() {
    if (!data) return;
    setBusy("email"); setEmailError("");
    try {
      const r = await fetch(`/api/admin/prospects/${data.id}/email`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ selected, tone, extra, contactName, contactEmail }) });
      const j = await r.json().catch(() => ({}));
      if (r.status === 401) { router.push("/admin/login"); return; }
      if (!r.ok) { setEmailError(`${j.message ?? "No se pudo generar el email."}${j.detail ? ` (${j.detail})` : ""}`); return; }
      setEmail(j.email); setBody(j.email.body); setSubject(0);
      router.refresh();
    } catch {
      setEmailError("Se cortó la conexión. Intenta de nuevo.");
    } finally {
      setBusy("");
    }
  }

  async function remove(id: number) {
    if (!confirm("¿Borrar este prospecto y todo lo guardado sobre él?")) return;
    await fetch(`/api/admin/prospects/${id}`, { method: "DELETE" });
    if (data?.id === id) { setData(null); setEmail(null); window.history.replaceState(null, "", "/admin/prospectos"); }
    router.refresh();
  }

  const f = data?.fingerprint;
  const a = data?.analysis;
  const subj = email?.subjects[subject] ?? "";

  return (
    <div className="mt-10 grid gap-10 xl:grid-cols-[minmax(0,1fr)_300px]">
      <div className="space-y-8">
        <form onSubmit={scan} className="grid gap-4 border hairline p-6 md:grid-cols-2">
          <label className="md:col-span-2">
            <span className="field-label">URL del sitio de la empresa</span>
            <input className="field" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="empresa.cl" required inputMode="url" />
          </label>
          <label>
            <span className="field-label">Nombre del contacto (opcional)</span>
            <input className="field" value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="Para el saludo" />
          </label>
          <label>
            <span className="field-label">Correo del contacto (opcional)</span>
            <input className="field" type="email" value={contactEmail} onChange={(e) => setContactEmail(e.target.value)} placeholder="Para abrir Gmail con el destinatario" />
          </label>
          <label className="md:col-span-2">
            <span className="field-label">Notas (opcional, solo para ti)</span>
            <input className="field" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Ej.: lo vi en Avizora, rubro logística, licitó en noviembre" />
          </label>
          <div className="flex flex-wrap items-center gap-4 md:col-span-2">
            <button className="btn-primary" disabled={!!busy}>{busy === "scan" ? "Escaneando…" : "Escanear sitio"}</button>
            <span className="text-xs text-mute">Cada escaneo usa ~5 créditos de ZenRows (25 si el sitio bloquea y hay que usar proxy residencial).</span>
          </div>
          {busy === "scan" && <p className="text-sm text-lime md:col-span-2" aria-live="polite">{STEPS[step]}</p>}
          {error && <p role="alert" className="border border-red-400/50 p-3 text-sm text-red-200 md:col-span-2">{error}</p>}
        </form>

        {f && a && (
          <>
            <section className="border hairline p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="eyebrow">Empresa</p>
                  <h2 className="mt-1 text-3xl">{a.business.name}</h2>
                  <a href={f.finalUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-lime underline-offset-4 hover:underline">{f.domain}</a>
                </div>
                <p className="text-xs text-mute">Leído con {f.fetchedWith} · {data!.credits} créditos aprox.</p>
              </div>
              {aiNote && <p className="mt-4 text-sm text-mute">{aiNote}</p>}
              {a.summary && <p className="mt-4 text-paper/85">{a.summary}</p>}
              <dl className="mt-4 grid gap-3 text-sm md:grid-cols-2">
                {a.business.what && <div><dt className="text-mute">Qué ofrece</dt><dd>{a.business.what}</dd></div>}
                {a.business.audience && <div><dt className="text-mute">A quién</dt><dd>{a.business.audience}</dd></div>}
                {a.business.sector && <div><dt className="text-mute">Rubro</dt><dd>{a.business.sector}</dd></div>}
                {a.angle && <div><dt className="text-mute">Ángulo de entrada</dt><dd>{a.angle}</dd></div>}
              </dl>
            </section>

            <section className="border hairline p-6">
              <h2 className="text-xl">Huella digital</h2>
              <p className="mt-1 text-xs text-mute">Lo detectado en la portada tras cargar el JavaScript. «No detectado» no significa que no exista en otras páginas.</p>
              <div className="mt-5 grid gap-5 md:grid-cols-2">
                <Chips label="Plataforma" items={f.platforms} />
                <Chips label="Medición y publicidad" items={f.tracking} />
                <Chips label="Email marketing / CRM" items={f.marketing} />
                <Chips label="Redes enlazadas" items={f.socials} />
                <Chips label="Contacto" items={[f.whatsapp && "WhatsApp", f.phone && "Teléfono clicable", f.forms > 0 && `${f.forms} formulario(s)`, ...f.chat, ...f.booking].filter(Boolean) as string[]} />
                <Chips label="Venta y contenido" items={[f.ecommerce && "Ecommerce", f.blog && "Blog / recursos", f.newsletter && "Newsletter"].filter(Boolean) as string[]} />
              </div>
              <div className="mt-6 grid gap-x-6 gap-y-2 text-sm md:grid-cols-3">
                <p><span className="text-mute">Título:</span> {f.title || "—"}</p>
                <p><span className="text-mute">Meta descripción:</span> {yes(!!f.description)}</p>
                <p><span className="text-mute">H1:</span> {f.h1}</p>
                <p><span className="text-mute">Palabras en portada:</span> {f.words}</p>
                <p><span className="text-mute">HTTPS:</span> {yes(f.https)}</p>
                <p><span className="text-mute">Sitemap:</span> {yes(f.sitemap)}</p>
                <p><span className="text-mute">Datos estructurados:</span> {f.jsonLdTypes.slice(0, 4).join(", ") || "No detectado"}</p>
                <p><span className="text-mute">llms.txt:</span> {yes(f.llms)}</p>
                <p><span className="text-mute">Bots de IA bloqueados:</span> {f.aiAgentsBlocked.join(", ") || "Ninguno"}</p>
                {f.businessEmails.length > 0 && <p className="md:col-span-3"><span className="text-mute">Correos corporativos publicados:</span> {f.businessEmails.join(", ")}</p>}
              </div>
            </section>

            <section className="border hairline p-6">
              <h2 className="text-xl">Oportunidades</h2>
              <p className="mt-1 text-xs text-mute">Marca las que quieres usar en el email (recomendado: una o dos).</p>
              <ul className="mt-5 space-y-3">
                {a.opportunities.map((o) => {
                  const on = selected.includes(o.id);
                  return (
                    <li key={o.id}>
                      <label className={`flex cursor-pointer gap-4 border p-4 transition-colors ${on ? "border-lime/60 bg-lime/[0.04]" : "hairline"}`}>
                        <input type="checkbox" className="mt-1 accent-[#c1ff38]" checked={on} onChange={() => setSelected((s) => (on ? s.filter((x) => x !== o.id) : [...s, o.id]))} />
                        <span>
                          <span className="eyebrow">{o.area}</span>
                          <span className="mt-1 block font-medium">{o.title}</span>
                          <span className="mt-1 block text-sm text-paper/80">{o.why}</span>
                          <span className="mt-1 block text-xs text-mute">Evidencia: {o.evidence}</span>
                          <span className="mt-1 block text-xs text-mute">Te conecta con: {o.links.join(" · ")}</span>
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
              {data!.candidates.length > a.opportunities.length && (
                <details className="mt-4 text-sm">
                  <summary className="cursor-pointer text-mute">Otras señales detectadas ({data!.candidates.length - a.opportunities.length})</summary>
                  <ul className="mt-3 space-y-2 text-paper/75">
                    {data!.candidates.filter((c) => !a.opportunities.some((o) => o.id === c.id)).map((c) => <li key={c.id}><b>{c.title}.</b> {c.evidence}</li>)}
                  </ul>
                </details>
              )}
            </section>

            <section className="border hairline p-6">
              <h2 className="text-xl">Email de aproximación</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-[auto_1fr]">
                <fieldset>
                  <legend className="field-label">Trato</legend>
                  <div className="flex gap-2">
                    {(["tu", "usted"] as const).map((t) => (
                      <button key={t} type="button" onClick={() => setTone(t)} className={`border px-3 py-2 text-sm ${tone === t ? "border-lime text-lime" : "hairline"}`}>{t === "tu" ? "Tú (cercano)" : "Usted (formal)"}</button>
                    ))}
                  </div>
                </fieldset>
                <label>
                  <span className="field-label">Indicación extra (opcional)</span>
                  <input className="field" value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="Ej.: menciona que también trabajo en Viña del Mar" maxLength={400} />
                </label>
              </div>
              <button type="button" className="btn-primary mt-5" onClick={generate} disabled={!!busy || !selected.length}>
                {busy === "email" ? "Redactando…" : email ? "Regenerar email" : "Generar email"}
              </button>
              {busy === "email" && <p className="mt-3 text-sm text-lime" aria-live="polite">Redactando el email con la información de su sitio y tu experiencia. Puede tardar hasta un minuto…</p>}
              {!selected.length && <p className="mt-3 text-sm text-mute">Marca al menos una oportunidad para generar el email.</p>}
              {emailError && <p role="alert" className="mt-3 border border-red-400/50 p-3 text-sm text-red-200">{emailError}</p>}

              {email && (
                <div className="mt-8 space-y-5">
                  <div>
                    <p className="field-label">Asunto</p>
                    <div className="space-y-2">
                      {email.subjects.map((s, i) => (
                        <label key={i} className={`flex cursor-pointer items-center justify-between gap-3 border px-3 py-2 text-sm ${i === subject ? "border-lime/60" : "hairline"}`}>
                          <span className="flex items-center gap-3"><input type="radio" name="subject" checked={i === subject} onChange={() => setSubject(i)} className="accent-[#c1ff38]" />{s}</span>
                          <Copy text={s} />
                        </label>
                      ))}
                    </div>
                  </div>
                  <label className="block">
                    <span className="field-label">Cuerpo (puedes editarlo antes de copiar)</span>
                    <textarea className="field min-h-[360px] font-[inherit] text-sm leading-relaxed" value={body} onChange={(e) => setBody(e.target.value)} />
                  </label>
                  <div className="flex flex-wrap items-center gap-3">
                    <a className="btn-primary" href={gmailComposeUrl({ to: contactEmail || undefined, subject: subj, body, account: account || undefined })} target="_blank" rel="noopener noreferrer">Abrir en Gmail</a>
                    <Copy text={body} label="Copiar cuerpo" />
                    <Copy text={`${subj}\n\n${body}`} label="Copiar asunto + cuerpo" />
                    <a className="text-sm text-mute underline-offset-4 hover:text-paper hover:underline" href={mailtoUrl({ to: contactEmail || undefined, subject: subj, body })}>Abrir en otra app de correo</a>
                  </div>
                  <p className="text-xs text-mute">Gmail se abre con todo listo; revisas y envías tú. Enlace usado: {email.link}{!contactEmail && " · Sin correo de contacto: Gmail se abrirá sin destinatario."}</p>
                </div>
              )}
            </section>
          </>
        )}
      </div>

      <aside className="xl:sticky xl:top-28 xl:self-start">
        <div className="flex items-center justify-between">
          <h2 className="eyebrow">Escaneados</h2>
          {data && <Link href="/admin/prospectos" className="text-xs text-lime" onClick={() => { setData(null); setEmail(null); setUrl(""); setContactName(""); setContactEmail(""); setNotes(""); }}>+ Nuevo</Link>}
        </div>
        {recent.length ? (
          <ul className="mt-4 max-h-[70vh] space-y-1 overflow-y-auto pr-1">
            {recent.map((r) => (
              <li key={r.id} className={`group flex items-center justify-between gap-2 border px-3 py-2 text-sm ${data?.id === r.id ? "border-lime/60" : "hairline"}`}>
                <Link href={`/admin/prospectos?id=${r.id}`} className="min-w-0 flex-1">
                  <span className="block truncate">{r.name}</span>
                  <span className="block truncate text-xs text-mute">{r.domain}{r.contact ? ` · ${r.contact}` : ""}{r.hasEmail ? " · ✉" : ""}</span>
                </Link>
                <button type="button" aria-label={`Borrar ${r.domain}`} onClick={() => remove(r.id)} className="text-mute opacity-60 hover:text-red-300 group-hover:opacity-100">×</button>
              </li>
            ))}
          </ul>
        ) : <p className="mt-4 text-sm text-mute">Todavía no hay prospectos.</p>}
        <p className="mt-4 text-xs text-mute">Se guardan 12 meses o hasta que los borres. Solo datos de la empresa y el contacto que tú anotes; no se comparten con nadie.</p>
      </aside>
    </div>
  );
}
