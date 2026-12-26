export const site = {
  name: "RhythmReach",
  url: "https://rhythmreach.in",
  tagline: "Grow your content with us",
  title: "RhythmReach | Music distribution and digital music management",
  description:
    "RhythmReach distributes, manages, protects and grows music for independent artists, producers and record labels in India and internationally.",
  founder: { name: "Syed Zaki Raza", role: "Founder & CEO" },
  instagram: { handle: "@rhythmreach", url: "https://www.instagram.com/rhythmreach/" },
} as const;

/**
 * Each entry points at a homepage section for now. When a page is built,
 * change its href here (for example "/about") and every menu follows.
 */
export const mainNav = [
  { label: "Home", href: "/#home" },
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Distribution", href: "/#distribution" },
  { label: "For Artists", href: "/#artists" },
  { label: "For Labels", href: "/#labels" },
  { label: "Contact", href: "/#contact" },
] as const;

export const portalLink = { label: "Client Portal", href: "/#client-portal" } as const;
export const startLink = { label: "Get Started", href: "/#contact" } as const;
