import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { steps } from "@/content/home";
import { ReachRibbon } from "./hero-art";

export function ReleasePath() {
  return (
    <section id="distribution" className="section relative overflow-hidden bg-night text-white">
      <Container>
        <Reveal>
          <SectionHeading dark title="How a release travels" text="One recording goes in. We check it, deliver it and stay with it after release day." />
        </Reveal>
      </Container>
      <ReachRibbon className="mt-10 h-52 w-full brightness-150 sm:h-72" />
      <Container>
        <ol className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.08}>
                <h3 className="text-2xl">{s.title}</h3>
                <p className="mt-2 max-w-xs text-night-muted">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <ButtonLink href="/music-distribution" size="lg" variant="light" className="mt-12">
          About distribution <ArrowRight size={18} aria-hidden />
        </ButtonLink>
      </Container>
    </section>
  );
}
