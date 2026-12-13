import { test } from "node:test";
import assert from "node:assert/strict";
import { budgetOpen, budgets, industries, isModality, modalities, timelines, workModes } from "../content/leadForm.ts";

test("cada modalidad tiene pregunta, placeholder y rangos de presupuesto", () => {
  for (const m of modalities) {
    assert.ok(m.question.endsWith("?"), m.id);
    assert.ok(m.placeholder.length > 10, m.id);
    assert.ok(budgets[m.id].options.length >= 3, m.id);
  }
});

test("ids de opciones únicos en cada lista (el servidor valida contra ellos)", () => {
  const lists = [industries, timelines, workModes, ...modalities.map((m) => [...budgets[m.id].options, ...budgetOpen])];
  for (const l of lists) assert.equal(new Set(l.map((o) => o.id)).size, l.length);
});

test("el presupuesto siempre ofrece una salida sin cifra", () => {
  assert.ok(budgetOpen.some((o) => o.id === "no-se"));
});

test("isModality rechaza valores ajenos", () => {
  assert.equal(isModality("proyecto"), true);
  assert.equal(isModality("admin"), false);
  assert.equal(isModality(undefined), false);
});
