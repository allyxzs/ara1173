
import { test } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
test("health + demo endpoints", async () => {
  const srv = criarServidor();
  await new Promise<void>((r) => srv.listen(0, "127.0.0.1", r));
  const port = (srv.address() as { port: number }).port;
  try {
    const h = await (await fetch(`http://127.0.0.1:${port}/api/health`)).json() as any;
    assert.deepEqual(h, { ok: true, agente: "ara1173", porta: 11730 });
    const d = await (await fetch(`http://127.0.0.1:${port}/api/demo?lang=es`)).json() as any;
    assert.equal(d.score, 99); assert.match(d.headline, /prioridades/);
  } finally { srv.close(); }
});
