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

/* A section heading. Its letters are stamped in one by one, like the opening. Screen readers get the plain text. */
export function Title({ id, children, className = "" }: { id: string; children: string; className?: string }) {
  const words = children.split(" ");
  const before = words.map((_, i) => words.slice(0, i).join("").length); // letters before each word
  return (
    <h2 id={id} className={`display text-[clamp(2.1rem,4.2vw,3.25rem)] ${className}`}>
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" data-stamp>
        {words.map((w, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="inline-block whitespace-nowrap">
              {[...w].map((l, j) => <span key={j} className="stamp-letter" style={{ "--n": before[i] + j } as React.CSSProperties}>{l}</span>)}
            </span>
          </Fragment>
        ))}
      </span>
    </h2>
  );
}
