import { ArrowRight } from "lucide-react";
import { ReleaseChecklist } from "@/components/distribution/release-checklist";
import { ReachRibbon, ReleaseSleeve } from "@/components/home/hero-art";
import { CallToAction } from "@/components/sections/call-to-action";
import { Faq } from "@/components/sections/faq";
import { PageHeader } from "@/components/sections/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { distributionFaqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Music distribution",
  description: "Release singles, EPs, albums and back catalogue with RhythmReach. See how delivery works and use the release checklist to get your music ready.",
  path: "/music-distribution",
});

const stages = [
  { title: "You send the release", text: "Audio, artwork, credits and the date you have in mind. If something is missing, send what you have." },
  { title: "We check every part", text: "Audio quality, artwork, spelling, credits and ownership. You hear from us before delivery if anything needs changing." },
  { title: "We deliver it", text: "The release goes to the platforms we agreed with you, set for its date." },
  { title: "We follow it through", text: "We look for problems once it is live, then move on to YouTube, rights and royalty reporting where you need them." },
];

const formats = [
  { title: "Single", text: "One song and one clear moment. A good way to start, or to keep listeners close between bigger releases." },
  { title: "EP", text: "A short set of songs that belong together, often led by one or two singles." },
  { title: "Album", text: "A full body of work, planned with more time for credits, artwork and promotion." },
  { title: "Back catalogue", text: "Older recordings prepared again with correct details, so they can be found and managed properly." },
];

const destinations = [
  { title: "Music streaming", text: "Services where listeners play, save and add songs to playlists." },
  { title: "YouTube", text: "Your channel, music videos and recordings used in other people's videos." },
  { title: "Short video and social", text: "Apps where people add songs to their own clips and stories." },
  { title: "Download stores", text: "Shops where fans buy and keep the file." },
];

export default function DistributionPage() {
  return (
    <>
      <PageHeader title="Release your music with every detail in place" text="We prepare, check and deliver your music to digital platforms, then stay with it after release day." art={<ReleaseSleeve />}>
        <div className="mt-9 flex flex-wrap gap-3">
          <ButtonLink href="/contact?service=music-distribution" size="lg">
            Start a release <ArrowRight size={18} aria-hidden />
          </ButtonLink>
          <ButtonLink href="#checklist" size="lg" variant="secondary">
            Check what you need
          </ButtonLink>
        </div>
      </PageHeader>

      <section className="section relative overflow-hidden bg-night text-white">
        <ReachRibbon className="absolute inset-y-0 right-0 hidden h-full w-[42%] opacity-60 brightness-150 lg:block" />
        <Container className="relative">
          <Reveal>
            <SectionHeading dark title="From your studio to release day" />
          </Reveal>
          <ol className="mt-12 max-w-2xl border-l-2 border-night-line">
            {stages.map((s) => (
              <li key={s.title} className="relative pb-11 pl-9 last:pb-0">
                <span className="brand-gradient absolute top-1.5 -left-[11px] size-5 rounded-full ring-6 ring-night" aria-hidden />
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-2 text-lead text-night-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section id="checklist" className="section">
        <Container>
          <SectionHeading title="Is your release ready?" text="These are the things that most often hold a release back. Tick them off as you go." className="mb-12" />
          <ReleaseChecklist />
        </Container>
      </section>

      <section className="section bg-canvas">
        <Container>
          <Reveal>
            <SectionHeading title="What you can release" />
          </Reveal>
          <div className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2">
            {formats.map((f) => (
              <Reveal key={f.title}>
                <h3 className="text-3xl">{f.title}</h3>
                <p className="mt-3 max-w-md text-lead text-muted">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section pb-0">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <Reveal>
            <SectionHeading title="Where it can go" text="We agree the platforms and territories with you for each release." />
          </Reveal>
          <Reveal delay={0.08}>
            <dl className="divide-y divide-line border-y border-line">
              {destinations.map((d) => (
                <div key={d.title} className="grid gap-1 py-5 sm:grid-cols-[14rem_1fr]">
                  <dt className="font-display text-xl font-bold tracking-tight">{d.title}</dt>
                  <dd className="text-muted">{d.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      <Faq items={distributionFaqs} />
      <CallToAction flush href="/contact?service=music-distribution" />
    </>
  );
}
