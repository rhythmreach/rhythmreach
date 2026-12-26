import { reachLines } from "@/lib/wave";
import { cn } from "@/lib/cn";

const covers = ["bg-violet", "bg-azure", "bg-[#dfe3ff]", "bg-white", "bg-[#8d7cf0]", "bg-night-raised", "bg-azure", "bg-[#b9c9f7]", "bg-violet", "bg-[#dfe3ff]", "bg-[#8d7cf0]", "bg-white"];
const wave = reachLines(9, 100, 100, { waves: 6, spread: 1.6, amp: 0.22 });
const light = new Set(["bg-white", "bg-[#dfe3ff]", "bg-[#b9c9f7]"]);

/** A wall of record covers in three simple designs. */
export function CatalogueArt() {
  return (
    <div role="img" aria-label="Illustration of a label catalogue as a wall of record covers" className="grid grid-cols-4 gap-3 sm:gap-4 lg:grid-cols-3">
      {covers.map((bg, i) => (
        <svg key={i} viewBox="0 0 100 100" className={cn("aspect-square w-full rounded-xl", bg)} fill="none" stroke={light.has(bg) ? "#6955D9" : "#fff"} strokeWidth="1.4" aria-hidden>
          {i % 3 === 0 && wave.map((d, j) => <path key={j} d={d} strokeOpacity=".75" />)}
          {i % 3 === 1 && [14, 24, 34, 44].map((r) => <circle key={r} cx="50" cy="50" r={r} strokeOpacity=".75" />)}
          {i % 3 === 2 && [22, 38, 60, 82, 54, 30, 46].map((h, j) => <path key={j} d={`M${20 + j * 10} ${50 - h / 2}V${50 + h / 2}`} strokeWidth="5" strokeLinecap="round" />)}
        </svg>
      ))}
    </div>
  );
}
