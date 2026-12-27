"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { Gear } from "@/components/gear";
import { Beads, Cutout } from "@/components/pieces";
import { MUSIC_TOGGLE, QUIET, music } from "@/lib/music";
import type { Photo } from "@/content/site";

const card = "relative block overflow-hidden rounded-3xl shadow-[0_24px_40px_-24px_rgb(58_36_24/0.55)]";
const onPhoto = "absolute inset-x-0 bottom-0 bg-gradient-to-t from-espresso from-15% via-espresso/70 to-transparent text-cream";

/* Pops in once the opening lifts, then drifts a little with the mouse. `depth` is how far, in px. */
function Widget({ order, depth, className = "", children }: { order: number; depth: number; className?: string; children: React.ReactNode }) {
  return <div className={`hero-in widget ${className}`} style={{ "--order": order, "--depth": `${depth}px` } as React.CSSProperties}>{children}</div>;
}

type Slide = { photo: Photo; crop: string; title: string };
const SLIDE_MS = 3200;

/* Highlights, one after the other. Holds still under the mouse and with reduced motion. */
function Slides({ slides }: { slides: readonly Slide[] }) {
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setAt((i) => (i + 1) % slides.length), SLIDE_MS);
    return () => clearInterval(t);
  }, [held, slides.length]);
  const hold = { onPointerEnter: () => setHeld(true), onPointerLeave: () => setHeld(false), onFocus: () => setHeld(true), onBlur: () => setHeld(false) };

  return (
    <a href="#highlights" aria-label="See the highlights" className={`${card} h-full bg-brown`} {...hold}>
      {slides.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={s.title} src={s.photo.src} alt="" className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${s.crop} ${i === at ? "" : "opacity-0"}`} />
      ))}
      <span aria-hidden="true" className={`${onPhoto} px-4 pt-16 pb-4`}>
        <span className="block text-xs font-medium text-tan">Highlights</span>
        <span className="mt-0.5 block min-h-[2em] font-serif text-xl leading-none">{slides[at].title}</span>
        <span className="mt-3 flex gap-1.5">{slides.map((s, i) => <i key={s.title} className={`size-1.5 rounded-full ${i === at ? "bg-cream" : "bg-cream/40"}`} />)}</span>
      </span>
    </a>
  );
}

/* A vinyl record that plays and pauses the Spotify player in the corner. */
function Record({ playlist }: { playlist: string }) {
  const state = useSyncExternalStore(music.subscribe, music.get, () => "off" as const);
  const playing = state === "playing";
  const Icon = playing ? Pause : Play;
  const inside = (
    <>
      <span aria-hidden="true" className="relative block">
        <span className="record-disc"><span className="record-label display">X</span></span>
        <svg viewBox="0 0 30 74" className="record-arm">
          <path d="M20 11v36l-9 17" fill="none" stroke="var(--color-wine)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="m13.5 59-5 9.5" stroke="var(--color-espresso)" strokeWidth="6" strokeLinecap="round" />
          <circle cx="20" cy="10" r="7" fill="var(--color-cream)" stroke="var(--color-wine)" strokeWidth="2" />
        </svg>
      </span>
      <span className="block text-center font-serif text-xl leading-none">{playing ? "Now playing" : "Play my playlist"}</span>
      <span aria-hidden="true" className="grid size-11 place-items-center rounded-full bg-espresso text-cream transition-colors group-hover:bg-cocoa"><Icon className="size-4 fill-current" /></span>
    </>
  );
  const look = `${card} group flex! h-full w-full flex-col items-center justify-between gap-3 bg-raised px-3 py-5`;
  return (
    <div data-state={state} className="record h-full">
      {state === "failed"
        ? <a href={`https://open.spotify.com/playlist/${playlist}`} target="_blank" rel="noopener" className={look}>{inside}</a>
        : <button type="button" {...{ [QUIET]: "" }} aria-pressed={playing} onClick={() => window.dispatchEvent(new Event(MUSIC_TOGGLE))} className={look}>{inside}</button>}
    </div>
  );
}

const shortcuts = [
  { id: "flag", label: "About me", href: "#about" },
  { id: "mouse", label: "Work log", href: "#work" },
  { id: "gamepad", label: "What I do", href: "#offer" },
  { id: "guanaco", label: "Sunset", href: "#sunset" },
] as const;

/* The opening screen: the name in the middle in the collage style, and small things to press on both sides. */
export function Hero({ name, role, worked, photo, slides, event, playlist }: {
  name: string; role: string; worked: readonly string[]; photo: Photo; slides: readonly Slide[]; event?: { title: string; date: string; photo: Photo }; playlist: string | null;
}) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e: PointerEvent) => {
      el.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      el.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    el.addEventListener("pointermove", move);
    return () => el.removeEventListener("pointermove", move);
  }, []);

  return (
    <section ref={root} id="top" className="hero relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-rings" />
      <div className="mx-auto grid max-w-[88rem] items-center gap-x-8 gap-y-10 px-5 pt-14 pb-16 sm:px-6 md:grid-cols-2 xl:min-h-[calc(100svh-4rem)] xl:grid-cols-[19rem_1fr_19rem] xl:py-10">
        <div className="hero-in text-center md:col-span-2 xl:col-span-1 xl:col-start-2 xl:row-start-1" style={{ "--order": 0 } as React.CSSProperties}>
          <h1 aria-label={name} className="collage-title text-[clamp(4rem,17vw,7.5rem)] xl:text-[clamp(6rem,8.6vw,7.75rem)]">
            {/* The script S is hard to read, so the last name keeps a serif one */}
            {name.split(" ").map((w, i) => (
              <span key={w} aria-hidden="true" className={i === 2 ? "block" : "inline-block pr-[0.12em]"}><span className={w[0] === "S" ? "" : "collage-cap"}>{w[0]}</span>{w.slice(1)}</span>
            ))}
          </h1>
          <Beads word="ABRUX" className="mt-6 justify-center" />
          <p className="mt-4 text-xl font-medium text-fg-2 sm:text-2xl">{role}</p>
          <p className="mx-auto mt-3 max-w-md text-fg-2">Worked with <b className="font-semibold text-fg">{worked.join(", ")}</b> and <a href="#work" className="font-semibold text-wine underline underline-offset-4 hover:text-espresso">more</a></p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <a href="#work" className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 font-semibold text-cream transition-colors hover:bg-cocoa">See my work <ArrowDown aria-hidden="true" className="size-4" /></a>
            <a href="#contact" className="rounded-full bg-raised px-6 py-3 font-semibold transition-colors hover:bg-tan">Work with me</a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 xl:col-start-1 xl:row-start-1">
          <Widget order={1} depth={-22} className="col-span-2">
            <a href="#about" className={`${card} group h-[19rem] bg-latte`}>
              <Cutout photo={photo} eager className="mx-auto max-w-80 transition-[scale] duration-500 group-hover:scale-105" />
              <span className={`${onPhoto} px-5 pt-16 pb-4`}>
                <span className="block font-serif text-3xl leading-none">Hi, I’m abruX</span>
                <span className="mt-0.5 flex items-center gap-1 text-sm">About me <ArrowDown aria-hidden="true" className="size-3.5" /></span>
              </span>
            </a>
          </Widget>
          <Widget order={3} depth={-12}>
            <a href="#contact" className={`${card} group flex! h-[8.5rem] flex-col justify-between bg-latte p-4`}>
              <span className="font-serif text-xl leading-none">Planning an event or a broadcast?</span>
              <span className="flex items-center gap-1 text-sm font-semibold">Write to me <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
            </a>
          </Widget>
          {event && <Widget order={5} depth={-30}>
            <a href="#work" className={`${card} group h-[8.5rem]`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={event.photo.src} alt="" className="size-full object-cover transition-[scale] duration-500 group-hover:scale-105" />
              <span className={`${onPhoto} px-4 pt-10 pb-3`}>
                <span className="block text-xs text-tan">{event.date}</span>
                <span className="block font-serif text-xl leading-none">{event.title}</span>
              </span>
            </a>
          </Widget>}
        </div>

        <div className="grid grid-cols-2 gap-3 xl:col-start-3 xl:row-start-1">
          <Widget order={2} depth={18} className={`h-[19rem] ${playlist ? "" : "col-span-2"}`}><Slides slides={slides} /></Widget>
          {playlist && <Widget order={4} depth={30} className="h-[19rem]"><Record playlist={playlist} /></Widget>}
          <Widget order={6} depth={12} className="col-span-2">
            <ul className="grid h-[8.5rem] grid-cols-4 content-center">
              {shortcuts.map((s) => (
                <li key={s.id}>
                  <a href={s.href} className="group grid justify-items-center gap-1.5 rounded-2xl py-2 text-center text-xs font-semibold transition-colors hover:bg-espresso/10">
                    <span className="block w-14 transition-transform group-hover:-translate-y-1"><Gear id={s.id} /></span>{s.label}
                  </a>
                </li>
              ))}
            </ul>
          </Widget>
        </div>
      </div>
    </section>
  );
}
