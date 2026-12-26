"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { mainNav, portalLink, startLink } from "@/content/site";
import { cn } from "@/lib/cn";
import { Logo } from "./logo";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const close = () => setOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 1160px)");
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const onWide = () => wide.matches && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={cn("sticky top-0 z-50 border-b bg-paper transition-colors", scrolled || open ? "border-line" : "border-transparent")}>
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" onClick={close} className="shrink-0 rounded-md">
          <Logo className="h-10 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 min-[1160px]:flex">
          {mainNav.map((item) => (
            <Link key={item.label} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className="rounded-lg px-3 py-2 text-[15px] font-medium text-muted transition-colors hover:text-ink aria-[current=page]:text-violet">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 min-[1160px]:flex">
          <Link href={portalLink.href} className="flex flex-col items-end text-[15px] leading-tight font-medium transition-colors hover:text-violet">
            {portalLink.label}
            <span className="text-[13px] font-semibold text-violet">Coming soon</span>
          </Link>
          <ButtonLink href={startLink.href}>{startLink.label}</ButtonLink>
        </div>

        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
          className="-mr-2 grid size-11 place-items-center rounded-control min-[1160px]:hidden"
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </Container>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-paper min-[1160px]:hidden"
          >
            <Container className="flex min-h-full flex-col pt-4 pb-8">
              <nav aria-label="Mobile" className="flex flex-col">
                {mainNav.map((item) => (
                  <Link key={item.label} href={item.href} onClick={close} aria-current={pathname === item.href ? "page" : undefined} className="border-b border-line py-3.5 font-display text-2xl font-bold tracking-tight aria-[current=page]:text-violet">
                    {item.label}
                  </Link>
                ))}
                <Link href={portalLink.href} onClick={close} className="flex items-center justify-between py-4 text-lg font-medium text-muted">
                  {portalLink.label}
                  <Badge>Coming soon</Badge>
                </Link>
              </nav>
              <ButtonLink href={startLink.href} onClick={close} size="lg" className="mt-auto w-full">
                {startLink.label}
              </ButtonLink>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
