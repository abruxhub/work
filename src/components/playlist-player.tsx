"use client";

import { useEffect, useRef, useState } from "react";
import { Music, X } from "lucide-react";
import { MUSIC_TOGGLE, QUIET, music } from "@/lib/music";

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
  // Hidden at first: the bar in the opening screen starts the music. It shows once music plays, or Spotify fails.
  const [shown, setShown] = useState(false);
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
          music.set("paused");
          c.play();
        });
        c.addListener("playback_update", ({ data }) => {
          const playing = !data.isPaused && data.position > 0;
          music.set(playing ? "playing" : "paused");
          // It is really playing. From here on, pausing is up to the visitor.
          if (!playing) return;
          setShown(true);
          stopWaiting();
        });
      });
    }).catch(() => {
      if (gone) return;
      // Spotify's script is blocked or slow: show the plain player, which has its own play button.
      stopWaiting();
      music.set("failed");
      setShown(true);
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
      music.set("off");
      box.replaceChildren();
    };
  }, [open, playlist]);

  // The record in the opening screen: play, pause, or bring the player back, which then plays by itself.
  useEffect(() => {
    const onToggle = () => { setOpen(true); player.current?.togglePlay(); };
    window.addEventListener(MUSIC_TOGGLE, onToggle);
    return () => window.removeEventListener(MUSIC_TOGGLE, onToggle);
  }, []);

  return (
    <aside aria-label="Music" inert={!shown} className={`${shown ? "" : "opacity-0"} transition-opacity duration-500 fixed right-3 bottom-3 z-30 flex items-center gap-2 sm:right-5 sm:bottom-5`}>
      {open && (
        <div id="playlist" role="group" aria-label="abruX’s playlist on Spotify" className="h-20 w-[min(calc(100vw-6rem),22rem)]">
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
