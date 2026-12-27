import { Fragment } from "react";
import { Plus } from "lucide-react";
import {
  about, brands, heroPhoto, credits, education, eventPhotos, faqs, highlights, photos, playlist, services, site, skillGroups, stats, workCategories,
} from "@/content/site";
import { ContactForm } from "@/components/contact-form";
import { Draggable, HangingCard, PhotoLanding } from "@/components/motion";
import { Intro } from "@/components/intro";
import { LocalTime } from "@/components/local-time";
import { PlaylistPlayer } from "@/components/playlist-player";
import { PixelScene } from "@/components/pixel-scene";
import { WorkLog } from "@/components/work-log";
import { IdCard, Print, Sparkle } from "@/components/pieces";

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
const btnCream = `${btn} bg-cream text-espresso hover:bg-tan`;
const btnGhost = `${btn} border border-cream/50 text-cream hover:border-cream hover:bg-cream hover:text-espresso`;
const btnSolid = `${btn} bg-espresso text-cream hover:bg-cocoa`;
const statement = "Hi, I’m abruX. Ex-pro VALORANT player, now an esports coordinator, broadcast observer and translator in Ontario, Canada.".split(" ");
const stackTone = ["bg-raised", "bg-tan", "bg-latte"];
const h2 = "display text-[clamp(2.6rem,6.5vw,4.75rem)]";

export default function Home() {
  const [handsPhoto, , headsetPhoto, jerseyPhoto, portraitPhoto] = photos;
  const accordion = [
    ...services.map((s) => ({ title: s.title, body: s.body as string, items: s.items as readonly string[] })),
    ...skillGroups
      .filter((g) => g.title === "games" || g.title === "languages")
      .map((g) => ({ title: g.title === "games" ? "Games" : "Languages", body: "", items: g.items as readonly string[] })),
  ];
  const skillCards = [0, 1, 2].map((i) => ({ group: skillGroups[i], photo: eventPhotos[i] }));
  const socialRow = [handsPhoto, eventPhotos[3], headsetPhoto, eventPhotos[5], portraitPhoto].filter(Boolean);
  const ig = site.links.find((l) => l.label === "Instagram");
  const edu = education[0];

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
        {/* 1. Event pass on a lanyard */}
        <section id="top" className="hero-glow relative overflow-hidden bg-espresso">
          <div className="mx-auto max-w-4xl px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-24">
            <HangingCard>
              <IdCard name={site.name} role={site.role} location={site.location} photo={heroPhoto} />
            </HangingCard>
            <div className="mt-14 grid items-end gap-8 md:grid-cols-[1.6fr_1fr]">
              <p className="text-lg leading-relaxed text-cream/90">{site.intro}</p>
              <div className="flex flex-wrap gap-3 md:justify-end">
                <a href="#contact" className={btnCream}>Work with me</a>
                <a href="#work" className={btnGhost}>See my work</a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. One big sentence */}
        <section aria-label="In short" className="mx-auto max-w-6xl px-5 pt-24 sm:px-6 sm:pt-32">
          <p className="lit-text display max-w-5xl text-[clamp(1.9rem,4.6vw,3.5rem)] !leading-[1.08]">
            {statement.map((w, i) => (
              <Fragment key={i}>
                <span className={`lit ${i < 3 ? "text-wine" : ""}`} style={{ "--at": i / statement.length } as React.CSSProperties}>{w}</span>{" "}
              </Fragment>
            ))}
          </p>
        </section>

        {/* 3. About */}
        <section id="about" aria-labelledby="about-h" className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="grid grid-cols-2 items-start gap-4">
              {portraitPhoto && <Print photo={portraitPhoto} />}
              {jerseyPhoto && <Print photo={jerseyPhoto} className="mt-14" />}
            </div>
            <div>
              <h2 id="about-h" className={h2}>About me</h2>
              <p className="mt-4 text-lg font-semibold text-wine">Argentine-German, in Canada since 2025</p>
              <div className="mt-6 grid gap-4 text-lg leading-relaxed text-fg-2">
                {about.map((p) => <p key={p}>{p}</p>)}
              </div>
              <a href="#contact" className={`${btnSolid} mt-8`}>Get in touch</a>
            </div>
          </div>
          <ul className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {stats.map((s) => (
              <li key={s.label} className="border-t-2 border-espresso pt-4">
                <span className="display block text-6xl">{s.value}</span>
                <span className="mt-2 block leading-snug text-fg-2">{s.label}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* 4. Marquee: companies and brands */}
        <section aria-labelledby="brands-h" className="overflow-hidden bg-espresso py-6 text-cream">
          <h2 id="brands-h" className="sr-only">Companies and brands I’ve worked with</h2>
          <ul className="marquee flex w-max items-center">
            {[0, 1].flatMap((r) => brands.map((b) => (
              <li key={`${r}-${b}`} aria-hidden={r > 0 || undefined} className="display flex items-center gap-8 pr-8 text-2xl whitespace-nowrap">
                {b}<Sparkle className="size-4 text-gold" />
              </li>
            )))}
          </ul>
        </section>

        {/* 5. Photos you can move + accordion */}
        <section id="offer" aria-labelledby="offer-h" className="grid lg:grid-cols-2">
          <div data-drag-area className="relative isolate grid min-h-[36rem] place-items-center overflow-hidden bg-latte p-8">
            {[
              [eventPhotos[4], "top-8 left-[6%] -rotate-6"],
              [eventPhotos[6], "top-10 right-[6%] rotate-3"],
              [eventPhotos[7], "bottom-10 left-[8%] rotate-2"],
              [eventPhotos[1], "bottom-8 right-[6%] -rotate-3"],
            ].map(([p, pos]) => p && typeof p !== "string" && (
              <Draggable key={p.src} className={`absolute w-[38%] max-w-52 ${pos}`}><Print photo={p} framed imgClass="aspect-square" /></Draggable>
            ))}
            <div className="pointer-events-none relative z-10 text-center">
              <h2 id="offer-h" className={h2}>What I do</h2>
              <p className="mt-2 text-xl font-medium">and how I can help</p>
            </div>
          </div>
          <div className="bg-raised px-5 py-6 sm:px-10 lg:py-10">
            {accordion.map((a, i) => (
              <details key={a.title} className="group border-b border-line last:border-b-0" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-2xl font-semibold tracking-tight transition-colors hover:text-wine [&::-webkit-details-marker]:hidden">
                  {a.title}
                  <Plus aria-hidden="true" className="size-6 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.75} />
                </summary>
                <div className="pb-7">
                  {a.body && <p className="mb-4 max-w-prose text-lg leading-relaxed text-fg-2">{a.body}</p>}
                  <ul className="flex flex-wrap gap-2">
                    {a.items.map((it) => <li key={it} className="rounded-full bg-parchment px-3.5 py-1.5 text-sm font-medium">{it}</li>)}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* 6. Highlights: wide cards that stack on top of each other as you scroll */}
        <section aria-labelledby="highlights-h" className="overflow-x-clip bg-espresso">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32">
            <h2 id="highlights-h" className="slide-in-x display text-center text-[clamp(3.4rem,14vw,11rem)] text-cream">Highlights</h2>
            <ul className="mt-12 grid gap-8 sm:mt-16">
              {highlights.map((h, i) => (
                <li key={h.title} className={`sticky grid overflow-hidden rounded-[1.75rem] p-3 shadow-[0_-14px_30px_-18px_rgb(0_0_0/0.6)] md:grid-cols-[1.45fr_1fr] md:p-4 ${stackTone[i % 3]}`} style={{ top: `calc(5rem + ${i * 12}px)` }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={h.photo.src} alt={h.photo.alt} className={`aspect-video w-full rounded-2xl object-cover ${h.crop}`} />
                  <div className="flex min-h-44 flex-col justify-end p-3 pt-6 md:p-8">
                    <h3 className="display text-[clamp(1.6rem,3vw,2.4rem)] !leading-[1.02]">{h.title}</h3>
                    <p className="mt-4 text-lg leading-relaxed text-fg-2">{h.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Work log */}
        <section id="work" aria-labelledby="work-h" className="bg-raised">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32">
            <h2 id="work-h" className={h2}>Work log</h2>
            <p className="mt-4 text-lg text-fg-2">Every role, newest first. Tap Photos to see pictures from the job.</p>
            <div className="mt-10">
              <WorkLog credits={credits} categories={workCategories} />
            </div>
          </div>
        </section>

        {/* 8. Education and skills */}
        <section id="skills" aria-labelledby="skills-h">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32">
            <div className="grid items-end gap-8 lg:grid-cols-2">
              <h2 id="skills-h" className={h2}>Education<br />and skills</h2>
              <div>
                <h3 className="text-2xl font-bold leading-tight tracking-tight">{edu.program}</h3>
                <p className="mt-2 text-lg text-fg-2">{edu.credential}, {edu.school} · {edu.years}, {edu.note}</p>
              </div>
            </div>
            <ul className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6">
              {skillCards.map(({ group, photo }) => (
                <li key={group.title}>
                  {photo && <Print photo={photo} imgClass="aspect-[4/3]" />}
                  <h3 className="mt-5 text-xl font-bold tracking-tight first-letter:uppercase">{group.title}</h3>
                  <ul className="mt-2 leading-relaxed text-fg-2">{group.items.map((it) => <li key={it}>{it}</li>)}</ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. CTA */}
        <section aria-labelledby="cta-h" className="bg-cocoa text-cream">
          <div className="mx-auto max-w-6xl px-5 py-24 sm:px-6 sm:py-32">
            <p className="text-lg font-medium text-tan">Running a team, an event or a broadcast?</p>
            <h2 id="cta-h" className="display mt-4 text-[clamp(3.2rem,10.5vw,8rem)]">Let’s work together.</h2>
            <div className="mt-10 flex flex-wrap items-end justify-between gap-8">
              <p className="max-w-md text-lg leading-relaxed text-cream/90">Or need something translated into Spanish or Portuguese? Tell me what you have in mind.</p>
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className={btnCream}>Send a message</a>
                {site.links.filter((l) => l.label !== "X").map((l) => (
                  <a key={l.href} href={l.href} rel="me noopener" target="_blank" className={btnGhost}>{l.label}</a>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 10. Social photo row */}
        <section aria-label="Photos" className="overflow-hidden">
          <div className="mx-auto max-w-6xl px-5 pt-20 sm:px-6">
            <a href={ig?.href ?? "#"} rel="me noopener" target="_blank" className="text-2xl font-bold tracking-tight hover:text-wine">@abruxmo</a>
            <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 sm:gap-4">
              {socialRow.map((p, i) => (
                <li key={p.src} className={i > 2 ? "hidden sm:block" : ""}>
                  <Print photo={p} imgClass="aspect-[4/5] object-top" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 11. Contact */}
        <section id="contact" aria-labelledby="contact-h">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-6 sm:py-32 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h2 id="contact-h" className={h2}>Say hi</h2>
              <p className="mt-4 max-w-sm text-lg text-fg-2">Tell me about your team, event or project.</p>
            </div>
            <div className="relative rounded-[2rem] bg-raised p-6 sm:p-10">
              <ContactForm />
            </div>
          </div>
        </section>

        {/* 12. FAQ (last) */}
        <section id="faq" aria-labelledby="faq-h" className="on-dark bg-brown">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
            <h2 id="faq-h" className={h2}>FAQ</h2>
            <div>
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.75} />
                  </summary>
                  <p className="max-w-prose pb-6 text-lg leading-relaxed text-fg-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PhotoLanding />

      {/* Footer: carries on from the FAQ's brown into a pixel sunset */}
      <footer className="on-dark bg-brown">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 pt-6 pb-4 sm:px-6">
          <p className="font-medium">{site.location} · <LocalTime /></p>
          <ul className="flex gap-6">
            {site.links.map((l) => (
              <li key={l.href}><a href={l.href} rel="me noopener" target="_blank" className="py-2 font-medium transition-colors hover:text-latte">{l.label}</a></li>
            ))}
          </ul>
          <p className="text-fg-2">© {new Date().getFullYear()} {site.name} · <a href="/privacy" className="py-2 hover:text-cream">Privacy</a></p>
        </div>
        <PixelScene />
      </footer>
      {playlist && <PlaylistPlayer playlist={playlist} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
