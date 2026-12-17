
// Practical support prioritisation. Pure core, testable.
export interface Need { title: string; area: string; urgency: number; effort: number; helper_available: boolean; cost_level: number; }
export interface Ranked extends Need { score: number; tier: "now" | "next" | "later"; quickWin: boolean; }
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export function scoreNeed(need: Need): number {
  const raw = clamp(need.urgency, 1, 5) * 20 - clamp(need.effort, 1, 5) * 4
    + (need.helper_available ? 10 : 0) - clamp(need.cost_level, 0, 3) * 3;
  return clamp(Math.round(raw), 0, 100);
}
export function prioritize(needs: Need[]): Ranked[] {
  return needs.map((need) => {
    const score = scoreNeed(need);
    return { ...need, score, tier: score >= 70 ? "now" as const : score >= 45 ? "next" as const : "later" as const,
      quickWin: need.effort <= 2 && need.urgency >= 4 };
  }).sort((x, y) => y.score - x.score || x.title.localeCompare(y.title));
}
export const DEMO_NEEDS: Need[] = [
  { title: "Ramp at home entrance", area: "home", urgency: 5, effort: 3, helper_available: true, cost_level: 1 },
  { title: "Grab bars in bathroom", area: "home", urgency: 5, effort: 2, helper_available: true, cost_level: 1 },
  { title: "Accessible transport card", area: "transport", urgency: 4, effort: 1, helper_available: false, cost_level: 0 },
  { title: "Adjustable desk at work", area: "work", urgency: 3, effort: 3, helper_available: true, cost_level: 2 },
  { title: "Wheelchair sports group", area: "leisure", urgency: 2, effort: 2, helper_available: true, cost_level: 0 },
  { title: "Physiotherapy referral", area: "health", urgency: 4, effort: 2, helper_available: false, cost_level: 1 },
];
const L: Record<string, Record<string, string>> = {
  en: { head: "Your support priorities", now: "Do now", next: "Next", later: "Later", quick: "quick win",
    top: "Top priority", needs: "Needs listed", helpers: "With help available", quicks: "Quick wins",
    line: "Start with the top item: it is urgent and help is already within reach." },
  pt: { head: "Suas prioridades de apoio", now: "Fazer agora", next: "Em seguida", later: "Depois", quick: "ganho rápido",
    top: "Prioridade máxima", needs: "Necessidades listadas", helpers: "Com ajuda disponível", quicks: "Ganhos rápidos",
    line: "Comece pelo item do topo: é urgente e a ajuda já está ao alcance." },
  es: { head: "Tus prioridades de apoyo", now: "Hacer ahora", next: "Después", later: "Más tarde", quick: "logro rápido",
    top: "Prioridad máxima", needs: "Necesidades listadas", helpers: "Con ayuda disponible", quicks: "Logros rápidos",
    line: "Empieza por el primer ítem: es urgente y la ayuda ya está al alcance." },
};
export function resultFor(needs: Need[], lang = "en") {
  const t = L[lang] ?? L.en; const ranked = prioritize(needs);
  return { score: ranked[0]?.score ?? 0, headline: t.head,
    metrics: [
      { label: t.top, value: String(ranked[0]?.score ?? 0) },
      { label: t.needs, value: String(ranked.length) },
      { label: t.helpers, value: String(ranked.filter((r) => r.helper_available).length) },
      { label: t.quicks, value: String(ranked.filter((r) => r.quickWin).length) },
    ],
    lines: [...ranked.map((r) => `<b>${t[r.tier]}</b> · ${r.title} (${r.area}) — ${r.score}${r.quickWin ? " · " + t.quick : ""}`), t.line],
    ranked };
}
