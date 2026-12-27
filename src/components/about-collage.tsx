import { Gear } from "@/components/gear";
import { CountUp, Draggable } from "@/components/motion";
import { Beads, Bubble, Cutout, Sparkle, Stars } from "@/components/pieces";
import type { Photo } from "@/content/site";

type Stat = { value: string; label: string };
type Social = { label: string; href: string };

/* About as a cut-paper collage: serif title with script capitals, a pixel-edged cut-out photo, stat pills
   and stickers that a mouse can move. */
export function AboutCollage({ text, photo, stats, links }: { text: string; photo: Photo; stats: readonly Stat[]; links: readonly Social[] }) {
  const handle = (href: string) => href.replace(/\/$/, "").split("/").pop();
  const pills = [stats.slice(0, 2), stats.slice(2)];

  return (
    <div data-drag-area className="relative isolate overflow-hidden rounded-[2rem] bg-tan px-5 pt-6 sm:px-10 sm:pt-7 lg:grid lg:grid-cols-[1fr_18rem_1fr] lg:gap-x-6">
      <Stars className="absolute! top-4 left-4 lg:top-6 lg:left-8" />
      <Sparkle className="absolute right-6 bottom-9 size-6 text-gold drop-shadow-[0_2px_1px_rgb(58_36_24/0.35)]" />

      <h2 id="about-h" className="collage-title text-[clamp(3.75rem,7.5vw,6.25rem)] text-center lg:col-[1/4] lg:row-start-1 lg:grid lg:grid-cols-[1fr_16rem_1fr]">
        <span className="lg:text-right"><span className="collage-cap">A</span>bout</span>{" "}
        <span className="lg:col-start-3 lg:text-left"><span className="collage-cap">m</span>e.</span>
      </h2>

      <div data-land className="relative mx-auto -mt-6 w-[min(62%,16rem)] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-8 lg:-mb-1.5 lg:w-full lg:origin-bottom lg:-translate-x-3 lg:self-end xl:scale-[1.16]">
        <Cutout photo={photo} />
      </div>

      <div className="relative z-10 -mt-10 grid content-end gap-5 lg:col-start-1 lg:row-start-2 lg:mt-4 lg:pb-7">
        <ul className="grid gap-2">
          {pills.map((pair, i) => (
            <li key={i} className={i ? "justify-self-end lg:-mr-6" : "justify-self-start"}>
              <Bubble facts={pair.map((f) => ({ label: f.label, value: <CountUp value={f.value} /> }))} />
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} rel="me noopener" target="_blank" className="group inline-flex items-center gap-2 font-medium">
                <span aria-hidden="true" className="grid size-8 place-items-center rounded-lg border-2 border-espresso text-sm font-bold transition-colors group-hover:bg-espresso group-hover:text-cream">{l.label === "Instagram" ? "IG" : l.label === "LinkedIn" ? "in" : l.label}</span>
                <span className="underline-offset-4 group-hover:underline">{l.label === "LinkedIn" ? l.label : <><span className="sr-only">{l.label}: </span>{handle(l.href)}</>}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 grid content-end justify-items-start gap-4 py-6 lg:col-start-3 lg:row-start-2 lg:pt-3 lg:pb-7">
        <p className="text-lg leading-snug text-fg-2">{text}</p>
        <a href="#contact" className="rounded-full bg-espresso px-5 py-2.5 font-semibold text-cream transition-colors hover:bg-cocoa">Get in touch</a>
      </div>

      <div aria-hidden="true" className="hidden lg:contents">
        <Beads word="GLHF" className="absolute top-4 left-1/2 z-20 -translate-x-[9.5rem] -rotate-12" />
        <Draggable className="absolute top-[8.4rem] left-[25%] z-20 w-16 -rotate-12"><Gear id="mouse" /></Draggable>
        <Draggable className="absolute top-6 right-10 z-20 w-20 rotate-6"><Gear id="flag" /></Draggable>
        <Draggable className="absolute bottom-[4.4rem] left-14 z-20 hidden w-20 xl:block"><Gear id="guanaco" /></Draggable>
      </div>
    </div>
  );
}
