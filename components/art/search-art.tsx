import { Search } from "lucide-react";
import { bars } from "@/lib/wave";

export function SearchArt() {
  return (
    <div className="rounded-control bg-canvas p-4" aria-hidden>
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
