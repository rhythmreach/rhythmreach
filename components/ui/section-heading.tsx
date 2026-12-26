import { cn } from "@/lib/cn";

export function SectionHeading({ title, text, dark, className }: { title: string; text?: string; dark?: boolean; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <h2 className="text-title">{title}</h2>
      {text && <p className={cn("mt-5 max-w-2xl text-lead", dark ? "text-night-muted" : "text-muted")}>{text}</p>}
    </div>
  );
}
