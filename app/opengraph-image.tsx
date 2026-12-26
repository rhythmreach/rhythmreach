import { ImageResponse } from "next/og";
import { MARK, PLAY } from "@/components/layout/logo-paths";
import { site } from "@/content/site";

export const alt = "RhythmReach, music distribution and digital music management";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", gap: 72, padding: 90, background: "linear-gradient(120deg,#ffffff 40%,#e4e0ff)", color: "#171923" }}>
        <svg width="300" height="295" viewBox="0 0 815 801">
          <path d={MARK} fill="#000" />
          <path d={PLAY} fill="#E81732" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 84, letterSpacing: -3 }}>{site.name}</div>
          <div style={{ fontSize: 38, color: "#686D7B", marginTop: 16, lineHeight: 1.35 }}>Music distribution and digital music management</div>
        </div>
      </div>
    ),
    size,
  );
}
