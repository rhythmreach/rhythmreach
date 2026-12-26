import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { audiences } from "@/content/home";
import { startLink } from "@/content/site";
import { cn } from "@/lib/cn";

export function Audiences() {
  return (
    <section className="section bg-canvas">
      <Container className="grid gap-5 lg:grid-cols-2">
        {(["artists", "labels"] as const).map((id) => {
          const a = audiences[id];
          const dark = id === "labels";
          return (
            <Reveal key={id}>
              <article id={id} className={cn("flex h-full flex-col rounded-panel p-7 shadow-card sm:p-11", dark ? "bg-night text-white" : "border border-line bg-paper")}>
                <h2 className="text-title">{a.title}</h2>
                <p className="mt-4 text-lead">{a.lead}</p>
                <p className={cn("mt-2", dark ? "text-night-muted" : "text-muted")}>{a.who}</p>
                <ul className="mt-8 mb-10 grid gap-4">
                  {a.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <Check size={20} aria-hidden className={cn("mt-0.5 shrink-0", dark ? "text-[#8fb0ff]" : "text-violet")} />
                      {p}
                    </li>
                  ))}
                </ul>
                <ButtonLink href={startLink.href} size="lg" variant={dark ? "light" : "primary"} className="mt-auto self-start">
                  {dark ? "Talk about your label" : "Talk about your music"} <ArrowRight size={18} aria-hidden />
                </ButtonLink>
              </article>
            </Reveal>
          );
        })}
      </Container>
    </section>
  );
}
