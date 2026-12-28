"use client";

import { PALETTE, PixelCanvas, flip, hash, mix, rgb } from "@/components/pixel-canvas";
import { ABRIL, ABRIL_COLORS, CONDOR, GRAZING, GUANACO, NOTES, YOUNG } from "@/lib/sprites";
import { music } from "@/lib/music";

/* Behind the opening screen: a big red sun in the corner whose rings spread slowly over a cream sky, and a thin
   strip of black ground from the north of Argentina at the foot, with cardones, guanacos and a little abril who
   walks up and down, and dances while the music plays. The rings stay pale where the name and the icons are. */

const CLEAR = 255;
const COLORS = [...PALETTE, ...Object.values(ABRIL_COLORS).map(rgb)];
const PERSON = Object.keys(ABRIL_COLORS);
/* Red to cream in small steps, so the rings stay soft behind the text. */
const STOPS = ["#7d0f1c", "#9b2430", "#bf5450", "#d98d80", "#ebbaa8", "#f4d7c6", "#faebdb", "#fbf3e4"].map(rgb);
const STEPS = 3;
const SKY = Array.from({ length: (STOPS.length - 1) * STEPS + 1 }, (_, i) => {
  const a = STOPS[Math.floor(i / STEPS)], b = STOPS[Math.min(STOPS.length - 1, Math.floor(i / STEPS) + 1)];
  return a.map((v, k) => Math.round(mix(v, b[k], (i % STEPS) / STEPS)));
});

/* One dance step each half second. Spotify does not share the beat, so she keeps her own. */
const BEAT = 0.5;
const DANCE = [ABRIL.kick, ABRIL.dip, flip(ABRIL.kick), ABRIL.dip, ABRIL.kick, flip(ABRIL.kick), ABRIL.up, ABRIL.dip];

type Scene = { w: number; h: number; ground: (x: number) => number; far: Float32Array; base: Uint8Array; stroll: { time: number; last: number } };

function paint(w: number, h: number): Scene {
  const base = new Uint8Array(w * h).fill(CLEAR);
  const set = (x: number, y: number, c: number) => { x = Math.round(x); y = Math.round(y); if (x >= 0 && x < w && y >= 0 && y < h) base[y * w + x] = c; };

  // How far each pixel is from the sun: 0 in the corner, 1 at the opposite one
  const far = new Float32Array(w * h);
  const reach = Math.hypot(w, h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) far[y * w + x] = Math.hypot(w * 0.98 - x, h - y) / reach;

  // Black ground with a low, uneven top
  const ground = (x: number) => Math.round(h - 5 - 2 * Math.sin(x / 31) - 1.5 * Math.sin(x / 11 + 1));
  for (let x = 0; x < w; x++) for (let y = ground(x); y < h; y++) set(x, y, 0);
  for (let i = 0; i < w / 14; i++) {
    const x = Math.round(hash(i + 3) * w);
    for (const [dx, dy] of [[0, 1], [0, 2], [0, 3], [-1, 2], [-2, 3], [1, 2], [2, 3]]) set(x + dx, ground(x) - dy, 0);
  }
  // Cardones
  const cardon = (x: number, tall: number) => {
    x = Math.round(x);
    const foot = ground(x) + 1;
    const block = (bx: number, from: number, to: number, wide: number) => { for (let y = from; y <= to; y++) for (let i = 0; i < wide; i++) if (y > from || (i > 0 && i < wide - 1)) set(bx + i, foot - tall + y, 0); };
    block(x - 1, 0, tall, 4);
    block(x - 5, tall * 0.3 | 0, tall * 0.6 | 0, 3);
    block(x - 4, tall * 0.54 | 0, tall * 0.62 | 0, 5);
    if (tall < 16) return;
    block(x + 5, tall * 0.18 | 0, tall * 0.46 | 0, 3);
    block(x + 2, tall * 0.4 | 0, tall * 0.48 | 0, 5);
  };
  cardon(w * 0.035, 20);
  if (w > 260) { cardon(w * 0.075, 13); cardon(w * 0.72, 13); }
  cardon(w * 0.93, 22);
  return { w, h, ground, far, base, stroll: { time: 0, last: 0 } };
}

function frame({ w, h, ground, far, base, stroll }: Scene, image: ImageData, t: number) {
  const g = base.slice();
  const sprite = (rows: readonly string[], x: number, y: number) =>
    rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === "#" && x + i >= 0 && x + i < w && y + j >= 0 && y + j < h) g[(y + j) * w + x + i] = 0; }));

  const herd = (at: number, rows: readonly string[]) => { const x = Math.round(w * at); sprite(rows, x, ground(x + 6) - rows.length + 1); };
  herd(0.3, Math.sin(t * 0.35) > 0.2 ? GRAZING : GUANACO);
  if (w > 260) {
    herd(0.27, YOUNG);
    herd(0.36, flip(Math.sin(t * 0.28 + 2.5) > 0.5 ? GRAZING : GUANACO));
    // Condors only where there is room beside the name
    for (let i = 0; i < (w > 380 ? 2 : 0); i++) sprite(CONDOR[Math.sin(t * 0.7 + i * 3) > 0.93 ? 1 : 0], Math.round(w * (0.33 + i * 0.28) + Math.cos(t * 0.16 + i * 2.6) * w * 0.02), Math.round(h * (0.09 - i * 0.03) + Math.sin(t * 0.16 + i * 2.6) * 2));
  }

  // abril: walks right, stops to wave, walks back, looks around. Dancing holds the walk where it is.
  const dancing = music.get() === "playing";
  if (!dancing) stroll.time += Math.max(0, Math.min(0.2, t - stroll.last));
  stroll.last = t;
  const WALK = 11, REST = 3;
  const at = stroll.time % (2 * (WALK + REST));
  const back = at >= WALK + REST;
  const leg = back ? at - WALK - REST : at;
  const along = Math.min(1, leg / WALK);
  const from = w > 260 ? 0.44 : 0.46, to = w > 260 ? 0.67 : 0.78;
  const px = Math.round(w * mix(from, to, back ? 1 - along : along)) - 7;
  const walking = !dancing && leg < WALK;
  const stride = Math.floor(t * 5) % 2 === 0;
  const pose = dancing ? DANCE[Math.floor(t / BEAT) % DANCE.length] : walking ? (stride ? ABRIL.step : ABRIL.stand) : Math.floor(t * 4) % 2 === 0 && !back ? ABRIL.wave : ABRIL.front;
  const rows = walking && back ? flip(pose) : pose;
  const py = ground(px + 7) - rows.length + 1 - (walking && !stride ? 1 : 0) - (pose === ABRIL.up ? 2 : 0);
  rows.forEach((row, j) => [...row].forEach((ch, i) => {
    const x = px + i, y = py + j;
    if (ch !== "." && x >= 0 && x < w && y >= 0 && y < h) g[y * w + x] = PALETTE.length + PERSON.indexOf(ch);
  }));

  // Notes float up on both sides of her
  for (let i = 0; i < (dancing ? 3 : 0); i++) {
    const rise = (t * 0.45 + i / 3) % 1;
    sprite(NOTES[i % 2], px + (i % 2 ? 17 : -8) + Math.round(Math.sin(t * 2 + i) * 2), Math.round(py + 12 - rise * 22));
  }

  for (let i = 0; i < g.length; i++) {
    let c = COLORS[g[i]];
    if (!c) {
      const d = far[i];
      const ring = (((d * 7 - t * 0.05) % 1) + 1) % 1;
      // Each ring is redder on its outer edge. All of them fade out away from the sun.
      const v = d < 0.13 ? 0 : mix(0.09, 1, (d - 0.13) * 1.7) - ring * mix(0.09, 0.15, d * 2);
      const grain = ((i % w) + ((i / w) | 0)) % 2 ? 0.25 : 0.75;
      c = SKY[Math.max(0, Math.min(SKY.length - 1, Math.floor(v * (SKY.length - 1) + grain)))];
    }
    image.data[i * 4] = c[0]; image.data[i * 4 + 1] = c[1]; image.data[i * 4 + 2] = c[2]; image.data[i * 4 + 3] = 255;
  }
}

export function LandingScene() {
  return (
    <PixelCanvas paint={paint} frame={frame} className="absolute inset-0 -z-10 size-full"
      label="Pixel art of a big red sun with slow rings around it, over black ground with cardón cacti, guanacos and a small pixel Abril walking" />
  );
}
