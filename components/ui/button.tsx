import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-semibold whitespace-nowrap transition duration-200 active:translate-y-px";
const sizes = { md: "h-11 px-5 text-[15px]", lg: "h-13 px-7 text-base" };
const variants = {
  primary: "bg-violet text-white shadow-[0_10px_24px_-10px_rgb(105_85_217/0.7)] hover:bg-violet-deep",
  secondary: "border border-line bg-paper text-ink hover:border-violet hover:text-violet",
  light: "bg-white text-ink hover:bg-violet-soft",
};

type Style = { variant?: keyof typeof variants; size?: keyof typeof sizes };

export const buttonClass = ({ variant = "primary", size = "md" }: Style = {}, className?: string) =>
  cn(base, sizes[size], variants[variant], className);

export function Button({ variant, size, className, type = "button", ...props }: Style & ComponentProps<"button">) {
  return <button type={type} className={buttonClass({ variant, size }, className)} {...props} />;
}

/** Internal paths use next/link. Full URLs open in a new tab. */
export function ButtonLink({ variant, size, className, href, ...props }: Style & ComponentProps<"a"> & { href: string }) {
  const cls = buttonClass({ variant, size }, className);
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...props} />
  ) : (
    <Link href={href} className={cls} {...props} />
  );
}
