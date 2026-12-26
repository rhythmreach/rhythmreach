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
 * Change an href here and every menu follows.
 */
export const mainNav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Distribution", href: "/music-distribution" },
  { label: "For Artists", href: "/for-artists" },
  { label: "For Labels", href: "/for-labels" },
  { label: "Contact", href: "/contact" },
] as const;

export const portalLink = { label: "Client Portal", href: "/#client-portal" } as const;
export const startLink = { label: "Get Started", href: "/contact" } as const;
