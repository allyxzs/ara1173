export const PAGINA = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>ARA 1173 — Physical Accessibility Support</title>
<style>
*{box-sizing:border-box}:root{--accent:#2dd4bf;--accent2:#0d9488;--bg:#061a18;--surface:rgba(255,255,255,.06);--text:#f4f6fb;--muted:#b8c0d4;--border:rgba(255,255,255,.14)}
body{margin:0;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;background:radial-gradient(900px 500px at 85% -10%,color-mix(in srgb,var(--accent) 28%,transparent),transparent),var(--bg);color:var(--text)}
.wrap{max-width:1120px;margin:0 auto;padding:22px 18px 44px}
header{display:flex;flex-wrap:wrap;gap:14px;align-items:center;justify-content:space-between}
.pill{display:inline-flex;gap:8px;align-items:center;padding:8px 14px;border:1px solid var(--border);border-radius:999px;background:var(--surface);backdrop-filter:blur(10px);font-weight:700}
.langs{display:flex;gap:6px;flex-wrap:wrap}.langs button{padding:8px 16px;border-radius:999px;border:1px solid var(--border);background:var(--surface);color:var(--text);cursor:pointer;font-weight:700}
.langs button[aria-pressed='true']{background:linear-gradient(120deg,var(--accent),var(--accent2));color:#0b0f16;border-color:transparent}
.hero{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(220px,.75fr);gap:26px;align-items:center;margin:30px 0 22px}
h1{font-size:clamp(30px,5vw,52px);line-height:1.05;margin:0 0 12px}.sub{color:var(--muted);font-size:17px;line-height:1.55;max-width:62ch}
.motif{display:flex;gap:16px;justify-content:center;align-items:flex-end;height:190px}.motif i{width:74px;height:74px;background:linear-gradient(145deg,var(--accent),var(--accent2));border-radius:4px 50% 50% 50%;transform:rotate(45deg);opacity:.9}.motif i:nth-child(2){width:104px;height:104px}.motif i:nth-child(3){width:56px;height:56px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,340px),1fr));gap:18px}
.card{background:var(--surface);border:1px solid var(--border);border-radius:22px;padding:20px;backdrop-filter:blur(12px);box-shadow:0 18px 40px rgba(0,0,0,.35)}
form{display:grid;gap:13px}label{display:grid;gap:6px;color:var(--muted);font-size:14px;font-weight:600}
input,select{width:100%;padding:11px 13px;border-radius:12px;border:1px solid var(--border);background:rgba(0,0,0,.28);color:var(--text);font-size:15px}
.check{display:flex;align-items:center;gap:10px}.check input{width:20px;height:20px;accent-color:var(--accent)}
.row{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.btn{padding:12px 20px;border-radius:999px;border:0;cursor:pointer;font-weight:800;font-size:15px;background:linear-gradient(120deg,var(--accent),var(--accent2));color:#0b0f16}
.btn.ghost{background:transparent;border:1px solid var(--border);color:var(--text)}
.big{font-size:clamp(52px,9vw,84px);font-weight:900;line-height:1;background:linear-gradient(120deg,var(--accent),#fff);-webkit-background-clip:text;background-clip:text;color:transparent}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,140px),1fr));gap:10px;margin:16px 0}
.metric{border:1px solid var(--border);border-radius:16px;padding:12px;background:rgba(0,0,0,.22)}.metric b{display:block;font-size:22px}.metric span{color:var(--muted);font-size:13px}
ul.lines{margin:8px 0 0;padding-left:20px;line-height:1.65;color:var(--muted)}ul.lines b{color:var(--text)}
.note{margin-top:18px;border-left:4px solid var(--accent);padding:12px 16px;background:var(--surface);border-radius:0 16px 16px 0;color:var(--muted);line-height:1.55}
footer{color:var(--muted);margin-top:22px;font-size:14px}
@media(max-width:720px){.hero{grid-template-columns:1fr}}
</style></head><body><div class="wrap">
<header><span class="pill">ARA 1173 · 127.0.0.1:11730</span>
<nav class="langs" aria-label="Language"><button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button></nav></header>
<section class="hero"><div><h1 data-i18n="title"></h1><p class="sub" data-i18n="subtitle"></p></div><div class='motif' aria-hidden='true'><i></i><i></i><i></i></div></section>
<div class="grid">
<section class="card"><form id="f"><label><span data-i18n='f_title'></span><input type='text' data-field='title' value='Ramp at home entrance'></label><label><span data-i18n='f_area'></span><select data-field='area'><option value='home' selected>home</option><option value='transport'>transport</option><option value='work'>work</option><option value='leisure'>leisure</option><option value='health'>health</option></select></label><label><span data-i18n='f_urgency'></span><input type='number' data-field='urgency' value='5'></label><label><span data-i18n='f_effort'></span><input type='number' data-field='effort' value='3'></label><label class='check'><input type='checkbox' data-field='helper_available' checked> <span data-i18n='f_helper_available'></span></label><label><span data-i18n='f_cost_level'></span><input type='number' data-field='cost_level' value='1'></label></form>
<div class="row"><button class="btn" id="run" data-i18n="run"></button><button class="btn ghost" id="demoBtn" data-i18n="demo"></button></div></section>
<section class="card"><h2 data-i18n="result"></h2><div class="big" id="big">—</div><p class="sub" id="headline" data-i18n="waiting"></p>
<div class="metrics" id="metrics"></div><ul class="lines" id="lines"></ul></section>
</div>
<div class="note"><b data-i18n="disclaimer"></b>: <span data-i18n="note"></span></div>
<footer data-i18n="privacy"></footer></div>
<script>
const I18N={"en": {"run": "Run analysis", "demo": "Load demo", "result": "Result", "waiting": "Fill in the form or load the demo to see the result here.", "disclaimer": "Honest note", "privacy": "Local and private: everything runs on 127.0.0.1 on your machine. Nothing is sent to the cloud.", "lang": "Language", "score": "Top priority score", "title": "Physical Accessibility Support", "subtitle": "Add one practical need and see it prioritised against the demo list: do now, next, or later — with quick wins highlighted.", "f_title": "What do you need?", "f_area": "Area (home / transport / work / leisure / health)", "f_urgency": "Urgency (1–5)", "f_effort": "Effort (1–5)", "f_helper_available": "Someone can help with this", "f_cost_level": "Cost level (0 free – 3 high)", "note": "Practical organisation help only. It does not replace social services, occupational therapy or emergency services — in an emergency, call your local emergency number."}, "pt": {"run": "Executar análise", "demo": "Carregar demo", "result": "Resultado", "waiting": "Preencha o formulário ou carregue a demo para ver o resultado aqui.", "disclaimer": "Ressalva honesta", "privacy": "Local e privado: tudo roda em 127.0.0.1 na sua máquina. Nada é enviado para a nuvem.", "lang": "Idioma", "score": "Pontuação da prioridade máxima", "title": "Apoio de Acessibilidade Física", "subtitle": "Adicione uma necessidade prática e veja a prioridade dela frente à lista da demo: fazer agora, em seguida ou depois — com ganhos rápidos destacados.", "f_title": "Do que você precisa?", "f_area": "Área (home / transport / work / leisure / health)", "f_urgency": "Urgência (1–5)", "f_effort": "Esforço (1–5)", "f_helper_available": "Alguém pode ajudar nisso", "f_cost_level": "Nível de custo (0 grátis – 3 alto)", "note": "Ajuda prática de organização apenas. Não substitui assistência social, terapia ocupacional nem serviços de emergência — em emergência, ligue para o número local."}, "es": {"run": "Ejecutar análisis", "demo": "Cargar demo", "result": "Resultado", "waiting": "Completa el formulario o carga la demo para ver el resultado aquí.", "disclaimer": "Nota honesta", "privacy": "Local y privado: todo se ejecuta en 127.0.0.1 en tu máquina. Nada se envía a la nube.", "lang": "Idioma", "score": "Puntuación de la prioridad máxima", "title": "Apoyo de Accesibilidad Física", "subtitle": "Añade una necesidad práctica y mira su prioridad frente a la lista de la demo: hacer ahora, después o más tarde — con logros rápidos destacados.", "f_title": "¿Qué necesitas?", "f_area": "Área (home / transport / work / leisure / health)", "f_urgency": "Urgencia (1–5)", "f_effort": "Esfuerzo (1–5)", "f_helper_available": "Alguien puede ayudar con esto", "f_cost_level": "Nivel de coste (0 gratis – 3 alto)", "note": "Solo ayuda práctica de organización. No sustituye servicios sociales, terapia ocupacional ni emergencias — en una emergencia, llama a tu número local."}};
let lang=localStorage.getItem('ara1173-lang')||'en'; if(!I18N[lang]) lang='en';
function apply(){document.documentElement.lang=(lang==='pt'?'pt-BR':lang);
 document.querySelectorAll('[data-i18n]').forEach(e=>{const v=I18N[lang][e.dataset.i18n]; if(v) e.textContent=v;});
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===lang?'true':'false'));
 document.title='ARA 1173 — '+I18N[lang].title;}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{lang=b.dataset.lang;localStorage.setItem('ara1173-lang',lang);apply();});
function payload(){const o={};document.querySelectorAll('[data-field]').forEach(e=>{o[e.dataset.field]=e.type==='checkbox'?e.checked:(e.type==='number'?Number(e.value):e.value);});return o;}
function show(r){document.getElementById('big').textContent=(r.score??'—')+'';
 document.getElementById('headline').textContent=r.headline||'';
 document.getElementById('metrics').innerHTML=(r.metrics||[]).map(m=>'<div class="metric"><b>'+m.value+'</b><span>'+m.label+'</span></div>').join('');
 document.getElementById('lines').innerHTML=(r.lines||[]).map(l=>'<li>'+l+'</li>').join('');}
async function call(url,opt){const r=await fetch(url,opt);show(await r.json());}
document.getElementById('run').onclick=()=>call('/api/plan?lang='+lang,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload())});
document.getElementById('demoBtn').onclick=()=>call('/api/demo?lang='+lang);
apply();
</script></body></html>`;
