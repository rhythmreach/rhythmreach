import { Disc3 } from "lucide-react";
import { cn } from "@/lib/cn";

const SPLITS = [
  [40, 25, 35],
  [55, 20, 25],
  [30, 30, 40],
];

/** Three tracks, each with its ownership divided between writer, composer and publisher. */
export function SplitArt() {
  return (
    <div className="rounded-control bg-canvas p-5" aria-hidden>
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
