import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { FanArt } from "@/components/art/fan-art";
import { LogoMark } from "@/components/layout/logo";
import { CallToAction } from "@/components/sections/call-to-action";
import { Faq } from "@/components/sections/faq";
import { PageHeader } from "@/components/sections/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { artistFaqs } from "@/content/faqs";
import { serviceList } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "For artists",
  description: "Distribution, YouTube, Content ID, marketing and royalty reporting for independent artists, singers and producers who want to stay focused on making music.",
  path: "/for-artists",
});

const yours = ["Write and record the music", "Choose how it looks and sounds", "Approve the details before release", "Talk to your listeners"];
const ours = ["Check audio, artwork and credits", "Deliver the release for its date", "Look after YouTube and Content ID", "Improve titles, tags and descriptions", "Set out your earnings in clear reports"];

const starts = [
  { title: "My first release", text: "You have a finished song and are not sure what comes next. Start with distribution, and we will go through the details with you.", slug: "music-distribution" },
  { title: "My music is out, but hard to find", text: "Your songs are live but few new people reach them. Start with search and the text around your music.", slug: "music-seo" },
  { title: "Others are using my recordings", text: "You keep hearing your music in other people's videos. Start by finding out whether it suits Content ID.", slug: "youtube-content-id" },
  { title: "My channel needs a team", text: "You upload when you can, and the rest waits. Start with channel management.", slug: "youtube-channel-management" },
];

/** A phone playing a song, drawn in CSS. */
function PlayerArt() {
  return (
    <div className="mx-auto w-[270px] rounded-[2.75rem] bg-night p-3 shadow-lift" role="img" aria-label="Illustration of a phone playing your song">
      <div className="overflow-hidden rounded-[2.1rem] bg-white p-5 pt-7" aria-hidden>
        <div className="brand-gradient relative aspect-square overflow-hidden rounded-2xl">
          <FanArt className="absolute inset-0" />
          <span className="absolute bottom-4 left-4 grid size-14 place-items-center rounded-xl bg-white text-black">
            <LogoMark className="w-8" />
          </span>
        </div>
        <p className="mt-5 font-display text-xl font-bold tracking-tight">Your song</p>
        <p className="text-[15px] text-muted">Your name</p>
        <div className="mt-5 h-1.5 rounded-full bg-line">
          <div className="h-full w-2/5 rounded-full bg-violet" />
        </div>
        <div className="mt-5 mb-2 flex items-center justify-center gap-7">
          <span className="size-0 border-y-8 border-r-12 border-y-transparent border-r-ink" />
          <span className="grid size-14 place-items-center rounded-full bg-violet">
            <span className="flex gap-1.5">
              <i className="h-5 w-1.5 rounded-sm bg-white" />
              <i className="h-5 w-1.5 rounded-sm bg-white" />
            </span>
          </span>
          <span className="size-0 border-y-8 border-l-12 border-y-transparent border-l-ink" />
        </div>
      </div>
    </div>
  );
}

export default function ArtistsPage() {
  const name = (slug: string) => serviceList.find((s) => s.slug === slug)?.name;
  return (
    <>
      <PageHeader title="Make the music. Leave the paperwork to us" text="For independent artists, singers, producers and music creators who want a team behind each release, while the music stays in their own name." art={<PlayerArt />}>
        <ButtonLink href="/contact?type=artist" size="lg" className="mt-9">
          Get Started <ArrowRight size={18} aria-hidden />
        </ButtonLink>
      </PageHeader>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading title="Who does what" text="You stay in charge of the music. We take on the work that surrounds it." />
          </Reveal>
          <Reveal className="mt-12 grid overflow-hidden rounded-panel border border-line shadow-card lg:grid-cols-[1fr_1.3fr]">
            <div className="p-7 sm:p-11">
              <h3 className="text-3xl">You</h3>
              <ul className="mt-6 grid gap-4 text-lead">
                {yours.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="brand-gradient p-7 text-white sm:p-11">
              <h3 className="text-3xl">RhythmReach</h3>
              <ul className="mt-6 grid gap-4 text-lead">
                {ours.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check size={22} aria-hidden className="mt-1 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="section bg-canvas">
        <Container>
          <Reveal>
            <SectionHeading title="Where are you now?" text="Pick the one that sounds like you. Your enquiry will open with the right service selected." />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {starts.map((s) => (
              <Reveal key={s.title}>
                <Card interactive className="relative flex h-full flex-col p-7 sm:p-9">
                  <ServiceIcon slug={s.slug} />
                  <h3 className="mt-6 text-2xl">{s.title}</h3>
                  <p className="mt-3 mb-6 text-muted">{s.text}</p>
                  <Link href={`/contact?type=artist&service=${s.slug}`} className="mt-auto inline-flex min-h-11 items-center gap-2 font-semibold text-violet after:absolute after:inset-0 after:rounded-card">
                    Ask about {name(s.slug)} <ArrowRight size={17} aria-hidden />
                  </Link>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <Faq title="Questions artists ask" items={artistFaqs} />
      <CallToAction flush title="Ready with your next song?" href="/contact?type=artist" />
    </>
  );
}
