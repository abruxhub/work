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

const BARCODE = "bg-[repeating-linear-gradient(90deg,#3a2418_0_2px,transparent_2px_4px,#3a2418_4px_7px,transparent_7px_9px,#3a2418_9px_10px,transparent_10px_13px,#3a2418_13px_16px,transparent_16px_18px)]";

/* The hero: an event pass on a lanyard, made as a collage. The name is the page's h1. */
export function IdCard({ name, role, location, photo }: { name: string; role: string; location: string; photo: Photo }) {
  return (
    <div className="relative">
      {/* Lanyard strap and hook, going up past the top of the section */}
      <span aria-hidden="true" className="absolute bottom-full left-1/2 h-60 w-9 -translate-x-1/2 border-x-4 border-gold bg-tan" />
      <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-9 w-5 -translate-x-1/2 rounded-full border-4 border-gold" />
      <div className="relative overflow-hidden rounded-[2rem] bg-tan px-5 pt-12 text-espresso shadow-[0_40px_60px_-30px_rgb(0_0_0/0.75)] sm:grid sm:grid-cols-[1fr_1fr] sm:px-9 sm:pt-14">
        <span aria-hidden="true" className="absolute top-4 left-1/2 h-3.5 w-20 -translate-x-1/2 rounded-full bg-brown" />
        <Stars className="absolute! top-5 right-3 sm:top-8 sm:right-8" />
        <div className="relative z-10 flex flex-col sm:pb-9">
          <p className="w-max rounded-full border border-espresso px-3.5 py-1 text-sm font-semibold">Esports portfolio</p>
          <h1 aria-label={name} className="collage-title mt-4 text-[clamp(3.5rem,8vw,5.5rem)]">
            {/* The script S is hard to read, so the last name keeps a serif one */}
            {name.split(" ").map((w) => (
              <span key={w} aria-hidden="true" className="block"><span className={w[0] === "S" ? "" : "collage-cap"}>{w[0]}</span>{w.slice(1)}</span>
            ))}
          </h1>
          <p className="mt-4 mb-2 font-medium text-fg-2 sm:mt-auto sm:pt-6">{role}</p>
          <span aria-hidden="true" className={`mt-3 hidden h-6 w-52 sm:block ${BARCODE}`} />
        </div>
        <div className="relative -mr-3 ml-auto w-[92%] max-w-sm sm:mt-0 sm:-mr-14 sm:-ml-32 sm:w-auto sm:max-w-none sm:self-end">
          <Cutout photo={photo} eager className="-mb-2" />
        </div>
        <Bubble facts={[{ label: "based in", value: location }, { label: "before", value: "Pro VALORANT" }]} className="absolute! bottom-4 left-1/2 z-20 -translate-x-1/2 sm:right-6 sm:bottom-6 sm:left-auto sm:translate-x-0" />
        <Beads word="ABRUX" className="absolute top-12 right-60 z-20 hidden rotate-6 sm:flex" />
      </div>
    </div>
  );
}
