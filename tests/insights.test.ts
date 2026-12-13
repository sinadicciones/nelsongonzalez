import { test } from "node:test";
import assert from "node:assert/strict";
import { insights, insightProblems, editorialBacklog, type Insight } from "../content/insights.ts";

test("cada artículo publicado cumple las reglas editoriales", () => {
  for (const i of insights.filter((x) => x.status === "publicado")) assert.deepEqual(insightProblems(i), [], i.slug);
});

test("los slugs no se repiten", () => {
  const slugs = insights.map((i) => i.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test("el backlog son preguntas", () => {
  for (const b of editorialBacklog) assert.match(b.question, /^¿.+\?$/);
});

const base: Insight = {
  slug: "que-es-geo",
  question: "¿Qué es el GEO?",
  answer: Array(40).fill("palabra").join(" "),
  description: "x".repeat(100),
  topic: "SEO y GEO",
  status: "publicado",
  publishedAt: "2027-01-10",
  updatedAt: null,
  sections: [{ question: "¿A?", paragraphs: ["a"] }, { question: "¿B?", paragraphs: ["b"] }],
  evidence: [{ label: "Ficha", href: "/sobre-mi#metricas" }],
  relatedProjects: [],
};

test("un artículo completo pasa la validación", () => assert.deepEqual(insightProblems(base), []));

test("la validación detecta lo que impide publicar", () => {
  const p = insightProblems({ ...base, slug: "Mal Slug", question: "Qué es el GEO", answer: "corta", publishedAt: null, sections: [], evidence: [] });
  assert.equal(p.length, 6);
});

test("un borrador no exige fecha ni fuentes", () => {
  assert.deepEqual(insightProblems({ ...base, status: "borrador", publishedAt: null, evidence: [], sections: [] }), []);
});
