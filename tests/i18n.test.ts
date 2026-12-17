
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";
test("page has EN/PT/ES selector, localStorage, English default", () => {
  assert.match(PAGINA, /localStorage\.getItem\('ara1173-lang'\)\|\|'en'/);
  for (const l of ["en", "pt", "es"]) assert.ok(PAGINA.includes(`data-lang="${l}"`), l);
});
test("i18n dictionaries have identical key sets", () => {
  const m = PAGINA.match(/const I18N=(\{.*?\});\nlet lang=/s);
  assert.ok(m, "I18N not found");
  const dict = JSON.parse(m[1]);
  const keys = Object.keys(dict.en).sort();
  assert.deepEqual(Object.keys(dict.pt).sort(), keys);
  assert.deepEqual(Object.keys(dict.es).sort(), keys);
  assert.ok(keys.length >= 15);
});
test("three READMEs exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const s = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    assert.ok(s.includes("README.pt-BR.md") && s.includes("README.es.md") && s.includes("assets/demo.gif"), f);
  }
});
