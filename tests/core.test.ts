
import { test } from "node:test";
import assert from "node:assert/strict";
import { DEMO_NEEDS, prioritize, resultFor, scoreNeed } from "../src/core.ts";
import { graficoSvg } from "../src/grafico.ts";
test("demo ranking: grab bars on top, quick win flagged", () => {
  const r = prioritize(DEMO_NEEDS);
  assert.equal(r[0].title, "Grab bars in bathroom");
  assert.equal(r[0].score, 99); assert.equal(r[0].tier, "now"); assert.equal(r[0].quickWin, true);
  assert.ok(r.every((x, i) => i === 0 || r[i - 1].score >= x.score));
});
test("score clamps to 0..100", () => {
  assert.equal(scoreNeed({ title: "x", area: "home", urgency: 9, effort: 0, helper_available: true, cost_level: 0 }), 100);
  assert.ok(scoreNeed({ title: "x", area: "home", urgency: 1, effort: 5, helper_available: false, cost_level: 3 }) >= 0);
});
test("result trilingual", () => {
  assert.match(resultFor(DEMO_NEEDS, "pt").headline, /prioridades/);
  assert.match(resultFor(DEMO_NEEDS, "es").headline, /prioridades/);
  assert.match(resultFor(DEMO_NEEDS, "en").lines[0], /Do now/);
});
test("grafico deterministic", () => assert.equal(graficoSvg(), graficoSvg()));
