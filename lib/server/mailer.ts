import "server-only";
import type { EmailOut } from "@/lib/email/templates";
import { db } from "./db";
import { env } from "./env";

type SendOpts = {
  to: string;
  email: EmailOut;
  idempotencyKey: string;
  unsubUrl?: string;
  /** Unsubscribe de un clic (RFC 8058). */
  oneClickUrl?: string;
  replyTo?: string;
  variant?: string;
};

export type SendResult = { ok: true; id: string | null } | { ok: false; error: string };

/** Envía con la API REST de Resend. Registra cada intento en email_log (sin contenido). */
export async function send({ to, email, idempotencyKey, unsubUrl, oneClickUrl, replyTo, variant }: SendOpts): Promise<SendResult> {
  if (!env.resendKey || !env.from) return { ok: false, error: "Resend no configurado" };
  const headers: Record<string, string> = {};
  if (unsubUrl || oneClickUrl) {
    headers["List-Unsubscribe"] = `<${oneClickUrl ?? unsubUrl}>`;
    if (oneClickUrl) headers["List-Unsubscribe-Post"] = "List-Unsubscribe=One-Click";
  }
  let result: SendResult;
  if (env.dryRun) {
    result = { ok: true, id: null };
  } else {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${env.resendKey}`, "Content-Type": "application/json", "Idempotency-Key": idempotencyKey.slice(0, 256) },
        body: JSON.stringify({
          from: env.from,
          to: [to],
          subject: email.subject,
          html: email.html,
          text: email.text,
          reply_to: replyTo || env.replyTo || undefined,
          headers: Object.keys(headers).length ? headers : undefined,
          tags: [{ name: "flow", value: email.flow }],
        }),
        signal: AbortSignal.timeout(10_000),
      });
      const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string; name?: string };
      result = res.ok ? { ok: true, id: data.id ?? null } : { ok: false, error: `${res.status} ${data.name ?? ""} ${data.message ?? ""}`.trim().slice(0, 300) };
    } catch (e) {
      result = { ok: false, error: (e as Error).message.slice(0, 300) };
    }
  }
  try {
    await db()`insert into email_log (email, flow, subject, variant, resend_id, status) values (${to}, ${email.flow}, ${email.subject}, ${variant ?? null}, ${result.ok ? result.id : null}, ${result.ok ? (env.dryRun ? "dry-run" : "sent") : "error"})`;
  } catch {}
  return result;
}
