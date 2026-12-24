import * as THREE from "three";

/**
 * A small, colourful model of Dubai for the Jurisdictions section: a sand plate in a blue sea under a
 * sunset sky (the card's own background), one instanced box per plot, and one landmark per layout.
 * Scroll progress (0 to 2) morphs it through three layouts in a wave that runs across the grid:
 *   0  Mainland  a dense skyline in glass blue, gold and sand around the Burj Khalifa
 *   1  Free zone a low district inside a glowing zone boundary, parks outside, the Dubai Frame inside
 *   2  Offshore  everything sinks into a gently rolling sea, an island carries the Burj Al Arab
 * The camera drifts slowly and leans toward the pointer. Dragging the canvas turns the model (left and
 * right, and a little up and down with a mouse); let go and it keeps turning briefly, then slows down.
 * setRise(true) raises the city out of the plate in a wave (the section's entrance); false lowers it.
 */
export type JurisdictionScene = { setProgress(p: number): void; setVisible(v: boolean): void; setRise(on: boolean): void; dispose(): void };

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
  scene.fog = new THREE.Fog(0xfbe3d4, 24, 46);
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const rig = new THREE.Group();
  scene.add(rig);

  scene.add(new THREE.HemisphereLight(0xdcefff, 0xf3d6b8, 1.7));
  const sun = new THREE.DirectionalLight(0xfff0dc, 2.4);
  sun.position.set(8, 14, 6);
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xffb48a, 1.1);
  rim.position.set(-10, 6, -8);
  scene.add(rim);

  const geo = new THREE.BoxGeometry(0.86, 1, 0.86);
  geo.translate(0, 0.5, 0);
  const mat = new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0.05 });
  const mesh = new THREE.InstancedMesh(geo, mat, COUNT);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  rig.add(mesh);

  // Sand plate under the city, in a sea that runs out to the horizon (the fog)
  const half = (N * GAP) / 2 + 0.45;
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xedd5b3, roughness: 0.9 });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(half * 2, 0.35, half * 2), plateMat);
  plate.position.y = -0.175;
  rig.add(plate);
  const seaMat = new THREE.MeshStandardMaterial({ color: 0x3fa7d6, roughness: 0.35, metalness: 0.1 });
  const seaPlane = new THREE.Mesh(new THREE.CircleGeometry(60, 64), seaMat);
  seaPlane.rotation.x = -Math.PI / 2;
  seaPlane.position.y = -0.3;
  rig.add(seaPlane);

  // Landmarks, one per layout; each grows out of the ground while its layout is on
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xeaf3fb, roughness: 0.2, metalness: 0.25, emissive: 0x7fb6e3, emissiveIntensity: 0.28 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe6a93a, roughness: 0.35, metalness: 0.45 });
  const sailMat = new THREE.MeshStandardMaterial({ color: 0xfbfaf7, roughness: 0.45, side: THREE.DoubleSide });
  const owned: THREE.BufferGeometry[] = [];
  const keep = <G extends THREE.BufferGeometry>(g: G) => (owned.push(g), g);

  // Burj Khalifa: stacked, tapering setbacks and a spire (about 10 units tall)
  const burj = new THREE.Group();
  let by = 0;
  [[0.85, 1.6], [0.7, 1.45], [0.57, 1.3], [0.46, 1.2], [0.36, 1.05], [0.27, 0.95], [0.18, 0.85]].forEach(([rad, h]) => {
    const tier = new THREE.Mesh(keep(new THREE.CylinderGeometry(rad * 0.86, rad, h, 6)), glassMat);
    tier.position.y = by + h / 2;
    burj.add(tier);
    by += h;
  });
  const spire = new THREE.Mesh(keep(new THREE.ConeGeometry(0.1, 1.4, 6)), glassMat);
  spire.position.y = by + 0.7;
  burj.add(spire);
  const burjTop = by + 1.4;
  rig.add(burj);

  // Dubai Frame: two gold towers and the bridge across the top
  const frame3d = new THREE.Group();
  const pillarG = keep(new THREE.BoxGeometry(0.42, 3.4, 0.42));
  [-0.95, 0.95].forEach((x) => {
    const p = new THREE.Mesh(pillarG, goldMat);
    p.position.set(x, 1.7, 0);
    frame3d.add(p);
  });
  const bridge = new THREE.Mesh(keep(new THREE.BoxGeometry(2.32, 0.42, 0.42)), goldMat);
  bridge.position.y = 3.4 - 0.21;
  frame3d.add(bridge);
  rig.add(frame3d);

  // Burj Al Arab: a white sail on its mast, on the offshore island
  const arab = new THREE.Group();
  const sailShape = new THREE.Shape();
  sailShape.moveTo(0, 0);
  sailShape.lineTo(1.25, 0);
  sailShape.quadraticCurveTo(1.15, 2.3, 0, 3.3);
  sailShape.lineTo(0, 0);
  const sail = new THREE.Mesh(keep(new THREE.ExtrudeGeometry(sailShape, { depth: 0.55, bevelEnabled: false })), sailMat);
  sail.position.z = -0.275;
  arab.add(sail);
  const mast = new THREE.Mesh(keep(new THREE.CylinderGeometry(0.06, 0.08, 3.9, 8)), glassMat);
  mast.position.set(-0.08, 1.95, 0);
  arab.add(mast);
  arab.rotation.y = -0.6;
  const arabTop = 3.9;
  rig.add(arab);
  [burj, frame3d, arab].forEach((g) => (g.visible = false));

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
  const white = new THREE.Color(0xf7f3ec);
  const sand = new THREE.Color(0xe9c99c);
  const gold = new THREE.Color(0xf0b450);
  const glass = new THREE.Color(0x5aa9e6);
  const navy = new THREE.Color(0x2f6fb3);
  const teal = new THREE.Color(0x12a39a);
  const coral = new THREE.Color(0xf08a6c);
  const park = new THREE.Color(0x9fd49a);
  const sea = new THREE.Color(0x56b7e0);
  const seaLight = new THREE.Color(0x8fd0ec);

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

    // Mainland: tall in the middle, noisy, glass and gold towers; a low plaza and a lower ring round the
    // Burj Khalifa so it stands clear of the skyline
    const plaza = d < 1.3;
    const m = plaza ? 0.12 : Math.max(0.25, (1 - d / 10) * 6.5 * (0.45 + r * 0.75) * (d < 3.3 ? 0.5 : 1));
    H[0].push(m);
    const r6 = rand(i, 6);
    C[0].push(plaza ? sand.clone() : m > 4.6 ? (r6 > 0.5 ? glass.clone() : navy.clone()) : m > 3 ? (r6 > 0.6 ? gold.clone() : r6 > 0.25 ? glass.clone() : teal.clone()) : r6 > 0.86 ? coral.clone() : r6 > 0.45 ? white.clone() : sand.clone());

    // Free zone: low colourful blocks inside the boundary, parks outside, a plaza for the Dubai Frame
    const inside = d < 4.9;
    const fPlaza = d < 2;
    const f = fPlaza ? 0.1 : inside ? 0.6 + rand(i, 2) * 2.4 : 0.08;
    H[1].push(f);
    const r3 = rand(i, 3);
    C[1].push(fPlaza ? sand.clone() : inside ? (f > 2.4 ? glass.clone() : r3 > 0.75 ? teal.clone() : r3 > 0.55 ? gold.clone() : r3 > 0.45 ? coral.clone() : white.clone()) : park.clone());

    // Offshore: a small island off centre, sea everywhere else; the Burj Al Arab stands on its middle
    const id = Math.hypot(x - 2.2, z + 1.6);
    const onIsle = id < 1.7;
    isle.push(onIsle);
    H[2].push(onIsle ? (id < 0.8 ? 0.3 : 0.4 + rand(i, 4) * 0.8) : 0.06);
    C[2].push(onIsle ? (id < 0.8 ? sand.clone() : rand(i, 5) > 0.55 ? gold.clone() : white.clone()) : rand(i, 7) > 0.5 ? sea.clone() : seaLight.clone());
  }

  // Plots the labels hang from: the tallest mainland tower, the tallest free zone block
  let im = 0, iff = 0;
  for (let i = 0; i < COUNT; i++) {
    if (H[0][i] > H[0][im]) im = i;
    if (Math.hypot(pos[i][0], pos[i][1]) < 4.9 && H[1][i] > H[1][iff]) iff = i;
  }
  const heights = new Float32Array(COUNT);
    const anchor: Record<string, () => [number, number, number]> = {
    "m-tower": () => [0, burjTop * burj.scale.y + 0.2, 0],
    "m-edge": () => [pos[N * 11 + 1][0], heights[N * 11 + 1] + 0.1, pos[N * 11 + 1][1]],
    "f-block": () => [pos[iff][0], heights[iff] + 0.2, pos[iff][1]],
    "f-ring": () => [-3.7, 0.1, 3.7],
    "o-isle": () => [2.2, arab.position.y + arabTop * arab.scale.y + 0.2, -1.6],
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
  // Drag to turn: yaw is free, tilt is held to a small range so the plate never flips
  const spin = { yaw: 0, tilt: 0, vel: 0, down: false, id: -1, lx: 0, ly: 0 };
  // Entrance: 0 is a flat plate, 1 the full city
  let rise = 0, riseTo = 0;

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
    if (spin.down && e.pointerId === spin.id) {
      const dx = e.clientX - spin.lx, dy = e.clientY - spin.ly;
      spin.lx = e.clientX; spin.ly = e.clientY;
      spin.yaw += dx * 0.008;
      spin.vel = dx * 0.008;
      if (e.pointerType === "mouse") spin.tilt = Math.max(-0.12, Math.min(0.3, spin.tilt + dy * 0.003));
      return;
    }
    const r = canvas.getBoundingClientRect();
    pointer.tx = ((e.clientX - r.left) / r.width) * 2 - 1;
    pointer.ty = ((e.clientY - r.top) / r.height) * 2 - 1;
  }
  function onDown(e: PointerEvent) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    spin.down = true; spin.id = e.pointerId; spin.lx = e.clientX; spin.ly = e.clientY; spin.vel = 0;
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    canvas.dispatchEvent(new CustomEvent("jur-drag", { bubbles: true }));
  }
  function onUp(e: PointerEvent) {
    if (e.pointerId !== spin.id) return;
    spin.down = false; spin.id = -1;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
  }
  function onLeave() { pointer.tx = 0; pointer.ty = 0; }
  canvas.addEventListener("pointermove", onMove);
  canvas.addEventListener("pointerleave", onLeave);
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);
  canvas.addEventListener("pointercancel", onUp);

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000));
    last = now;
    time += dt;
    cur += (target - cur) * Math.min(1, dt * 4);
    if (!Number.isFinite(cur)) cur = target;
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 3);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 3);
    // After a drag the model keeps turning with the flick and slows to a stop
    if (!spin.down && Math.abs(spin.vel) > 0.0001) { spin.yaw += spin.vel; spin.vel *= Math.pow(0.04, dt); }
    rise += Math.sign(riseTo - rise) * Math.min(Math.abs(riseTo - rise), dt * (riseTo > rise ? 0.75 : 1.5));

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
      // Entrance: each plot rises a little after its neighbour, in a wave across the grid
      h *= ease(Math.max(0, Math.min(1, rise * 1.8 - delay[i] * 0.8)));

      heights[i] = h + y;
      dummy.position.set(x, y, z);
      dummy.scale.set(1, Math.max(0.04, h), 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, col);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;

    // Landmarks grow out of the ground with their own layout and sink back as it leaves
    const grow = (g: THREE.Group, w: number) => {
      const e = ease(Math.max(0, Math.min(1, w)));
      g.visible = e > 0.01;
      g.scale.set(0.6 + e * 0.4, Math.max(0.001, e), 0.6 + e * 0.4);
    };
    const r1 = Math.max(0, Math.min(1, rise * 1.6 - 0.6));
    grow(burj, Math.min(1 - cur * 1.4, r1));
    grow(frame3d, Math.min(1 - Math.abs(cur - 1) * 1.4, r1));
    grow(arab, Math.min((cur - 1) * 1.4 - 0.2, r1));
    arab.position.set(2.2, 0.3 + 0.25 + Math.sin(time * 1.2) * 0.12, -1.6);

    const fz = Math.max(0, 1 - Math.abs(cur - 1));
    ringMat.opacity = fz * (0.75 + Math.sin(time * 2) * 0.2);
    haloMat.opacity = fz * 0.12;
    ring.scale.setScalar(0.92 + fz * 0.08);

    rig.rotation.y = -0.35 + Math.sin(time * 0.12) * 0.18 + pointer.x * 0.25 + spin.yaw;
    rig.rotation.x = pointer.y * 0.06 + spin.tilt;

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
      const vis = Math.max(0, 1 - Math.abs(cur - l.state) * 2.6) * Math.max(0, Math.min(1, rise * 2 - 1));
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
    setRise(on) { riseTo = on ? 1 : 0; },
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
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      geo.dispose(); mat.dispose(); ringMat.dispose(); haloMat.dispose();
      plate.geometry.dispose(); plateMat.dispose(); seaPlane.geometry.dispose(); seaMat.dispose();
      owned.forEach((g) => g.dispose()); glassMat.dispose(); goldMat.dispose(); sailMat.dispose();
      ring.geometry.dispose(); halo.geometry.dispose();
      mesh.dispose();
      renderer.dispose();
    },
  };
}
