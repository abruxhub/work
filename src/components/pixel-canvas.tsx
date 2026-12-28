"use client";

import { useEffect, useRef } from "react";

export type Rgb = number[];
export const rgb = (hex: string): Rgb => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/* Black through red to cream, shared by both scenes. The first is --color-ink and the second --color-coal. */
export const PALETTE = ["#141011", "#1f1416", "#5c0f1b", "#9c1526", "#d42a38", "#ec8577", "#f5cdb8", "#fbf3e4"].map(rgb);
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

/** Rounds a shade up or down by a fixed pattern, so shades in between show as a mix of pixels. */
export const dither = (x: number, y: number, v: number) => Math.max(0, Math.min(7, Math.floor(v + (BAYER[(y % 4) * 4 + (x % 4)] + 0.5) / 16)));
export const hash = (n: number) => { const s = Math.sin(n * 127.1) * 43758.5453; return s - Math.floor(s); };
export const mix = (a: number, b: number, t: number) => a + (b - a) * Math.max(0, Math.min(1, t));
export const flip = (rows: readonly string[]) => rows.map((r) => [...r].reverse().join(""));

/* A canvas of big pixels. `paint` draws what stands still, once per size, and `frame` draws one moment of it.
   It only runs while it is on screen, and stays on one frame with reduced motion. Keep both functions outside
   components, so they don't change between renders. */
export function PixelCanvas<S>({ paint, frame, label, className }: {
  paint: (w: number, h: number) => S; frame: (scene: S, image: ImageData, t: number) => void; label: string; className: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let scene: S | null = null, image: ImageData | null = null, raf = 0, last = 0;

    const draw = (ms: number) => {
      if (!scene || !image) return;
      frame(scene, image, ms / 1000 + 14);
      ctx.putImageData(image, 0, 0);
    };
    const build = () => {
      const cell = canvas.clientWidth < 640 ? 2 : 3;
      const w = Math.ceil(canvas.clientWidth / cell), h = Math.round(canvas.clientHeight / cell);
      if (!w || !h || (image && image.width === w && image.height === h)) return;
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
      cancelAnimationFrame(raf);
      if (e.isIntersecting && !still) raf = requestAnimationFrame(tick);
    });
    const ro = new ResizeObserver(build);
    build();
    ro.observe(canvas);
    io.observe(canvas);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, [paint, frame]);

  return <canvas ref={ref} role="img" aria-label={label} className={`block [image-rendering:pixelated] ${className}`} />;
}
