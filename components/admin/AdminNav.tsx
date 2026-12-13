import Link from "next/link";

const ITEMS = [
  { href: "/admin", label: "Estadísticas" },
  { href: "/admin/prospectos", label: "Prospectos y email" },
];

export function AdminNav({ current }: { current: string }) {
  return (
    <div className="container-x mb-10 flex flex-wrap items-center justify-between gap-4 border-b hairline pb-5">
      <div className="flex items-center gap-2">
        <span className="eyebrow mr-4 text-lime">Panel privado</span>
        {ITEMS.map((i) => (
          <Link key={i.href} href={i.href} aria-current={current === i.href ? "page" : undefined}
            className={`border px-3 py-1.5 text-sm transition-colors ${current === i.href ? "border-lime text-lime" : "hairline text-paper/75 hover:text-paper"}`}>
            {i.label}
          </Link>
        ))}
      </div>
      <form action="/api/admin/logout" method="post">
        <button className="text-sm text-mute underline-offset-4 hover:text-paper hover:underline">Cerrar sesión</button>
      </form>
    </div>
  );
}
