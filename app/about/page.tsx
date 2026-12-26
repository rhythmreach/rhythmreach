import { ReachRibbon } from "@/components/home/hero-art";
import { LogoMark } from "@/components/layout/logo";
import { CallToAction } from "@/components/sections/call-to-action";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { stats } from "@/content/home";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About us",
  description: "RhythmReach is a music distribution and digital music management company led by founder and CEO Syed Zaki Raza, working with artists and labels in India and internationally.",
  path: "/about",
});

const work = [
  { title: "Distribute", text: "We deliver finished music to digital platforms, with the audio, artwork and credits checked first." },
  { title: "Manage", text: "We look after YouTube channels, catalogues and release schedules, so nothing is left half done." },
  { title: "Protect", text: "We keep ownership recorded clearly and use Content ID to find where recordings are reused." },
  { title: "Grow", text: "We plan campaigns and improve search, so more of the right listeners find the music." },
];

const clients = [
  { title: "Independent artists and singers", text: "Releasing under their own name and wanting a team behind them." },
  { title: "Music producers", text: "With recordings to release and ownership to keep straight." },
  { title: "Record labels", text: "With several artists, a growing catalogue and reports to deliver." },
  { title: "Music companies", text: "That need catalogue, rights and YouTube handled together." },
  { title: "Music content creators", text: "Building a channel around original music." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="We look after music once it leaves the studio" text="RhythmReach is a music distribution and digital music management company. We help artists and labels release, manage, protect and grow their music across digital platforms." />

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading title="What we do for our clients" />
          </Reveal>
          <dl className="mt-10 border-t border-line lg:mt-14">
            {work.map((w) => (
              <Reveal key={w.title}>
                <div className="grid gap-2 border-b border-line py-7 md:grid-cols-[1fr_1.6fr] md:items-baseline md:py-9">
                  <dt className="font-display text-3xl font-bold tracking-tight md:text-4xl">{w.title}</dt>
                  <dd className="max-w-2xl text-lead text-muted">{w.text}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-night py-20 text-white lg:py-28" aria-label="RhythmReach in numbers">
        <ReachRibbon className="absolute inset-0 size-full opacity-25" />
        <Container className="relative">
          <dl className="grid gap-10 md:grid-cols-[auto_auto_auto] md:justify-between">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-lead text-[#d3d7e4]">{s.label}</dt>
                <dd className="font-display text-5xl font-extrabold tracking-tight md:max-w-[8em] lg:text-6xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="section">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
          <Reveal>
            <SectionHeading title="Who we work with" text="Some clients come with one song. Others come with a full catalogue. Both get the same care." />
          </Reveal>
          <Reveal delay={0.08}>
            <ul className="divide-y divide-line border-y border-line">
              {clients.map((c) => (
                <li key={c.title} className="py-5">
                  <h3 className="text-xl tracking-tight">{c.title}</h3>
                  <p className="mt-1 text-muted">{c.text}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </Container>
      </section>

      <section className="section bg-canvas">
        <Container>
          <Reveal>
            <div className="grid items-center gap-10 rounded-panel border border-line bg-paper p-7 shadow-card sm:p-12 lg:grid-cols-[320px_1fr] lg:gap-16">
              <div className="grid aspect-square w-full max-w-[320px] place-items-center rounded-card bg-[linear-gradient(135deg,#efedfc,#dfe8ff)] text-black">
                <LogoMark className="w-1/2" />
              </div>
              <div>
                <h2 className="text-title">{site.founder.name}</h2>
                <p className="mt-2 text-lead font-semibold text-violet">{site.founder.role}</p>
                <p className="mt-5 max-w-2xl text-lead text-muted">Syed Zaki Raza founded RhythmReach and leads the company, from distribution and YouTube management to rights and royalty reporting.</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <CallToAction title="Work with RhythmReach" />
    </>
  );
}
