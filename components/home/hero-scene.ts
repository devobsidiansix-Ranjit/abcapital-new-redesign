import * as THREE from "three";
import { WORLD_MASK, WORLD_W, WORLD_H } from "./world-mask";

/**
 * Hero particle scene. One cloud of points with three shapes it can take:
 *   0. a dot-matrix Earth, copper arcs flowing into Dubai   (clients from 50+ nationalities)
 *   1. a city of towers, the copper one in the middle   (Dubai)
 *   2. stacks of coins, one copper stack apart from the silver ones   (596 services priced in AED:
 *      the authority fee and our fee on separate lines)
 * Scroll progress (0..1) morphs between them, and particles spread apart while the
 * page is scrolling. A moving mouse leaves a soft wake that parts the particles along
 * its path; they drift back once it fades.
 */
export type HeroScene = { setProgress(p: number): void; dispose(): void };

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

function mulberry(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const D2R = Math.PI / 180;
/** Unit vector for a latitude/longitude; longitude 0 faces +z (the camera). */
const ll = (lat: number, lon: number): [number, number, number] => [
  Math.cos(lat * D2R) * Math.sin(lon * D2R),
  Math.sin(lat * D2R),
  Math.cos(lat * D2R) * Math.cos(lon * D2R),
];

const DUBAI: [number, number] = [25.2, 55.3];
/** Arc origins: an illustration of a client base spread across regions, not a list of markets. */
const ORIGINS: [number, number][] = [
  [51.5, -0.1], [52.5, 13.4], [55.7, 37.6], [40.7, -74.0], [43.7, -79.4], [-23.5, -46.6],
  [6.5, 3.4], [30.0, 31.2], [-26.2, 28.0], [19.1, 72.9], [24.9, 67.0], [39.9, 116.4],
  [1.35, 103.8], [-33.9, 151.2], [41.0, 29.0], [35.7, 139.7],
];

const vertex = /* glsl */ `
  attribute vec3 aSky;
  attribute vec3 aCoin;
  attribute vec3 aG;      // globe look: x alpha, y size, z kind (>=0 arc position, -1 dot, -2 ripple)
  attribute float aPhase;
  attribute float aRand;
  attribute float aCopper;
  attribute float aSize;
  uniform float uTime;
  uniform float uIntro;
  uniform float uA;
  uniform float uB;
  uniform float uSize;
  uniform float uPR;
  uniform float uSpread;
  uniform sampler2D uWake;
  uniform float uWakeOn;
  uniform mat3 uRot;
  uniform vec3 uDub;
  varying float vCopper;
  varying float vAlpha;

  mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
  float ease(float t) { return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0; }

  void main() {
    // ---- globe ----
    vec3 g = position;
    float gA = aG.x;
    float gS = aG.y;
    if (aG.z < -1.5) {
      // ripple rings spreading out from Dubai
      float k = fract(uTime * 0.42 + aPhase);
      g = uDub + (g - uDub) * (0.05 + 1.5 * k);
      gA *= (1.0 - k) * (1.0 - k);
    } else if (aG.z >= 0.0) {
      // a bright head travels along each arc towards Dubai
      float head = fract(uTime * 0.16 + aPhase) * 1.6 - 0.3;
      float pul = exp(-pow((aG.z - head) * 7.0, 2.0));
      gA *= 0.32 + 1.5 * pul;
      gS *= 1.0 + 0.9 * pul;
    }
    g = uRot * g;
    float ei = ease(clamp(uIntro * 1.6 - aRand * 0.6, 0.0, 1.0));
    g.xz = rot((1.0 - ei) * 2.4) * g.xz;
    g *= mix(0.12, 1.0, ei);
    // light the near side, let the far side fall back
    vec4 gv = modelViewMatrix * vec4(g, 1.0);
    float facing = dot(normalize(normalMatrix * g), normalize(-gv.xyz));
    gA *= mix(0.07, 1.0, smoothstep(-0.2, 0.45, facing)) * ei;

    // ---- other shapes ----
    vec3 s = aSky;
    s.xz = rot(sin(uTime * 0.18) * 0.3 - 0.55) * s.xz;
    // coin stacks turn slowly and tip towards the camera so the coin faces show
    vec3 t = aCoin;
    t.xz = rot(sin(uTime * 0.16) * 0.3 + 0.35) * t.xz;
    t.yz = rot(-0.42) * t.yz;

    float ea = ease(clamp(uA * 1.45 - aRand * 0.45, 0.0, 1.0));
    float eb = ease(clamp(uB * 1.45 - aRand * 0.45, 0.0, 1.0));
    vec3 p = mix(mix(g, s, ea), t, eb);

    // Particles scatter mid-flight, then settle.
    float fly = ea * (1.0 - ea) + eb * (1.0 - eb);
    p += vec3(sin(aRand * 41.0 + uTime * 0.9), cos(aRand * 29.0 + uTime * 1.1), sin(aRand * 17.0 + uTime * 0.7)) * fly * 1.1;
    p += vec3(sin(uTime * 0.7 + aRand * 20.0), cos(uTime * 0.6 + aRand * 13.0), 0.0) * 0.012 * ea;

    // Scroll: while the page moves, the whole shape loosens; every particle drifts
    // outwards in its own direction, then they gather again when scrolling stops.
    vec3 dir = normalize(vec3(sin(aRand * 91.7 + uTime * 0.5), cos(aRand * 57.3 + uTime * 0.4), sin(aRand * 33.1 + uTime * 0.3)) + 1e-4);
    p += (normalize(p + 1e-4) * 0.55 + dir * 0.75) * uSpread * (0.15 + 0.6 * aRand * aRand);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);

    // Mouse wake: the trail the pointer leaves behind (see wakeFragment). Every particle on
    // it moves by its own amount: some are smeared along the stroke, all drift apart in
    // their own direction and float there, so they thin out evenly instead of bunching
    // into an edge. As the trail fades they glide back to their places.
    float wk = 0.0;
    if (uWakeOn > 0.5) {
      vec4 cp = projectionMatrix * mv;
      vec4 w = texture2D(uWake, cp.xy / cp.w * 0.5 + 0.5);
      wk = w.z * (2.0 - w.z);
      float r1 = fract(aRand * 13.71 + 0.13);
      float r2 = fract(aRand * 7.31 + 0.37);
      vec3 wd = normalize(vec3(sin(aRand * 71.3 + uTime * 0.9), cos(aRand * 43.7 + uTime * 0.7), sin(aRand * 19.9 + uTime * 0.5)) + 1e-4);
      // liquid-soft moves: ~12px for most particles, ~25px at most
      vec3 drift = wd * wk * (0.025 + 0.09 * r2 * r2);
      mv.xy += w.xy * (0.025 + 0.07 * r1 * r1) + drift.xy;
      mv.z += drift.z * 0.6;
    }

    gl_Position = projectionMatrix * mv;
    float size = mix(gS, aSize, ea);
    gl_PointSize = uSize * size * uPR / -mv.z;
    vCopper = aCopper;
    vAlpha = mix(gA, 0.45 + 0.55 * aRand, ea) * (1.0 + 0.2 * wk);
  }
`;

/**
 * Mouse wake field, simulated in a small offscreen texture every frame.
 * rg: flow direction (screen space, length <= 1), b: how disturbed the spot is.
 * Each frame the field drifts along its own flow, blurs into its neighbours and fades,
 * and the pointer paints a soft stroke along the segment it moved since the last frame.
 */
const wakeVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;
const wakeFragment = /* glsl */ `
  uniform sampler2D uPrev;
  uniform vec2 uTexel;
  uniform float uAspect;
  uniform float uAdvect;
  uniform float uDecay;
  uniform float uDecayFlow;
  uniform vec2 uFrom;
  uniform vec2 uTo;
  uniform vec2 uDir;
  uniform float uForce;
  uniform float uRadius;
  varying vec2 vUv;
  void main() {
    vec2 f = texture2D(uPrev, vUv).xy;
    vec2 q = vUv - vec2(f.x / uAspect, f.y) * uAdvect;
    vec4 c = texture2D(uPrev, q) * 0.76
      + (texture2D(uPrev, q + vec2(uTexel.x, 0.0)) + texture2D(uPrev, q - vec2(uTexel.x, 0.0))
       + texture2D(uPrev, q + vec2(0.0, uTexel.y)) + texture2D(uPrev, q - vec2(0.0, uTexel.y))) * 0.06;
    c.z *= uDecay;
    c.xy *= uDecayFlow;

    vec2 p = vec2(vUv.x * uAspect, vUv.y);
    vec2 a = vec2(uFrom.x * uAspect, uFrom.y);
    vec2 b = vec2(uTo.x * uAspect, uTo.y);
    vec2 pa = p - a;
    vec2 ba = b - a;
    float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-8), 0.0, 1.0);
    float d = length(pa - ba * h);
    float s = exp(-d * d / (uRadius * uRadius)) * uForce;
    c.xy += uDir * s * 0.6;
    c.z += s * 0.6;

    float l = length(c.xy);
    if (l > 1.0) c.xy /= l;
    c.z = clamp(c.z, 0.0, 1.0);
    gl_FragColor = vec4(c.xyz, 1.0);
  }
`;

const fragment = /* glsl */ `
  varying float vCopper;
  varying float vAlpha;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.1, d);
    vec3 silver = vec3(0.83, 0.85, 0.86);
    vec3 copper = vec3(0.898, 0.541, 0.341);
    gl_FragColor = vec4(mix(silver, copper, vCopper), a * vAlpha * mix(0.6, 1.0, vCopper));
  }
`;

/** Soft rim of light around the globe: a camera-facing quad, brightest at the silhouette. */
const haloVertex = /* glsl */ `
  varying vec2 vP;
  void main() {
    vP = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;
const haloFragment = /* glsl */ `
  uniform float uR;
  uniform float uFade;
  varying vec2 vP;
  void main() {
    float r = length(vP) / uR;
    float outer = r > 1.0 ? exp(-(r - 1.0) * 9.0) : 0.0;
    float inner = r <= 1.0 ? pow(r, 10.0) * 0.55 + 0.035 : 0.0;
    float a = (outer * 0.5 + inner) * uFade;
    vec3 col = mix(vec3(0.83, 0.85, 0.86), vec3(0.898, 0.541, 0.341), 0.35);
    gl_FragColor = vec4(col * a, a);
  }
`;

export async function mountHero(
  host: HTMLElement,
  { mobile, reduced, onReady }: { mobile: boolean; reduced: boolean; onReady: () => void },
): Promise<HeroScene> {
  const N = mobile ? 9000 : 22000;
  const C = Math.round(N * 0.08); // copper particles: indices 0..C-1
  const S = N - C;
  const rand = mulberry(1543);

  const globe = new Float32Array(N * 3);
  const sky = new Float32Array(N * 3);
  const coins = new Float32Array(N * 3);
  const gLook = new Float32Array(N * 3);
  const phase = new Float32Array(N);
  const rnd = new Float32Array(N);
  const copper = new Float32Array(N);
  const size = new Float32Array(N);
  const put = (arr: Float32Array, i: number, x: number, y: number, z: number) => {
    arr[i * 3] = x;
    arr[i * 3 + 1] = y;
    arr[i * 3 + 2] = z;
  };

  for (let i = 0; i < N; i++) {
    rnd[i] = rand();
    copper[i] = i < C ? 1 : 0;
    size[i] = i < C ? 1.3 + rand() * 0.6 : 0.6 + rand() * 0.8;
  }

  /* ---- 0. Globe: land as an even dot lattice, faint ocean, copper arcs into Dubai ---- */
  const R = 1.4;
  const bits = Uint8Array.from(atob(WORLD_MASK), (c) => c.charCodeAt(0));
  const isLand = (lat: number, lon: number) => {
    const row = Math.min(WORLD_H - 1, Math.max(0, Math.floor(90 - lat)));
    const col = (((Math.floor(lon + 180) % WORLD_W) + WORLD_W) % WORLD_W) | 0;
    const k = row * WORLD_W + col;
    return (bits[k >> 3] & (1 << (k & 7))) !== 0;
  };
  // Lattice rows of latitude; pick the spacing that fills the land budget.
  const lattice = (step: number, out?: number[]) => {
    let n = 0;
    for (let row = 0, lat = -58 + step / 2; lat < 84; row++, lat += step) {
      const ring = Math.max(1, Math.round((360 * Math.cos(lat * D2R)) / step));
      const off = row % 2 ? 0.5 : 0;
      for (let i = 0; i < ring; i++) {
        const lon = -180 + ((i + off) * 360) / ring;
        if (isLand(lat, lon)) {
          n++;
          out?.push(lat, lon);
        }
      }
    }
    return n;
  };
  const landBudget = Math.round(S * 0.78);
  let lo = 0.3;
  let hi = 6;
  for (let it = 0; it < 18; it++) {
    const mid = (lo + hi) / 2;
    if (lattice(mid) > landBudget) lo = mid;
    else hi = mid;
  }
  const land: number[] = [];
  lattice(hi, land);
  const landCount = land.length / 2;
  for (let k = 0; k < landCount; k++) {
    const [x, y, z] = ll(land[k * 2], land[k * 2 + 1]);
    put(globe, C + k, x * R, y * R, z * R);
    put(gLook, C + k, 0.95, 0.78, -1);
  }
  // Ocean: a sparse Fibonacci sphere, only the points that fall on water.
  const oceanCount = S - landCount;
  const golden = Math.PI * (3 - Math.sqrt(5));
  const sea: number[] = [];
  for (let M = Math.ceil(oceanCount * 1.5); sea.length / 3 < oceanCount; M = Math.ceil(M * 1.3)) {
    sea.length = 0;
    for (let k = 0; k < M; k++) {
      const y = 1 - (2 * (k + 0.5)) / M;
      const r = Math.sqrt(1 - y * y);
      const phi = k * golden;
      const x = Math.cos(phi) * r;
      const z = Math.sin(phi) * r;
      const lat = Math.asin(y) / D2R;
      const lon = Math.atan2(x, z) / D2R;
      if (!isLand(lat, lon)) sea.push(x, y, z);
    }
  }
  const seaN = sea.length / 3;
  for (let k = 0; k < oceanCount; k++) {
    const q = Math.floor((k * seaN) / oceanCount) * 3;
    put(globe, C + landCount + k, sea[q] * R, sea[q + 1] * R, sea[q + 2] * R);
    put(gLook, C + landCount + k, 0.2, 0.55, -1);
  }

  // Dubai: a bright point and two ripple rings.
  const dub = ll(DUBAI[0], DUBAI[1]);
  const dubR: [number, number, number] = [dub[0] * R * 1.004, dub[1] * R * 1.004, dub[2] * R * 1.004];
  const e1 = new THREE.Vector3(0, 1, 0).cross(new THREE.Vector3(...dub)).normalize();
  const e2 = new THREE.Vector3(...dub).cross(e1).normalize();
  const marker = mobile ? 70 : 150;
  for (let i = 0; i < marker; i++) {
    if (i < marker * 0.25) {
      const a = rand() * Math.PI * 2;
      const rr = Math.sqrt(rand()) * 0.022;
      put(globe, i, dubR[0] + (e1.x * Math.cos(a) + e2.x * Math.sin(a)) * rr, dubR[1] + (e1.y * Math.cos(a) + e2.y * Math.sin(a)) * rr, dubR[2] + (e1.z * Math.cos(a) + e2.z * Math.sin(a)) * rr);
      put(gLook, i, 1, 1.5, -1);
    } else {
      const a = rand() * Math.PI * 2;
      const rr = 0.16;
      put(globe, i, dubR[0] + (e1.x * Math.cos(a) + e2.x * Math.sin(a)) * rr, dubR[1] + (e1.y * Math.cos(a) + e2.y * Math.sin(a)) * rr, dubR[2] + (e1.z * Math.cos(a) + e2.z * Math.sin(a)) * rr);
      put(gLook, i, 1, 0.9, -2);
      phase[i] = i % 2 ? 0 : 0.5;
    }
  }
  // Great-circle arcs lifted off the surface, particles shared out by arc length.
  const B = new THREE.Vector3(...dub);
  const arcs = ORIGINS.map(([la, lo]) => {
    const A = new THREE.Vector3(...ll(la, lo));
    return { A, w: A.angleTo(B), ph: rand() };
  });
  const arcTotal = arcs.reduce((s, a) => s + a.w, 0);
  const v = new THREE.Vector3();
  for (let i = marker; i < C; i++) {
    let r = rand() * arcTotal;
    let arc = arcs[arcs.length - 1];
    for (const a of arcs) if ((r -= a.w) <= 0) { arc = a; break; }
    const t = rand();
    const w = arc.w;
    const sw = Math.sin(w);
    v.copy(arc.A).multiplyScalar(Math.sin((1 - t) * w) / sw).addScaledVector(B, Math.sin(t * w) / sw);
    const lift = 1 + (0.05 + 0.2 * (w / Math.PI)) * Math.sin(Math.PI * t);
    v.multiplyScalar(R * lift);
    v.x += (rand() - 0.5) * 0.006;
    v.y += (rand() - 0.5) * 0.006;
    v.z += (rand() - 0.5) * 0.006;
    put(globe, i, v.x, v.y, v.z);
    put(gLook, i, 0.9, 0.75, t);
    phase[i] = arc.ph;
  }

  /* ---- 1. City: block towers on a jittered grid, copper tower in the middle ---- */
  const base = -1.25;
  type Bl = { x: number; z: number; w: number; d: number; h: number };
  const blds: Bl[] = [];
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 5; j++) {
      const x = (i - 3.5) * 0.42 + (rand() - 0.5) * 0.08;
      const z = (j - 2) * 0.46 + (rand() - 0.5) * 0.08;
      if (Math.abs(x) < 0.32 && Math.abs(z) < 0.32) continue;
      const dist = Math.hypot(x, z * 1.2);
      const h = 0.22 + rand() * 0.45 + Math.max(0, 1.35 - dist) * 0.95 * rand();
      blds.push({ x, z, w: 0.17 + rand() * 0.13, d: 0.17 + rand() * 0.13, h });
    }
  }
  const weights = blds.map((b) => b.h * (b.w + b.d));
  const total = weights.reduce((a, b) => a + b, 0);
  const pick = () => {
    let r = rand() * total;
    for (let i = 0; i < blds.length; i++) if ((r -= weights[i]) <= 0) return blds[i];
    return blds[blds.length - 1];
  };
  const side = () => (rand() < 0.5 ? -1 : 1);
  for (let k = 0; k < S; k++) {
    const i = C + k;
    if (k < S * 0.12) {
      const gx = Math.round(((rand() * 2 - 1) * 2.1) / 0.12) * 0.12;
      const gz = Math.round(((rand() * 2 - 1) * 1.45) / 0.12) * 0.12;
      put(sky, i, gx, base, gz);
      continue;
    }
    const b = pick();
    const hw = b.w / 2;
    const hd = b.d / 2;
    const r = rand();
    if (r < 0.42) put(sky, i, b.x + side() * hw, base + rand() * b.h, b.z + side() * hd);
    else if (r < 0.58) {
      const t = rand() * 2 - 1;
      if (rand() < 0.5) put(sky, i, b.x + t * hw, base + b.h, b.z + side() * hd);
      else put(sky, i, b.x + side() * hw, base + b.h, b.z + t * hd);
    } else {
      const y = base + Math.min(Math.floor((rand() * b.h) / 0.075) * 0.075 + 0.04, b.h);
      if (rand() < 0.5) put(sky, i, b.x + (rand() * 2 - 1) * hw, y, b.z + side() * hd);
      else put(sky, i, b.x + side() * hw, y, b.z + (rand() * 2 - 1) * hd);
    }
  }
  const H = 2.55;
  for (let i = 0; i < C; i++) {
    if (rand() < 0.06) {
      put(sky, i, (rand() - 0.5) * 0.02, base + H + rand() * 0.5, (rand() - 0.5) * 0.02);
      continue;
    }
    const y = Math.pow(rand(), 0.85) * H;
    const hw = 0.18 * (1 - 0.78 * (y / H));
    if (rand() < 0.55) put(sky, i, side() * hw, base + y, side() * hw);
    else {
      const yy = Math.floor(y / 0.07) * 0.07;
      const hw2 = 0.18 * (1 - 0.78 * (yy / H));
      if (rand() < 0.5) put(sky, i, (rand() * 2 - 1) * hw2, base + yy, side() * hw2);
      else put(sky, i, side() * hw2, base + yy, (rand() * 2 - 1) * hw2);
    }
  }

  /* ---- 2. Coin stacks: silver stacks and one copper stack apart from them, a few coins
          dropping in. The shader turns the model slowly and tips it towards the camera. ---- */
  const CR = 0.3; // coin radius
  const CT = 0.05; // coin thickness
  const PITCH = CT + 0.012; // one coin and the gap above it
  const FLOOR = -0.8;
  const REEDS = mobile ? 40 : 64; // ridges around a coin's edge
  type Coin = { x: number; y: number; z: number; ax: number; az: number; face: boolean; w: number };
  const stackOf = (x: number, z: number, n: number): Coin[] =>
    Array.from({ length: n }, (_, k) => ({
      x: x + (rand() - 0.5) * 0.025,
      y: FLOOR + CT / 2 + k * PITCH,
      z: z + (rand() - 0.5) * 0.025,
      ax: 0,
      az: 0,
      face: k === n - 1, // only the top coin shows its face
      w: k === n - 1 ? 1.7 : 1,
    }));
  const silverCoins: Coin[] = [
    ...stackOf(-1.3, 0.25, 7),
    ...stackOf(-0.6, -0.3, 13),
    ...stackOf(0.05, -0.05, 19),
    ...stackOf(1.45, -0.15, 6),
    ...stackOf(-0.25, 0.65, 3),
    { x: 0.18, y: FLOOR + 19 * PITCH + 0.42, z: -0.05, ax: -0.35, az: 0.6, face: true, w: 2 },
    { x: -0.52, y: FLOOR + 13 * PITCH + 0.55, z: -0.3, ax: 0.8, az: -0.3, face: true, w: 2 },
  ];
  const copperCoins: Coin[] = [
    ...stackOf(0.75, 0.4, 10),
    { x: 0.82, y: FLOOR + 10 * PITCH + 0.5, z: 0.4, ax: 0.5, az: 0.25, face: true, w: 2 },
  ];
  const picker = (list: Coin[]) => {
    const sum = list.reduce((a, c) => a + c.w, 0);
    return () => {
      let r = rand() * sum;
      for (const c of list) if ((r -= c.w) <= 0) return c;
      return list[list.length - 1];
    };
  };
  const tmp = new THREE.Vector3();
  const tilt = new THREE.Euler();
  const coinPoint = (i: number, c: Coin) => {
    const r = rand();
    if (!c.face || r < 0.6) {
      // reeded edge: dotted vertical ridges around the rim
      const a = ((Math.floor(rand() * REEDS) + 0.5) / REEDS) * Math.PI * 2;
      tmp.set(Math.cos(a) * CR, (rand() - 0.5) * CT, Math.sin(a) * CR);
    } else {
      // face: raised outer rim, an inner ring, a light scatter in between
      const a = rand() * Math.PI * 2;
      const rr = r < 0.8 ? CR * (0.86 + rand() * 0.05) : r < 0.9 ? CR * (0.56 + rand() * 0.03) : CR * Math.sqrt(rand()) * 0.8;
      tmp.set(Math.cos(a) * rr, CT / 2, Math.sin(a) * rr);
    }
    if (c.ax || c.az) tmp.applyEuler(tilt.set(c.ax, 0, c.az));
    put(coins, i, c.x + tmp.x, c.y + tmp.y, c.z + tmp.z);
  };
  const pickSilver = picker(silverCoins);
  const pickCopper = picker(copperCoins);
  for (let k = 0; k < S; k++) {
    if (k < S * 0.09) {
      // dotted floor, thinning out towards its edges
      let gx = 0;
      let gz = 0;
      do {
        gx = Math.round(((rand() * 2 - 1) * 2.0) / 0.12) * 0.12;
        gz = Math.round(((rand() * 2 - 1) * 1.3) / 0.12) * 0.12;
      } while ((gx / 2.0) ** 2 + (gz / 1.3) ** 2 > rand() * 0.6 + 0.4);
      put(coins, C + k, gx, FLOOR, gz);
      continue;
    }
    coinPoint(C + k, pickSilver());
  }
  for (let i = 0; i < C; i++) coinPoint(i, pickCopper());

  /* ---- Three.js ---- */
  const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
  const pr = Math.min(window.devicePixelRatio, mobile ? 1.75 : 2);
  renderer.setPixelRatio(pr);
  const canvas = renderer.domElement;
  Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%" });
  host.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(globe, 3));
  geo.setAttribute("aSky", new THREE.BufferAttribute(sky, 3));
  geo.setAttribute("aCoin", new THREE.BufferAttribute(coins, 3));
  geo.setAttribute("aG", new THREE.BufferAttribute(gLook, 3));
  geo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
  geo.setAttribute("aRand", new THREE.BufferAttribute(rnd, 1));
  geo.setAttribute("aCopper", new THREE.BufferAttribute(copper, 1));
  geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 10);

  const uniforms = {
    uTime: { value: 0 },
    uIntro: { value: reduced ? 1 : 0 },
    uA: { value: 0 },
    uB: { value: 0 },
    uSize: { value: 30 },
    uPR: { value: pr },
    uSpread: { value: 0 },
    uWake: { value: null as THREE.Texture | null },
    uWakeOn: { value: 0 },
    uRot: { value: new THREE.Matrix3() },
    uDub: { value: new THREE.Vector3(...dubR) },
  };
  const mat = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  const group = new THREE.Group();

  const haloUniforms = { uR: { value: R * 1.02 }, uFade: { value: 0 } };
  const haloGeo = new THREE.PlaneGeometry(R * 4, R * 4);
  const haloMat = new THREE.ShaderMaterial({
    vertexShader: haloVertex,
    fragmentShader: haloFragment,
    uniforms: haloUniforms,
    transparent: true,
    depthWrite: false,
    depthTest: false,
    blending: THREE.AdditiveBlending,
  });
  const halo = new THREE.Mesh(haloGeo, haloMat);
  halo.renderOrder = -1;
  group.add(halo);
  group.add(points);
  scene.add(group);

  /* ---- Mouse wake: only with a real mouse, motion allowed, and float render targets ---- */
  const ext = renderer.extensions;
  const wakeOn =
    !reduced &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    (ext.has("EXT_color_buffer_float") || ext.has("EXT_color_buffer_half_float"));
  const WAKE_W = 320;
  const rtOpts = {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: false,
    stencilBuffer: false,
  };
  let wakeA: THREE.WebGLRenderTarget | null = null;
  let wakeB: THREE.WebGLRenderTarget | null = null;
  const wakeScene = new THREE.Scene();
  const wakeCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const wakeUniforms = {
    uPrev: { value: null as THREE.Texture | null },
    uTexel: { value: new THREE.Vector2(1, 1) },
    uAspect: { value: 1 },
    uAdvect: { value: 0 },
    uDecay: { value: 1 },
    uDecayFlow: { value: 1 },
    uFrom: { value: new THREE.Vector2() },
    uTo: { value: new THREE.Vector2() },
    uDir: { value: new THREE.Vector2() },
    uForce: { value: 0 },
    uRadius: { value: 0.022 }, // a little more than the cursor (fraction of the screen height)
  };
  const wakeGeo = new THREE.PlaneGeometry(2, 2);
  const wakeMat = new THREE.ShaderMaterial({
    vertexShader: wakeVertex,
    fragmentShader: wakeFragment,
    uniforms: wakeUniforms,
    depthTest: false,
    depthWrite: false,
  });
  wakeScene.add(new THREE.Mesh(wakeGeo, wakeMat));
  if (wakeOn) {
    wakeA = new THREE.WebGLRenderTarget(WAKE_W, 160, rtOpts);
    wakeB = new THREE.WebGLRenderTarget(WAKE_W, 160, rtOpts);
    uniforms.uWakeOn.value = 1;
  }
  // last painted pointer position, in 0..1 texture space (null: nothing to join to)
  let stroke: { u: number; v: number } | null = null;

  const TAN = Math.tan((17.5 * Math.PI) / 180);
  const cam = { x: 0, y: 0, z: 6.4 };
  const fit = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    if (wakeA && wakeB) {
      // same shape as the canvas, so a texel is square on screen
      const wh = Math.max(32, Math.round(WAKE_W / camera.aspect));
      wakeA.setSize(WAKE_W, wh);
      wakeB.setSize(WAKE_W, wh);
      wakeUniforms.uTexel.value.set(1 / WAKE_W, 1 / wh);
      wakeUniforms.uAspect.value = camera.aspect;
    }
    if (camera.aspect >= 1) {
      cam.z = 6.4;
      group.position.set(2 * cam.z * TAN * camera.aspect * 0.22, -0.05, 0);
      group.scale.setScalar(1);
    } else {
      cam.z = Math.max(6.4, 4.0 / (2 * TAN * camera.aspect));
      group.position.set(0, 2 * cam.z * TAN * 0.28, 0);
      group.scale.setScalar(0.88);
    }
    uniforms.uSize.value = 30 * (cam.z / 6.4) * (mobile ? 0.85 : 1);
  };
  const ro = new ResizeObserver(fit);
  ro.observe(host);
  fit();

  const pointer = { tx: 9, ty: 9, cx: 0, cy: 0 };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = host.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.ty = -(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => {
    pointer.tx = 9;
    pointer.ty = 9;
  };
  window.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave);

  // Globe orientation: Dubai a little left of the near pole, northern hemisphere tipped forward.
  const baseYaw = -DUBAI[1] * D2R - 0.32;
  const basePitch = 0.36;
  const euler = new THREE.Euler(0, 0, 0, "XYZ");
  const m4 = new THREE.Matrix4();

  let target = 0;
  let cur = 0;
  let spread = 0;
  let last = performance.now();
  let visible = true;
  let raf = 0;
  let first = true;
  let start = performance.now();
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  });
  io.observe(host);

  function loop(now: number) {
    raf = 0;
    if (first) start = now;
    const secs = (now - start) / 1000;
    const dt = Math.max(0, (now - last) / 1000);
    last = now;
    cur += (target - cur) * 0.08;
    uniforms.uA.value = smooth(0.08, 0.38, cur);
    uniforms.uB.value = smooth(0.5, 0.78, cur);
    uniforms.uTime.value = reduced ? 0 : secs;
    if (!reduced) uniforms.uIntro.value = Math.min(1, secs / 2.6);
    // Scroll speed sets how far the particles spread; it builds quickly and settles slowly.
    const speed = Math.min(1, Math.abs(target - cur) * 10);
    const k = 1 - Math.pow(1 - (speed > spread ? 0.1 : 0.045), Math.min(dt, 0.1) * 60);
    spread += (speed - spread) * k;
    uniforms.uSpread.value = reduced ? 0 : spread;
    // Mouse wake: paint a stroke along the path the pointer moved since the last frame,
    // stronger the faster it moved; a still pointer paints nothing.
    if (wakeA && wakeB) {
      const step = Math.min(dt, 0.1) * 60;
      const inside = Math.abs(pointer.tx) <= 1 && Math.abs(pointer.ty) <= 1;
      let force = 0;
      if (inside) {
        const u = (pointer.tx + 1) / 2;
        const v = (pointer.ty + 1) / 2;
        if (stroke) {
          const dx = (u - stroke.u) * camera.aspect;
          const dy = v - stroke.v;
          const len = Math.hypot(dx, dy);
          const speed = dt > 0 ? len / dt : 0; // screen heights per second
          if (speed > 0.03) {
            force = Math.min(1, 0.4 + speed / 1.2);
            wakeUniforms.uDir.value.set(dx / len, dy / len).multiplyScalar(force);
          }
          wakeUniforms.uFrom.value.set(stroke.u, stroke.v);
        } else {
          wakeUniforms.uFrom.value.set(u, v);
        }
        wakeUniforms.uTo.value.set(u, v);
        stroke = { u, v };
      } else {
        stroke = null;
      }
      wakeUniforms.uForce.value = force * Math.min(step, 2);
      wakeUniforms.uDecay.value = Math.pow(0.963, step);
      wakeUniforms.uDecayFlow.value = Math.pow(0.94, step);
      wakeUniforms.uAdvect.value = 0.001 * step;
      wakeUniforms.uPrev.value = wakeA.texture;
      renderer.setRenderTarget(wakeB);
      renderer.render(wakeScene, wakeCam);
      renderer.setRenderTarget(null);
      [wakeA, wakeB] = [wakeB, wakeA];
      uniforms.uWake.value = wakeA.texture;
    }

    // The pointer also turns the globe and tilts the camera a little.
    const px = Math.abs(pointer.tx) < 2 ? pointer.tx : 0;
    const py = Math.abs(pointer.ty) < 2 ? pointer.ty : 0;
    pointer.cx += (px - pointer.cx) * 0.04;
    pointer.cy += (py - pointer.cy) * 0.04;

    const sway = reduced ? 0 : Math.sin(secs * 0.11) * 0.42;
    euler.set(basePitch - pointer.cy * 0.12, baseYaw + sway + pointer.cx * 0.35, 0);
    uniforms.uRot.value.setFromMatrix4(m4.makeRotationFromEuler(euler));
    haloUniforms.uFade.value = (1 - uniforms.uA.value) * smooth(0.2, 1, uniforms.uIntro.value);

    const dolly = 1 - 0.08 * Math.sin(Math.PI * uniforms.uA.value) - 0.06 * Math.sin(Math.PI * uniforms.uB.value);
    camera.position.set(cam.x - pointer.cx * 0.22, cam.y - pointer.cy * 0.16, cam.z * dolly);
    halo.quaternion.copy(camera.quaternion);
    renderer.render(scene, camera);
    if (first) {
      first = false;
      start = performance.now(); // the first render compiles the shaders, which can take a while
      onReady();
    }
    if (visible) raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);

  return {
    setProgress(p: number) {
      target = p;
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      geo.dispose();
      mat.dispose();
      haloGeo.dispose();
      haloMat.dispose();
      wakeGeo.dispose();
      wakeMat.dispose();
      wakeA?.dispose();
      wakeB?.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
