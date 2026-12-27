"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

/* When the curtain starts to lift, in ms. Keep in step with --intro in globals.css. */
const LIFT_AT = 2500;
let played = false;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Opening: a crosshair flicks across the screen, each hit leaves a letter, then it turns 45° and becomes
   the X of abruX. It is all CSS, so it ends by itself without JavaScript; this only adds ways to skip. */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  const jumpTo = (ms: number) => {
    const hang = document.querySelector(".card-hang");
    [...(root.current?.getAnimations({ subtree: true }) ?? []), ...(hang?.getAnimations() ?? [])].forEach((a) => {
      if (Number(a.currentTime ?? 0) < ms) a.currentTime = ms;
    });
  };

  useIsoLayoutEffect(() => {
    // Already seen on this visit, or the link points at a section: go straight to the page.
    if (played || window.location.hash) jumpTo(LIFT_AT + 5000);
    played = true;
    const skip = () => jumpTo(LIFT_AT);
    const events = ["wheel", "touchmove", "keydown"] as const;
    events.forEach((e) => window.addEventListener(e, skip, { passive: true, once: true }));
    return () => events.forEach((e) => window.removeEventListener(e, skip));
  }, []);

  return (
    <div ref={root} className="intro">
      <div aria-hidden="true" className="intro-word display">
        {"abru".split("").map((l) => <span key={l} className="intro-letter">{l}</span>)}
        <span className="intro-aim">{[0, 1, 2, 3].map((i) => <i key={i} style={{ "--turn": `${i * 90}deg` } as React.CSSProperties} />)}</span>
      </div>
      <button type="button" onClick={() => jumpTo(LIFT_AT)} className="absolute right-5 bottom-5 rounded-full px-5 py-3 font-semibold text-fg-2 hover:text-espresso">Skip</button>
    </div>
  );
}
