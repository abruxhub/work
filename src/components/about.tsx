import { CountUp } from "@/components/motion";
import { Title } from "@/components/pieces";
import type { Photo } from "@/content/site";

type Stat = { value: string; label: string };

/* One statement with small photos in the line. Its words light up as the page scrolls (CSS, .reveal).
   `inline` puts a photo after the first word that starts with its key. */
export function About({ text, inline, stats }: { text: string; inline: Record<string, Photo>; stats: readonly Stat[] }) {
  const words = text.split(" ");
  const at = new Map(Object.entries(inline).map(([w, p]) => [words.findIndex((x) => x.startsWith(w)), p]));
  return (
    <div className="mx-auto max-w-5xl text-center">
      <Title id="about-h">About me</Title>
      <p className="reveal mt-5 text-[clamp(1.45rem,3vw,2.35rem)] leading-[1.3] font-semibold tracking-tight">
        {words.map((w, i) => {
          const photo = at.get(i);
          return (
            <span key={i} className="reveal-word" style={{ "--p": i / words.length } as React.CSSProperties}>
              {w}{" "}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {photo && <><img src={photo.src} alt="" className="inline-block h-[1.15em] w-[1.9em] rounded-full object-cover object-[50%_25%] align-[-0.22em]" />{" "}</>}
            </span>
          );
        })}
      </p>
      <ul className="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="rounded-3xl bg-raised px-3 py-5">
            <span className="display block text-4xl text-wine"><CountUp value={s.value} /></span>
            <span className="mt-1.5 block text-sm font-medium text-fg-2">{s.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
