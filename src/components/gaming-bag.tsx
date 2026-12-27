"use client";

import { useState } from "react";
import { Gear, palette as C } from "@/components/gear";
import type { BagItem } from "@/content/site";

/* Where each item rests once it is out, in % of the stage, and its tilt. */
const spots = [
  { x: 13, y: 60, r: "-12deg" },
  { x: 25, y: 22, r: "-6deg" },
  { x: 50, y: 17, r: "3deg" },
  { x: 76, y: 22, r: "7deg" },
  { x: 87, y: 60, r: "10deg" },
];

function Bag() {
  return (
    <svg viewBox="0 0 220 200" aria-hidden="true" className="block w-full drop-shadow-[0_18px_16px_rgb(58_36_24/0.35)]">
      <path d="M82 52V30a28 24 0 0 1 56 0v22" fill="none" stroke={C.espresso} strokeWidth="10" strokeLinecap="round" />
      <rect x="4" y="96" width="26" height="70" rx="12" fill={C.brown} /><rect x="190" y="96" width="26" height="70" rx="12" fill={C.brown} />
      <rect x="20" y="48" width="180" height="146" rx="34" fill={C.cocoa} />
      <path d="M34 78h152" stroke={C.espresso} strokeWidth="14" strokeLinecap="round" />
      <path className="bag-lid" d="M20 86V78a36 36 0 0 1 36-36h108a36 36 0 0 1 36 36v8c-40 9-140 9-180 0Z" fill={C.brown} />
      <rect x="44" y="112" width="132" height="66" rx="16" fill={C.wine} /><path d="M56 126h108" stroke={C.espresso} strokeWidth="3" strokeDasharray="6 5" />
      <path d="m98 138 24 24m0-24-24 24" stroke={C.cream} strokeWidth="9" />
    </svg>
  );
}

/* A bag that wiggles until it is opened. Its things pop out, and each one tells a bit about abril. */
export function GamingBag({ items }: { items: BagItem[] }) {
  const [open, setOpen] = useState(false);
  const [picked, setPicked] = useState<BagItem | null>(null);

  const toggle = () => {
    setOpen(!open);
    setPicked(null);
  };

  return (
    <section aria-labelledby="bag-h" className="mt-8 grid overflow-hidden rounded-[2rem] bg-latte lg:grid-cols-[1.5fr_1fr]">
      <div data-open={open} className="bag-stage relative h-[25rem] sm:h-[29rem]">
        {items.map((item, i) => (
          <button key={item.id} type="button" aria-pressed={picked?.id === item.id} onClick={() => setPicked(item)} className="bag-thing z-10 w-[4.5rem] cursor-pointer sm:w-24"
            style={{ "--x": spots[i].x, "--y": spots[i].y, "--r": spots[i].r, "--i": i } as React.CSSProperties}>
            <Gear id={item.id} />
            <span className="mt-1 block text-center text-sm leading-tight font-semibold">{item.name}</span>
          </button>
        ))}
        <button type="button" aria-expanded={open} onClick={toggle} className="absolute bottom-6 left-1/2 w-[clamp(9.5rem,46%,15rem)] -translate-x-1/2 cursor-pointer">
          <span className="bag-body block"><Bag /></span>
          <span className="mt-3 inline-block rounded-full bg-espresso px-4 py-1.5 text-sm font-semibold text-cream">{open ? "Pack it up" : "Open my bag"}</span>
        </button>
      </div>
      <div aria-live="polite" className="flex min-h-56 flex-col justify-center bg-raised p-6 sm:p-10">
        {picked ? (
          <div key={picked.id} className="bag-note">
            {picked.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={picked.photo.src} alt={picked.photo.alt} className="mb-5 aspect-[4/3] w-full rounded-2xl object-cover object-[50%_25%]" />
            )}
            <h3 id="bag-h" className="display text-2xl">{picked.name}</h3>
            <p className="mt-2 text-lg leading-relaxed text-fg-2">{picked.text}</p>
          </div>
        ) : (
          <>
            <h3 id="bag-h" className="display text-2xl">What’s in my bag</h3>
            <p className="mt-2 text-lg leading-relaxed text-fg-2">{open ? "Pick something." : "Open it and see."}</p>
          </>
        )}
      </div>
    </section>
  );
}
