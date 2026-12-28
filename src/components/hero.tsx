"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ArrowDown, ArrowRight, Pause, Play } from "lucide-react";
import { Gear } from "@/components/gear";
import { LandingScene } from "@/components/landing-scene";
import { Draggable } from "@/components/motion";
import { MUSIC_TOGGLE, QUIET, music } from "@/lib/music";
import type { STICKERS } from "@/lib/sprites";
import type { Credit, Photo } from "@/content/site";

type Highlight = { photo: Photo; crop: string; title: string };
type Icon = { icon: keyof typeof STICKERS; label: string; href: string };

const delay = (n: number) => ({ "--order": n }) as React.CSSProperties;

/* A small pixel window. A mouse can move it by its title bar. */
function PixelWindow({ title, area, order, bar = "bg-ink", children }: { title: string; area: string; order: number; bar?: string; children: React.ReactNode }) {
  return (
    <Draggable className="relative min-w-0" style={{ gridArea: area }}>
      <div className="hero-in h-full" style={delay(order)}>
        <div className="pixel-window h-full">
          <div className="pixel-box h-full bg-ink p-1">
            <div className="pixel-box flex h-full flex-col">
            <div data-grip className={`flex h-7 shrink-0 items-center justify-between pr-2 pl-3 font-pixel text-lg leading-none text-cream select-none ${bar}`}>
              <span className="truncate">{title}</span>
              <span aria-hidden="true" className="flex shrink-0 gap-1"><i className="size-2 bg-rose" /><i className="size-2 bg-cream" /></span>
            </div>
            <div className="relative min-h-0 flex-1 bg-raised">{children}</div>
            </div>
          </div>
        </div>
      </div>
    </Draggable>
  );
}

/* The highlights one after the other. It waits while a mouse or the keyboard is on it. */
function Slides({ items }: { items: readonly Highlight[] }) {
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(false);
  useEffect(() => {
    if (held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setAt((at + 1) % items.length), 3500);
    return () => clearTimeout(timer);
  }, [at, held, items.length]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink text-cream" onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      <a href="#highlights" className="absolute inset-0 focus-visible:-outline-offset-4">
        {items.map((h, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={h.title} src={h.photo.src} alt="" className={`absolute inset-0 size-full object-cover transition-opacity duration-500 ${h.crop} ${i === at ? "" : "opacity-0"}`} />
        ))}
        <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/85 to-transparent px-3 pt-14 pb-9 text-left font-pixel text-2xl leading-[0.95]">{items[at].title}</span>
      </a>
      <div className="absolute bottom-1 left-1 flex">
        {items.map((h, i) => (
          <button key={h.title} type="button" aria-label={`Show ${h.title}`} aria-current={i === at} onClick={() => setAt(i)} className="grid h-7 w-5 place-items-center">
            <i className={`size-2 ${i === at ? "bg-spark" : "bg-cream/70"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* A record drawn in pixels: black grooves, two bands of light and a red label. */
const DISC = 27;
const discPaths = (() => {
  const paths: Record<string, string> = {};
  const mid = (DISC - 1) / 2;
  for (let y = 0; y < DISC; y++) for (let x = 0; x < DISC; x++) {
    const r = Math.hypot(x - mid, y - mid);
    if (r > mid + 0.3) continue;
    const light = Math.abs(Math.sin(Math.atan2(y - mid, x - mid) - 0.8)) < 0.26;
    const fill = r < 1.2 ? "#fdf8ee" : r < 5 ? (x < mid && y < mid ? "#d0695f" : "#a01827") : r < 5.8 ? "#141011" : light ? "#7a6c6c" : Math.round(r) % 3 === 0 ? "#3b2e30" : "#141011";
    paths[fill] = `${paths[fill] ?? ""}M${x} ${y}h1v1h-1z`;
  }
  return Object.entries(paths);
})();

/* The record plays and pauses the Spotify player in the corner. */
function Record({ playlist }: { playlist: string }) {
  const state = useSyncExternalStore(music.subscribe, music.get, () => "off" as const);
  const playing = state === "playing";
  const Icon = playing ? Pause : Play;
  const look = "group flex size-full flex-col items-center justify-evenly gap-2 px-2 py-3 focus-visible:-outline-offset-4";
  const inside = (
    <>
      <span aria-hidden="true" className="relative block w-[min(78%,7rem)]">
        <svg viewBox={`0 0 ${DISC} ${DISC}`} shapeRendering="crispEdges" className="record-disc block w-full">{discPaths.map(([fill, d]) => <path key={fill} fill={fill} d={d} />)}</svg>
        <svg viewBox="0 0 8 14" shapeRendering="crispEdges" className={`absolute -top-1 -right-3 w-7 origin-top-right transition-transform ${playing ? "rotate-12" : ""}`}><path fill="#141011" d="M5 0h3v3h-3zM6 3h1v5h-1zM5 8h1v2h-1zM3 10h3v3h-3z" /><path fill="#a01827" d="M4 11h1v1h-1z" /></svg>
      </span>
      <span className="font-pixel text-2xl leading-none">{playing ? "Now playing" : state === "starting" ? "Starting…" : state === "stuck" ? "Press play in the corner" : "Play my playlist"}</span>
      <span aria-hidden="true" className="pixel-box hidden h-9 w-14 place-items-center bg-red text-cream transition-colors group-hover:bg-ink min-[72rem]:grid"><Icon className="size-4 fill-current" /></span>
    </>
  );
  return (
    <div data-state={state} className="record size-full text-center">
      {state === "failed"
        ? <a href={`https://open.spotify.com/playlist/${playlist}`} target="_blank" rel="noopener" className={look}>{inside}</a>
        : <button type="button" {...{ [QUIET]: "" }} aria-pressed={playing} onClick={() => window.dispatchEvent(new Event(MUSIC_TOGGLE))} className={look}>{inside}</button>}
    </div>
  );
}

/* The opening screen, like the desktop of a small pixel computer: the name in the middle, windows and icons around it. */
export function Hero({ handle, name, role, worked, photo, highlights, latest, icons, playlist }: {
  handle: string; name: string; role: string; worked: readonly string[]; photo: Photo; highlights: readonly Highlight[]; latest: Credit; icons: readonly Icon[]; playlist: string | null;
}) {
  const button = "pixel-box inline-flex items-center gap-2 px-6 py-3 font-pixel text-2xl leading-none text-cream transition-colors";

  return (
    <section id="top" data-drag-area className="relative isolate overflow-hidden">
      <LandingScene />
      <div className="desk mx-auto max-w-[86rem] px-4 pt-6 pb-24 sm:px-6 min-[72rem]:pt-12 min-[72rem]:pb-32">
        <div className="hero-in self-center text-center" style={{ gridArea: "name", ...delay(0) }}>
          <h1>
            <span aria-hidden="true" className="block pr-[0.08em] font-serif text-[clamp(7rem,34vw,11rem)] leading-[0.8] tracking-[-0.045em] min-[72rem]:text-[min((100vw-45rem)/2.6,13.5rem)]"><span className="collage-cap">a</span>bru<span className="collage-cap text-red">x</span></span>
            <span className="sr-only">{handle}, </span>
            <span className="mt-7 block font-serif text-4xl leading-none">{name}</span>
          </h1>
          <p className="mt-2 text-lg font-semibold sm:text-xl">{role}</p>
          <p className="mx-auto mt-1 max-w-sm text-fg-2">Worked with {worked.join(", ")} and <a href="#work" className="font-semibold text-red underline underline-offset-4 hover:text-ink">more</a></p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <a href="#work" className={`${button} bg-red hover:bg-ink`}>See my work <ArrowDown aria-hidden="true" className="size-4" /></a>
            <a href="#contact" className={`${button} bg-ink hover:bg-red`}>Write to me</a>
          </div>
        </div>

        <PixelWindow title="abrux.png" area="photo" order={1} bar="bg-red">
          <a href="#about" className="group relative block bg-ink h-full min-h-64 overflow-hidden min-[72rem]:h-[19rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={photo.src} alt={photo.alt} fetchPriority="high" className="absolute inset-0 size-full object-cover object-[62%_22%] transition-transform duration-300 group-hover:scale-105" />
            <span className="absolute bottom-3 left-3 bg-ink px-3 pt-1 pb-1.5 text-cream"><span className="block font-pixel text-3xl leading-none">hola!</span><span className="flex items-center gap-1 text-sm font-semibold">About me <ArrowDown aria-hidden="true" className="size-3.5" /></span></span>
          </a>
        </PixelWindow>

        <PixelWindow title="Highlights" area="show" order={2}><div className="min-h-56 min-[72rem]:h-full"><Slides items={highlights} /></div></PixelWindow>
        {playlist && <PixelWindow title="Music" area="music" order={3} bar="bg-red"><Record playlist={playlist} /></PixelWindow>}

        <PixelWindow title="Notes" area="note" order={4}>
          <a href="#contact" className="group flex h-full flex-col justify-between gap-3 bg-blush p-3">
            <span className="font-pixel text-2xl leading-[0.95]">Planning an event or a broadcast?</span>
            <span className="flex items-center gap-1 text-sm font-semibold text-red">Work with me <ArrowRight aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-x-1" /></span>
          </a>
        </PixelWindow>
        <PixelWindow title="Latest" area="latest" order={5} bar="bg-red">
          <a href="#work" className="group block p-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {latest.photos && <img src={latest.photos[0].src} alt="" className="h-16 w-full object-cover" />}
            <span className="mt-1.5 block font-pixel text-xl leading-[0.9] group-hover:text-red">{latest.title}</span>
            <span className="mt-1 block text-xs text-fg-2">{latest.tag}, {latest.date}</span>
          </a>
        </PixelWindow>

        <ul className="hero-in grid grid-cols-4 content-between gap-y-3" style={{ gridArea: "icons", ...delay(6) }}>
          {icons.map((d) => (
            <li key={d.label}>
              <a href={d.href} className="group grid justify-items-center gap-1">
                <span aria-hidden="true" className="block w-14 transition-transform group-hover:-translate-y-1"><Gear id={d.icon} /></span>
                <span className="bg-raised px-1.5 pb-0.5 font-pixel text-lg leading-none whitespace-nowrap transition-colors group-hover:bg-ink group-hover:text-cream">{d.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
