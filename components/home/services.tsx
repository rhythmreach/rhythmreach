import { BadgeCheck, ChartNoAxesColumnIncreasing, Disc3, FileText, type LucideIcon, Megaphone, Play, ScanSearch, Search, Tags, UserRound } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { type Service, services } from "@/content/home";
import { cn } from "@/lib/cn";
import { bars, reachLines } from "@/lib/wave";

const icons: Record<string, LucideIcon> = {
  "YouTube Channel Management": Play,
  "YouTube CMS Management": Tags,
  "YouTube Content ID": ScanSearch,
  "Music Marketing": Megaphone,
  "Music SEO": Search,
  "Music Rights Management": BadgeCheck,
  "Royalty Reporting": FileText,
  "Record Label Management": Disc3,
  "Artist Management": UserRound,
};

const FAN = reachLines(14, 560, 300, { waves: 7, spread: 1.7, amp: 0.2 });

function ServiceRow({ name, text }: Service) {
  const Icon = icons[name] ?? ChartNoAxesColumnIncreasing;
  return (
    <li className="flex gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-control bg-violet-soft text-violet">
        <Icon size={20} aria-hidden />
      </span>
      <div>
        <h4 className="font-semibold">{name}</h4>
        <p className="mt-0.5 text-[15px] text-muted">{text}</p>
      </div>
    </li>
  );
}

function Group({ title, items, className, art }: { title: string; items: Service[]; className?: string; art?: React.ReactNode }) {
  return (
    <Card interactive className={cn("h-full overflow-hidden p-7 sm:p-9", className)}>
      <h3 className="text-2xl sm:text-[1.75rem]">{title}</h3>
      {art}
      <ul className="mt-7 grid gap-6">
        {items.map((s) => (
          <ServiceRow key={s.name} {...s} />
        ))}
      </ul>
    </Card>
  );
}

function SearchArt() {
  return (
    <div className="mt-6 rounded-control bg-canvas p-4" aria-hidden>
      <div className="flex h-11 items-center gap-3 rounded-full border border-line bg-white px-4 text-[15px] text-muted">
        <Search size={17} /> your song name
      </div>
      <div className="mt-4 flex h-20 items-end gap-1.5">
        {bars(22, 3).map((b, i) => (
          <span key={i} className="flex-1 rounded-t-sm bg-azure" style={{ height: `${14 + i * 2.6 + b * 28}%`, opacity: 0.3 + i * 0.032 }} />
        ))}
      </div>
    </div>
  );
}

const SPLITS = [
  [40, 25, 35],
  [55, 20, 25],
  [30, 30, 40],
];

/** Three tracks, each with its ownership divided between writer, composer and publisher. */
function SplitArt() {
  return (
    <div className="mt-6 rounded-control bg-canvas p-5" aria-hidden>
      <div className="grid gap-3">
        {SPLITS.map((row, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-night text-white">
              <Disc3 size={16} />
            </span>
            <div className="flex h-8 flex-1 gap-1">
              {row.map((w, j) => (
                <span key={j} className={cn("rounded-md", ["bg-violet", "bg-azure", "bg-[#b9c9f7]"][j])} style={{ width: `${w}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium text-muted">
        {["Writer", "Composer", "Publisher"].map((n, j) => (
          <span key={n} className="flex items-center gap-2">
            <i className={cn("size-2.5 rounded-full", ["bg-violet", "bg-azure", "bg-[#b9c9f7]"][j])} />
            {n}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="section bg-canvas">
      <Container>
        <Reveal>
          <SectionHeading title="Ten services, from first upload to royalty report" text="Use one, or hand us the whole catalogue. The same team sees your release from every side." />
        </Reveal>
        <div className="mt-12 grid gap-5 lg:mt-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="brand-gradient relative flex h-full min-h-[440px] flex-col justify-end overflow-hidden rounded-card p-7 text-white shadow-card sm:p-9">
              <svg viewBox="0 0 560 300" preserveAspectRatio="none" fill="none" stroke="#fff" className="absolute inset-x-0 top-0 h-[62%] w-full" aria-hidden>
                {FAN.map((d, i) => (
                  <path key={i} d={d} strokeOpacity=".55" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
                ))}
              </svg>
              <h3 className="relative text-2xl sm:text-[1.75rem]">{services.distribute.title}</h3>
              <h4 className="relative mt-3 text-lg font-semibold">{services.distribute.items[0].name}</h4>
              <p className="relative mt-1 max-w-lg text-lg text-white">{services.distribute.items[0].text}</p>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.08}>
            <Group {...services.youtube} />
          </Reveal>
          <Reveal className="lg:col-span-5">
            <Group {...services.grow} art={<SearchArt />} />
          </Reveal>
          <Reveal className="lg:col-span-7" delay={0.08}>
            <Group {...services.manage} art={<SplitArt />} className="sm:[&_ul]:grid-cols-2" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
