import { Gear } from "@/components/gear";
import { CountUp, Draggable } from "@/components/motion";
import { Sparkle } from "@/components/pieces";
import type { Photo } from "@/content/site";

type Stat = { value: string; label: string };
type Social = { label: string; href: string };

const beads = [..."GLHF"];

/* About as a cut-paper collage: serif title with script capitals, a cut-out photo in halftone, stat pills
   and stickers that a mouse can move. */
export function AboutCollage({ text, photo, stats, links }: { text: string; photo: Photo; stats: readonly Stat[]; links: readonly Social[] }) {
  const handle = (href: string) => href.replace(/\/$/, "").split("/").pop();
  const pills = [stats.slice(0, 2), stats.slice(2)];
  const star = "absolute text-gold drop-shadow-[0_2px_1px_rgb(58_36_24/0.35)]";

  return (
    <div data-drag-area className="relative isolate overflow-hidden rounded-[2rem] bg-tan px-5 pt-8 sm:px-10 sm:pt-10 lg:grid lg:grid-cols-[1fr_24rem_1fr] lg:gap-x-6">
      <Sparkle className={`${star} top-5 left-4 size-6 lg:top-9 lg:left-8 lg:size-8`} />
      <Sparkle className={`${star} top-20 left-16 hidden size-4 lg:block`} />
      <Sparkle className={`${star} top-6 left-20 hidden size-5 lg:block`} />
      <Sparkle className={`${star} right-8 bottom-24 size-6`} />

      <h2 id="about-h" className="collage-title text-center lg:col-[1/4] lg:row-start-1 lg:grid lg:grid-cols-[1fr_16rem_1fr]">
        <span className="lg:text-right"><span className="collage-cap">A</span>bout</span>{" "}
        <span className="lg:col-start-3 lg:text-left"><span className="collage-cap">m</span>e.</span>
      </h2>

      <div data-land className="cutout relative mx-auto -mt-8 w-[min(80%,20rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-6 lg:-mb-1.5 lg:w-full lg:origin-bottom lg:-translate-x-5 lg:self-end xl:scale-[1.16]" style={{ "--cut": `url(${photo.src})` } as React.CSSProperties}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={photo.alt} className="block w-full" />
      </div>

      <div className="relative z-10 -mt-10 grid content-end gap-7 lg:col-start-1 lg:row-start-2 lg:mt-6 lg:pb-10">
        <ul className="grid gap-3">
          {pills.map((pair, i) => (
            <li key={i} className={i ? "justify-self-end lg:-mr-10" : "justify-self-start"}>
              <ul className="flex gap-6 rounded-full bg-raised px-6 whitespace-nowrap py-3 shadow-[0_12px_22px_-14px_rgb(58_36_24/0.6)]">
                {pair.map((s) => (
                  <li key={s.label} className="text-center">
                    <span className="block text-xs font-medium text-fg-2">{s.label}</span>
                    <span className="block text-xl font-bold tracking-tight"><CountUp value={s.value} /></span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <ul className="grid gap-2 text-base">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} rel="me noopener" target="_blank" className="group inline-flex items-center gap-3 font-medium">
                <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg border-2 border-espresso text-sm font-bold transition-colors group-hover:bg-espresso group-hover:text-cream">{l.label === "Instagram" ? "IG" : l.label === "LinkedIn" ? "in" : l.label}</span>
                <span className="underline-offset-4 group-hover:underline">{l.label === "LinkedIn" ? l.label : <><span className="sr-only">{l.label}: </span>{handle(l.href)}</>}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 grid content-end justify-items-start gap-6 py-9 lg:col-start-3 lg:row-start-2 lg:pb-10">
        <p className="text-lg leading-relaxed text-fg-2">{text}</p>
        <a href="#contact" className="rounded-full bg-espresso px-6 py-3 font-semibold text-cream transition-colors hover:bg-cocoa">Get in touch</a>
      </div>

      <div aria-hidden="true" className="hidden lg:contents">
        <div className="absolute top-7 left-1/2 z-20 flex -translate-x-[10.5rem] -rotate-12 gap-0.5">
          {beads.map((b, i) => <span key={b} className="bead" style={{ rotate: `${[-10, 6, -5, 9][i]}deg` }}>{b}</span>)}
        </div>
        <Draggable className="absolute top-[12.5rem] left-[25%] z-20 w-20 -rotate-12"><Gear id="mouse" /></Draggable>
        <Draggable className="absolute top-9 right-10 z-20 w-24 rotate-6"><Gear id="flag" /></Draggable>
        <Draggable className="absolute top-[12rem] left-12 z-20 w-20 -rotate-6"><Gear id="pass" /></Draggable>
      </div>
    </div>
  );
}
