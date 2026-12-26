import Link from "next/link";
import { Container } from "@/components/ui/container";
import { serviceList } from "@/content/services";
import { mainNav, portalLink, site } from "@/content/site";
import { Logo } from "./logo";

const link = "text-night-muted transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="bg-night text-white">
      <Container className="grid gap-12 pt-20 pb-14 md:grid-cols-2 lg:grid-cols-[1.4fr_2fr_1fr]">
        <div>
          <Logo className="h-11 w-auto" />
          <p className="mt-6 max-w-xs text-night-muted">{site.tagline}. Music distribution and digital music management, for India and the world.</p>
          <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center font-semibold underline decoration-night-line underline-offset-4 hover:decoration-white">
            Instagram {site.instagram.handle}
          </a>
        </div>
        <div className="md:order-last md:col-span-2 lg:order-none lg:col-span-1">
          <h2 className="text-base tracking-normal">Services</h2>
          <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
            {serviceList.map(({ slug, name }) => (
              <li key={slug}>
                <Link href={`/services#${slug}`} className={`${link} inline-block py-1.5`}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label="Footer">
          <h2 className="text-base tracking-normal">Company</h2>
          <ul className="mt-3">
            {mainNav.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={`${link} inline-block py-1.5`}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href={portalLink.href} className={`${link} inline-block py-1.5`}>{portalLink.label} (coming soon)</Link>
            </li>
          </ul>
        </nav>
      </Container>
      <Container>
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-night-line py-7 text-sm text-night-muted">
          <p>© {site.name}. All rights reserved.</p>
          <p>{site.founder.role}: {site.founder.name}</p>
        </div>
      </Container>
    </footer>
  );
}
