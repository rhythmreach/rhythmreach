import { ArrowUpRight } from "lucide-react";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/forms/enquiry-form";
import { EnquiryFromLink } from "@/components/forms/enquiry-from-link";
import { PageHeader } from "@/components/sections/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Contact us",
  description: "Contact RhythmReach about music distribution, YouTube management, Content ID, marketing, rights or royalty reporting.",
  path: "/contact",
});

const prepare = [
  { title: "Releasing music", items: ["Final audio master", "Square cover artwork", "Artist, writer and composer names", "The date you have in mind"] },
  { title: "YouTube help", items: ["Link to your channel", "Whether you made and own the recordings", "What you would like to improve"] },
  { title: "Labels and catalogues", items: ["How many tracks and artists you have", "Where the catalogue is released now", "Any ownership questions to settle"] },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader title="Tell us about your music" text="Answer a few questions and we will write the message for you. Copy it and send it to us on Instagram.">
        <ButtonLink href={site.instagram.url} size="lg" variant="secondary" className="mt-8">
          Instagram {site.instagram.handle} <ArrowUpRight size={18} aria-hidden />
        </ButtonLink>
      </PageHeader>
      <section className="py-16 lg:py-24" aria-label="Enquiry">
        <Container>
          <Suspense fallback={<EnquiryForm />}>
            <EnquiryFromLink />
          </Suspense>
        </Container>
      </section>
      <section className="section bg-canvas">
        <Container>
          <SectionHeading title="What to have ready" text="You can write to us without these. Having them helps us answer properly the first time." />
          <div className="mt-12 grid gap-10 md:grid-cols-3">
            {prepare.map((p) => (
              <div key={p.title} className="border-t-2 border-violet pt-5">
                <h3 className="text-2xl">{p.title}</h3>
                <ul className="mt-4 grid gap-2.5 text-muted">
                  {p.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
