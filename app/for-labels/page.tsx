import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CatalogueArt } from "@/components/art/catalogue-art";
import { SplitArt } from "@/components/art/split-art";
import { CallToAction } from "@/components/sections/call-to-action";
import { Faq } from "@/components/sections/faq";
import { PageHeader } from "@/components/sections/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { labelFaqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "For record labels",
  description: "Catalogue delivery, YouTube CMS, rights records and royalty reporting for record labels and music companies, handled by one team.",
  path: "/for-labels",
});

const areas = [
  { title: "Catalogue and releases", text: "New releases and older titles delivered through one team, on one schedule, with details that match from track to track.", slug: "record-label-management" },
  { title: "YouTube CMS", text: "Assets, ownership and policies maintained, with claims and conflicts followed up instead of left to pile up.", slug: "youtube-cms-management" },
  { title: "Rights and splits", text: "A clear record of who owns each recording and song, ready when a question comes in.", slug: "music-rights-management" },
  { title: "Royalty reports", text: "Earnings set out by artist, release and platform, so you can answer your artists with confidence.", slug: "royalty-reporting" },
];

const moving = [
  { title: "List", text: "You share what you have: releases, tracks, artists and codes." },
  { title: "Review", text: "We look for gaps, duplicates and ownership questions." },
  { title: "Agree", text: "Together we set the order, the platforms and the policies." },
  { title: "Move", text: "Titles go across in batches, and new releases join the same schedule." },
];

export default function LabelsPage() {
  return (
    <>
      <PageHeader dark title="Your whole catalogue, run by one team" text="For record labels and music companies with more releases, artists and reports than a spreadsheet can hold." art={<CatalogueArt />}>
        <ButtonLink href="/contact?type=label" size="lg" variant="light" className="mt-9">
          Talk about your label <ArrowRight size={18} aria-hidden />
        </ButtonLink>
      </PageHeader>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading title="What we take off your desk" />
          </Reveal>
          <div className="mt-12 border-t border-line">
            {areas.map((a) => (
              <Reveal key={a.title}>
                <div className="grid gap-3 border-b border-line py-8 lg:grid-cols-[1fr_1.4fr_auto] lg:items-center lg:gap-12">
                  <h3 className="text-2xl sm:text-3xl">{a.title}</h3>
                  <p className="max-w-xl text-lead text-muted">{a.text}</p>
                  <Link href={`/services#${a.slug}`} className="inline-flex min-h-11 items-center gap-2 font-semibold text-violet hover:underline">
                    Details <span className="sr-only">about {a.title}</span> <ArrowRight size={17} aria-hidden />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section bg-canvas">
        <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <SectionHeading title="Every share, on record" text="Many disputes begin with a split nobody wrote down. We keep the shares for each track in one place, so credits, claims and reports use the same numbers." />
          </Reveal>
          <Reveal delay={0.08} className="[&>.bg-canvas]:rounded-card [&>.bg-canvas]:border [&>.bg-canvas]:border-line [&>.bg-canvas]:bg-white [&>.bg-canvas]:p-7 [&>.bg-canvas]:shadow-card">
            <SplitArt />
          </Reveal>
        </Container>
      </section>

      <section className="section pb-0">
        <Container>
          <Reveal>
            <SectionHeading title="Moving a catalogue to us" text="You do not have to stop releasing while it happens." />
          </Reveal>
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {moving.map((m, i) => (
              <li key={m.title}>
                <Reveal delay={i * 0.06}>
                  <div className="mb-6 h-2 rounded-full bg-violet-soft" aria-hidden>
                    <div className="brand-gradient h-full rounded-full" style={{ width: `${(i + 1) * 25}%` }} />
                  </div>
                  <h3 className="text-2xl">{m.title}</h3>
                  <p className="mt-2 text-muted">{m.text}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <Faq title="Questions labels ask" items={labelFaqs} />
      <CallToAction flush title="Tell us about your label" text="Share how many artists and tracks you look after, and where you need help first." href="/contact?type=label" />
    </>
  );
}
