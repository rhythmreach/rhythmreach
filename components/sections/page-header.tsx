import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

/** Pass `art` to place an illustration beside the heading. `dark` switches to the night palette. */
export function PageHeader({ title, text, children, art, dark, className }: { title: string; text: string; children?: React.ReactNode; art?: React.ReactNode; dark?: boolean; className?: string }) {
  return (
    <section className={cn("relative overflow-hidden", dark ? "bg-night text-white" : "bg-[radial-gradient(60%_110%_at_90%_20%,#e6e2ff_0%,#eef3ff_45%,#fff_100%)]", className)}>
      <Container className={cn("relative py-16 sm:py-20", art ? "grid items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-12" : "lg:py-28")}>
        <div>
          <h1 className="max-w-4xl text-hero">{title}</h1>
          <p className={cn("mt-6 max-w-2xl text-lead", dark ? "text-night-muted" : "text-[#565b69]")}>{text}</p>
          {children}
        </div>
        {art}
      </Container>
    </section>
  );
}
