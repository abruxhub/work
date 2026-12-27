import { Fragment } from "react";
import type { Photo } from "@/content/site";

/* A pixel star. */
export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 9 9" aria-hidden="true" shapeRendering="crispEdges" className={className}>
      <path d="M4 0h1v2h1v1h1v1h2v1h-2v1h-1v1h-1v2h-1v-2h-1v-1h-1v-1h-2v-1h2v-1h1v-1h1z" fill="currentColor" />
    </svg>
  );
}

/* A rounded photo that lands when it is scrolled to. `framed` adds a pale edge, for photos that overlap. */
export function Print({ photo, framed = false, className = "", imgClass = "aspect-[4/5]" }: { photo: Photo; framed?: boolean; className?: string; imgClass?: string }) {
  return (
    <figure data-land className={`print-photo overflow-hidden rounded-2xl ${framed ? "bg-raised p-1.5 shadow-[0_18px_30px_-16px_rgb(58_36_24/0.55)]" : ""} ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.src} alt={photo.alt} className={`w-full object-cover ${framed ? "rounded-[0.65rem]" : ""} ${imgClass}`} />
    </figure>
  );
}

/* A serif title with script capitals, the look of the whole page. `script` lists the words that start with one.
   Its letters are stamped in one by one, like the opening. Screen readers get the plain text. */
export function Title({ id, children, script = [0], className = "" }: { id: string; children: string; script?: number[]; className?: string }) {
  const words = children.split(" ");
  const before = words.map((_, i) => words.slice(0, i).join("").length); // letters before each word
  return (
    <h2 id={id} className={`collage-title ${className}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" data-stamp>
        {words.map((w, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className={`inline-block whitespace-nowrap ${i > 0 && script.includes(i) ? "ml-[0.14em]" : ""}`}>
              {[...w].map((l, j) => (
                <span key={j} className={`stamp-letter ${j === 0 && script.includes(i) ? "collage-cap" : ""}`} style={{ "--n": before[i] + j } as React.CSSProperties}>{l}</span>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </h2>
  );
}

/* A photo cut out along pixel steps, with a paper edge and loose pixels around it (the files are made that way). */
export function Cutout({ photo, className = "", eager = false }: { photo: Photo; className?: string; eager?: boolean }) {
  return (
    <div className={`cutout ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={photo.src} alt={photo.alt} fetchPriority={eager ? "high" : undefined} className="block w-full" />
    </div>
  );
}

/* Letter beads, like the ones on a friendship bracelet. */
export function Beads({ word, className = "" }: { word: string; className?: string }) {
  const tilt = [-10, 6, -5, 9, -7, 4];
  return (
    <span aria-hidden="true" className={`flex gap-0.5 ${className}`}>
      {[...word].map((l, i) => <span key={i} className="bead" style={{ rotate: `${tilt[i % 6]}deg` }}>{l}</span>)}
    </span>
  );
}

/* Three little gold pixel stars. */
export function Stars({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none block h-16 w-20 text-gold drop-shadow-[0_2px_1px_rgb(58_36_24/0.35)] ${className}`}>
      <Sparkle className="twinkle absolute top-3 left-0 size-8" />
      <Sparkle className="twinkle absolute top-0 left-12 size-5 [animation-delay:1.1s]" />
      <Sparkle className="absolute top-12 left-9 size-4" />
    </span>
  );
}

/* Rounded bubble with a few small facts. */
export function Bubble({ facts, className = "" }: { facts: { label: string; value: React.ReactNode }[]; className?: string }) {
  return (
    <ul className={`flex w-max gap-6 rounded-full bg-raised px-6 py-2 text-espresso whitespace-nowrap shadow-[0_12px_22px_-14px_rgb(58_36_24/0.6)] ${className}`}>
      {facts.map((f) => (
        <li key={f.label} className="text-center">
          <span className="block text-xs font-medium text-fg-2">{f.label}</span>
          <span className="block text-lg font-bold tracking-tight sm:text-xl">{f.value}</span>
        </li>
      ))}
    </ul>
  );
}
