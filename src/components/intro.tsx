"use client";

import { useEffect, useLayoutEffect, useRef } from "react";

/* When the curtain starts to lift, in ms. Keep in step with --intro in globals.css. */
const LIFT_AT = 2500;
let played = false;

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/* Opening: a crosshair flicks across the screen, each hit leaves a letter, then it turns 45° and becomes
   the X of abruX. Then the curtain lifts by itself. It is all CSS, so it also ends without JavaScript.
   A click, a key or scrolling skips it. */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);

  const jumpTo = (ms: number) => {
    const waiting = [...document.querySelectorAll(".hero-in")].flatMap((el) => el.getAnimations());
    [...(root.current?.getAnimations({ subtree: true }) ?? []), ...waiting].forEach((a) => {
      if (Number(a.currentTime ?? 0) < ms) a.currentTime = ms;
    });
  };

  useIsoLayoutEffect(() => {
    // Already seen on this visit, or the link points at a section: go straight to the page.
    if (played || window.location.hash) jumpTo(LIFT_AT + 5000);
    played = true;

    const skip = () => jumpTo(LIFT_AT);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Tab" && e.key !== "Shift") skip(); // Tab reaches the Skip button
    };
    window.addEventListener("wheel", skip, { passive: true, once: true });
    window.addEventListener("touchmove", skip, { passive: true, once: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchmove", skip);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={root} className="intro" onClick={() => jumpTo(LIFT_AT)}>
      <div aria-hidden="true" className="intro-word display">
        {"abru".split("").map((l) => <span key={l} className="intro-letter">{l}</span>)}
        <span className="intro-aim">{[0, 1, 2, 3].map((i) => <i key={i} style={{ "--turn": `${i * 90}deg` } as React.CSSProperties} />)}</span>
      </div>
      <button type="button" className="absolute right-5 bottom-5 rounded-full px-5 py-3 font-semibold text-fg-2 hover:text-espresso">Skip</button>
    </div>
  );
}
