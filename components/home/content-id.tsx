import { MatchArt } from "@/components/art/match-art";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { policies } from "@/content/home";

export function ContentId() {
  return (
    <section id="content-id" className="section">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              title="Know when your music is used on YouTube"
              text="Content ID compares uploaded videos with your recordings. When it finds a match, the policy you chose for that track is applied."
            />
            <dl className="mt-9 divide-y divide-line border-y border-line">
              {policies.map((p) => (
                <div key={p.title} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                  <dt className="font-display text-lg font-bold">{p.title}</dt>
                  <dd className="text-muted">{p.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Reveal delay={0.1}>
            <MatchArt />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
