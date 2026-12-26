import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";

export function PageHeader({ title, text, children, className }: { title: string; text: string; children?: React.ReactNode; className?: string }) {
  return (
    <section className={cn("relative overflow-hidden bg-[radial-gradient(60%_110%_at_90%_20%,#e6e2ff_0%,#eef3ff_45%,#fff_100%)]", className)}>
      <Container className="relative py-16 sm:py-20 lg:py-28">
        <h1 className="max-w-4xl text-hero">{title}</h1>
        <p className="mt-6 max-w-2xl text-lead text-[#565b69]">{text}</p>
        {children}
      </Container>
    </section>
  );
}
