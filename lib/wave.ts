/** Lines that begin as one tight rhythm on the left and spread out to the right. */
export function reachLines(count: number, width: number, height: number, opts = { waves: 9, spread: 1, amp: 0.17 }) {
  const mid = (count - 1) / 2;
  return Array.from({ length: count }, (_, i) => {
    const rank = (i - mid) / mid;
    let d = "";
    for (let step = 0; step <= 120; step++) {
      const t = step / 120;
      const pulse = Math.sin(Math.min(1, t / 0.75) * Math.PI) ** 2;
      const wave = Math.sin(t * Math.PI * opts.waves + rank * 0.9) * pulse * height * opts.amp * (0.35 + 0.65 * Math.abs(rank));
      const fan = rank * height * 0.5 * opts.spread * t ** 2.2;
      d += `${step ? "L" : "M"}${(t * width).toFixed(1)} ${(height / 2 + wave + fan).toFixed(1)}`;
    }
    return d;
  });
}

/** Repeatable bar heights between 0 and 1, so server and browser draw the same waveform. */
export function bars(count: number, seed = 1) {
  return Array.from({ length: count }, (_, i) => {
    const n = Math.sin((i + 1) * 12.9898 * seed) * 43758.5453;
    const noise = n - Math.floor(n);
    return Number((0.18 + 0.82 * noise * (0.45 + 0.55 * Math.abs(Math.sin(i * 0.21 + seed)))).toFixed(3));
  });
}
