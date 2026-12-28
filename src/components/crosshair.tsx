"use client";

import { useEffect } from "react";

/* The cursor itself is an image set in globals.css, so it never lags. This adds the kick: on each mouse press
   the crosshair's four lines jump outward and fade, like a shot. */
export function CrosshairKick() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const kick = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      const el = document.createElement("div");
      el.className = "kick";
      el.setAttribute("aria-hidden", "true");
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      for (let i = 0; i < 4; i++) {
        const line = document.createElement("i");
        line.style.setProperty("--turn", `${i * 90}deg`);
        el.append(line);
      }
      el.addEventListener("animationend", () => el.remove(), { once: true });
      document.body.append(el);
    };
    // Capture, because pieces that can be dragged stop the default press.
    window.addEventListener("pointerdown", kick, true);
    return () => window.removeEventListener("pointerdown", kick, true);
  }, []);
  return null;
}
