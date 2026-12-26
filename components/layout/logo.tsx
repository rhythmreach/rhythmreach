import { MARK, PLAY, WORDMARK } from "./logo-paths";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 815 801" className={className} fill="currentColor" aria-hidden="true">
      <path d={MARK} />
      <path d={PLAY} className="fill-signal" />
    </svg>
  );
}

/** Horizontal lockup. The mark and lettering take the current text colour. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 3602 801" className={className} fill="currentColor" role="img" aria-label="RhythmReach">
      <path d={MARK} />
      <path d={PLAY} className="fill-signal" />
      <path transform="translate(960 268) scale(2.55)" d={WORDMARK} />
    </svg>
  );
}
