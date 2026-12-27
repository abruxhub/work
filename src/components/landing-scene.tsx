"use client";

import { PALETTE, PixelCanvas, dither, flip, hash, mix, rgb } from "@/components/pixel-canvas";
import { CONDOR, FLAMINGO, GRAZING, GUANACO, YOUNG } from "@/lib/sprites";

/* The landscape behind the opening screen: the same north of Argentina as the sunset at the foot of the page,
   but by day. A tree, cardones and guanacos on the left, striped hills with the flag on the right, and a salt
   lagoon in between, where the photo stands. The sky is left clear. */

const CLEAR = 255, WHITE = 8, BLUE = 9, SUN = 10;
const COLORS = [...PALETTE, ...["#ffffff", "#8fb9d6", "#e0a83e"].map(rgb)];
const STRIPES = [5, 3, 6, 2, 4, 6, 3, 5];
// Clouds: place across the width, place down the sky, size.
const CLOUDS = [[0.05, 0.22, 1.1], [0.23, 0.42, 0.8], [0.8, 0.34, 0.85], [0.95, 0.16, 1]];

type Scene = { w: number; h: number; s: number; horizon: number; bank: (x: number) => number; pole: [number, number]; base: Uint8Array };

function paint(w: number, h: number): Scene {
  const base = new Uint8Array(w * h).fill(CLEAR);
  const s = Math.max(0.6, Math.min(0.95, w / 520));
  const horizon = Math.round(h * 0.76);
  const set = (x: number, y: number, c: number) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < w && y >= 0 && y < h) base[y * w + x] = c; };
  const tone = (x: number, y: number, v: number) => set(x, y, dither(x, y, v));

  // Low hills in the haze, all along the shore
  for (let x = 0; x < w; x++) {
    const edge = Math.abs(x / w - 0.5) * 2;
    const top = Math.round((2 + 13 * edge * edge + 3 * Math.sin(x / 13) + 2 * Math.sin(x / 5 + 2)) * s);
    for (let y = horizon - top; y < horizon; y++) tone(x, y, 5.2 + (y - horizon + top) * 0.07);
  }
  // The lagoon: broken lines that fade out toward the front
  for (let y = horizon; y < h; y++) for (let x = 0; x < w; x++) {
    const d = (y - horizon) / (22 * s);
    if (d < 1 && hash(Math.floor((x + y * 7) / 9) + y * 31) > 0.2 + d * 0.75) set(x, y, y - horizon < 3 ? 5 : 6);
  }
  // Striped hills on the right, folded into zigzags, with a flagpole on the highest one
  const hills = (x: number) => {
    const u = (w - x) / s;
    const hump = (at: number, wide: number, tall: number) => tall * Math.max(0, 1 - ((u - at) / wide) ** 2);
    return Math.max(hump(26, 34, 46), hump(58, 28, 32), hump(-4, 26, 34)) * s + (hash(Math.floor(x / 3)) - 0.5) * 2;
  };
  for (let x = Math.round(w - 90 * s); x < w; x++) {
    const top = Math.round(hills(x));
    if (top < 2) continue;
    const fold = Math.abs((((w - x) / s) % 24) - 12) * 0.9;
    for (let y = horizon - top; y < horizon + 6; y++) {
      const depth = y - horizon + top;
      tone(x, y, depth < 2 ? 2 : STRIPES[Math.floor(((horizon - y) / s + 40 - fold) / 4) % STRIPES.length] + (x % 24 < 12 ? 0 : -0.5));
    }
  }
  const poleX = Math.round(w - 26 * s);
  const pole: [number, number] = [poleX, Math.round(horizon - hills(poleX) - 20 * s)];
  for (let y = pole[1]; y < horizon - hills(poleX) + 2; y++) set(poleX, y, 1);

  // Banks: slabs of earth with a grassy top and a ragged foot
  const reach = [w * (w < 260 ? 0.3 : 0.2), w * (w < 260 ? 0.3 : 0.21)];
  const near = (x: number) => Math.max(1 - x / reach[0], 1 - (w - x) / reach[1]);
  const bank = (x: number) => Math.round(horizon + 7 * s - 7 * s * Math.min(1, Math.max(0, near(x)) * 1.6) + hash(Math.floor(x / 3) + 70) * 1.5);
  for (let x = 0; x < w; x++) {
    const n = near(x);
    if (n <= 0) continue;
    const foot = bank(x) + ((5 + 19 * Math.sqrt(n)) * s + hash(Math.floor(x / 4) + 200) * 7 * s) * Math.min(1, n * 7 + 0.15);
    for (let y = bank(x); y < foot; y++) {
      const d = y - bank(x);
      if (d < 2) set(x, y, 4);
      else if (d < 5 + hash(x + 11) * 3) set(x, y, 3);
      else tone(x, y, foot - y < 4 ? 2.5 : mix(1.8, 0.3, d / (14 * s)));
    }
  }
  // Coirón grass and small flowers
  for (let i = 0; i < 34; i++) {
    const x = Math.round(i % 2 ? hash(i + 3) * reach[0] * 0.96 : w - hash(i + 3) * reach[1] * 0.96);
    const tall = 3 + Math.floor(hash(i + 90) * 4);
    for (let k = 1; k <= tall; k++) { set(x, bank(x) - k, 3); if (k < tall) { set(x - Math.ceil(k / 2), bank(x) - k, 2); set(x + Math.ceil(k / 2), bank(x) - k, 4); } }
    if (i % 6 === 0) { set(x, bank(x) - tall - 1, SUN); set(x - 1, bank(x) - tall - 1, 7); set(x + 1, bank(x) - tall - 1, 7); set(x, bank(x) - tall - 2, 7); }
  }
  // An algarrobo tree: a trunk and round clumps of leaves, lit from the top left
  const tree = (x: number, size: number) => {
    const foot = bank(Math.max(0, Math.round(x))) + 1;
    for (let y = 0; y < 20 * size; y++) for (let i = -2; i < 2; i++) set(x + i * size + Math.sin(y / 5) * 1.2, foot - y, i < 0 ? 2 : 0);
    const clumps = [[-9, 22, 9], [8, 22, 9], [0, 30, 11], [-4, 20, 8], [5, 34, 7]];
    for (let dy = 10; dy < 46; dy++) for (let dx = -20; dx < 20; dx++) {
      const hit = clumps.map(([cx, cy, r]) => ({ d: Math.hypot(dx - cx, dy - cy) / r, lit: (dy - cy - (dx - cx)) / r })).filter((c) => c.d < 1).sort((a, b) => a.d - b.d)[0];
      if (!hit) continue;
      const v = hit.d > 0.88 ? 1.4 : 3.4 + hit.lit * 1.1 + (hash(dx * 7 + dy * 13) - 0.5) * 0.8;
      for (let i = 0; i < size; i++) for (let j = 0; j < size; j++) tone(Math.round(x + dx * size) + i, Math.round(foot - dy * size) + j, v);
    }
  };
  tree(23 * s, Math.max(1, s));
  // Cardones
  const cardon = (x: number, tall: number) => {
    x = Math.round(x); tall = Math.round(tall * s);
    const foot = bank(Math.min(w - 1, x)) + 2;
    const limb = (lx: number, from: number, to: number, wide: number) => {
      for (let y = foot - from; y <= foot - to; y++) for (let i = 0; i < wide; i++) {
        if (y === foot - from && (i === 0 || i === wide - 1)) continue;
        set(lx + i, y, i === 0 ? 4 : i === wide - 1 ? 0 : y % 3 ? 2 : 3);
      }
    };
    limb(x - 2, tall, 0, 5);
    if (tall < 15) return;
    limb(x - 8, tall * 0.76, tall * 0.42, 4);
    limb(x - 6, tall * 0.46, tall * 0.36, 5);
    limb(x + 6, tall * 0.9, tall * 0.56, 4);
    limb(x + 2, tall * 0.6, tall * 0.5, 6);
    set(x, foot - tall - 1, 7);
  };
  cardon(50 * s, 33);
  cardon(w - 74 * s, 27);
  cardon(w - 9 * s, 30);
  return { w, h, s, horizon, bank, pole, base };
}

function frame({ w, h, s, horizon, bank, pole, base }: Scene, image: ImageData, t: number) {
  const g = base.slice();
  const set = (x: number, y: number, c: number) => { if (x >= 0 && x < w && y >= 0 && y < h) g[y * w + x] = c; };
  const sprite = (rows: readonly string[], x: number, y: number, c: number) =>
    rows.forEach((row, j) => [...row].forEach((ch, i) => ch === "#" && set(x + i, y + j, c)));

  // Clouds drift behind everything
  CLOUDS.forEach(([cx, cy, size], n) => {
    const r = Math.round(9 * size * s);
    const x0 = Math.round(cx * w + Math.sin(t * 0.05 + n * 2) * w * 0.02), y0 = Math.round(horizon * cy) + r;
    const puffs = [[-1.5, 0.55, 0.6], [-0.6, 0.35, 0.85], [0.4, 0, 1], [1.3, 0.5, 0.65]];
    for (let x = -r * 2.4 | 0; x < r * 2.4; x++) for (let y = -r; y < r * 0.8; y++) {
      if (!puffs.some(([px, py, pr]) => Math.hypot(x - px * r, y - py * r) < pr * r) || (w < 260 ? n > 0 : w < 360 && n === 2)) continue;
      const px = x0 + x, py = y0 + y;
      if (px >= 0 && px < w && py >= 0 && py < h && g[py * w + px] === CLEAR) g[py * w + px] = y > r * 0.55 ? 7 : WHITE;
    }
  });
  // Light moving on the lagoon
  for (let k = 0; k < w / 9; k++) {
    const y = horizon + 1 + Math.floor(hash(k + 5) * 18 * s);
    const x = Math.floor(hash(k * 3) * w + t * (1 + (k % 3)) * (k % 2 ? 1 : -1) + w * 9) % w;
    for (let i = 0; i < 5; i++) if (x + i < w && [5, 6, CLEAR].includes(g[y * w + x + i])) set(x + i, y, k % 3 ? WHITE : 5);
  }
  // The flag, waving
  for (let x = 0; x < 17; x++) for (let y = 0; y < 10; y++) {
    const wave = Math.round(Math.sin(x / 2.6 - t * 4) * (x / 11));
    const middle = Math.abs(x - 8) < 2 && y > 3 && y < 6;
    set(pole[0] + 1 + x, pole[1] + y + wave, middle ? SUN : y < 3 || y > 6 ? BLUE : WHITE);
  }
  // Flamingos wading
  for (let i = 0; i < (w > 260 ? 4 : 0); i++) {
    const x = Math.round(w * 0.65 + i * 9 * s), y = horizon - 4 + Math.round(hash(i + 50) * 6);
    const pose = FLAMINGO[Math.sin(t * 0.5 + i * 2.1) > 0.35 ? 1 : 0];
    sprite(i % 2 ? pose : flip(pose), x, y, 3);
  }
  // Guanacos: two on the left bank with a young one, and one on the right
  const stand = (x: number, rows: readonly string[]) => sprite(rows, Math.round(x), bank(Math.round(x) + 6) - rows.length + 2, 1);
  if (w > 260) {
    stand(w * 0.145, Math.sin(t * 0.35) > 0.2 ? GRAZING : GUANACO);
    stand(w * 0.145 - 13, YOUNG);
    stand(w - 98 * s, flip(Math.sin(t * 0.28 + 2.5) > 0.5 ? GRAZING : GUANACO));
  } else stand(w - 40 * s, flip(GUANACO));
  // Two condors, where there is room beside the text
  for (let i = 0; i < (w > 260 ? 2 : 0); i++) {
    const a = t * 0.16 + i * 2.6;
    sprite(CONDOR[Math.sin(t * 0.7 + i * 3) > 0.93 ? 1 : 0], Math.round(w * (i ? 0.735 : 0.24) + Math.cos(a) * w * 0.025), Math.round(horizon * (i ? 0.62 : 0.66) + Math.sin(a) * 3), 1);
  }

  for (let i = 0; i < g.length; i++) {
    const c = COLORS[g[i]];
    if (c) { image.data[i * 4] = c[0]; image.data[i * 4 + 1] = c[1]; image.data[i * 4 + 2] = c[2]; }
    image.data[i * 4 + 3] = c ? 255 : 0;
  }
}

export function LandingScene() {
  return (
    <PixelCanvas paint={paint} frame={frame} className="absolute inset-0 -z-10 size-full"
      label="Pixel art of northern Argentina by day: a tree, cardón cacti and guanacos beside a salt lagoon, and striped hills with the Argentine flag flying" />
  );
}
