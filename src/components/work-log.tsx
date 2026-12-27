"use client";

import { useRef, useState } from "react";
import type { Credit } from "@/content/site";

const labels: Record<string, string> = {
  management: "Management",
  broadcast: "Broadcast",
  marketing: "Marketing",
  "event organizer": "Events",
  more: "More",
};

const cols = "md:grid-cols-[5rem_1.5fr_1fr_1.5fr_8rem] md:gap-x-4";

/* Compact work log: filter chips and one row per job, with its photos in the row. A photo opens bigger. */
export function WorkLog({ credits, categories }: { credits: Credit[]; categories: readonly string[] }) {
  const [filter, setFilter] = useState<string>("all");
  const [photo, setPhoto] = useState<{ src: string; alt: string } | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const counts = categories.map((c) => ({ c, n: credits.filter((x) => x.category === c).length })).filter((x) => x.n);
  const rows = credits
    .filter((c) => filter === "all" || c.category === filter)
    .sort((a, b) => b.sort - a.sort);

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors ${active ? "border-espresso bg-espresso text-cream" : "border-line hover:border-espresso"}`;

  return (
    <div>
      <div role="group" aria-label="Filter by type" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={filter === "all"} onClick={() => setFilter("all")} className={chip(filter === "all")}>All</button>
        {counts.map(({ c, n }) => (
          <button key={c} type="button" aria-pressed={filter === c} onClick={() => setFilter(c)} className={chip(filter === c)}>
            {labels[c] ?? c} · {n}
          </button>
        ))}
      </div>

      <div className="mt-4">
        <div aria-hidden="true" className={`hidden border-b border-line pb-2 text-sm font-semibold text-fg-2 md:grid ${cols}`}>
          <span>Date</span><span>Event</span><span>Organization</span><span>Photos</span><span>Role</span>
        </div>
        <ul>
          {rows.map((c) => (
            <li key={`${c.title}-${c.role}`} className={`grid grid-cols-[1fr_auto] gap-y-1 border-b border-line py-2.5 md:items-center ${cols}`}>
              <span className="text-sm text-fg-3">{c.date}</span>
              <span className="md:order-last"><span className="inline-block rounded-full bg-parchment px-3 py-0.5 text-xs font-bold text-cocoa">{c.tag}</span></span>
              <div className="col-span-2 md:col-span-1">
                <p className="leading-snug font-semibold">{c.title}</p>
                <p className="text-sm leading-snug text-fg-2">{c.role}</p>
              </div>
              <p className="col-span-2 text-sm leading-snug text-fg-3 md:col-span-1">{c.org}<span className="md:hidden"> · </span><span className="md:block">{c.game}</span></p>
              <ul className="col-span-2 flex gap-2 md:col-span-1">
                {(c.photos ?? []).map((p) => (
                  <li key={p.src} className="w-1/4 max-w-24">
                    <button type="button" aria-label={`See bigger: ${p.alt}`} className="block w-full cursor-pointer overflow-hidden rounded-lg"
                      onClick={() => { setPhoto(p); box.current?.showModal(); }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.src} alt="" loading="lazy" className={`aspect-[4/3] w-full ${p.whole ? "bg-espresso object-contain" : "object-cover"} transition-transform hover:scale-110`} />
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>

      {/* A click anywhere, or Escape, closes it */}
      <dialog ref={box} aria-label="Photo" className="photo-box" onClick={() => box.current?.close()}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {photo && <img src={photo.src} alt={photo.alt} />}
        <button type="button" className="mx-auto mt-3 block rounded-full bg-cream px-5 py-2 font-semibold text-espresso">Close</button>
      </dialog>
    </div>
  );
}
