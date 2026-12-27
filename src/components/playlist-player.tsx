"use client";

import { useState } from "react";
import { Music, X } from "lucide-react";

/* Corner button that opens Spotify's own player. Nothing loads from Spotify until it is opened,
   and closing it stops the music. */
export function PlaylistPlayer({ playlist }: { playlist: string }) {
  const [open, setOpen] = useState(false);
  const Icon = open ? X : Music;

  return (
    <aside aria-label="Music" className="fixed right-3 bottom-3 z-30 flex flex-col items-end gap-2 sm:right-5 sm:bottom-5">
      {open && (
        <iframe id="playlist" title="abruX’s playlist on Spotify" src={`https://open.spotify.com/embed/playlist/${playlist}?theme=0`}
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          className="h-20 w-[min(calc(100vw-1.5rem),22rem)] rounded-xl bg-espresso shadow-[0_18px_40px_-16px_rgb(0_0_0/0.7)] sm:h-[352px]" />
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls={open ? "playlist" : undefined}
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
