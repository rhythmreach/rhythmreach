import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FanArt } from "@/components/art/fan-art";
import { SearchArt } from "@/components/art/search-art";
import { SplitArt } from "@/components/art/split-art";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { ButtonLink } from "@/components/ui/button";
import { type Service, serviceGroups as services } from "@/content/services";
import { cn } from "@/lib/cn";

function ServiceRow({ slug, name, text }: Service) {
  return (
    <li className="group flex gap-4">
      <ServiceIcon slug={slug} />
      <div>
        <h4 className="font-semibold">
          <Link href={`/services#${slug}`} className="transition-colors group-hover:text-violet">
            {name}
          </Link>
        </h4>
        <p className="mt-0.5 text-[15px] text-muted">{text}</p>
      </div>
    </li>
  );
}

function Group({ title, items, className, art }: { title: string; items: Service[]; className?: string; art?: React.ReactNode }) {
  return (
    <Card interactive className={cn("h-full overflow-hidden p-7 sm:p-9", className)}>
      <h3 className="text-2xl sm:text-[1.75rem]">{title}</h3>
      {art && <div className="mt-6">{art}</div>}
      <ul className="mt-7 grid gap-6">
        {items.map((s) => (
          <ServiceRow key={s.name} {...s} />
        ))}
      </ul>
    </Card>
  );
}

export function Services() {
  return (
    <section id="services" className="section bg-canvas">
      <Container>
        <Reveal>
          <SectionHeading title="Ten services, from first upload to royalty report" text="Use one, or hand us the whole catalogue. The same team sees your release from every side." />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="brand-gradient relative flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-card p-7 text-white shadow-card sm:p-9">
              <FanArt className="absolute inset-x-0 top-0 h-[62%]" />
              <h3 className="relative text-2xl sm:text-[1.75rem]">{services.distribute.title}</h3>
              <h4 className="relative mt-3 text-lg font-semibold">{services.distribute.items[0].name}</h4>
              <p className="relative mt-1 max-w-lg text-lg text-white">{services.distribute.items[0].text}</p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <Group {...services.youtube} />
          </Reveal>
          <Reveal className="lg:col-span-5">
            <Group {...services.grow} art={<SearchArt />} />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <Group {...services.manage} art={<SplitArt />} className="sm:[&_ul]:grid-cols-2" />
          </Reveal>
        </div>
        <ButtonLink href="/services" size="lg" variant="secondary" className="mt-10">
          Explore every service <ArrowRight size={18} aria-hidden />
        </ButtonLink>
      </Container>
    </section>
  );
}
