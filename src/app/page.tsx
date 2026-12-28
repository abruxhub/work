import { Plus } from "lucide-react";
import {
  about, aboutPhoto, brands, contactCutout, heroPhoto, credits, education, eventPhotos, faqs, highlights, photos, playlist, services, site, skillGroups, stats, workCategories, workCutout,
} from "@/content/site";
import { AboutCollage } from "@/components/about-collage";
import { ContactForm } from "@/components/contact-form";
import { Draggable, Entrances } from "@/components/motion";
import { FilmStrip } from "@/components/film-strip";
import { Gear } from "@/components/gear";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { PlaylistPlayer } from "@/components/playlist-player";
import { PixelScene } from "@/components/pixel-scene";
import { WorkLog } from "@/components/work-log";
import { Beads, Cutout, Print, Sparkle, Stars, Title } from "@/components/pieces";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: site.handle,
  jobTitle: site.role,
  url: site.url,
  knowsLanguage: site.languages,
  sameAs: site.links.map((l) => l.href),
};

const socialShort: Record<string, string> = { X: "X", Instagram: "IG", LinkedIn: "in" };

const btn = "inline-block rounded-full px-6 py-3 text-base font-semibold transition-colors";
const btnGhost = `${btn} border border-cream/50 text-cream hover:border-cream hover:bg-cream hover:text-ink`;
const stackTone = ["bg-raised", "bg-blush", "bg-rose"];
const cardTitle = "font-serif text-[1.7rem] leading-none tracking-[-0.02em]";

export default function Home() {
  const [handsPhoto, , headsetPhoto, jerseyPhoto, portraitPhoto] = photos;
  const accordion = [
    ...services.map((s) => ({ title: s.title, body: s.body as string, items: s.items as readonly string[] })),
    ...skillGroups
      .filter((g) => g.title === "games" || g.title === "languages")
      .map((g) => ({ title: g.title === "games" ? "Games" : "Languages", body: "", items: g.items as readonly string[] })),
  ];
  const skillCards = [0, 1, 2].map((i) => ({ group: skillGroups[i], photo: eventPhotos[i] }));
  const filmPhotos = [handsPhoto, eventPhotos[3], headsetPhoto, eventPhotos[5], portraitPhoto, eventPhotos[2], jerseyPhoto, eventPhotos[0], eventPhotos[6]].filter(Boolean);
  const ig = site.links.find((l) => l.label === "Instagram");
  const edu = education[0];
  const latest = credits.filter((c) => c.photos).sort((a, b) => b.sort - a.sort)[0];
  const icons = [
    { icon: "gamepad", label: "What I do", href: "#offer" },
    { icon: "folder", label: "Work log", href: "#work" },
    { icon: "star", label: "Skills", href: "#skills" },
    { icon: "camera", label: "Photos", href: "#photos" },
    { icon: "question", label: "FAQ", href: "#faq" },
    { icon: "letter", label: "Contact", href: "#contact" },
    { icon: "flag", label: "About", href: "#about" },
    { icon: "guanaco", label: "Guanaco", href: "#sunset" },
  ] as const;

  return (
    <>
      <Intro />
      {/* Header: name left, links and CTA right, on cream */}
      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 text-ink backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6">
          <a href="#top" className="display text-2xl">abru<span className="text-red">X</span></a>
          <div className="flex items-center gap-7">
            <ul className="hidden items-center gap-7 text-[0.95rem] font-medium md:flex">
              {[["About", "#about"], ["Work", "#work"], ["Services", "#offer"], ["FAQ", "#faq"]].map(([t, h]) => (
                <li key={h}><a className="py-2 transition-colors hover:text-red" href={h}>{t}</a></li>
              ))}
            </ul>
            <ul className="hidden items-center gap-4 sm:flex">
              {site.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} rel="me noopener" target="_blank" aria-label={l.label} className="py-2 text-[0.95rem] font-medium text-fg-2 transition-colors hover:text-red">
                    {socialShort[l.label] ?? l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold whitespace-nowrap text-cream transition-colors hover:bg-red">Work with me</a>
          </div>
        </nav>
      </header>

      <main id="main" className="overflow-x-clip">
        {/* 1. Opening screen */}
        <Hero handle={site.handle} name={site.name} role={site.role} worked={["NACE", "Bungie", "Fragadelphia", "ShindeN"]} photo={heroPhoto} highlights={highlights} latest={latest} icons={icons} playlist={playlist} />

        {/* 2. About */}
        <section id="about" aria-labelledby="about-h" className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
          <AboutCollage text={about} photo={aboutPhoto} stats={stats} links={site.links} />
        </section>

        {/* 3. Marquee: companies and brands */}
        <section aria-labelledby="brands-h" className="overflow-hidden bg-ink py-4 text-cream">
          <h2 id="brands-h" className="sr-only">Companies and brands I’ve worked with</h2>
          <ul className="marquee flex w-max items-center">
            {[0, 1].flatMap((r) => brands.map((b) => (
              <li key={`${r}-${b}`} aria-hidden={r > 0 || undefined} className="flex items-center gap-8 pr-8 font-serif text-2xl whitespace-nowrap">
                {b}<Sparkle className="size-4 text-spark" />
              </li>
            )))}
          </ul>
        </section>

        {/* 4. Photos you can move + accordion */}
        <section id="offer" aria-labelledby="offer-h" className="grid lg:grid-cols-2">
          <div data-drag-area className="relative isolate grid min-h-[24rem] place-items-center overflow-hidden bg-red p-8 text-cream">
            {[
              [eventPhotos[4], "top-8 left-[6%] -rotate-6"],
              [eventPhotos[6], "top-10 right-[6%] rotate-3"],
              [eventPhotos[7], "bottom-10 left-[8%] rotate-2"],
              [eventPhotos[1], "bottom-8 right-[6%] -rotate-3"],
            ].map(([p, pos]) => p && typeof p !== "string" && (
              <Draggable key={p.src} className={`absolute w-[29%] max-w-44 sm:w-[34%] ${pos}`}><Print photo={p} framed imgClass="aspect-square" /></Draggable>
            ))}
            <div className="pointer-events-none relative z-10 text-center">
              <Title id="offer-h" script={[0, 2]}>What I do</Title>
              <p className="font-serif text-2xl italic">and how I can help</p>
            </div>
          </div>
          <div className="bg-raised px-5 py-4 sm:px-10 lg:py-6">
            {accordion.map((a, i) => (
              <details key={a.title} className="group border-b border-line last:border-b-0" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-2.5 transition-colors hover:text-red [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-4"><span aria-hidden="true" className="w-9 font-serif text-3xl leading-none text-red">0{i + 1}.</span><span className={cardTitle}>{a.title}</span></span>
                  <Plus aria-hidden="true" className="size-6 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.75} />
                </summary>
                <div className="pb-5">
                  {a.body && <p className="mb-3 max-w-prose text-base leading-relaxed text-fg-2">{a.body}</p>}
                  <ul className="flex flex-wrap gap-2">
                    {a.items.map((it) => <li key={it} className="rounded-full bg-sand px-3.5 py-1.5 text-sm font-medium">{it}</li>)}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* 5. Highlights: a grid, or a row to swipe on phones */}
        <section id="highlights" aria-labelledby="highlights-h" className="overflow-x-clip bg-ink">
          <div className="mx-auto max-w-6xl py-12 sm:px-6 sm:py-16">
            <div className="relative px-5 text-cream sm:px-0">
              <Title id="highlights-h">Highlights</Title>
              <Stars className="absolute! top-0 left-64 sm:left-80" />
            </div>
            <ul className="mt-4 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-3 pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:p-0 lg:grid-cols-3">
              {highlights.map((h, i) => (
                <li key={h.title} className={`highlight relative w-[82%] shrink-0 snap-start rounded-3xl p-2.5 ${i % 2 ? "" : "tape"} sm:w-auto ${stackTone[i % 3]}`} style={{ "--tape": `${i % 4 ? 3 : -4}deg` } as React.CSSProperties}>
                  <div className="overflow-hidden rounded-2xl">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={h.photo.src} alt={h.photo.alt} className={`aspect-video w-full object-cover ${h.crop}`} />
                  </div>
                  <div className="px-2.5 pt-4 pb-2.5">
                    <h3 className={cardTitle}>{h.title}</h3>
                    <p className="mt-2 leading-snug text-fg-2">{h.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. Work log */}
        <section id="work" aria-labelledby="work-h" className="bg-raised">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
            <div className="relative">
              <Title id="work-h" script={[0, 1]}>Work log</Title>
              <p className="mt-1 text-fg-2">Every role, newest first. Tap a photo to see it bigger.</p>
              {/* Stands on the first line of the table */}
              <div className="absolute right-0 -bottom-[3.7rem] hidden h-48 items-start overflow-hidden md:flex">
                <Cutout photo={workCutout} className="w-52" />
              </div>
              <Beads word="WP" className="absolute right-56 bottom-0 hidden -rotate-6 md:flex" />
            </div>
            <div className="mt-6">
              <WorkLog credits={credits} categories={workCategories} />
            </div>
          </div>
        </section>

        {/* 7. Education and skills */}
        <section id="skills" aria-labelledby="skills-h">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
            <div className="grid items-end gap-4 lg:grid-cols-2">
              <Title id="skills-h" script={[2]}>Education and skills</Title>
              <div>
                <h3 className={cardTitle}>{edu.program}</h3>
                <p className="mt-1 text-fg-2">{edu.credential}, {edu.school} · {edu.years}, {edu.note}</p>
              </div>
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-3">
              {skillCards.map(({ group, photo }, i) => (
                <li key={group.title} className="grid grid-cols-[7rem_1fr] gap-4 sm:block">
                  {photo && <Print photo={photo} imgClass="aspect-square sm:aspect-[2/1]" />}
                  <div>
                    <h3 className={`flex items-center gap-3 sm:mt-3 ${cardTitle}`}><span aria-hidden="true" className="grid size-10 place-items-center rounded-lg bg-rose pr-1 font-pinyon text-3xl">{i + 1}</span><span className="block first-letter:uppercase">{group.title}</span></h3>
                    <ul className="mt-1 text-[0.95rem] leading-snug text-fg-2">{group.items.map((it) => <li key={it}>{it}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Film strip */}
        <section id="photos" aria-label="Photos" className="overflow-hidden">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <a href={ig?.href ?? "#"} rel="me noopener" target="_blank" className="inline-flex items-center gap-3 font-serif text-3xl hover:text-red">@abruxmo<Sparkle className="size-5 text-spark" /></a>
          </div>
          <FilmStrip photos={filmPhotos} />
        </section>

        {/* 9. Contact */}
        <section id="contact" aria-labelledby="contact-h" className="bg-red text-cream">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
            <div className="relative">
              <Title id="contact-h" script={[0, 1]}>Let’s work together.</Title>
              <p className="mt-4 max-w-sm text-lg leading-relaxed text-cream/90">Tell me about your team, event or broadcast, or what you need in Spanish or Portuguese.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {site.links.filter((l) => l.label !== "X").map((l) => (
                  <a key={l.href} href={l.href} rel="me noopener" target="_blank" className={btnGhost}>{l.label}</a>
                ))}
              </div>
              <Beads word="GG" className="absolute bottom-16 left-40 hidden -rotate-12 lg:flex" />
              <div aria-hidden="true" className="absolute bottom-0 left-4 hidden w-24 -rotate-6 lg:block"><Gear id="gamepad" /></div>
              <div className="absolute right-4 -bottom-16 hidden h-60 overflow-hidden lg:block"><Cutout photo={contactCutout} className="w-52" /></div>
            </div>
            <div className="relative rounded-3xl bg-raised p-5 text-ink sm:p-7">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* 10. FAQ (last) */}
        <section id="faq" aria-labelledby="faq-h" className="on-dark bg-coal">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.6fr]">
            <div className="relative">
              <Title id="faq-h" script={[]}>FAQ</Title>
              <Stars className="absolute! top-0 left-32" />
            </div>
            <div>
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 font-serif text-2xl leading-tight [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.75} />
                  </summary>
                  <p className="max-w-prose pb-4 leading-relaxed text-fg-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Entrances />

      {/* Footer: carries on from the FAQ's black into a pixel sunset */}
      <footer className="on-dark bg-coal">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 pt-6 pb-4 sm:px-6">
          <p className="font-medium">{site.location}</p>
          <ul className="flex gap-6">
            {site.links.map((l) => (
              <li key={l.href}><a href={l.href} rel="me noopener" target="_blank" className="py-2 font-medium transition-colors hover:text-rose">{l.label}</a></li>
            ))}
          </ul>
          <p className="text-fg-2">© {new Date().getFullYear()} {site.name} · <a href="/privacy" className="py-2 hover:text-cream">Privacy</a></p>
        </div>
        <div id="sunset"><PixelScene /></div>
      </footer>
      {playlist && <PlaylistPlayer playlist={playlist} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
