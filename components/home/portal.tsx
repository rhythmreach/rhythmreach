import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function Portal() {
  return (
    <section id="client-portal">
      <Container>
        <Reveal>
          <div className="grid items-center gap-6 rounded-panel bg-violet-soft p-7 sm:p-11 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <Badge className="bg-white">Coming soon</Badge>
              <h2 className="mt-4 text-3xl sm:text-4xl">Client Portal</h2>
            </div>
            <p className="text-lead text-[#4d5160]">We are building one place for clients to follow their releases and reports. It is not open yet, so there is nothing to sign in to. Until then, our team handles every request directly.</p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
