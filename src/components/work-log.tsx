"use client";

import { useState } from "react";
import type { Credit } from "@/content/site";

const labels: Record<string, string> = {
  management: "Management",
  broadcast: "Broadcast",
  marketing: "Marketing",
  "event organizer": "Events",
  more: "More",
};

/* Compact work log: filter chips, one row per job, with its photos under it. */
export function WorkLog({ credits, categories }: { credits: Credit[]; categories: readonly string[] }) {
  const [filter, setFilter] = useState<string>("all");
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

      <div className="mt-8">
        <div aria-hidden="true" className="hidden grid-cols-[6rem_1.6fr_1.2fr_1fr_8rem] gap-4 border-b border-line px-3 pb-3 text-sm font-semibold text-fg-2 md:grid">
          <span>Date</span><span>Event</span><span>Organization</span><span>Game</span><span>Role</span>
        </div>
        <ul>
          {rows.map((c) => {
            const id = `${c.title}-${c.role}`;
            const pics = c.photos ?? [];
            return (
              <li key={id} className="border-b border-line">
                <div className="grid gap-x-4 gap-y-1 px-3 py-4 md:grid-cols-[6rem_1.6fr_1.2fr_1fr_8rem] md:items-start">
                  <span className="text-sm text-fg-3">{c.date}</span>
                  <div>
                    <p className="font-semibold leading-snug">{c.title}</p>
                    <p className="text-sm text-fg-2">{c.role}</p>
                  </div>
                  <span className="text-sm text-fg-2"><span className="text-fg-3 md:hidden">Org: </span>{c.org}</span>
                  <span className="text-sm text-fg-2"><span className="text-fg-3 md:hidden">Game: </span>{c.game}</span>
                  <span className="mt-1 md:mt-0"><span className="inline-block rounded-full bg-parchment px-3 py-0.5 text-xs font-bold text-cocoa">{c.tag}</span></span>
                </div>
                {pics.length > 0 && (
                  <ul className="grid grid-cols-2 gap-3 px-3 pb-6 sm:grid-cols-4 md:pl-[7.75rem]">
                    {pics.map((p) => (
                      <li key={p.src}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={p.src} alt={p.alt} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
