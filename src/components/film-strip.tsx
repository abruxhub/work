"use client";

import { useEffect, useRef } from "react";
import type { Photo } from "@/content/site";

const SPEED = 28; // px per second
const TOUCH_REST = 4000; // ms to leave the strip alone after a touch, so it doesn't fight the swipe

/* Photos on a strip of film that drifts sideways. Drag it with a mouse, or swipe it: it is a normal scroll area.
   The photos are there twice, so it can loop. It holds still under the mouse, while focused and off screen. */
export function FilmStrip({ photos }: { photos: Photo[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const drifts = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos = el.scrollLeft, last = 0, frame = 0, restUntil = 0;
    let hover = false;
    let drag: { x: number; pos: number } | null = null;

    const loop = (v: number) => {
      const half = el.scrollWidth / 2;
      return ((v % half) + half) % half;
    };
    const step = (now: number) => {
      const dt = Math.min(100, now - last);
      last = now;
      if (drag || hover || now < restUntil || el.matches(":focus-visible")) pos = el.scrollLeft;
      else el.scrollLeft = pos = loop(pos + (SPEED * dt) / 1000);
      frame = requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || !drifts) return;
      last = performance.now();
      frame = requestAnimationFrame(step);
    });
    io.observe(el);

    const enter = (e: PointerEvent) => { hover = e.pointerType === "mouse"; };
    const leave = () => { hover = false; };
    const rest = () => { restUntil = performance.now() + TOUCH_REST; };
    const down = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, pos: el.scrollLeft };
      el.classList.add("dragging");
    };
    const move = (e: PointerEvent) => {
      if (drag) el.scrollLeft = loop(drag.pos - (e.clientX - drag.x));
    };
    const up = () => {
      drag = null;
      el.classList.remove("dragging");
    };
    const on: [string, (e: never) => void][] = [
      ["pointerenter", enter], ["pointerleave", leave], ["pointerdown", down], ["pointermove", move],
      ["pointerup", up], ["pointercancel", up], ["touchstart", rest], ["touchmove", rest], ["touchend", rest],
    ];
    on.forEach(([type, fn]) => el.addEventListener(type, fn as EventListener, { passive: type.startsWith("touch") }));
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      on.forEach(([type, fn]) => el.removeEventListener(type, fn as EventListener));
    };
  }, []);

  return (
    <div ref={ref} tabIndex={0} role="group" aria-label="Film strip of photos" className="film mt-3 overflow-x-auto bg-espresso select-none">
      <div className="w-max py-2">
        <div aria-hidden="true" className="film-holes" />
        <ul className="flex py-2">
          {[0, 1].flatMap((copy) => photos.map((p) => (
            <li key={`${copy}-${p.src}`} aria-hidden={copy > 0 || undefined} className="pr-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={copy ? "" : p.alt} draggable={false} className="aspect-[4/5] h-44 rounded-md object-cover object-top sm:h-56" />
            </li>
          )))}
        </ul>
        <div aria-hidden="true" className="film-holes" />
      </div>
    </div>
  );
}
