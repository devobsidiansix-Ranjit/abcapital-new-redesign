import * as THREE from "three";

/**
 * A small model city for the Jurisdictions section, built from one instanced box per plot.
 * Scroll progress (0 to 2) morphs it through three layouts in a wave that runs across the grid:
 *   0  Mainland  a dense skyline, tallest in the centre
 *   1  Free zone a low district inside a glowing zone boundary, the rest flattened to plots
 *   2  Offshore  everything sinks into a gently rolling sea, a few blocks float on an island
 * The camera drifts slowly and leans toward the pointer.
 */
export type JurisdictionScene = { setProgress(p: number): void; setVisible(v: boolean): void; dispose(): void };

const N = 15;
const COUNT = N * N;
const GAP = 1.08;

function rand(i: number, s: number) {
  const x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function createJurisdictionScene(canvas: HTMLCanvasElement): JurisdictionScene {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xeef6f5, 22, 42);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const rig = new THREE.Group();
  scene.add(rig);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xbfe3de, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2);
  sun.position.set(8, 14, 6);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0x46c7b6, 1.2);
  rim.position.set(-10, 6, -8);
  scene.add(rim);

  const geo = new THREE.BoxGeometry(0.86, 1, 0.86);
  geo.translate(0, 0.5, 0);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.05 });
  const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  rig.add(mesh);

  // Zone boundary for the free zone layout
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x12a39a, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const ring = new THREE.Mesh(new THREE.RingGeometry(5.1, 5.35, 96), ringMat);
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.06;
  rig.add(ring);
  const haloMat = new THREE.MeshBasicMaterial({ color: 0x46c7b6, transparent: true, opacity: 0, side: THREE.DoubleSide });
  const halo = new THREE.Mesh(new THREE.CircleGeometry(5.1, 96), haloMat);
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = 0.03;
  rig.add(halo);

  // Per plot targets for each layout: height, y offset and colour
  const white = new THREE.Color(0xf4f8f8);
  const mint = new THREE.Color(0xcfeae6);
  const teal = new THREE.Color(0x12a39a);
  const deep = new THREE.Color(0x01686a);
  const sea = new THREE.Color(0x9fd8d0);

  const pos: [number, number][] = [];
  const H: number[][] = [[], [], []];
  const C: THREE.Color[][] = [[], [], []];
  const isle: boolean[] = [];
  const delay: number[] = [];

  for (let i = 0; i < COUNT; i++) {
    const gx = i % N, gz = Math.floor(i / N);
    const x = (gx - (N - 1) / 2) * GAP, z = (gz - (N - 1) / 2) * GAP;
    pos.push([x, z]);
    const d = Math.hypot(x, z);
    const r = rand(i, 1);
    delay.push((x + z) / (N * GAP * 2) + 0.5);

    // Mainland: tall in the middle, noisy, a few deep teal towers
    const m = Math.max(0.25, (1 - d / 10) * 6.5 * (0.45 + r * 0.75));
    H[0].push(m);
    C[0].push(m > 5 ? deep.clone() : m > 3.6 ? teal.clone() : r > 0.5 ? white.clone() : mint.clone());

    // Free zone: low blocks inside the boundary, plots outside
    const inside = d < 4.9;
    const f = inside ? 0.6 + rand(i, 2) * 2.4 : 0.08;
    H[1].push(f);
    C[1].push(inside ? (f > 2.4 ? teal.clone() : rand(i, 3) > 0.4 ? white.clone() : mint.clone()) : mint.clone());

    // Offshore: a small island off centre, sea everywhere else
    const id = Math.hypot(x - 2.2, z + 1.6);
    const onIsle = id < 1.7;
    isle.push(onIsle);
    H[2].push(onIsle ? 0.5 + rand(i, 4) * 1.4 : 0.06);
    C[2].push(onIsle ? (rand(i, 5) > 0.55 ? teal.clone() : white.clone()) : sea.clone());
  }

  // Plots the labels hang from: the tallest mainland tower, the tallest free zone block
  let im = 0, iff = 0;
  for (let i = 0; i < COUNT; i++) {
    if (H[0][i] > H[0][im]) im = i;
    if (Math.hypot(pos[i][0], pos[i][1]) < 4.9 && H[1][i] > H[1][iff]) iff = i;
  }
  const heights = new Float32Array(COUNT);
    const anchor: Record<string, () => [number, number, number]> = {
    "m-tower": () => [pos[im][0], heights[im] + 0.2, pos[im][1]],
    "m-edge": () => [pos[N * 11 + 1][0], heights[N * 11 + 1] + 0.1, pos[N * 11 + 1][1]],
    "f-block": () => [pos[iff][0], heights[iff] + 0.2, pos[iff][1]],
    "f-ring": () => [-3.7, 0.1, 3.7],
    "o-isle": () => [2.2, 2.2 + Math.sin(time * 1.2) * 0.12, -1.6],
    "o-sea": () => [-1.2, 0.3, 4.6],
  };
  const labels = Array.from(canvas.parentElement?.querySelectorAll<HTMLElement>("[data-anchor]") ?? []).map((el) => ({
    el, key: el.dataset.anchor!, state: Number(el.dataset.state), left: el.dataset.side === "l",
  }));
  const v3 = new THREE.Vector3();
  let W = 1, Hh = 1, far = 1;

  // Camera for each layout: [x, y, z, lookX, lookY, lookZ]
  const shots = [
    [16, 15, 17, 0, 1.6, 0],
    [11, 21, 13, 0, 0.4, 0],
    [12, 10, 15, 1.4, 0.6, -1],
  ];
  const look = new THREE.Vector3();

  const dummy = new THREE.Object3D();
  const col = new THREE.Color();
  let target = 0, cur = 0;
  let visible = false, raf = 0, last = performance.now(), time = 0;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    W = w; Hh = h;
    // Pull back on narrow canvases so the whole grid stays in frame
    far = w / h < 1.1 ? 1.25 : 1;
    camera.updateProjectionMatrix();
  }
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);

  function onMove(e: PointerEvent) {
    const r = canvas.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
  }
  function onLeave() { pointer.tx = 0; pointer.ty = 0; }
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    time += dt;
    cur += (target - cur) * Math.min(1, dt * 4);
    if (!Number.isFinite(cur)) cur = target;
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);

    for (let i = 0; i < COUNT; i++) {
      // Each plot changes a little after the one before it, so the morph rolls across the grid
      const seg = Math.max(0, Math.min(1, Math.floor(cur)));
      const k = seg + Math.max(0, Math.min(1, (cur - seg) * 1.6 - delay[i] * 0.6));
      const a = Math.max(0, Math.min(1, Math.floor(k)));
      const t = ease(k - a);
      const b = Math.min(2, a + 1);
      let h = H[a][i] + (H[b][i] - H[a][i]) * t;
      col.copy(C[a][i]).lerp(C[b][i], t);

      // Weight of the offshore layout, for the sea swell and the floating island
      const off = Math.max(0, k - 1);
      const [x, z] = pos[i];
      let y = 0;
      if (isle[i]) y = Math.sin(time * 1.2) * 0.12 * off + 0.25 * off;
      else y = Math.sin(x * 0.7 + time * 1.4) * Math.cos(z * 0.6 + time) * 0.22 * off;
      // A slow breathing on the skyline so the city never sits still
      h *= 1 + Math.sin(time * 0.9 + i) * 0.015;

      heights[i] = h + y;
      dummy.position.set(x, y, z);
      dummy.scale.set(1, Math.max(0.04, h), 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, col);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    const fz = Math.max(0, 1 - Math.abs(cur - 1));
    ringMat.opacity = fz * (0.75 + Math.sin(time * 2) * 0.2);
    haloMat.opacity = fz * 0.12;
    ring.scale.setScalar(0.92 + fz * 0.08);

    rig.rotation.y = -0.35 + Math.sin(time * 0.12) * 0.18 + pointer.x * 0.25;
    rig.rotation.x = pointer.y * 0.06;

    // Camera glides between the three shots
    const sa = Math.max(0, Math.min(1, Math.floor(cur))), st = ease(Math.max(0, Math.min(1, cur - sa))), sb = Math.min(2, sa + 1);
    const A = shots[sa], B = shots[sb];
    const L = (j: number) => A[j] + (B[j] - A[j]) * st;
    camera.position.set(L(0) * far, L(1) * far, L(2) * far);
    look.set(L(3), L(4), L(5));
    camera.lookAt(look);
    rig.updateMatrixWorld();

    // Labels follow their plot on screen and show only around their own layout
    for (const l of labels) {
      const f = anchor[l.key];
      if (!f) continue;
      const vis = Math.max(0, 1 - Math.abs(cur - l.state) * 2.6);
      if (vis <= 0.01) { l.el.style.opacity = "0"; continue; }
      v3.set(...f());
      rig.localToWorld(v3);
      v3.project(camera);
      // Keep the card inside the canvas: it hangs left or right of its dot
      const room = W < 640 ? 172 : 200;
      let sx = (v3.x * 0.5 + 0.5) * W;
      sx = l.left ? Math.max(room, Math.min(W - 16, sx)) : Math.min(W - room, Math.max(16, sx));
      const sy = Math.max(W < 640 ? 70 : 100, (-v3.y * 0.5 + 0.5) * Hh);
      l.el.style.opacity = String(vis);
      l.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${(sy + (1 - vis) * 24).toFixed(1)}px, 0)`;
    }
    renderer.render(scene, camera);
  }

  return {
    setProgress(p) { target = Math.max(0, Math.min(2, p)); },
    setVisible(v) {
      if (v === visible) return;
      visible = v;
      if (v) { last = performance.now(); raf = requestAnimationFrame(frame); }
      else cancelAnimationFrame(raf);
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      geo.dispose(); mat.dispose(); ringMat.dispose(); haloMat.dispose();
      ring.geometry.dispose(); halo.geometry.dispose();
      mesh.dispose();
      renderer.dispose();
    },
  };
}
