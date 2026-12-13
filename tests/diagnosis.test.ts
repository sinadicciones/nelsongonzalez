import { test } from "node:test";
import assert from "node:assert/strict";
import { questions, sanitizeAnswers, visibleQuestions } from "../content/diagnosis.ts";

const base = { business: "Distribuimos insumos", audience: "b2b", challenge: "clientes", goal: "Más reuniones", team: "no", looking: "proyecto" };

test("respuestas completas se aceptan y se limpian", () => {
  const a = sanitizeAnswers({ ...base, tools: ["crm", "inventado", "crm"], extra: "x" });
  assert.ok(a);
  assert.deepEqual(a.tools, ["crm"]);
  assert.equal("extra" in a, false);
});

test("faltan respuestas obligatorias u opciones inválidas → rechazo", () => {
  assert.equal(sanitizeAnswers({ ...base, goal: "" }), null);
  assert.equal(sanitizeAnswers({ ...base, audience: "marte" }), null);
});

test("«No lo tengo claro» pide una pregunta extra y obligatoria", () => {
  assert.ok(visibleQuestions({ challenge: "no-se" }).some((q) => q.id === "unclear"));
  assert.equal(sanitizeAnswers({ ...base, challenge: "no-se" }), null);
  assert.ok(sanitizeAnswers({ ...base, challenge: "no-se", unclear: "Todo" }));
});

test("respuestas de preguntas que no corresponden se descartan", () => {
  const a = sanitizeAnswers({ ...base, unclear: "no debería quedar" });
  assert.ok(a && !("unclear" in a));
  assert.ok(questions.every((q) => q.kind === "text" || (q.options?.length ?? 0) > 1));
});
