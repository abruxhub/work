import { Fragment } from "react";
import type { Photo } from "@/content/site";

export function Sparkle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M12 1c.6 5.6 4.4 9.4 11 11-6.6 1.6-10.4 5.4-11 11-.6-5.6-4.4-9.4-11-11C7.6 10.4 11.4 6.6 12 1Z" fill="currentColor" />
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

/* Heading text whose letters are stamped in one by one, like the opening. Screen readers get the plain text. */
export function Stamped({ children }: { children: string }) {
  const words = children.split(" ");
  const before = words.map((_, i) => words.slice(0, i).join("").length); // letters before each word
  return (
    <>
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
    </>
  );
}

const BARCODE = "bg-[repeating-linear-gradient(90deg,#3a2418_0_2px,transparent_2px_4px,#3a2418_4px_7px,transparent_7px_9px,#3a2418_9px_10px,transparent_10px_13px,#3a2418_13px_16px,transparent_16px_18px)]";

/* The hero: an event pass on a lanyard. The name is part of the page's h1. */
export function IdCard({ name, role, location, photo }: { name: string; role: string; location: string; photo: Photo }) {
  return (
    <div className="relative">
      {/* Lanyard strap and hook, going up past the top of the section */}
      <span aria-hidden="true" className="absolute bottom-full left-1/2 h-60 w-9 -translate-x-1/2 border-x-4 border-gold bg-tan" />
      <span aria-hidden="true" className="absolute -top-3 left-1/2 z-10 h-9 w-5 -translate-x-1/2 rounded-full border-4 border-gold" />
      <div className="relative rounded-[2rem] bg-cream p-5 pt-14 text-espresso shadow-[0_40px_60px_-30px_rgb(0_0_0/0.75)] sm:p-8 sm:pt-16">
        <span aria-hidden="true" className="absolute top-4 left-1/2 h-3.5 w-20 -translate-x-1/2 rounded-full bg-brown" />
        <div className="grid gap-7 sm:grid-cols-[1.35fr_1fr] sm:gap-8">
          <div className="order-2 flex flex-col justify-between gap-8 sm:order-1">
            <h1>
              <span className="display block text-[clamp(2.3rem,5.6vw,3.75rem)]">Esports<br />Portfolio</span>
              <span className="mt-4 block font-script text-[clamp(1.8rem,3.8vw,2.5rem)] font-semibold leading-tight text-cocoa sm:whitespace-nowrap">{name}</span>
            </h1>
            <div className="flex items-end justify-between gap-4">
              <p className="text-base font-medium leading-snug text-fg-2">{role}<br />{location}</p>
              <span aria-hidden="true" className="flex items-end text-wine">
                <Sparkle className="twinkle size-9" />
                <Sparkle className="twinkle mb-6 size-5 [animation-delay:1.6s]" />
              </span>
            </div>
          </div>
          <div className="order-1 sm:order-2">
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-espresso">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo.src} alt={photo.alt} fetchPriority="high" className="size-full scale-[1.2] object-cover object-[50%_45%] [transform-origin:55%_35%]" />
            </div>
            <span aria-hidden="true" className={`mt-4 block h-8 ${BARCODE}`} />
          </div>
        </div>
      </div>
    </div>
  );
}
