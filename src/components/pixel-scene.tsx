"use client";

import { useEffect, useRef } from "react";

/* Pixel landscape at the foot of the page: the Andes and a guanaco on one side, Ontario pines and
   Toronto's skyline on the other, one sun between them. Drawn in code on a small canvas, scaled up. */

const PALETTE = ["#3a2418", "#4a2c1d", "#6b4430", "#8a5a3c", "#b8895a", "#c9a882", "#e4d3b4", "#faf4e8"]
  .map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// Fitz Roy's outline: distance from the left, height above the horizon.
const ANDES = [[-40, 20], [0, 26], [14, 34], [24, 29], [33, 44], [39, 40], [47, 62], [52, 68], [57, 65], [62, 48], [68, 53], [73, 41], [82, 47], [92, 31], [108, 23], [126, 14], [150, 6], [175, 0]];
const SKYLINE = [[-26, 7, 6], [-19, 5, 12], [-13, 6, 9], [-6, 4, 15], [5, 5, 18], [11, 6, 13], [18, 4, 20], [23, 7, 10], [31, 5, 14], [37, 8, 7]];
const PINES = [[4, 34], [13, 24], [21, 40], [31, 28], [40, 20], [50, 31], [60, 17], [71, 22], [84, 13]];

const GUANACO = ["...........#.#.", "...........###.", "...........####", "...........##..", "...........##..", "...........##..", "..########.##..", ".############..", ".############..", ".###########...", ".##.......##...", ".#.#.....#.#...", ".#.#.....#.#...", ".#.#.....#.#..."];
const CANOE = [".......##.......", ".......##...#...", "......####.#....", "......#.###.....", "#.....####....#.", "##..#######..##.", ".#############..", "..###########..."];
const GOOSE = [["#...#", ".###.", "..#.."], [".....", "#####", "..#.."], ["..#..", ".###.", "#...#"]];

const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
const mix = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));

type Scene = { w: number; h: number; horizon: number; sun: { x: number; y: number; r: number }; base: Uint8Array };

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
  const andes = (x: number) => {
    const u = x / s;
    const i = ANDES.findIndex(([px]) => px > u);
    if (i < 1) return 0;
    const [x0, y0] = ANDES[i - 1], [x1, y1] = ANDES[i];
    return Math.max(0, mix(y0, y1, (u - x0) / (x1 - x0)) + (hash(Math.floor(x / 2)) - 0.5) * 3) * sv;
  };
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

  // Toronto, with the CN Tower
  const cx = Math.round(w - 74 * s);
  for (const [dx, bw, bh] of SKYLINE) for (let i = 0; i < bw; i++) for (let j = 0; j < bh * sv; j++) {
    const lightOn = i % 2 === 1 && j % 3 === 1 && hash(dx * 31 + i * 7 + j) > 0.62;
    set(cx + Math.round(dx * s) + i, horizon - 1 - j, lightOn ? 7 : 3);
  }
  const tower = Math.round(52 * sv);
  for (let j = 0; j < tower; j++) {
    const pod = j > tower * 0.62 && j < tower * 0.7;
    const half = pod ? 3 : j < tower * 0.25 ? 1 : 0;
    for (let i = -half; i <= half; i++) set(cx + i, horizon - 1 - j, 2);
    if (j > tower * 0.25 && j < tower * 0.62) set(cx + 1, horizon - 1 - j, 2);
  }

  // Hills in the haze
  for (let x = 0; x < w; x++) {
    const edge = Math.abs(x / w - 0.52) * 2;
    const top = (3 + 8 * edge * edge + 2 * Math.sin(x / (11 * s)) + 1.5 * Math.sin(x / (5 * s) + 2)) * sv;
    for (let y = Math.round(horizon - top); y < horizon; y++) tone(x, y, 3.2 + (y - horizon + top) * 0.1);
  }

  // Near banks
  const bank = (x: number) => {
    const l = 1 - x / (w * 0.4), r = 1 - (w - x) / (w * 0.42);
    return Math.max(0, l > 0 ? 25 * Math.pow(l, 0.7) : 0, r > 0 ? 23 * Math.pow(r, 0.75) : 0) * sv + (l > 0 || r > 0 ? hash(x) * 1.6 : 0);
  };
  const top = (x: number) => Math.round(h - bank(Math.max(0, Math.min(w - 1, x))));
  for (let x = 0; x < w; x++) for (let y = top(x); y < h; y++) {
    const d = y - top(x);
    if (d === 0) set(x, y, 4); else tone(x, y, d < 5 ? mix(2.2, 0.4, d / 5) : 0.2);
  }
  // Grass tufts on the Patagonian side
  for (let i = 0; i < 14; i++) {
    const x = Math.round(hash(i + 3) * w * 0.3);
    for (const [dx, dy] of [[0, 1], [0, 2], [0, 3], [-1, 2], [-2, 3], [1, 2], [2, 3]]) set(x + dx, top(x) - dy, 3);
  }
  const gx = Math.round(w * 0.17);
  GUANACO.forEach((row, j) => [...row].forEach((c, i) => c === "#" && set(gx + i, top(gx + 7) - GUANACO.length + j + 2, 0)));
  // Pines on the Ontario side
  for (const [dx, ph] of PINES) {
    const x = Math.round(w - dx * s), size = Math.round(ph * sv), foot = top(x) + 2;
    for (let j = 0; j < size; j++) {
      const half = j > size - 3 ? 0 : Math.round((j / size) * size * 0.2 + (j % 5) * 0.45);
      for (let i = -half; i <= half; i++) set(x + i, foot - size + j, i === -half && half > 0 ? 2 : 0);
    }
  }
  return { w, h, horizon, sun, base };
}

function frame(ctx: CanvasRenderingContext2D, scene: Scene, image: ImageData, t: number) {
  const { w, h, horizon, sun, base } = scene;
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
  // Canoe drifting across the middle
  const canoeX = Math.round(w * 0.47 + Math.sin(t * 0.09) * w * 0.09);
  const canoeY = horizon + 11 + Math.round(Math.sin(t * 1.3) * 0.6);
  sprite(CANOE, canoeX, canoeY, 0);
  for (let i = 1; i < 14; i++) if ((i + Math.floor(t * 3)) % 4) set(canoeX + i, canoeY + 9, 2);
  // Geese in a V, heading north
  const lead = ((t * 5) % (w + 90)) - 20;
  for (let i = 0; i < 7; i++) {
    const rank = Math.ceil(i / 2), side = i % 2 ? 1 : -1;
    sprite(GOOSE[[0, 1, 2, 1][Math.floor(t * 5 + i) % 4]], Math.round(lead - rank * 8), Math.round(horizon * 0.34 + rank * 3 * side + Math.sin(t + i) * 0.8), 7);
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
    <canvas ref={ref} role="img" aria-label="Pixel art sunset: the Andes and a guanaco on the left, pines and the Toronto skyline on the right, a canoe on the water between them"
      className="block h-[21rem] w-full sm:h-[33rem] [image-rendering:pixelated]" />
  );
}
