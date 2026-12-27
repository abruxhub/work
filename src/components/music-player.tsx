"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import type { Track } from "@/content/site";

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/* Small player that floats in the corner. Nothing downloads or plays until someone presses play. */
export function MusicPlayer({ track }: { track: Track }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.5;
    if (a.paused) a.play().catch(() => setPlaying(false)); else a.pause();
  };

  return (
    <aside aria-label="Music" className={`fixed right-3 bottom-3 z-30 flex items-center gap-3 overflow-hidden rounded-2xl border border-cream/15 bg-espresso p-2 text-cream shadow-[0_18px_40px_-16px_rgb(0_0_0/0.7)] sm:right-5 sm:bottom-5 ${playing ? "is-playing" : ""}`}>
      <button type="button" onClick={toggle} aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
        className="grid size-12 shrink-0 place-items-center rounded-xl bg-cream text-espresso transition-colors hover:bg-tan focus-visible:outline-cream">
        {playing ? <Pause aria-hidden="true" className="size-5" fill="currentColor" strokeWidth={0} /> : <Play aria-hidden="true" className="ml-0.5 size-5" fill="currentColor" strokeWidth={0} />}
      </button>
      <div className={`${playing ? "block" : "hidden sm:block"} w-32 sm:w-40`}>
        <p className="truncate text-[0.95rem] font-semibold leading-tight">{track.title}</p>
        <p className="truncate text-sm leading-tight text-latte">{track.artist}</p>
      </div>
      <span aria-hidden="true" className="eq flex h-6 items-end gap-[3px] pr-2 sm:pr-0">{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</span>
      <span className="hidden w-9 pr-2 text-sm tabular-nums text-latte sm:block">{mmss(time)}</span>
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gold" style={{ transform: `scaleX(${length ? time / length : 0})` }} />
      <audio ref={audio} src={track.src} preload="none" loop
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)} onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)} />
    </aside>
  );
}
