import { Play } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { bars } from "@/lib/wave";

const TOTAL = 48;
const FROM = 17;
const TO = 33;
const song = bars(TOTAL, 1);
const video = bars(TOTAL, 2).map((b, i) => (i >= FROM && i < TO ? song[i] : b * 0.7));

function Wave({ values, match }: { values: number[]; match: string }) {
  return (
    <div className="flex h-20 items-center gap-[2px] sm:gap-1">
      {values.map((v, i) => (
        <span key={i} className={cn("flex-1 rounded-full", i >= FROM && i < TO ? match : "bg-[#d3d6e2]")} style={{ height: `${v * 100}%` }} />
      ))}
    </div>
  );
}

/** Shows Content ID matching one part of a recording inside another video. */
export function MatchArt() {
  return (
    <Card className="bg-canvas p-5 sm:p-8" role="img" aria-label="Illustration: the middle part of your recording matches the middle part of someone else's video">
      <p className="font-semibold">Your recording</p>
      <Wave values={song} match="bg-violet" />
      <div className="relative h-16">
        <div className="absolute inset-y-0 border-x-2 border-violet bg-violet-soft" style={{ left: `${(FROM / TOTAL) * 100}%`, right: `${100 - (TO / TOTAL) * 100}%` }}>
          <span className="grid h-full place-items-center text-sm font-bold text-violet-deep">Match</span>
        </div>
      </div>
      <Wave values={video} match="bg-azure" />
      <p className="mt-1 flex items-center gap-2 font-semibold">
        <Play size={16} className="fill-current" /> Someone else&apos;s video
      </p>
    </Card>
  );
}
