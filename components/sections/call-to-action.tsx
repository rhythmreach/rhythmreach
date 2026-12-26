import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/cn";
import { reachLines } from "@/lib/wave";

const LINES = reachLines(18, 1240, 360, { waves: 9, spread: 1.6, amp: 0.2 });

/** Use `flush` when the section above already leaves enough space. */
export function CallToAction({ title = "Tell us what you are releasing", text = "Share a few details about your music and what you need. We will take it from there.", href = "/contact", flush }: { title?: string; text?: string; href?: string; flush?: boolean }) {
  return (
    <section className={cn("section", flush && "pt-0")}>
      <Container>
        <Reveal>
          <div className="brand-gradient relative overflow-hidden rounded-panel px-7 py-14 text-white sm:px-14 sm:py-20">
            <svg viewBox="0 0 1240 360" preserveAspectRatio="none" fill="none" stroke="#fff" className="absolute inset-y-0 right-0 hidden h-full w-[42%] lg:block" aria-hidden>
              {LINES.map((d, i) => (
                <path key={i} d={d} strokeOpacity=".4" strokeWidth="1.4" vectorEffect="non-scaling-stroke" />
              ))}
            </svg>
            <div className="relative max-w-xl lg:max-w-[48%]">
              <h2 className="text-title">{title}</h2>
              <p className="mt-4 text-lead">{text}</p>
              <ButtonLink href={href} size="lg" variant="light" className="mt-8">
                Get Started <ArrowRight size={18} aria-hidden />
              </ButtonLink>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
