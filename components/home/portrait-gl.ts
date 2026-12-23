import * as THREE from "three";

/**
 * Founder portrait in WebGL. At rest the photo sits in a soft teal duotone and breathes with a
 * slow liquid drift. Under the pointer a soft pool of full colour opens, its edge flowing like ink;
 * moving fast bends the picture around the cursor and splits the colour a touch. The pool
 * follows with a lag and closes again when the pointer leaves. Object-cover framing is done in the
 * shader so it lines up with the <img> underneath, which stays as the fallback.
 */
export type Portrait = { dispose(): void };

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

const fragment = /* glsl */ `
  uniform sampler2D uTex;
  uniform vec2 uRes;
  uniform vec2 uImg;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uVel;
  uniform float uOpen;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
  }

  vec2 cover(vec2 uv) {
    float s = max(uRes.x / uImg.x, uRes.y / uImg.y);
    vec2 size = uImg * s;
    vec2 off = (size - uRes) * vec2(0.5, 0.15);
    return (uv * uRes + off) / size;
  }

  void main() {
    float aspect = uRes.x / uRes.y;
    vec2 uv = vUv;

    // slow liquid drift
    uv += (vec2(noise(uv * 3.0 + uTime * 0.15), noise(uv * 3.0 - uTime * 0.12 + 4.0)) - 0.5) * 0.006;

    // bend around the cursor while it moves
    vec2 d = (vUv - uMouse) * vec2(aspect, 1.0);
    float dist = length(d);
    float pull = exp(-dist * dist * 14.0) * uVel;
    uv -= d * pull * 0.08;

    vec2 t = clamp(cover(uv), vec2(0.001), vec2(0.999));
    float k = 0.004 * pull;
    vec3 col = vec3(texture2D(uTex, t + vec2(k, 0.0)).r, texture2D(uTex, t).g, texture2D(uTex, t - vec2(k, 0.0)).b);

    // teal duotone at rest
    float l = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 duo = mix(vec3(0.004, 0.18, 0.19), vec3(0.80, 0.95, 0.92), smoothstep(0.02, 0.98, l));

    // a soft pool of colour under the pointer; its edge is shaped by drifting noise so it flows
    // like ink rather than forming a ring, and it fades out without any outline
    vec2 q = vUv * 2.6;
    float n = noise(q + uTime * 0.25) * 0.6 + noise(q * 2.1 - uTime * 0.18) * 0.4;
    float r = uOpen * (0.42 + (n - 0.5) * 0.22);
    float m = 1.0 - smoothstep(r - 0.22, r + 0.04, dist);

    gl_FragColor = vec4(mix(duo, col, m * uOpen), 1.0);
  }
`;

export async function mountPortrait(host: HTMLElement, src: string, { reduced, onReady }: { reduced: boolean; onReady: () => void }): Promise<Portrait> {
  const loader = new THREE.TextureLoader();
  loader.setCrossOrigin("anonymous");
  const tex = await loader.loadAsync(src);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = false;
  tex.minFilter = THREE.LinearFilter;

  const renderer = new THREE.WebGLRenderer({ alpha: false, antialias: false, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const canvas = renderer.domElement;
  Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%" });
  host.appendChild(canvas);

  const uniforms = {
    uTex: { value: tex },
    uRes: { value: new THREE.Vector2(1, 1) },
    uImg: { value: new THREE.Vector2(tex.image.width, tex.image.height) },
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.6) },
    uVel: { value: 0 },
    uOpen: { value: 0 },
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

  // Touch has no hover: open the colour slowly on its own, centred on the face
  const touch = !matchMedia("(hover: hover) and (pointer: fine)").matches;
  const m = { x: 0.5, y: 0.6, tx: 0.5, ty: 0.6, v: 0, open: 0, to: touch ? 1 : 0 };
  const move = (e: PointerEvent) => {
    const r = host.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width;
    const ny = 1 - (e.clientY - r.top) / r.height;
    m.v = Math.min(1, m.v + Math.hypot(nx - m.tx, ny - m.ty) * 5);
    m.tx = nx;
    m.ty = ny;
  };
  const enter = () => (m.to = 1);
  const leave = () => {
    m.to = touch ? 1 : 0;
    m.tx = 0.5;
    m.ty = 0.6;
  };
  if (!reduced) {
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointerleave", leave);
  }

  let raf = 0;
  let visible = true;
  let first = true;
  const t0 = performance.now();
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !raf) raf = requestAnimationFrame(loop);
  });
  io.observe(host);

  function loop(now: number) {
    raf = 0;
    const t = (now - t0) / 1000;
    uniforms.uTime.value = reduced ? 0 : t;
    m.x += (m.tx - m.x) * 0.09;
    m.y += (m.ty - m.y) * 0.09;
    m.v *= 0.93;
    m.open += (m.to - m.open) * 0.06;
    // on touch the circle wanders gently over the face instead of following a finger
    if (touch && !reduced) {
      m.tx = 0.5 + Math.sin(t * 0.5) * 0.12;
      m.ty = 0.62 + Math.cos(t * 0.4) * 0.08;
    }
    uniforms.uMouse.value.set(m.x, m.y);
    uniforms.uVel.value = m.v;
    uniforms.uOpen.value = reduced ? 1 : m.open;
    renderer.render(scene, camera);
    if (first) {
      first = false;
      onReady();
    }
    if (visible && !reduced) raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);

  return {
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointerleave", leave);
      geo.dispose();
      mat.dispose();
      tex.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
