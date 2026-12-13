"use client";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";

type Msg = { role: "user" | "assistant"; content: string };

const ERR = "\u0000ERR:";
const ERRORS: Record<string, string> = {
  "no-configurado": "El asistente todavía no está activado en este entorno. Mientras tanto, puedes escribirle directo a Nelson o agendar una reunión en /agendar-reunion.",
  limite: "Alcanzaste el límite de preguntas por ahora. Vuelve en unos minutos o escríbele directo a Nelson.",
  "tope-diario": "El asistente llegó a su tope diario de preguntas (es un control de costo). Vuelve mañana o escríbele directo a Nelson.",
  ocupado: "El servicio de IA está ocupado. Prueba de nuevo en un momento.",
  rechazo: "No puedo responder esa pregunta. Pregúntame por la trayectoria, los proyectos o las skills de Nelson.",
  invalido: "No entendí la pregunta. Prueba con otra formulación (máximo 500 caracteres).",
  error: "Algo falló al responder. Prueba de nuevo.",
};

/** Convierte las rutas del sitio (/proyectos/avizora) y el correo en enlaces. */
function Linkify({ text }: { text: string }) {
  const parts = text.split(/(https?:\/\/[^\s)]*[^\s).,;:]|(?<![\w./:])\/[a-z0-9][a-z0-9\-/#]*[a-z0-9]|[\w.+-]+@[\w-]+\.[\w.]*[a-z])/gi);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          p.startsWith("http") ? <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="text-lime underline underline-offset-4">{p}</a>
          : p.includes("@") ? <a key={i} href={`mailto:${p}`} className="text-lime underline underline-offset-4">{p}</a> : <Link key={i} href={p} className="text-lime underline underline-offset-4">{p}</Link>
        ) : (
          <Fragment key={i}>{p}</Fragment>
        ),
      )}
    </>
  );
}

export function Assistant({ suggestions, dxRef, title = "Pregunta lo que necesites saber", intro = "Respondo solo con lo que este sitio publica. Si un dato no está, te lo digo y te indico cómo pedírselo a Nelson." }: { suggestions: string[]; dxRef?: string; title?: string; intro?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight });
  }, [msgs]);
  useEffect(() => () => abortRef.current?.abort(), []);

  async function ask(q: string) {
    const question = q.trim().slice(0, 500);
    if (!question || busy) return;
    setError(null);
    setInput("");
    const history: Msg[] = [...msgs.filter((m) => m.content), { role: "user", content: question }];
    setMsgs([...history, { role: "assistant", content: "" }]);
    setBusy(true);
    track("assistant_question", { id: history.length });
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, dx: dxRef }),
        signal: ctrl.signal,
      });
      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? "error");
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let text = "";
      for (;;) {
        const { value, done } = await reader.read();
        if (done) break;
        text += dec.decode(value, { stream: true });
        const at = text.indexOf(ERR);
        const visible = at >= 0 ? text.slice(0, at) : text;
        setMsgs([...history, { role: "assistant", content: visible }]);
      }
      const at = text.indexOf(ERR);
      if (at >= 0) {
        const code = text.slice(at + ERR.length);
        setError(ERRORS[code] ?? ERRORS.error);
        if (!text.slice(0, at).trim()) setMsgs(history.slice(0, -1));
        track("assistant_error", { status: code });
      } else {
        track("assistant_answer", { id: history.length });
      }
    } catch (e) {
      if ((e as Error).name === "AbortError") return;
      const code = (e as Error).message;
      setError(ERRORS[code] ?? ERRORS.error);
      setMsgs(history.slice(0, -1));
      setInput(question);
      track("assistant_error", { status: code });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col border hairline bg-ink">
      <div ref={logRef} className="max-h-[60vh] min-h-[16rem] overflow-y-auto p-6 md:p-8" aria-live="polite" aria-busy={busy}>
        {msgs.length === 0 ? (
          <div>
            <p className="eyebrow text-lime">{title}</p>
            <p className="mt-4 max-w-xl text-paper/70">{intro}</p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <li key={s}>
                  <button type="button" onClick={() => ask(s)} className="border hairline px-3 py-2 text-left text-sm text-paper/80 transition-colors hover:border-lime hover:text-lime focus-visible:outline focus-visible:outline-2 focus-visible:outline-lime">
                    {s}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <ol className="space-y-6">
            {msgs.map((m, i) => (
              <li key={i} className={m.role === "user" ? "ml-auto max-w-[85%] border border-lime/30 bg-lime/5 px-4 py-3" : "max-w-[92%]"}>
                <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{m.role === "user" ? "Tú" : "Asistente · IA"}</p>
                {m.content ? (
                  <p className="whitespace-pre-wrap leading-relaxed text-paper/90"><Linkify text={m.content} /></p>
                ) : (
                  <p className="font-mono text-sm text-mute" role="status">Revisando el contenido del sitio…</p>
                )}
              </li>
            ))}
          </ol>
        )}
        {error && <p role="alert" className="mt-6 border border-amber-400/40 bg-amber-400/5 px-4 py-3 text-sm text-amber-200">{error}</p>}
      </div>
      <form
        className="flex gap-2 border-t hairline p-4"
        onSubmit={(e) => {
          e.preventDefault();
          ask(input);
        }}
      >
        <div className="hp" aria-hidden><label>No completar <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <label className="sr-only" htmlFor="assistant-q">Tu pregunta</label>
        <input
          id="assistant-q"
          className="field flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          placeholder="Escribe tu pregunta"
          autoComplete="off"
          disabled={busy}
        />
        <button type="submit" className="btn-primary shrink-0" disabled={busy || !input.trim()}>
          {busy ? "…" : "Preguntar"}
        </button>
      </form>
    </div>
  );
}
