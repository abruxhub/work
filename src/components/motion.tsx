"use client";

import { useEffect, useRef, useState } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Hangs its child from the top: it drops in, swings and settles (CSS), then leans toward the mouse. */
export function HangingCard({ children }: { children: React.ReactNode }) {
  const area = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const a = area.current, c = card.current;
    if (!a || !c || reducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (e: PointerEvent) => {
      const r = a.getBoundingClientRect();
      const x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      const y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      c.style.transform = `rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
    };
    const leave = () => { c.style.transform = ""; };
    a.addEventListener("pointermove", move);
    a.addEventListener("pointerleave", leave);
    return () => {
      a.removeEventListener("pointermove", move);
      a.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={area} className="card-hang">
      <div ref={card} className="card-tilt">{children}</div>
    </div>
  );
}

/* Plays the entrance of every [data-land] photo and [data-stamp] heading below the fold, the first time it is
   scrolled to. They are only hidden from here, so without JavaScript they simply show. */
export function Entrances() {
  useEffect(() => {
    if (reducedMotion()) return;
    const waiting = [...document.querySelectorAll<HTMLElement>("[data-land], [data-stamp]")]
      .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
    const done = (e: AnimationEvent) => {
      if (e.target === e.currentTarget && e.animationName === "photo-land") (e.currentTarget as HTMLElement).classList.remove("landing");
    };
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        io.unobserve(el);
        el.style.setProperty("--land-delay", `${i * 130}ms`);
        el.classList.replace("land-wait", "landing");
      });
    }, { threshold: 0.2 });
    waiting.forEach((el) => {
      el.classList.add("land-wait");
      el.addEventListener("animationend", done);
      io.observe(el);
    });
    return () => {
      io.disconnect();
      waiting.forEach((el) => {
        el.classList.remove("land-wait", "landing");
        el.removeEventListener("animationend", done);
      });
    };
  }, []);
  return null;
}

let topZ = 20;

/* Lets a mouse pick the child up and move it inside the nearest [data-drag-area].
   Touch is left alone, so a finger on a photo still scrolls the page. */
export function Draggable({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const area = el?.closest<HTMLElement>("[data-drag-area]");
    if (!el || !area) return;
    let x = 0, y = 0;
    let from: { px: number; py: number; x: number; y: number; box: DOMRect; area: DOMRect } | null = null;
    const place = () => { el.style.translate = `${x}px ${y}px`; };
    const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

    const down = (e: PointerEvent) => {
      if (e.pointerType === "touch" || e.button !== 0) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      from = { px: e.clientX, py: e.clientY, x, y, box: el.getBoundingClientRect(), area: area.getBoundingClientRect() };
      el.style.zIndex = String(++topZ);
      el.classList.add("dragging");
    };
    const move = (e: PointerEvent) => {
      if (!from) return;
      const { box, area: a } = from;
      x = from.x + clamp(e.clientX - from.px, a.left - box.left, a.right - box.right);
      y = from.y + clamp(e.clientY - from.py, a.top - box.top, a.bottom - box.bottom);
      place();
    };
    const up = () => { from = null; el.classList.remove("dragging"); };
    let width = window.innerWidth;
    const resize = () => {
      if (window.innerWidth === width) return;
      width = window.innerWidth;
      x = y = 0;
      place();
    };
    const noGhost = (e: Event) => e.preventDefault();

    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    el.addEventListener("dragstart", noGhost);
    window.addEventListener("resize", resize);
    return () => {
      el.removeEventListener("pointerdown", down);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up);
      el.removeEventListener("pointercancel", up);
      el.removeEventListener("dragstart", noGhost);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <div ref={ref} className={`draggable ${className}`}>{children}</div>;
}

/* Counts up to the number in `value` ("1.6K") the first time it is seen. The final text is what's in the HTML. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    const el = ref.current;
    const [, digits, suffix] = value.match(/^([\d.]+)(.*)$/) ?? [];
    if (!el || !digits || reducedMotion() || el.getBoundingClientRect().top < window.innerHeight) return;
    const decimals = digits.split(".")[1]?.length ?? 0;
    const at = (n: number) => n.toFixed(decimals) + suffix;
    let frame = 0;
    setShown(at(0));
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min(1, Math.max(0, now - start) / 1400);
        setShown(t < 1 ? at(Number(digits) * (1 - (1 - t) ** 3)) : value);
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <span ref={ref}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="tabular-nums">{shown}</span>
    </span>
  );
}
