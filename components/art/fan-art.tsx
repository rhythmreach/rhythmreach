import { cn } from "@/lib/cn";
import { reachLines } from "@/lib/wave";

const FAN = reachLines(14, 560, 300, { waves: 7, spread: 1.7, amp: 0.2 });

/** White lines that start together and spread out. Place on a dark or gradient background. */
export function FanArt({ className }: { className?: string }) {
  return (
    <div className={cn("overflow-hidden", className)} aria-hidden>
      <svg viewBox="0 0 560 300" preserveAspectRatio="none" fill="none" stroke="#fff" className="size-full">
        {FAN.map((d, i) => (
          <path key={i} d={d} strokeOpacity=".55" strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </div>
  );
}
