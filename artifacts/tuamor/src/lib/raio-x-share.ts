import { PILLARS } from "@/lib/brand";
import type { PhaseSlug } from "@/lib/raio-x";

const base = () => import.meta.env.BASE_URL;
const load = (src: string) => new Promise<HTMLImageElement>((res, rej) => {
  const i = new Image();
  i.onload = () => res(i);
  i.onerror = () => rej(new Error("img"));
  i.src = src;
});

function wrap(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, maxW: number, lh: number) {
  const words = text.split(" ");
  let line = "";
  let yy = y;
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > maxW && line) { ctx.fillText(line, x, yy); line = w; yy += lh; } else line = t;
  }
  ctx.fillText(line, x, yy);
  return yy;
}

export async function buildShareImage(opts: { name: string; phase: string; phrase: string; house: string; slug: PhaseSlug }) {
  try { await Promise.all([document.fonts.load("96px 'Instrument Serif'"), document.fonts.load("500 30px 'JetBrains Mono'"), document.fonts.load("700 40px 'Bricolage Grotesque'")]); } catch { /* usa fonte reserva */ }
  const [logo, house] = await Promise.all([load(`${base()}tuamor-logo-horizontal.png`), load(`${base()}assets/game/${opts.house}`)]);
  const c = document.createElement("canvas");
  c.width = 1080; c.height = 1920;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#f7f0e5"; ctx.fillRect(0, 0, 1080, 1920);
  const bw = 1080 / 6;
  PILLARS.forEach((p, i) => { ctx.fillStyle = p.color; ctx.fillRect(i * bw, 0, bw, 18); });
  const lw = 420; const lh = lw * (logo.height / logo.width);
  ctx.drawImage(logo, (1080 - lw) / 2, 90, lw, lh);
  ctx.textAlign = "center"; ctx.fillStyle = "#876d55";
  ctx.font = "500 30px 'JetBrains Mono', monospace";
  ctx.fillText(opts.name ? `RAIO-X DO CASAL · ${opts.name.toUpperCase()}` : "RAIO-X DO CASAL", 540, 340);
  ctx.fillStyle = "#efdcc0"; ctx.beginPath(); ctx.arc(540, 700, 330, 0, Math.PI * 2); ctx.fill();
  const hw = 470; const hh = hw * (house.height / house.width);
  ctx.drawImage(house, 540 - hw / 2, 700 - hh / 2 + 10, hw, hh);
  ctx.fillStyle = "#876d55"; ctx.font = "500 32px 'JetBrains Mono', monospace";
  ctx.fillText("A CASINHA DE VOCÊS ESTÁ NA FASE", 540, 1140);
  ctx.fillStyle = "#a63f2b"; ctx.font = "170px 'Instrument Serif', Georgia, serif";
  ctx.fillText(opts.phase, 540, 1310);
  ctx.fillStyle = "#382319"; ctx.font = "56px 'Instrument Serif', Georgia, serif";
  wrap(ctx, opts.phrase, 540, 1410, 840, 70);
  const s = 110; const gap = 14; const total = s * 6 + gap * 5; let x = (1080 - total) / 2;
  PILLARS.forEach((p) => {
    ctx.fillStyle = p.color; ctx.beginPath(); ctx.roundRect(x, 1590, s, s, 22); ctx.fill();
    ctx.fillStyle = p.ink; ctx.font = "700 60px 'Bricolage Grotesque', sans-serif"; ctx.fillText(p.l, x + s / 2, 1590 + 78);
    x += s + gap;
  });
  ctx.fillStyle = "#382319"; ctx.font = "700 44px 'Bricolage Grotesque', sans-serif";
  ctx.fillText("Faça o seu: tuamor.com.br/raio-x", 540, 1810);
  return new Promise<Blob>((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("blob"))), "image/png"));
}
