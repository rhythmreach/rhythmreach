import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function Card({ interactive, className, ...props }: ComponentProps<"div"> & { interactive?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-card border border-line bg-paper shadow-card",
        interactive && "transition duration-300 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
      {...props}
    />
  );
}
