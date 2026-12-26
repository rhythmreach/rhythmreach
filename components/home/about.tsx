import { LogoMark } from "@/components/layout/logo";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { site } from "@/content/site";

export function About() {
  return (
    <section id="about" className="section">
      <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <Reveal>
          <div className="grid aspect-[5/4] place-items-center rounded-panel bg-[linear-gradient(135deg,#efedfc,#dfe8ff)] text-black">
            <LogoMark className="w-[44%]" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <SectionHeading title="A music company that works like a partner" />
          <div className="mt-6 grid max-w-2xl gap-4 text-lead text-muted">
            <p>RhythmReach is a music distribution and digital music management company. We help independent artists, singers, producers, content creators and record labels distribute, manage, protect and grow their music.</p>
            <p>We work with clients in India and internationally.</p>
          </div>
          <div className="mt-9 border-t border-line pt-6">
            <p className="font-display text-xl font-bold">{site.founder.name}</p>
            <p className="text-muted">{site.founder.role}</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
