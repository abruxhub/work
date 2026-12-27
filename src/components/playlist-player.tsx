"use client";

import { useEffect, useRef, useState } from "react";
import { Music, X } from "lucide-react";
import { MUSIC_PLAYING, QUIET } from "@/lib/music";

type Playback = { data: { isPaused: boolean; position: number } };
type Controller = {
  play: () => void;
  togglePlay: () => void;
  destroy: () => void;
  addListener: (event: "ready" | "playback_update", cb: (e: Playback) => void) => void;
};
type SpotifyApi = {
  createController: (el: HTMLElement, options: Record<string, string>, cb: (c: Controller) => void) => void;
};
declare global {
  interface Window { onSpotifyIframeApiReady?: (api: SpotifyApi) => void }
}

const API_TIMEOUT = 8000;
let api: Promise<SpotifyApi> | undefined;

/* Spotify's own script. It can only be added once per page. */
function loadApi() {
  api ??= new Promise((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.onerror = reject;
    document.head.append(script);
    setTimeout(reject, API_TIMEOUT);
  });
  return api;
}

const isTyping = (t: EventTarget | null) => t instanceof HTMLElement && t.matches("input, textarea, select");
const silentKeys = ["Tab", "Escape", "Shift", "Control", "Alt", "Meta"];

/* Spotify's player in the corner. It tries to play as soon as it is ready. Browsers usually block sound
   until the visitor clicks, taps or presses a key, so the first of those starts it. Closing it stops the music. */
export function PlaylistPlayer({ playlist }: { playlist: string }) {
  const [open, setOpen] = useState(true);
  const [state, setState] = useState<"off" | "paused" | "playing">("off"); // off: no record until Spotify is ready
  const host = useRef<HTMLDivElement>(null);
  const player = useRef<Controller>(undefined);
  const Icon = open ? X : Music;

  useEffect(() => {
    const box = host.current;
    if (!open || !box) return;
    let gone = false;
    let ready = false;
    let controller: Controller | undefined;

    const stopWaiting = () => {
      document.removeEventListener("click", onGesture);
      document.removeEventListener("keydown", onGesture);
    };
    const onGesture = (e: Event) => {
      if (e instanceof KeyboardEvent && (silentKeys.includes(e.key) || isTyping(e.target))) return;
      if (e.target instanceof Element && e.target.closest(`[${QUIET}]`)) return;
      // Before it is ready there is nothing to do: it plays by itself then, now that the visitor has clicked.
      if (ready) controller?.play();
    };
    document.addEventListener("click", onGesture);
    document.addEventListener("keydown", onGesture);

    const slot = box.appendChild(document.createElement("div"));
    loadApi().then((spotify) => {
      if (gone) return;
      spotify.createController(slot, { uri: `spotify:playlist:${playlist}`, width: "100%", height: "100%", theme: "dark" }, (c) => {
        controller = c;
        if (gone) return c.destroy();
        c.addListener("ready", () => {
          ready = true;
          player.current = c;
          setState("paused");
          c.play();
        });
        c.addListener("playback_update", ({ data }) => {
          const playing = !data.isPaused && data.position > 0;
          setState(playing ? "playing" : "paused");
          if (!playing) return;
          // It is really playing. From here on, pausing is up to the visitor.
          stopWaiting();
          window.dispatchEvent(new Event(MUSIC_PLAYING));
        });
      });
    }).catch(() => {
      if (gone) return;
      // Spotify's script is blocked or slow: show the plain player, which has its own play button.
      stopWaiting();
      const frame = document.createElement("iframe");
      frame.src = `https://open.spotify.com/embed/playlist/${playlist}?theme=0`;
      frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      slot.replaceWith(frame);
    });

    return () => {
      gone = true;
      stopWaiting();
      controller?.destroy();
      player.current = undefined;
      setState("off");
      box.replaceChildren();
    };
  }, [open, playlist]);

  // "Enter without music" on the opening screen closes the player.
  useEffect(() => {
    const onQuiet = (e: Event) => {
      if (e.target instanceof Element && e.target.closest(`[${QUIET}="close"]`)) setOpen(false);
    };
    document.addEventListener("click", onQuiet);
    return () => document.removeEventListener("click", onQuiet);
  }, []);

  return (
    <aside aria-label="Music" className="fixed right-3 bottom-3 z-30 flex items-center gap-2 sm:right-5 sm:flex-col sm:items-end sm:bottom-5">
      {open && (
        <div id="playlist" role="group" aria-label="abruX’s playlist on Spotify" className="relative isolate h-20 w-[min(calc(100vw-6rem),22rem)] sm:h-[152px] sm:w-[22rem]">
          {/* The record comes out from behind Spotify's player and spins while a song plays */}
          <div data-state={state} className="record">
            <button type="button" tabIndex={state === "off" ? -1 : 0} onClick={() => player.current?.togglePlay()} {...{ [QUIET]: "" }}
              aria-label={state === "playing" ? "Pause the music" : "Play the music"} className="block cursor-pointer rounded-full">
              <span aria-hidden="true" className="record-disc"><span className="record-label display">X</span></span>
            </button>
            <svg viewBox="0 0 30 74" aria-hidden="true" className="record-arm">
              <path d="M20 11v36l-9 17" fill="none" stroke="var(--color-tan)" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m13.5 59-5 9.5" stroke="var(--color-gold)" strokeWidth="6" strokeLinecap="round" />
              <circle cx="20" cy="10" r="7.5" fill="var(--color-cream)" stroke="var(--color-gold)" strokeWidth="1.5" />
            </svg>
          </div>
          <div ref={host} className="size-full overflow-hidden rounded-xl bg-espresso shadow-[0_18px_40px_-16px_rgb(0_0_0/0.7)] [&_iframe]:block [&_iframe]:size-full" />
        </div>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={open ? "playlist" : undefined} {...{ [QUIET]: "" }}
        className="flex items-center gap-3 rounded-2xl border border-cream/15 bg-espresso p-2 pr-2 text-left text-cream shadow-[0_18px_40px_-16px_rgb(0_0_0/0.7)] transition-colors hover:bg-brown focus-visible:outline-gold sm:pr-5">
        <span className="grid size-11 place-items-center rounded-xl bg-cream text-espresso"><Icon aria-hidden="true" className="size-5" strokeWidth={2.25} /></span>
        <span className="sr-only sm:not-sr-only">
          <span className="block font-semibold leading-tight">{open ? "Close" : "My playlist"}</span>
          <span className="block text-sm leading-tight text-latte">{open ? "stops the music" : "on Spotify"}</span>
        </span>
      </button>
    </aside>
  );
}
