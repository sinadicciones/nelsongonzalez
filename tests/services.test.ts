import { test } from "node:test";
import assert from "node:assert/strict";
import { services, projectOffers, getService, serviceFaq } from "../content/services.ts";
import { isModality } from "../content/leadForm.ts";
import { projects } from "../content/projects.ts";
import { metrics } from "../content/metrics.ts";

test("cada servicio tiene slug único y una modalidad válida del formulario", () => {
  assert.equal(new Set(services.map((s) => s.slug)).size, services.length);
  assert.equal(new Set(services.map((s) => s.modality)).size, services.length);
  for (const s of services) assert.ok(isModality(s.modality), s.slug);
});

test("la evidencia apunta a proyectos y métricas existentes", () => {
  for (const s of services) {
    for (const p of s.proof) assert.ok(projects.some((x) => x.slug === p.project), `${s.slug} → ${p.project}`);
    for (const m of s.metrics) assert.ok(metrics.some((x) => x.id === m), `${s.slug} → ${m}`);
  }
});

test("cada proyecto tiene su bloque «¿Qué podemos construir?» con un servicio real", () => {
  for (const p of projects) {
    const o = projectOffers[p.slug];
    assert.ok(o, p.slug);
    assert.ok(getService(o.service), `${p.slug} → ${o.service}`);
  }
});

test("cada servicio publica solo un valor de entrada, y la FAQ coincide con él", () => {
  const faq = serviceFaq.find((f) => f.q === "¿Cuánto cuesta?")!.a;
  for (const s of services) {
    assert.ok(s.priceFrom.amount > 0, s.slug);
    assert.ok(faq.includes(`$${s.priceFrom.amount.toLocaleString("es-CL")}`), s.slug);
  }
  assert.doesNotMatch(JSON.stringify(services.map(({ priceFrom, ...rest }) => rest)), /\$\s?\d|USD|CLP/);
});

test("las cifras de los proyectos enlazan a métricas existentes", () => {
  for (const p of projects) for (const r of p.reportedResults) if (r.metric) assert.ok(metrics.some((m) => m.id === r.metric), `${p.slug} → ${r.metric}`);
});
