"use client";

import { useEffect, useRef } from "react";

/* Pixel landscape at the foot of the page, all Argentina and mostly the north: the striped hills of
   Jujuy, cardón cacti, an adobe chapel, guanacos, condors and flamingos on a salt lagoon, with the
   snowy Andes far off on the left. Drawn in code on a small canvas, scaled up. */

const PALETTE = ["#3a2418", "#4a2c1d", "#6b4430", "#8a5a3c", "#b8895a", "#c9a882", "#e4d3b4", "#faf4e8"]
  .map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// Snowy Andes: distance from the left, height above the horizon.
const ANDES = [[-40, 18], [0, 24], [14, 30], [24, 26], [33, 37], [39, 34], [47, 50], [52, 55], [57, 52], [62, 40], [68, 44], [73, 34], [82, 38], [92, 27], [108, 20], [126, 13], [150, 6], [175, 0]];
// Hornocal, the striped hills: distance from the right edge, height above the horizon.
const HORNOCAL = [[-20, 40], [0, 47], [16, 41], [30, 52], [44, 44], [58, 55], [72, 43], [84, 46], [98, 33], [110, 34], [124, 20], [138, 14], [156, 5], [172, 0]];
const STRIPES = [6, 4, 7, 3, 5, 2, 6, 3];
// Cardones on the right bank: distance from the right edge, height.
const CARDONES = [[10, 30], [27, 40], [47, 25], [66, 33], [88, 19]];

const GUANACO = ["...........#.#.", "...........###.", "...........####", "...........##..", "...........##..", "...........##..", "..########.##..", ".############..", ".############..", ".###########...", ".##.......##...", ".#.#.....#.#...", ".#.#.....#.#...", ".#.#.....#.#...", ".#.#.....#.#..."];
const GRAZING = ["..########......", ".###########....", ".############...", ".###########.#..", ".##.......##.#..", ".#.#.....#.#..#.", ".#.#.....#.#.###", ".#.#.....#.#.##.", ".#.#.....#.#...."];
const YOUNG = [".......#.#", ".......###", ".......##.", ".#####.#..", "########..", ".######...", ".#...#....", ".#...#....", ".#...#...."];
const CONDOR = [["##.........##", ".####...####.", "...#######...", "......#......"], ["...#.....#...", "..###...###..", ".###########.", "......#......"]];
const FLAMINGO = [["...##.", "...#.#", "...#..", ".###..", "####..", ".##...", "..#...", "..#...", "..#..."], ["......", "......", ".####.", "####.#", ".##..#", "..#..#", "..#.##", "..#...", "..#..."]];

const flip = (rows: readonly string[]) => rows.map((r) => [...r].reverse().join(""));
/* Height of an outline at u, straight lines between its points. */
const outline = (points: number[][], u: number) => {
  const i = points.findIndex(([px]) => px > u);
  if (i < 1) return 0;
  const [x0, y0] = points[i - 1], [x1, y1] = points[i];
  return y0 + (y1 - y0) * ((u - x0) / (x1 - x0));
};
const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const mix = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));

type Scene = { w: number; h: number; ground: (x: number) => number; horizon: number; sun: { x: number; y: number; r: number }; base: Uint8Array };

function paint(w: number, h: number): Scene {
  const base = new Uint8Array(w * h);
  const horizon = Math.round(h * 0.68);
  const s = Math.max(0.5, Math.min(1.5, w / 320));
  const sv = Math.max(0.75, Math.min(1.15, s));
  const sun = { x: Math.round(w * 0.56), y: horizon - 20, r: Math.round(12 * sv) };
  const set = (x: number, y: number, c: number) => { if (x >= 0 && x < w && y >= 0 && y < h) base[y * w + x] = c; };
  const tone = (x: number, y: number, v: number) => set(x, y, Math.max(0, Math.min(7, Math.floor(v + (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16))));

  // Sky, from the brown of the section above down to a pale horizon, and the water under it.
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (y < horizon) {
      const d = Math.hypot(x - sun.x, y - sun.y);
      if (d <= sun.r) { set(x, y, 7); continue; }
      tone(x, y, 1 + Math.pow(y / horizon, 1.25) * 4.4 + Math.max(0, 1.5 * (1 - d / (sun.r * 3.6))));
    } else {
      tone(x, y, mix(5.3, 2.4, (y - horizon) / (h - horizon)));
    }
  }

  // Andes
  const andes = (x: number) => Math.max(0, outline(ANDES, x / s) + (hash(Math.floor(x / 2)) - 0.5) * 3) * sv;
  for (let x = 0; x < w; x++) {
    const top = andes(x);
    if (top < 1) continue;
    const lit = andes(x + 2) < andes(x - 2);
    for (let y = Math.round(horizon - top); y < horizon; y++) {
      const depth = Math.max(0, y - (horizon - top));
      const groove = hash(Math.floor((x + depth * (lit ? -0.5 : 0.5)) / 3)) - 0.5;
      const snow = depth < 7 + groove * 14 && top > 20;
      const v = (snow ? (lit ? 7 : 5) : lit ? 4.6 : 2.6) + groove * 1.2;
      tone(x, y, mix(v, 5, Math.pow(depth / top, 2.5)));
    }
  }

  // Hornocal: bands of color folded into zigzags
  const hornocal = (x: number) => Math.max(0, outline(HORNOCAL, (w - x) / s) + (hash(Math.floor(x / 3) + 900) - 0.5) * 2) * sv;
  for (let x = 0; x < w; x++) {
    const top = hornocal(x);
    if (top < 1) continue;
    const u = (w - x) / s;
    const fold = Math.abs((((u + 6) % 28) + 28) % 28 - 14) * 1.25;
    const shade = ((u + 6) % 28 + 28) % 28 < 14 ? -0.7 : 0;
    for (let y = Math.round(horizon - top); y < horizon; y++) {
      const depth = Math.max(0, y - (horizon - top));
      const band = Math.floor((horizon - y) / sv * 0.95 + 40 - fold);
      const v = depth < 2 ? 3 : STRIPES[Math.floor(band / 4) % STRIPES.length] + shade;
      tone(x, y, mix(v, 4.6, Math.pow(depth / top, 4)));
    }
  }

  // Hills in the haze
  for (let x = 0; x < w; x++) {
    const edge = Math.abs(x / w - 0.52) * 2;
    const top = (3 + 8 * edge * edge + 2 * Math.sin(x / (11 * s)) + 1.5 * Math.sin(x / (5 * s) + 2)) * sv;
    for (let y = Math.round(horizon - top); y < horizon; y++) tone(x, y, 3.2 + (y - horizon + top) * 0.1);
  }

  // Adobe chapel on the far shore
  const cx = Math.round(w * 0.56 + 38 * s);
  const block = (x: number, y: number, bw: number, bh: number, c: number) => { for (let i = 0; i < bw; i++) for (let j = 0; j < bh; j++) set(x + i, y + j, c); };
  block(cx, horizon - 8, 15, 8, 6);
  block(cx + 11, horizon - 8, 4, 8, 5);
  block(cx - 1, horizon - 9, 17, 1, 2);
  block(cx - 5, horizon - 14, 6, 14, 7);
  block(cx, horizon - 14, 1, 14, 5);
  block(cx - 6, horizon - 15, 8, 1, 2);
  block(cx - 3, horizon - 12, 2, 3, 2);
  block(cx - 3, horizon - 20, 1, 5, 1);
  block(cx - 4, horizon - 19, 3, 1, 1);
  block(cx - 3, horizon - 4, 2, 4, 1);
  block(cx + 6, horizon - 6, 2, 2, 2);

  // Near banks
  const bank = (x: number) => {
    const l = 1 - x / (w * 0.4), r = 1 - (w - x) / (w * 0.42);
    return Math.max(0, l > 0 ? 25 * Math.pow(l, 0.7) : 0, r > 0 ? 21 * Math.pow(r, 0.7) : 0) * sv + (l > 0 || r > 0 ? hash(x) * 1.6 : 0);
  };
  const top = (x: number) => Math.round(h - bank(Math.max(0, Math.min(w - 1, x))));
  for (let x = 0; x < w; x++) for (let y = top(x); y < h; y++) {
    const d = y - top(x);
    if (d === 0) set(x, y, 4); else tone(x, y, d < 5 ? mix(2.2, 0.4, d / 5) : 0.2);
  }
  // Tufts of coirón grass on both banks
  for (let i = 0; i < 22; i++) {
    const x = Math.round(i < 13 ? hash(i + 3) * w * 0.3 : w - hash(i + 3) * w * 0.3);
    for (const [dx, dy] of [[0, 1], [0, 2], [0, 3], [-1, 2], [-2, 3], [1, 2], [2, 3]]) set(x + dx, top(x) - dy, 3);
  }
  // Cardones, lit on the side that faces the sun
  for (const [dx, tall] of CARDONES) {
    const x = Math.round(w - dx * s), size = Math.round(tall * sv), foot = top(x) + 2;
    const limb = (lx: number, from: number, to: number, wide: number) => {
      for (let y = from; y <= to; y++) for (let i = 0; i < wide; i++) {
        if (y === from && wide > 2 && (i === 0 || i === wide - 1)) continue;
        set(lx + i, y, i === 0 ? 3 : i === 2 && y % 3 ? 1 : 0);
      }
    };
    limb(x - 2, foot - size, foot, 4);
    if (size > 16) {
      limb(x - 7, foot - Math.round(size * 0.72), foot - Math.round(size * 0.42), 3);
      block(x - 6, foot - Math.round(size * 0.42), 5, 2, 0);
    }
    if (size > 22) {
      limb(x + 4, foot - Math.round(size * 0.86), foot - Math.round(size * 0.56), 3);
      block(x + 1, foot - Math.round(size * 0.56), 5, 2, 0);
    }
  }
  return { w, h, ground: top, horizon, sun, base };
}

function frame(ctx: CanvasRenderingContext2D, scene: Scene, image: ImageData, t: number) {
  const { w, h, ground, horizon, sun, base } = scene;
  const g = base.slice();
  const set = (x: number, y: number, c: number) => { if (x >= 0 && x < w && y >= 0 && y < h) g[y * w + x] = c; };
  const sprite = (rows: readonly string[], x: number, y: number, c: number) =>
    rows.forEach((row, j) => [...row].forEach((ch, i) => ch === "#" && set(x + i, y + j, c)));

  // Sun on the water, breaking into moving dashes. Only water shades change, so the banks stay in front.
  for (let y = horizon; y < h; y++) {
    const d = y - horizon;
    const half = sun.r * (0.55 + d * 0.02) * (0.6 + 0.4 * Math.sin(y * 1.9 + t * 2.2));
    const shift = Math.round(Math.sin(y * 0.8 + t * 1.6) * 2);
    for (let x = Math.round(sun.x - half); x <= sun.x + half; x++) if ((y + Math.floor(t * 2)) % 3 !== 0 && g[y * w + x] > 1) set(x + shift, y, d < 14 ? 7 : 6);
    for (let k = 0; k < w / 70; k++) {
      const x = Math.floor((hash(y * 13 + k) * w + t * (2 + (y % 3)))) % w;
      if (y % 3 === 0) for (let i = 0; i < 5; i++) if (g[y * w + x + i] > 1 && g[y * w + x + i] < 6) set(x + i, y, 6);
    }
  }
  // Flamingos wading, dipping their heads now and then
  for (let i = 0; i < (w > 200 ? 6 : 3); i++) {
    const x = Math.round(w * (w > 200 ? 0.36 : 0.3) + (i * 8 + hash(i + 40) * 5) * Math.max(1, Math.min(1.4, w / 320)));
    const y = horizon + 3 + Math.round(hash(i + 50) * 9);
    const pose = FLAMINGO[Math.sin(t * 0.5 + i * 2.1) > 0.35 ? 1 : 0];
    sprite(i % 3 ? pose : flip(pose), x, y, 7);
    for (let k = 0; k < 4; k++) set(x + k + (Math.floor(t * 2 + i) % 2), y + 9, 3);
  }
  // Guanacos: one stops to graze, two more on the way, a young one behind
  const herd = (x: number, rows: readonly string[]) => sprite(rows, x, ground(x + 6) - rows.length + 3, 0);
  herd(Math.round(w * 0.17), Math.sin(t * 0.35) > 0.2 ? GRAZING : GUANACO);
  herd(Math.round(w * 0.17) - 14, YOUNG);
  if (w > 200) {
    herd(Math.round(w * 0.055), flip(GUANACO));
    herd(Math.round(w * 0.255), Math.sin(t * 0.28 + 2.5) > 0.5 ? GRAZING : GUANACO);
  }
  // Two condors circling, wings mostly still
  for (let i = 0; i < 2; i++) {
    const a = t * 0.16 + i * 2.6;
    sprite(CONDOR[Math.sin(t * 0.7 + i * 3) > 0.93 ? 1 : 0], Math.round(w * (0.46 + i * 0.1) + Math.cos(a) * w * 0.09), Math.round(horizon * (0.34 + i * 0.12) + Math.sin(a) * 6), 0);
  }

  for (let i = 0; i < g.length; i++) {
    const c = PALETTE[g[i]];
    image.data[i * 4] = c[0]; image.data[i * 4 + 1] = c[1]; image.data[i * 4 + 2] = c[2]; image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
}

export function PixelScene() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: Scene | null = null, image: ImageData | null = null, raf = 0, last = 0, seen = false;

    const draw = (ms: number) => { if (scene && image) frame(ctx, scene, image, ms / 1000 + 14); };
    const build = () => {
      const cell = canvas.clientWidth < 640 ? 3 : 4;
      const w = Math.ceil(canvas.clientWidth / cell), h = Math.round(canvas.clientHeight / cell);
      if (!w || !h || (scene && scene.w === w && scene.h === h)) return;
      canvas.width = w;
      canvas.height = h;
      scene = paint(w, h);
      image = ctx.createImageData(w, h);
      draw(last);
    };
    // 12 frames a second is plenty for pixels this big.
    const tick = (ms: number) => {
      if (ms - last > 82) { last = ms; draw(ms); }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (seen && !still) raf = requestAnimationFrame(tick);
    });
    const ro = new ResizeObserver(build);
    build();
    ro.observe(canvas);
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, []);

  return (
    <canvas ref={ref} role="img" aria-label="Pixel art sunset in northern Argentina: guanacos on the bank, flamingos in a lagoon, an adobe chapel, cardón cacti and the striped hills of Jujuy, with condors above and the snowy Andes behind"
      className="block h-[21rem] w-full sm:h-[33rem] [image-rendering:pixelated]" />
  );
}
