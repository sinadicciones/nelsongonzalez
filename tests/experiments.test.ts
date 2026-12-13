import { test } from "node:test";
import assert from "node:assert/strict";
import { ACTIVE_EXPERIMENT, ALLOWED_EVENTS, EXPERIMENTS } from "../content/measurement.ts";

test("hay exactamente un experimento activo y es ACTIVE_EXPERIMENT", () => {
  const active = EXPERIMENTS.filter((e) => e.status === "activo");
  assert.equal(active.length, 1);
  assert.equal(active[0].id, ACTIVE_EXPERIMENT);
  assert.equal(active[0].endedAt, null);
});

test("los experimentos archivados conservan su ventana cerrada", () => {
  for (const e of EXPERIMENTS.filter((x) => x.status === "archivado")) {
    assert.ok(e.endedAt, `${e.id} sin endedAt`);
    assert.ok(!Number.isNaN(Date.parse(e.endedAt!)), `${e.id} endedAt inválido`);
  }
});

test("ids y claves de almacenamiento únicos (no se mezclan asignaciones)", () => {
  assert.equal(new Set(EXPERIMENTS.map((e) => e.id)).size, EXPERIMENTS.length);
  assert.equal(new Set(EXPERIMENTS.map((e) => e.storageKey)).size, EXPERIMENTS.length);
});

test("todas las métricas de los experimentos son eventos aceptados", () => {
  const allowed = new Set<string>(ALLOWED_EVENTS);
  for (const e of EXPERIMENTS) {
    for (const ev of [e.primary.event, ...e.secondary.map((s) => s.event)]) assert.ok(allowed.has(ev), `${e.id}: ${ev} no está en ALLOWED_EVENTS`);
  }
});
