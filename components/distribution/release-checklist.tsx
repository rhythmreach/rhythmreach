"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const ITEMS = [
  { name: "Final master", text: "WAV or FLAC, 16-bit and 44.1 kHz or better. Not an MP3." },
  { name: "Cover artwork", text: "Square, ideally 3000 × 3000 pixels, with no web links or store logos." },
  { name: "Release details", text: "Title, main artist, featured artists, language and genre." },
  { name: "Full credits", text: "Real names of the writers, composers and producers." },
  { name: "Ownership", text: "Who owns the recording and the song, and each person's share." },
  { name: "Permissions", text: "Licences for any cover version, beat or sample." },
  { name: "Release date", text: "The date you want, plus any video or event tied to it." },
];

export function ReleaseChecklist() {
  const [done, setDone] = useState<string[]>([]);
  const left = ITEMS.length - done.length;
  const missing = ITEMS.filter((i) => !done.includes(i.name)).map((i) => i.name.toLowerCase());

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
      <ul className="divide-y divide-line border-y border-line">
        {ITEMS.map((item) => {
          const on = done.includes(item.name);
          return (
            <li key={item.name}>
              <label className="flex cursor-pointer gap-4 py-5">
                <input type="checkbox" className="peer sr-only" checked={on} onChange={() => setDone(on ? done.filter((d) => d !== item.name) : [...done, item.name])} />
                <span className={cn("mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border-2 transition-colors peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-azure", on ? "border-violet bg-violet text-white" : "border-[#b9bece] bg-white")}>
                  {on && <Check size={17} strokeWidth={3} aria-hidden />}
                </span>
                <span>
                  <span className="block text-lg font-semibold">{item.name}</span>
                  <span className="block text-muted">{item.text}</span>
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      <div className="rounded-panel bg-violet-soft p-7 sm:p-9 lg:sticky lg:top-28">
        <p className="font-display text-5xl font-extrabold tracking-tight">
          {done.length} of {ITEMS.length}
        </p>
        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-white" aria-hidden>
          <motion.div className="brand-gradient h-full origin-left rounded-full" initial={false} animate={{ scaleX: done.length / ITEMS.length }} transition={{ duration: 0.35, ease: "easeOut" }} />
        </div>
        <p role="status" className="mt-5 min-h-[4.5em] text-[#4d5160]">
          {left === 0 ? "You have everything. Send us the details and we will check them." : done.length === 0 ? "Tick what you already have. You can still write to us with gaps." : `Still to find: ${missing.join(", ")}.`}
        </p>
        <ButtonLink href="/contact?service=music-distribution" size="lg" className="mt-6 w-full">
          Ask about a release
        </ButtonLink>
      </div>
    </div>
  );
}
