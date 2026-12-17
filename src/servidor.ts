
import { createServer } from "node:http";
import { DEMO_NEEDS, resultFor, type Need } from "./core.ts";
import { PAGINA } from "./pagina.ts";
export const PORTA = 11730;
const langOf = (url: URL) => { const l = url.searchParams.get("lang"); return l === "pt" || l === "es" ? l : "en"; };
export function criarServidor() {
  return createServer((req, res) => {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    const json = (v: unknown) => { res.writeHead(200, { "Content-Type": "application/json" }); res.end(JSON.stringify(v)); };
    if (url.pathname === "/api/health") return json({ ok: true, agente: "ara1173", porta: PORTA });
    if (url.pathname === "/api/demo") return json(resultFor(DEMO_NEEDS, langOf(url)));
    if (url.pathname === "/api/plan" && req.method === "POST") {
      let body = ""; req.on("data", (c) => (body += c));
      req.on("end", () => {
        try { const need = JSON.parse(body) as Need; json(resultFor([need, ...DEMO_NEEDS], langOf(url))); }
        catch { res.writeHead(400); res.end("invalid json"); }
      });
      return;
    }
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" }); res.end(PAGINA);
  });
}
export function serve() { criarServidor().listen(PORTA, "127.0.0.1", () => console.log(`ARA 1173 on http://127.0.0.1:${PORTA}`)); }
