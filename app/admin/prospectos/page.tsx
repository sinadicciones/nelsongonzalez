import { AdminNav } from "@/components/admin/AdminNav";
import { ProspectTool, type Loaded } from "@/components/admin/ProspectTool";
import { candidates, type Fingerprint, type ProspectEmail } from "@/content/prospect";
import { requireAdmin } from "@/lib/server/admin";
import { db, ensureSchema } from "@/lib/server/db";
import { configured, env } from "@/lib/server/env";
import type { Analysis } from "@/lib/server/prospect-ai";

export const dynamic = "force-dynamic";

type Row = { id: number; url: string; domain: string; contact_name: string | null; contact_email: string | null; notes: string | null; fingerprint: Fingerprint; analysis: Analysis | null; email: ProspectEmail | null; credits: number; created_at: string };

export default async function Prospectos({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  await requireAdmin();
  const { id } = await searchParams;
  const c = configured();
  let recent: { id: number; domain: string; name: string; contact: string | null; hasEmail: boolean; created_at: string }[] = [];
  let loaded: Loaded | null = null;
  if (c.database) {
    await ensureSchema();
    const sql = db();
    recent = ((await sql`select id, domain, analysis->'business'->>'name' as name, contact_name, email is not null as has_email, created_at
      from prospects order by created_at desc limit 40`) as { id: number; domain: string; name: string | null; contact_name: string | null; has_email: boolean; created_at: string }[])
      .map((r) => ({ id: r.id, domain: r.domain, name: r.name ?? r.domain, contact: r.contact_name, hasEmail: r.has_email, created_at: r.created_at }));
    const n = Number(id);
    if (Number.isInteger(n) && n > 0) {
      const [r] = (await sql`select * from prospects where id = ${n}`) as Row[];
      if (r && r.analysis) loaded = {
        id: r.id, url: r.url, contactName: r.contact_name ?? "", contactEmail: r.contact_email ?? "", notes: r.notes ?? "",
        fingerprint: r.fingerprint, analysis: r.analysis, candidates: candidates(r.fingerprint), email: r.email, credits: r.credits,
      };
    }
  }
  return (
    <>
      <AdminNav current="/admin/prospectos" />
      <div className="container-x">
        <h1 className="font-display text-4xl">Prospectos y email de aproximación</h1>
        <p className="mt-2 max-w-3xl text-sm text-mute">
          Pega la URL de una empresa (por ejemplo, desde Avizora). El sitio se lee con ZenRows (navegador real), se arma su huella digital, se detectan oportunidades con evidencia y se redacta un email personalizado para copiar o abrir en Gmail. Nada se envía automáticamente.
        </p>
        {(!c.zenrows || !c.gemini || !c.database) && (
          <p className="mt-6 border border-lime/40 p-4 text-sm text-paper/85">
            Falta configurar: {[!c.database && "DATABASE_URL", !c.zenrows && "ZENROWS_API_KEY", !c.gemini && "GEMINI_API_KEY"].filter(Boolean).join(", ")}.
          </p>
        )}
        <ProspectTool key={loaded?.id ?? "nuevo"} initial={loaded} recent={recent} account={env.adminEmail} />
      </div>
    </>
  );
}
