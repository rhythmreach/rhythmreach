import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { FanArt } from "@/components/art/fan-art";
import { MatchArt } from "@/components/art/match-art";
import { SearchArt } from "@/components/art/search-art";
import { SplitArt } from "@/components/art/split-art";
import { CallToAction } from "@/components/sections/call-to-action";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { ServiceIcon } from "@/components/ui/service-icon";
import { groupList, serviceList } from "@/content/services";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Our services",
  description: "Music distribution, YouTube channel and CMS management, Content ID, music marketing, SEO, rights management and royalty reporting for artists and labels.",
  path: "/services",
});

const art: Record<string, React.ReactNode> = {
  distribute: <FanArt className="brand-gradient aspect-[5/3] rounded-card" />,
  youtube: <MatchArt />,
  grow: <SearchArt />,
  manage: <SplitArt />,
};

const catalogue = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: serviceList.map((s, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: { "@type": "Service", name: s.name, description: s.text, url: `${site.url}/services#${s.slug}`, provider: { "@type": "Organization", name: site.name, url: site.url } },
  })),
};

export default function ServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(catalogue) }} />
      <PageHeader title="Everything your music needs after the final mix" text="Choose a single service or bring us the whole catalogue. Each one works on its own, and they work better together.">
        <nav aria-label="Service groups" className="mt-9 flex flex-wrap gap-2.5">
          {groupList.map((g) => (
            <Link key={g.id} href={`#${g.id}`} className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-5 font-semibold transition-colors hover:border-violet hover:text-violet">
              {g.title}
            </Link>
          ))}
        </nav>
      </PageHeader>

      {groupList.map((g, i) => (
        <section key={g.id} id={g.id} className={cn("section", i % 2 === 1 && "bg-canvas")}>
          <Container className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
            <div>
              <Reveal className="lg:sticky lg:top-28">
                <h2 className="text-title">{g.title}</h2>
                <p className="mt-4 text-lead text-muted">{g.lead}</p>
                <div className={cn("mt-8", i % 2 === 1 && "[&>.bg-canvas]:bg-white")}>{art[g.id]}</div>
              </Reveal>
            </div>
            <div className="divide-y divide-line border-y border-line">
              {g.items.map((s) => (
                <article key={s.slug} id={s.slug} className="py-9 sm:py-11">
                  <div className="flex items-center gap-4">
                    <ServiceIcon slug={s.slug} />
                    <h3 className="text-2xl sm:text-[1.75rem]">{s.name}</h3>
                  </div>
                  <p className="mt-5 max-w-2xl text-lead text-muted">{s.detail}</p>
                  <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                    {s.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <Check size={19} aria-hidden className="mt-0.5 shrink-0 text-violet" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/contact?service=${s.slug}`} className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-violet hover:text-violet-deep hover:underline">
                    Ask about {s.name} <ArrowRight size={17} aria-hidden />
                  </Link>
                </article>
              ))}
            </div>
          </Container>
        </section>
      ))}

      <CallToAction title="Not sure which service fits?" text="Tell us where your music stands today. We will suggest what to start with, and what can wait." />
    </>
  );
}
