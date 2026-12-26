import { cn } from "@/lib/cn";

export function Badge({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full bg-violet-soft px-2.5 py-0.5 text-[13px] font-semibold whitespace-nowrap text-violet-deep", className)}>
      {children}
    </span>
  );
}
