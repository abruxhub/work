"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import { Gear } from "@/components/gear";
import { LandingScene } from "@/components/landing-scene";
import { hash } from "@/components/pixel-canvas";
import { Sparkle } from "@/components/pieces";
import { MUSIC_TOGGLE, QUIET, music } from "@/lib/music";
import type { STICKERS } from "@/lib/sprites";
import type { Photo } from "@/content/site";

/* A bar with a small record that plays and pauses the Spotify player in the corner. */
function MusicBar({ playlist }: { playlist: string }) {
  const state = useSyncExternalStore(music.subscribe, music.get, () => "off" as const);
  const playing = state === "playing";
  const Icon = playing ? Pause : Play;
  const inside = (
    <span className="pixel-box flex w-full items-center gap-4 bg-raised py-2 pr-3 pl-4">
      <span aria-hidden="true" className="record-disc shrink-0"><span className="record-label display">X</span></span>
      <span className="flex-1 text-left font-pixel text-2xl sm:text-3xl">{playing ? "Now playing" : "Play my playlist"}</span>
      <span aria-hidden="true" className="pixel-box grid h-10 w-14 place-items-center bg-cocoa text-cream transition-colors group-hover:bg-espresso"><Icon className="size-4 fill-current" /></span>
    </span>
  );
  const look = "pixel-box group block w-full bg-espresso p-1";
  return (
    <div data-state={state} className="record">
      {state === "failed"
        ? <a href={`https://open.spotify.com/playlist/${playlist}`} target="_blank" rel="noopener" className={look}>{inside}</a>
        : <button type="button" {...{ [QUIET]: "" }} aria-pressed={playing} onClick={() => window.dispatchEvent(new Event(MUSIC_TOGGLE))} className={look}>{inside}</button>}
    </div>
  );
}

/* A skyline of pixel steps, 8px each, that repeats sideways. It joins the pale sky to the brown below. */
const STEP = 8, STEPS = 90;
const skyline = Array.from({ length: STEPS }, (_, i) => {
  const tall = Math.round(2 + 1.4 * Math.sin((i / STEPS) * Math.PI * 6) + hash(i + 7) * 1.8);
  return `M${i * STEP} ${(5 - tall) * STEP}h${STEP}V${5 * STEP}h-${STEP}z`;
}).join("");

function PixelEdge() {
  return (
    <svg aria-hidden="true" className="block h-10 w-full text-cocoa" shapeRendering="crispEdges">
      <defs><pattern id="pixel-edge" width={STEP * STEPS} height={STEP * 5} patternUnits="userSpaceOnUse"><path d={skyline} fill="currentColor" /></pattern></defs>
      <rect width="100%" height="100%" fill="url(#pixel-edge)" />
    </svg>
  );
}

type Card = { icon: keyof typeof STICKERS; title: string; text: string; link: string; href: string };

/* The opening screen: the name in pixel letters, a photo in the middle of a pixel landscape, and three cards below. */
export function Hero({ name, role, worked, photo, cards, playlist }: {
  name: string; role: string; worked: readonly string[]; photo: Photo; cards: readonly Card[]; playlist: string | null;
}) {
  const root = useRef<HTMLElement>(null);

  // The photo drifts a little with the mouse.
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
  const order = (n: number) => ({ "--order": n }) as React.CSSProperties;

  return (
    <section ref={root} id="top" className="overflow-hidden">
      <div className="hero relative isolate px-5 pt-8 text-center sm:pt-9">
        <LandingScene />
        <div className="hero-in" style={order(0)}>
          <h1 className="font-pixel text-[clamp(4.25rem,21vw,7rem)] leading-[0.72] font-normal md:text-[clamp(6.5rem,10.4vw,9.5rem)]">{name}</h1>
          <p className="mt-5 text-lg font-semibold sm:text-xl">{role}</p>
          <p className="mx-auto mt-1 max-w-xs text-fg-2 sm:max-w-none">Worked with {worked.join(", ")} and <a href="#work" className="font-semibold text-wine underline underline-offset-4 hover:text-espresso">more</a></p>
        </div>
        <div className="hero-in relative mx-auto mt-3 w-[clamp(17rem,44svh,23rem)]" style={order(1)}>
          <div className="widget relative" style={{ "--depth": "-14px" } as React.CSSProperties}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={photo.alt} fetchPriority="high" className="block w-full" />
          </div>
          <div aria-hidden="true" className="widget absolute -top-3 right-0 sm:-top-1 sm:-right-16" style={{ "--depth": "26px" } as React.CSSProperties}>
            <span className="pixel-box block bg-espresso p-1"><span className="pixel-box block bg-raised px-4 pt-1 pb-1.5 font-pixel text-3xl leading-none text-wine">hola!</span></span>
            <span className="absolute top-full left-5 -mt-1 size-2 bg-espresso shadow-[-4px_4px_0_#3a2418]" />
          </div>
          <Sparkle className="twinkle absolute top-10 -left-8 size-9 text-gold sm:-left-20" />
          <Sparkle className="twinkle absolute top-1/3 -right-28 hidden size-6 text-wine [animation-delay:1.1s] sm:block" />
        </div>
        {playlist && <div className="hero-in relative z-10 mx-auto -mt-16 max-w-md pb-3" style={order(2)}><MusicBar playlist={playlist} /></div>}
      </div>

      <div className="relative z-10 -mt-1 bg-cream"><PixelEdge /></div>
      <div className="bg-cocoa px-5 pt-3 pb-8 sm:px-6">
        <ul className="mx-auto grid max-w-6xl gap-3 md:grid-cols-3 md:gap-5">
          {cards.map((c, i) => (
            <li key={c.title} className="hero-in" style={order(3 + i)}>
              <a href={c.href} className="pixel-box group flex h-full items-center gap-4 bg-raised p-4 transition-colors hover:bg-tan lg:gap-5 lg:px-6">
                <span aria-hidden="true" className="block w-14 shrink-0 transition-transform group-hover:-translate-y-1 lg:w-16"><Gear id={c.icon} /></span>
                <span className="grid gap-1">
                  <span className="font-pixel text-3xl leading-none">{c.title}</span>
                  <span className="text-sm leading-snug text-fg-2">{c.text}</span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-wine">{c.link} <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
