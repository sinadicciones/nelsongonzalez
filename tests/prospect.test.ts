import { test } from "node:test";
import assert from "node:assert/strict";
import { candidates, fingerprint, gmailComposeUrl, prospectUrl, type SiteExtras } from "../content/prospect.ts";

const EXTRAS: SiteExtras = { robotsFound: true, aiAgentsBlocked: [], sitemap: true, llms: false };
const meta = { url: "https://tienda.cl/", finalUrl: "https://tienda.cl/", status: 200, fetchedWith: "test" };

const SHOP = `<html lang="es"><head><title>Tienda de café de especialidad en Chile</title>
<meta name="viewport" content="width=device-width"><link rel="canonical" href="https://tienda.cl/">
<script src="https://cdn.shopify.com/s/files/theme.js"></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ABC1234"></script>
</head><body><h1>Café recién tostado</h1><a href="/cart">Carrito</a><a href="https://instagram.com/tiendacafe">IG</a>
<a href="mailto:ventas@tienda.cl">ventas@tienda.cl</a><a href="mailto:juan.perez@gmail.com">Juan</a>
<img src="a.jpg"><p>Vendemos café de origen.</p></body></html>`;

test("la huella detecta plataforma, medición, ecommerce y solo correos de rol", () => {
  const f = fingerprint(SHOP, meta, EXTRAS);
  assert.deepEqual(f.platforms, ["Shopify"]);
  assert.ok(f.tracking.includes("Google Analytics 4"));
  assert.ok(!f.tracking.includes("Píxel de Meta"));
  assert.equal(f.ecommerce, true);
  assert.deepEqual(f.socials, ["Instagram"]);
  assert.deepEqual(f.businessEmails, ["ventas@tienda.cl"]);
  assert.equal(f.domain, "tienda.cl");
  assert.equal(f.h1, 1);
});

test("las oportunidades salen de la evidencia y no repiten lo que ya existe", () => {
  const ids = candidates(fingerprint(SHOP, meta, EXTRAS)).map((c) => c.id);
  assert.ok(ids.includes("pixeles"), "tienda sin píxeles");
  assert.ok(ids.includes("carritos"), "tienda sin email marketing");
  assert.ok(!ids.includes("medicion"), "ya tiene GA4");
  assert.ok(!ids.includes("https"));
  const full = fingerprint(SHOP.replace("</head>", `<script src="https://connect.facebook.net/en_US/fbevents.js"></script><script src="https://static.klaviyo.com/onsite/js/klaviyo.js"></script></head>`), meta, EXTRAS);
  const ids2 = candidates(full).map((c) => c.id);
  assert.ok(!ids2.includes("pixeles") && !ids2.includes("carritos"));
});

test("sitio bloqueando bots de IA genera la oportunidad de visibilidad", () => {
  const c = candidates(fingerprint(SHOP, meta, { ...EXTRAS, aiAgentsBlocked: ["GPTBot"] })).find((x) => x.id === "ia");
  assert.ok(c && c.evidence.includes("GPTBot"));
});

test("URL del prospecto y enlace de Gmail", () => {
  assert.equal(prospectUrl("empresa.cl/contacto#x"), "https://empresa.cl/contacto");
  for (const bad of ["", "ftp://x.cl", "https://u:p@x.cl", "nada"]) assert.equal(prospectUrl(bad), null, bad);
  const u = new URL(gmailComposeUrl({ to: "a@b.cl", subject: "Hola ñ", body: "Línea 1\nLínea 2", account: "yo@x.cl" }));
  assert.equal(u.hostname, "mail.google.com");
  assert.equal(u.searchParams.get("su"), "Hola ñ");
  assert.equal(u.searchParams.get("body"), "Línea 1\nLínea 2");
  assert.equal(u.searchParams.get("to"), "a@b.cl");
  assert.equal(u.searchParams.get("authuser"), "yo@x.cl");
});
