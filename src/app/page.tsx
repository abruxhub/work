import { Plus } from "lucide-react";
import {
  about, brands, heroPhoto, credits, education, eventPhotos, faqs, highlights, photos, services, site, skillGroups, stats, workCategories,
} from "@/content/site";
import { ContactForm } from "@/components/contact-form";
import { Draggable, HangingCard, PhotoLanding } from "@/components/motion";
import { WorkLog } from "@/components/work-log";
import { DeckHead, DotStar, GoldStar, IdCard, Label, Print, Seal, Sparkle } from "@/components/vintage";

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

const btn = "inline-block border-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] transition-colors";
const btnSolid = `${btn} border-cocoa bg-cocoa text-cream hover:border-espresso hover:bg-espresso`;
const btnCream = `${btn} border-cream bg-cream text-espresso hover:bg-transparent hover:text-cream`;
const btnGhost = `${btn} border-cream/70 text-cream hover:bg-cream hover:text-espresso`;
const btnLine = `${btn} border-espresso text-espresso hover:bg-espresso hover:text-cream`;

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
      {/* Header: name left, links and CTA right, on cream */}
      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 text-espresso backdrop-blur">
        <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-6">
          <a href="#top" className="font-serif text-3xl leading-none tracking-tight">
            abru<span className="italic text-cocoa">X</span>
          </a>
          <div className="flex items-center gap-6">
            <ul className="hidden items-center gap-7 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-espresso/80 md:flex">
              {[["About", "#about"], ["Work", "#work"], ["Services", "#offer"], ["FAQ", "#faq"]].map(([t, h]) => (
                <li key={h}><a className="py-2 transition-colors hover:text-cocoa" href={h}>{t}</a></li>
              ))}
            </ul>
            <span aria-hidden="true" className="hidden h-5 w-px bg-espresso/25 md:block" />
            <ul className="hidden items-center gap-3 sm:flex">
              {site.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} rel="me noopener" target="_blank" aria-label={l.label} className="text-[0.72rem] font-bold text-espresso/80 transition-colors hover:text-cocoa">
                    {socialShort[l.label] ?? l.label}
                  </a>
                </li>
              ))}
            </ul>
            <a href="#contact" className="rounded-full bg-espresso px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] whitespace-nowrap text-cream transition-colors hover:bg-cocoa">Work with me</a>
          </div>
        </nav>
      </header>

      <main id="main">
        {/* 1. ID-card hero on dark grid paper */}
        <section id="top" className="grid-paper relative overflow-hidden bg-brown">
          <div className="mx-auto max-w-4xl px-5 pt-24 pb-16 sm:px-8 sm:pt-28 sm:pb-20">
            <HangingCard>
              <IdCard name={site.name} role={site.role} location={site.location} photo={heroPhoto} />
            </HangingCard>
            <p className="mx-auto mt-14 max-w-2xl text-center text-lg leading-relaxed text-cream/90">{site.intro}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="#contact" className={btnCream}>Work with me</a>
              <a href="#work" className={btnGhost}>See my work</a>
            </div>
          </div>
        </section>

        {/* 2. Hook band: lace-framed note on stripes */}
        <section aria-label="In short" className="stripes px-5 py-16">
          <div className="lace relative mx-auto max-w-3xl">
            <div className="bg-raised px-6 py-9 text-center sm:px-12">
              <p className="font-serif text-2xl leading-snug text-espresso sm:text-3xl">
                <span className="font-script text-[1.15em] font-semibold text-cocoa">Hi, I’m abruX.</span>{" "}
                Ex-pro VALORANT player, now an esports coordinator, broadcast observer and translator in Ontario, Canada.
              </p>
            </div>
            <Sparkle className="absolute -top-8 -right-6 size-8 text-cocoa" />
            <Sparkle className="absolute -bottom-7 -left-5 size-6 text-cocoa" />
          </div>
        </section>

        {/* 3. About */}
        <section id="about" aria-labelledby="about-h" className="grain relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-24 lg:grid-cols-[1fr_1.15fr]">
            <div className="relative mx-auto grid w-full max-w-md grid-cols-2 items-start gap-5">
              {portraitPhoto && <Print photo={portraitPhoto} caption="hi!" className="-rotate-3" />}
              {jerseyPhoto && <Print photo={jerseyPhoto} caption="game day" className="mt-14 rotate-3" />}
              <GoldStar className="absolute -top-8 left-[42%] size-12 -rotate-12" />
            </div>
            <div>
              <DeckHead id="about-h" script="me" serif="About" />
              <Label className="mt-3 block text-cocoa">Argentine-German, in Canada since 2025</Label>
              <div className="mt-6 grid gap-4 text-lg leading-relaxed text-fg-2">
                {about.map((p) => <p key={p}>{p}</p>)}
              </div>
              <ul className="stripes mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y-2 border-latte px-5 py-5 sm:grid-cols-4">
                {stats.map((s) => (
                  <li key={s.label}>
                    <span className="block font-serif text-4xl italic leading-none text-cocoa">{s.value}</span>
                    <span className="mt-1 block font-serif text-base italic leading-tight text-fg-2">{s.label}</span>
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`${btnLine} mt-8`}>Get in touch</a>
            </div>
          </div>
        </section>

        {/* 4. Marquee: companies and brands */}
        <section aria-labelledby="brands-h" className="overflow-hidden bg-espresso py-3.5 text-cream">
          <h2 id="brands-h" className="sr-only">Companies and brands I’ve worked with</h2>
          <ul className="marquee flex w-max items-center">
            {[0, 1].flatMap((r) => brands.map((b) => (
              <li key={`${r}-${b}`} aria-hidden={r > 0 || undefined} className="flex items-center gap-6 pr-6 font-sans text-sm font-bold uppercase tracking-[0.2em] whitespace-nowrap">
                {b}<Sparkle className="size-3 text-gold" />
              </li>
            )))}
          </ul>
        </section>

        {/* 5. Photo panel + accordion */}
        <section id="offer" aria-labelledby="offer-h" className="grid lg:grid-cols-2">
          <div data-drag-area className="stripes relative isolate grid min-h-[36rem] place-items-center overflow-hidden p-8">
            {[
              [eventPhotos[4], "top-6 left-[6%] -rotate-6"],
              [eventPhotos[6], "top-8 right-[6%] rotate-3"],
              [eventPhotos[7], "bottom-8 left-[8%] rotate-2"],
              [eventPhotos[1], "bottom-6 right-[6%] -rotate-3"],
            ].map(([p, pos]) => p && typeof p !== "string" && (
              <Draggable key={p.src} className={`absolute w-[38%] max-w-48 ${pos}`}><Print photo={p} imgClass="aspect-square" /></Draggable>
            ))}
            <div className="lace relative z-10 max-w-xs">
              <div className="bg-raised px-8 py-9 text-center">
                <h2 id="offer-h" className="leading-none"><span className="block font-script text-5xl font-semibold text-cocoa">What I do</span></h2>
                <p className="mt-3 font-serif text-xl uppercase tracking-wide text-espresso">& how I can help</p>
                <p className="drag-hint mt-3 font-marker text-lg leading-none text-cocoa">psst, you can move the photos</p>
              </div>
            </div>
          </div>
          <div className="bg-cream">
            {accordion.map((a, i) => (
              <details key={a.title} className="group border-b border-line" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center gap-4 px-8 py-6 font-serif text-2xl hover:text-cocoa [&::-webkit-details-marker]:hidden">
                  <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.5} />
                  {a.title}
                </summary>
                <div className="px-8 pb-6 sm:pl-17">
                  {a.body && <p className="leading-relaxed text-fg-2">{a.body}</p>}
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {a.items.map((it) => <li key={it} className="border border-line px-3 py-1 text-sm">{it}</li>)}
                  </ul>
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* 6. Highlights: phone-frame photos with a note under each */}
        <section aria-labelledby="highlights-h" className="grain relative overflow-hidden bg-parchment">
          <DotStar className="absolute top-14 right-[7%] hidden size-16 rotate-12 md:block" />
          <div className="mx-auto max-w-6xl px-6 py-24 text-center">
            <DeckHead id="highlights-h" script="Highlights" serif="" scriptFirst />
            <p className="mt-5 font-serif text-xl uppercase tracking-wide text-fg-2">a few I’m proud of</p>
            <ul className="mt-14 flex flex-wrap justify-center gap-x-8 gap-y-14">
              {highlights.map((h, i) => (
                <li key={h.title} className="flex w-full flex-col items-center sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)]">
                  <Print photo={h.photo} className={`w-52 ${i % 2 ? "rotate-2" : "-rotate-2"}`} imgClass="aspect-[4/5]" />
                  <h3 className="mt-6 font-serif text-2xl leading-tight">{h.title}</h3>
                  <p className="mt-2 max-w-xs leading-relaxed text-fg-2">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 7. Work log */}
        <section id="work" aria-labelledby="work-h" className="grain relative overflow-hidden">
          <GoldStar className="absolute top-16 right-[8%] hidden size-12 rotate-12 md:block" />
          <div className="mx-auto max-w-6xl px-6 py-20">
            <DeckHead id="work-h" script="log" serif="Work" />
            <p className="mt-3 text-fg-2">Every role, newest first. Tap Photos to see pictures from the job.</p>
            <div className="mt-8">
              <WorkLog credits={credits} categories={workCategories} />
            </div>
          </div>
        </section>

        {/* 8. Small heading + three cards: education and skills */}
        <section id="skills" aria-labelledby="skills-h" className="bg-raised">
          <div className="mx-auto grid max-w-6xl items-start gap-12 px-6 py-24 lg:grid-cols-[0.9fr_2fr]">
            <div>
              <DeckHead id="skills-h" serif="Education" script="& skills" className="!text-[clamp(2.6rem,5vw,3.6rem)]" />
              <h3 className="mt-6 font-serif text-3xl leading-tight text-cocoa">{edu.program}</h3>
              <p className="mt-2 font-serif text-lg italic text-fg-2">{edu.credential}, {edu.school} · {edu.years}, {edu.note}</p>
              <Seal className="mt-6 size-16 -rotate-6" />
            </div>
            <ul className="grid gap-10 sm:grid-cols-3 sm:gap-6">
              {skillCards.map(({ group, photo }) => (
                <li key={group.title} className="text-center">
                  {photo && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={photo.src} alt={photo.alt} className="aspect-[4/3] w-full border-[6px] border-cream object-cover shadow-[0_14px_24px_-14px_rgb(58_36_24/0.6)]" />
                  )}
                  <Label className="mt-4 block text-cocoa">{group.title}</Label>
                  <p className="mt-2 text-sm leading-relaxed text-fg-2">{group.items.join(" · ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 9. CTA */}
        <section aria-labelledby="cta-h" className="stripes relative overflow-hidden">
          <GoldStar className="absolute top-14 left-[12%] hidden size-14 -rotate-12 md:block" />
          <Sparkle className="absolute right-[14%] bottom-16 hidden size-8 text-cocoa md:block" />
          <div className="mx-auto max-w-3xl px-6 py-24 text-center">
            <p className="inline-block bg-cream px-3 py-1 font-sans text-sm font-bold text-espresso">Running a team, an event or a broadcast?</p>
            <h2 id="cta-h" className="mt-4 font-serif text-[clamp(3.4rem,9vw,6rem)] leading-[0.9] text-cocoa">Let’s work <span className="font-script text-[0.95em] font-semibold text-espresso">together.</span></h2>
            <p className="mx-auto mt-6 max-w-xl bg-cream/85 px-3 py-2 leading-relaxed text-fg-2">Or need something translated into Spanish or Portuguese? Tell me what you have in mind.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <a href="#contact" className={btnSolid}>Send a message</a>
              {site.links.filter((l) => l.label !== "X").map((l) => (
                <a key={l.href} href={l.href} rel="me noopener" target="_blank" className={btnLine}>{l.label}</a>
              ))}
            </div>
          </div>
        </section>

        {/* 10. Social photo row */}
        <section aria-label="Photos" className="grain overflow-hidden">
          <div className="mx-auto max-w-6xl px-6 pt-16 pb-16">
            <div className="flex items-center gap-4">
              <a href={ig?.href ?? "#"} rel="me noopener" target="_blank" className="font-script text-4xl text-cocoa hover:underline">@abruxmo</a>
              <span aria-hidden="true" className="h-px flex-1 bg-line" />
            </div>
            <ul className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-5 sm:gap-5">
              {socialRow.map((p, i) => (
                <li key={p.src} className={i > 2 ? "hidden sm:block" : ""}>
                  <Print photo={p} className={i % 2 ? "rotate-2" : "-rotate-2"} imgClass="aspect-[4/5] object-top" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 11. Contact (the layout's signup block) */}
        <section id="contact" aria-labelledby="contact-h" className="grain bg-parchment">
          <div className="mx-auto max-w-3xl px-6 py-20">
            <div className="text-center">
              <p className="font-script text-5xl leading-none text-cocoa">Say hi</p>
              <h2 id="contact-h" className="mt-1 font-serif text-4xl uppercase tracking-wide">Send me a message</h2>
              <p className="mt-3 text-fg-2">Tell me about your team, event or project.</p>
            </div>
            <div className="lace relative mt-10">
              <div className="bg-raised px-6 py-10 text-espresso sm:px-10">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
        {/* 12. FAQ (last) */}
        <section id="faq" aria-labelledby="faq-h" className="on-dark grid-paper bg-brown">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <DeckHead id="faq-h" serif="FAQ" script="& answers" tone="light" className="text-center" />
            <div className="mt-12 grid gap-x-12 sm:grid-cols-2">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus aria-hidden="true" className="size-5 shrink-0 transition-transform group-open:rotate-45" strokeWidth={1.5} />
                  </summary>
                  <p className="pb-5 leading-relaxed text-fg-2">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <PhotoLanding />

      <footer className="on-dark bg-espresso">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 text-sm text-fg-3">
          <ul className="flex gap-4">
            {site.links.map((l) => (
              <li key={l.href}><a href={l.href} rel="me noopener" target="_blank" aria-label={l.label} className="font-bold text-cream hover:text-gold">{socialShort[l.label] ?? l.label}</a></li>
            ))}
          </ul>
          <p>© {new Date().getFullYear()} {site.name} · <a href="/privacy" className="hover:text-cream">Privacy</a></p>
        </div>
      </footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
