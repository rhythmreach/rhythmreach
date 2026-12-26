import { BadgeCheck, Disc3, FileText, type LucideIcon, Megaphone, Music, Play, ScanSearch, Search, Tags, UserRound } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  "youtube-channel-management": Play,
  "youtube-cms-management": Tags,
  "youtube-content-id": ScanSearch,
  "music-marketing": Megaphone,
  "music-seo": Search,
  "music-rights-management": BadgeCheck,
  "royalty-reporting": FileText,
  "record-label-management": Disc3,
  "artist-management": UserRound,
};

export function ServiceIcon({ slug }: { slug: string }) {
  const Icon = icons[slug] ?? Music;
  return (
    <span className="grid size-11 shrink-0 place-items-center rounded-control bg-violet-soft text-violet">
      <Icon size={20} aria-hidden />
    </span>
  );
}
