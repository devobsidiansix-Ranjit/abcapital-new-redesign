import * as THREE from "three";

/**
 * Liquid photo for the hero. The skyline is drawn on a full-screen plane and its
 * pixels flow slowly like water; the mouse leaves a soft ripple with a hint of
 * colour split; scrolling adds a wave and a gentle zoom. Object-cover framing is
 * done in the shader so it matches the <img> underneath (the fallback).
 */
export type Liquid = { setScroll(p: number): void; dispose(): void };

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uRes;
  uniform vec2 uImg;
  uniform vec2 uFocus;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVel;
  uniform float uScroll;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }
  float fbm(vec2 p) { float v = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; } return v; }

  vec2 cover(vec2 uv) {
    float s = max(uRes.x / uImg.x, uRes.y / uImg.y);
    vec2 size = uImg * s;
    vec2 off = (size - uRes) * vec2(uFocus.x, 1.0 - uFocus.y);
    return (uv * uRes + off) / size;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / uRes.y;

    // scroll: zoom towards the upper middle and add a slow wave
    uv = (uv - vec2(0.5, 0.65)) * (1.0 - 0.07 * uScroll) + vec2(0.5, 0.65);
    uv.x += sin(uv.y * 9.0 + uTime * 1.2) * 0.006 * uScroll;

    // liquid flow: a domain-warped noise field drifts the pixels
    vec2 q = vec2(fbm(uv * 2.2 + uTime * 0.05), fbm(uv * 2.2 - uTime * 0.04 + 7.3));
    vec2 flow = vec2(fbm(uv * 3.0 + q * 1.6 + uTime * 0.06), fbm(uv * 3.0 + q * 1.6 - uTime * 0.05 + 3.1)) - 0.5;
    uv += flow * 0.014;

    // mouse ripple
    vec2 d = (vUv - uMouse) * vec2(aspect, 1.0);
    float dist = length(d);
    float ring = exp(-dist * dist * 22.0) * uVel;
    float wave = sin(dist * 38.0 - uTime * 6.0) * ring;
    uv += normalize(d + 1e-5) * wave * 0.012 + d * ring * -0.05;

    vec2 t = clamp(cover(uv), vec2(0.001), vec2(0.999));
    float k = 0.0025 * ring + 0.0006 * uScroll;
    vec3 col = vec3(texture2D(uTex, t + vec2(k, 0.0)).r, texture2D(uTex, t).g, texture2D(uTex, t - vec2(k, 0.0)).b);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export async function mountLiquid(
  host: HTMLElement,
  src: string,
  { reduced, focus, onReady }: { reduced: boolean; focus: [number, number]; onReady: () => void },
): Promise<Liquid> {
  const tex = await new THREE.TextureLoader().loadAsync(src);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;

  const renderer = new THREE.WebGLRenderer({ alpha: false, antialias: false, powerPreference: "high-performance" });
  const pr = Math.min(window.devicePixelRatio, 1.5);
  renderer.setPixelRatio(pr);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement;
  Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%" });
  host.appendChild(canvas);

  const uniforms = {
    uTex: { value: tex },
    uRes: { value: new THREE.Vector2(1, 1) },
    uImg: { value: new THREE.Vector2(tex.image.width, tex.image.height) },
    uFocus: { value: new THREE.Vector2(...focus) },
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uVel: { value: 0 },
    uScroll: { value: 0 },
  };
  const geo = new THREE.PlaneGeometry(2, 2);
  const mat = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms });
  const scene = new THREE.Scene();
  scene.add(new THREE.Mesh(geo, mat));
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const fit = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    uniforms.uRes.value.set(w, h);
  };
  const ro = new ResizeObserver(fit);
  ro.observe(host);
  fit();

  const m = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, v: 0 };
  const onMove = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = 1 - (e.clientY - r.top) / r.height;
    m.v = Math.min(1, m.v + Math.hypot(nx - m.tx, ny - m.ty) * 6);
    m.tx = nx;
    m.ty = ny;
  };
  if (!reduced) window.addEventListener("pointermove", onMove, { passive: true });

  let target = 0;
  let scroll = 0;
  let raf = 0;
  let visible = true;
  let first = true;
  const t0 = performance.now();
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf && !reduced) raf = requestAnimationFrame(loop);
  });
  io.observe(host);

  function loop(now: number) {
    raf = 0;
    uniforms.uTime.value = reduced ? 0 : (now - t0) / 1000;
    m.x += (m.tx - m.x) * 0.08;
    m.y += (m.ty - m.y) * 0.08;
    m.v *= 0.95;
    uniforms.uMouse.value.set(m.x, m.y);
    uniforms.uVel.value = m.v;
    scroll += (target - scroll) * 0.1;
    uniforms.uScroll.value = scroll;
    renderer.render(scene, camera);
    if (first) {
      first = false;
      onReady();
    }
    if (visible && !reduced) raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);

  return {
    setScroll(p) {
      target = p;
      if (reduced && !raf) raf = requestAnimationFrame(loop);
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      geo.dispose();
      mat.dispose();
      tex.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
