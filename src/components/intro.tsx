"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { MUSIC_PLAYING, QUIET } from "@/lib/music";

/* When the curtain starts to lift, in ms. Keep in step with --intro in globals.css. */
const LIFT_AT = 2500;
let played = false;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Opening: a crosshair flicks across the screen, each hit leaves a letter, then it turns 45° and becomes
   the X of abruX. It is all CSS, so it ends by itself without JavaScript.
   With `music`, the curtain waits for a click, because browsers only allow sound after one. If the browser
   does let the music start alone, the curtain lifts alone too. The player listens for the click itself. */
export function Intro({ music }: { music: boolean }) {
  const root = useRef<HTMLDivElement>(null);

  const jumpTo = (ms: number) => {
    delete document.documentElement.dataset.gate;
    const hang = document.querySelector(".card-hang");
    [...(root.current?.getAnimations({ subtree: true }) ?? []), ...(hang?.getAnimations() ?? [])].forEach((a) => {
      if (Number(a.currentTime ?? 0) < ms) a.currentTime = ms;
    });
  };

  useIsoLayoutEffect(() => {
    const html = document.documentElement;
    const lift = root.current?.getAnimations()[0]; // none with reduced motion
    // Already seen on this visit, or the link points at a section: go straight to the page.
    if (played || window.location.hash) jumpTo(LIFT_AT + 5000);
    else if (music && lift && Number(lift.currentTime ?? 0) < LIFT_AT) html.dataset.gate = "";
    played = true;

    const start = performance.now();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const skip = () => jumpTo(LIFT_AT);
    const onKey = (e: KeyboardEvent) => {
      // Tab moves between the buttons, and Enter or Space on a button presses it.
      if (e.key === "Tab" || e.key === "Shift" || (e.target as Element | null)?.closest?.("button")) return;
      skip();
    };
    const onPlaying = () => {
      if ("gate" in html.dataset) timer ??= setTimeout(skip, Math.max(0, LIFT_AT - (performance.now() - start)));
    };
    window.addEventListener("wheel", skip, { passive: true, once: true });
    window.addEventListener("touchmove", skip, { passive: true, once: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener(MUSIC_PLAYING, onPlaying);
    return () => {
      clearTimeout(timer);
      delete html.dataset.gate;
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(MUSIC_PLAYING, onPlaying);
    };
  }, [music]);

  return (
    <div ref={root} className="intro" onClick={() => jumpTo(LIFT_AT)}>
      <div aria-hidden="true" className="intro-word display">
        {"abru".split("").map((l) => <span key={l} className="intro-letter">{l}</span>)}
        <span className="intro-aim">{[0, 1, 2, 3].map((i) => <i key={i} style={{ "--turn": `${i * 90}deg` } as React.CSSProperties} />)}</span>
      </div>
      {music ? (
        <div className="intro-enter">
          <button type="button" className="rounded-full bg-espresso px-8 py-4 text-lg font-semibold text-cream transition-colors hover:bg-cocoa">Enter</button>
          <button type="button" {...{ [QUIET]: "close" }} className="rounded-full px-5 py-3 font-semibold text-fg-2 hover:text-espresso">Enter without music</button>
        </div>
      ) : (
        <button type="button" className="absolute right-5 bottom-5 rounded-full px-5 py-3 font-semibold text-fg-2 hover:text-espresso">Skip</button>
      )}
    </div>
  );
}
