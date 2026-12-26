"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useId } from "react";
import { LogoMark } from "@/components/layout/logo";
import { reachLines } from "@/lib/wave";

const LINES = reachLines(30, 1440, 620);
const COVER = reachLines(16, 400, 300, { waves: 6, spread: 1.5, amp: 0.2 });
const PACKAGE = ["Master audio", "Cover artwork", "Credits", "Release date"];
const ease = [0.22, 1, 0.36, 1] as const;

export function ReachRibbon({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 1440 620" preserveAspectRatio="none" className={className} fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2="1440">
          <stop stopColor="#6955D9" stopOpacity="0" />
          <stop offset=".25" stopColor="#6955D9" />
          <stop offset="1" stopColor="#477BFF" />
        </linearGradient>
      </defs>
      {LINES.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke={`url(#${id})`}
          strokeWidth="1.4"
          strokeOpacity={0.6}
          vectorEffect="non-scaling-stroke"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.1 + i * 0.02 }}
        />
      ))}
    </svg>
  );
}

export function ReleaseSleeve() {
  return (
    <motion.div
      role="img"
      aria-label="Illustration of a finished release: a record cover with master audio, artwork, credits and release date all ready"
      className="relative mx-auto w-full max-w-[430px] pr-10 pb-14 sm:pr-16"
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.15, ease }}
      data-reveal
    >
      <div className="absolute top-[6%] right-0 aspect-square w-[74%] rounded-full bg-night shadow-lift" aria-hidden>
        <div className="absolute inset-[7%] rounded-full border border-white/10" />
        <div className="absolute inset-[15%] rounded-full border border-white/10" />
        <div className="absolute inset-[23%] rounded-full border border-white/10" />
        <div className="brand-gradient absolute inset-[33%] rounded-full" />
        <div className="absolute inset-[48%] rounded-full bg-white" />
      </div>
      <div className="brand-gradient relative aspect-square overflow-hidden rounded-2xl shadow-lift">
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-0 size-full" fill="none" stroke="#fff" aria-hidden>
          {COVER.map((d, i) => (
            <path key={i} d={d} strokeWidth="1.5" strokeOpacity=".5" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <div className="absolute top-5 left-5 grid size-16 place-items-center rounded-2xl bg-white text-black sm:size-20">
          <LogoMark className="w-9 sm:w-12" />
        </div>
        <p className="absolute top-6 right-6 text-right font-display text-xl leading-tight font-bold text-white sm:text-2xl">
          Your next
          <br />
          release
        </p>
      </div>
      <ul className="absolute right-0 bottom-0 grid w-[72%] grid-cols-2 gap-x-3 gap-y-2.5 rounded-2xl border border-line bg-white p-4 text-[13px] font-medium shadow-lift sm:text-sm" aria-hidden>
        {PACKAGE.map((item, i) => (
          <motion.li key={item} className="flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 + i * 0.15 }} data-reveal>
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-violet text-white">
              <Check size={13} strokeWidth={3} />
            </span>
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
