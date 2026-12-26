import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { stats } from "@/content/home";
import { startLink } from "@/content/site";
import { ReachRibbon, ReleaseSleeve } from "./hero-art";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_35%,#e6e2ff_0%,#eef3ff_45%,#fff_100%)]" aria-hidden />
      <ReachRibbon className="absolute right-0 bottom-32 h-[420px] w-full lg:top-2 lg:bottom-auto lg:h-[540px] lg:w-[46%]" />
      <Container className="relative">
        <div className="grid items-center gap-14 pt-14 pb-16 lg:grid-cols-[1.3fr_1fr] lg:gap-8 lg:pt-14 lg:pb-14">
          <div>
            <h1 className="text-hero">Music distribution and management, built to reach further</h1>
            <p className="mt-6 max-w-xl text-lead text-[#565b69]">
              RhythmReach helps independent artists, producers and record labels release, protect and grow their music across digital platforms.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href={startLink.href} size="lg">
                {startLink.label} <ArrowRight size={18} aria-hidden />
              </ButtonLink>
              <ButtonLink href="/#services" size="lg" variant="secondary">
                See our services
              </ButtonLink>
            </div>
          </div>
          <ReleaseSleeve />
        </div>
        <dl className="grid gap-x-10 gap-y-6 rounded-t-panel border border-b-0 border-line bg-paper px-7 py-8 shadow-card sm:grid-cols-[auto_auto_auto] sm:justify-between sm:px-10">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-muted">{s.label}</dt>
              <dd className="font-display text-3xl font-extrabold tracking-tight lg:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
