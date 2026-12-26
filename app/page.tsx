import type { Metadata } from "next";
import { About } from "@/components/home/about";
import { Audiences } from "@/components/home/audiences";
import { ContentId } from "@/components/home/content-id";
import { Hero } from "@/components/home/hero";
import { Portal } from "@/components/home/portal";
import { ReleasePath } from "@/components/home/release-path";
import { Services } from "@/components/home/services";
import { CallToAction } from "@/components/sections/call-to-action";
import { site } from "@/content/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/rhythmreach-mark-black.svg`,
  description: site.description,
  founder: { "@type": "Person", name: site.founder.name, jobTitle: site.founder.role },
  sameAs: [site.instagram.url],
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      <Hero />
      <Services />
      <ReleasePath />
      <ContentId />
      <Audiences />
      <About />
      <Portal />
      <CallToAction />
    </>
  );
}
