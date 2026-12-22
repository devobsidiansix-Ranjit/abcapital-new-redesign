/**
 * Infinity ribbon geometry, shared by the three.js scene and the SVG fallbacks so
 * the still image and the live ribbon draw the same shape.
 * Lemniscate of Bernoulli, with a small z lift so the two lobes pass over each other.
 */
export function lemniscate(t: number, a = 1) {
  const s = Math.sin(t);
  const c = Math.cos(t);
  const d = 1 + s * s;
  return { x: (a * c) / d, y: (a * s * c) / d, z: 0.32 * a * s };
}

/** SVG path of the infinity mark, fitted to a width x height box (deterministic, safe for SSR). */
export function infinityPath(width: number, height: number, samples = 160, offset = 0) {
  const pts: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const t = (i / samples) * Math.PI * 2 + offset;
    const p = lemniscate(t);
    const x = width / 2 + p.x * (width / 2) * 0.94;
    const y = height / 2 + p.y * (height / 2) * 1.75;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ") + " Z";
}
