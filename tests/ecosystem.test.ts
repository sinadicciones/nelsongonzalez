import { test } from "node:test";
import assert from "node:assert/strict";
import { industries, platforms, steps, stepText } from "../content/ecosystem.ts";
import { getProject } from "../content/projects.ts";
import { ALLOWED_EVENTS } from "../content/measurement.ts";

test("cada plataforma es un proyecto con captura y cifras publicadas", () => {
  for (const p of platforms) {
    const project = getProject(p.slug);
    assert.ok(project, p.slug);
    assert.ok(project.screenshot, `${p.slug} sin captura`);
    assert.ok(project.publishedFacts.length > 0, `${p.slug} sin cifras publicadas`);
  }
});

test("la demo tiene siete pasos con texto para cada industria", () => {
  assert.equal(steps.length, 7);
  assert.equal(industries.length, 9);
  for (const i of industries) for (const s of steps) assert.ok(stepText(s.id, i).length > 10);
});

test("el evento de la demo está permitido", () => {
  assert.ok((ALLOWED_EVENTS as readonly string[]).includes("ecosystem_industry"));
});
