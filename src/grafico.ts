
import { prioritize, DEMO_NEEDS } from "./core.ts";
export function graficoSvg(): string {
  const ranked = prioritize(DEMO_NEEDS);
  const bars = ranked.map((r, i) => {
    const y = 64 + i * 38;
    return `<text x='30' y='${y + 17}' fill='#99f6e4' font-family='sans-serif' font-size='14'>${r.title}</text>` +
      `<rect x='330' y='${y}' width='330' height='22' rx='11' fill='#123a36'/>` +
      `<rect x='330' y='${y}' width='${(r.score * 3.3).toFixed(0)}' height='22' rx='11' fill='#2dd4bf'/>` +
      `<text x='672' y='${y + 17}' fill='#f4f6fb' font-family='sans-serif' font-size='15'>${r.score}</text>`;
  }).join("");
  return `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 740 320' width='740' height='320'>` +
    `<rect width='740' height='320' rx='20' fill='#061a18'/>` +
    `<text x='30' y='40' fill='#f4f6fb' font-family='sans-serif' font-size='22' font-weight='bold'>ARA 1173 — support priorities (demo)</text>${bars}</svg>\n`;
}
