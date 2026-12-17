
import { readFileSync, writeFileSync } from "node:fs";
import { DEMO_NEEDS, resultFor, type Need } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { serve } from "./servidor.ts";
const args = process.argv.slice(2);
const li = args.indexOf("--lang"); const lang = li >= 0 ? args[li + 1] : "en";
function report(needs: Need[]) {
  const r = resultFor(needs, lang);
  console.log(`${r.headline}: top ${r.score}`);
  for (const line of r.lines) console.log("  " + line.replace(/<[^>]+>/g, ""));
}
switch (args[0]) {
  case "--version": case "version": console.log("ara1173 1.0.0"); break;
  case "demo": console.log("ARA 1173 — Physical Accessibility Support (demo, 2026-12-17)"); report(DEMO_NEEDS); break;
  case "plan": {
    if (!args[1]) { console.error("usage: ara1173 plan <file.json>"); process.exit(2); }
    report(JSON.parse(readFileSync(args[1], "utf8")) as Need[]); break;
  }
  case "grafico": if (args[1]) writeFileSync(args[1], graficoSvg()); else process.stdout.write(graficoSvg()); break;
  case "serve": serve(); break;
  default: console.error("usage: ara1173 demo|plan <file.json>|grafico [out.svg]|serve|--version [--lang en|pt|es]"); process.exit(2);
}
