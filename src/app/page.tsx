import { Plus } from "lucide-react";
import {
  about, aboutPhotos, brands, credits, education, eventPhotos, faqs, heroPhoto, highlights, photos, playlist, services, site, skillGroups, stats, workCategories,
} from "@/content/site";
import { About } from "@/components/about";
import { ContactForm } from "@/components/contact-form";
import { Draggable, Entrances } from "@/components/motion";
import { FilmStrip } from "@/components/film-strip";
import { Hero } from "@/components/hero";
import { Intro } from "@/components/intro";
import { PlaylistPlayer } from "@/components/playlist-player";
import { PixelScene } from "@/components/pixel-scene";
import { WorkLog } from "@/components/work-log";
import { Print, Sparkle, Title } from "@/components/pieces";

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
const btnGhost = `${btn} border border-cream/50 text-cream hover:border-cream hover:bg-cream hover:text-espresso`;
const stackTone = ["bg-raised", "bg-tan", "bg-latte"];
const cardTitle = "text-xl leading-tight font-bold tracking-tight";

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
  const newest = [...credits].sort((a, b) => b.sort - a.sort).find((c) => c.photos)!;
  const latest = { title: newest.title, date: newest.date, photo: newest.photos![0] };

  return (
    <>
      <Intro />
      {/* Header: name left, links and CTA right, on cream */}
      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 text-espresso backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6">
          <a href="#top" className="display text-2xl">abru<span className="text-wine">X</span></a>
          <div className="flex items-center gap-7">
            <ul className="hidden items-center gap-7 text-[0.95rem] font-medium md:flex">
              {[["About", "#about"], ["Work", "#work"], ["Services", "#offer"], ["FAQ", "#faq"]].map(([t, h]) => (
                <li key={h}><a className="py-2 transition-colors hover:text-wine" href={h}>{t}</a></li>
              ))}
            </ul>
            <ul className="hidden items-center gap-4 sm:flex">
              {site.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} rel="me noopener" target="_blank" aria-label={l.label} className="py-2 text-[0.95rem] font-medium text-fg-2 transition-colors hover:text-wine">
                    {socialShort[l.label] ?? l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="rounded-full bg-espresso px-4 py-2 text-sm font-semibold whitespace-nowrap text-cream transition-colors hover:bg-cocoa">Work with me</a>
          </div>
        </nav>
      </header>

      <main id="main" className="overflow-x-clip">
        {/* 1. Opening screen */}
        <Hero name={site.name} role={site.role} worked={["NACE", "Bungie", "Fragadelphia", "ShindeN"]} photo={heroPhoto} slides={highlights} latest={latest} playlist={playlist} />

        {/* 2. About */}
        <section id="about" aria-labelledby="about-h" className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
          <About text={about} inline={aboutPhotos} stats={stats} />
        </section>

        {/* 3. Marquee: companies and brands */}
        <section aria-labelledby="brands-h" className="overflow-hidden bg-espresso py-4 text-cream">
          <h2 id="brands-h" className="sr-only">Companies and brands I’ve worked with</h2>
          <ul className="marquee flex w-max items-center">
            {[0, 1].flatMap((r) => brands.map((b) => (
              <li key={`${r}-${b}`} aria-hidden={r > 0 || undefined} className="flex items-center gap-8 pr-8 text-lg font-semibold whitespace-nowrap">
                {b}<Sparkle className="size-4 text-gold" />
              </li>
            )))}
          </ul>
        </section>

        {/* 4. Photos you can move + accordion */}
        <section id="offer" aria-labelledby="offer-h" className="grid lg:grid-cols-2">
          <div data-drag-area className="relative isolate grid min-h-[24rem] place-items-center overflow-hidden bg-latte p-8">
            {[
              [eventPhotos[4], "top-8 left-[6%] -rotate-6"],
              [eventPhotos[6], "top-10 right-[6%] rotate-3"],
              [eventPhotos[7], "bottom-10 left-[8%] rotate-2"],
              [eventPhotos[1], "bottom-8 right-[6%] -rotate-3"],
            ].map(([p, pos]) => p && typeof p !== "string" && (
              <Draggable key={p.src} className={`absolute w-[29%] max-w-44 sm:w-[34%] ${pos}`}><Print photo={p} framed imgClass="aspect-square" /></Draggable>
            ))}
            <div className="pointer-events-none relative z-10 text-center">
              <Title id="offer-h">What I do</Title>
              <p className="mt-1 text-lg font-medium">and how I can help</p>
            </div>
          </div>
          <div className="bg-raised px-5 py-4 sm:px-10 lg:py-6">
            {accordion.map((a, i) => (
              <details key={a.title} className="group border-b border-line last:border-b-0" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-2.5 transition-colors hover:text-wine [&::-webkit-details-marker]:hidden">
                  <span className="flex items-baseline gap-3"><span aria-hidden="true" className="w-6 text-sm font-semibold text-wine tabular-nums">0{i + 1}</span><span className={cardTitle}>{a.title}</span></span>
                  <Plus aria-hidden="true" className="size-6 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.75} />
                </summary>
                <div className="pb-5">
                  {a.body && <p className="mb-3 max-w-prose text-base leading-relaxed text-fg-2">{a.body}</p>}
                  <ul className="flex flex-wrap gap-2">
                    {a.items.map((it) => <li key={it} className="rounded-full bg-parchment px-3.5 py-1.5 text-sm font-medium">{it}</li>)}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* 5. Highlights: a grid, or a row to swipe on phones */}
        <section id="highlights" aria-labelledby="highlights-h" className="overflow-x-clip bg-espresso">
          <div className="mx-auto max-w-6xl py-12 sm:px-6 sm:py-16">
            <div className="px-5 text-cream sm:px-0">
              <Title id="highlights-h">Highlights</Title>
            </div>
            <ul className="mt-4 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pt-3 pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:p-0 lg:grid-cols-3">
              {highlights.map((h, i) => (
                <li key={h.title} className={`highlight w-[82%] shrink-0 snap-start rounded-3xl p-2.5 sm:w-auto ${stackTone[i % 3]}`}>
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
            <Title id="work-h">Work log</Title>
            <p className="mt-2 text-fg-2">Every role, newest first. Tap a photo to see it bigger.</p>
            <div className="mt-6">
              <WorkLog credits={credits} categories={workCategories} />
            </div>
          </div>
        </section>

        {/* 7. Education and skills */}
        <section id="skills" aria-labelledby="skills-h">
          <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
            <div className="grid items-end gap-x-10 gap-y-4 lg:grid-cols-[auto_1fr]">
              <Title id="skills-h">Education and skills</Title>
              <div>
                <h3 className={cardTitle}>{edu.program}</h3>
                <p className="mt-1 text-fg-2">{edu.credential}, {edu.school} · {edu.years}, {edu.note}</p>
              </div>
            </div>
            <ul className="mt-8 grid gap-4 lg:grid-cols-3">
              {skillCards.map(({ group, photo }) => (
                <li key={group.title} className="rounded-3xl bg-raised p-2.5 sm:grid sm:grid-cols-2 lg:block">
                  {photo && <Print photo={photo} imgClass="aspect-[2/1]" />}
                  <div className="px-2.5 pt-4 pb-2.5 sm:pt-2.5 lg:pt-4">
                    <h3 className={cardTitle}><span className="block first-letter:uppercase">{group.title}</span></h3>
                    <ul className="mt-3 flex flex-wrap gap-2">{group.items.map((it) => <li key={it} className="rounded-full bg-parchment px-3 py-1 text-sm font-medium">{it}</li>)}</ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 8. Film strip */}
        <section aria-label="Photos" className="overflow-hidden">
          <div className="mx-auto max-w-6xl px-5 sm:px-6">
            <a href={ig?.href ?? "#"} rel="me noopener" target="_blank" className="inline-flex items-center text-xl font-bold tracking-tight hover:text-wine">@abruxmo</a>
          </div>
          <FilmStrip photos={filmPhotos} />
        </section>

        {/* 9. Contact */}
        <section id="contact" aria-labelledby="contact-h" className="bg-cocoa text-cream">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
            <div>
              <Title id="contact-h">Let’s work together.</Title>
              <p className="mt-4 max-w-sm text-lg leading-relaxed text-cream/90">Tell me about your team, event or broadcast, or what you need in Spanish or Portuguese.</p>
              <div className="mt-6 flex flex-wrap gap-3">
                {site.links.filter((l) => l.label !== "X").map((l) => (
                  <a key={l.href} href={l.href} rel="me noopener" target="_blank" className={btnGhost}>{l.label}</a>
                ))}
              </div>
            </div>
            <div className="relative rounded-3xl bg-raised p-5 text-espresso sm:p-7">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* 10. FAQ (last) */}
        <section id="faq" aria-labelledby="faq-h" className="on-dark bg-brown">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1fr_1.6fr]">
            <Title id="faq-h">FAQ</Title>
            <div>
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg leading-tight font-semibold [&::-webkit-details-marker]:hidden">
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

      {/* Footer: carries on from the FAQ's brown into a pixel sunset */}
      <footer className="on-dark bg-brown">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 pt-6 pb-4 sm:px-6">
          <p className="font-medium">{site.location}</p>
          <ul className="flex gap-6">
            {site.links.map((l) => (
              <li key={l.href}><a href={l.href} rel="me noopener" target="_blank" className="py-2 font-medium transition-colors hover:text-latte">{l.label}</a></li>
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
