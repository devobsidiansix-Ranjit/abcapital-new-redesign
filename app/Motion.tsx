"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLenis } from "@/components/SmoothScroll";

export function InfinityMark() {
  return (
    <svg viewBox="0 0 600 330" aria-hidden="true" className="mark">
      <defs>
        <linearGradient id="aqua" x2=".35" y2="1">
          <stop stopColor="#64dfcc" />
          <stop offset=".45" stopColor="#049893" />
          <stop offset="1" stopColor="#003739" />
        </linearGradient>
      </defs>
      <path
        fill="none"
        stroke="url(#aqua)"
        strokeWidth="63"
        d="M300 165C165 -14 49 38 49 165S165 344 300 165 551 -14 551 165 435 344 300 165Z"
      />
      <path
        fill="none"
        stroke="#01686a"
        strokeWidth="63"
        d="M250 105Q300 162 350 225"
      />
    </svg>
  );
}

export default function Motion() {
  const ref = useRef<HTMLCanvasElement>(null);
  const lenis = useLenis();

  // Keep ScrollTrigger in sync with the site-wide Lenis instance
  useEffect(() => {
    if (!lenis) return;
    gsap.registerPlugin(ScrollTrigger);
    return lenis.on("scroll", ScrollTrigger.update);
  }, [lenis]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      // Top scroll progress bar
      gsap.to(".scroll-progress", {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "main",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      // Brand mark draw-in & hero entrance
      gsap.from(".brand svg path", {
        strokeDasharray: 240,
        strokeDashoffset: 240,
        duration: 1.3,
        ease: "power2.out",
      });
      gsap.from(".intro h1", {
        y: 26,
        opacity: 0,
        duration: 1.0,
        ease: "power3.out",
      });
      gsap.from(".intro p, .intro .actions", {
        y: 18,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        delay: 0.15,
        ease: "power3.out",
      });

      // Closing infinity mark scroll-in
      gsap.from(".closing .mark", {
        scale: 0.55,
        rotation: -35,
        scrollTrigger: {
          trigger: ".closing",
          start: "top 90%",
          end: "top 20%",
          scrub: true,
        },
      });

      // Count-up numbers once on scroll
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        gsap.fromTo(
          el,
          { innerText: 0 },
          {
            innerText: Number(el.dataset.count),
            snap: { innerText: 1 },
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: { trigger: el, once: true },
          }
        );
      });

      // Subtle section reveal animations
      gsap.utils.toArray<HTMLElement>(".reveal-section").forEach((sec) => {
        gsap.from(sec, {
          y: 28,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sec,
            start: "top 85%",
            once: true,
          },
        });
      });

    });

    media.add(
      "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
      () => {
        const canvas = ref.current!;
        let disposed = false,
          release = () => {};

        if (canvas.getContext("webgl2", { alpha: true, antialias: true }))
          void import("three").then((T) => {
            if (disposed) return;
            const renderer = new T.WebGLRenderer({
              canvas,
              alpha: true,
              antialias: true,
            });
            const scene = new T.Scene(),
              camera = new T.OrthographicCamera(
                -3.35,
                3.35,
                2.55,
                -2.55,
                0.1,
                30
              );
            camera.position.z = 10;

            const points: number[] = [],
              uv: number[] = [],
              indices: number[] = [];

            // Parallel edges sweep along a raised figure eight, with a varying twist around its tangent.
            for (let i = 0; i <= 480; i++) {
              const t = (i * Math.PI) / 240,
                s = Math.sin(t),
                c = Math.cos(t);
              const center = new T.Vector3(
                2.55 * s,
                1.12 * Math.sin(2 * t),
                0.68 * c
              );
              const tangent = new T.Vector3(
                2.55 * c,
                2.24 * Math.cos(2 * t),
                -0.68 * s
              ).normalize();
              const side = new T.Vector3(-tangent.y, tangent.x, 0)
                .normalize()
                .applyAxisAngle(tangent, 0.95 * Math.sin(2 * t + 0.6) + 0.38);

              for (let j = 0; j <= 16; j++) {
                const v = j / 8 - 1;
                const p = center.clone().addScaledVector(side, 0.56 * v);
                p.z += 0.095 * (1 - v * v);
                points.push(p.x, p.y, p.z);
                uv.push(i / 480, j / 16);
                const k = i * 17 + j;
                if (i && j) indices.push(k - 18, k - 17, k, k - 18, k, k - 1);
              }
            }

            const geometry = new T.BufferGeometry();
            geometry.setAttribute(
              "position",
              new T.Float32BufferAttribute(points, 3)
            );
            geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
            geometry.setIndex(indices);
            geometry.computeVertexNormals();

            const material = new T.ShaderMaterial({
              side: T.DoubleSide,
              uniforms: { time: { value: 0 } },
              vertexShader: `varying vec2 v;varying vec3 n;
                void main(){v=uv;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
              fragmentShader: `varying vec2 v;varying vec3 n;uniform float time;
                void main(){
                 vec3 N=normalize(n);if(N.z<0.)N=-N;
                 float l=dot(N,normalize(vec3(-.45,.85,.4)));
                 float shine=pow(max(0.,sin(v.x*25.1327+time+N.y*2.)),8.);
                 vec3 color=mix(vec3(.001,.125,.14),vec3(.012,.65,.59),smoothstep(-.65,.9,l));
                 color+=vec3(.45,.55,.49)*shine*.75;
                 color+=.047*cos(v.y*420.)+.22*pow(abs(v.y*2.-1.),20.);
                 gl_FragColor=vec4(color,1.);
                }`,
            });

            const mesh = new T.Mesh(geometry, material);
            scene.add(mesh);

            // Floating gold & teal orbital particles around the infinity ribbon
            const pCount = 90;
            const pPos = new Float32Array(pCount * 3);
            for (let i = 0; i < pCount; i++) {
              const a = (i / pCount) * Math.PI * 2;
              const r = 1.6 + Math.random() * 2.1;
              pPos[i * 3] = Math.cos(a) * r;
              pPos[i * 3 + 1] = (Math.random() - 0.5) * 3.2;
              pPos[i * 3 + 2] = (Math.random() - 0.5) * 2.2;
            }
            const pGeo = new T.BufferGeometry();
            pGeo.setAttribute("position", new T.BufferAttribute(pPos, 3));
            const pMat = new T.PointsMaterial({
              color: 0xf2af29,
              size: 0.055,
              transparent: true,
              opacity: 0.65,
            });
            const particles = new T.Points(pGeo, pMat);
            scene.add(particles);

            const resize = new ResizeObserver(() => {
              renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
              renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
            });
            resize.observe(canvas);

            let x = 0,
              y = 0;
            const move = (e: PointerEvent) => {
              x = e.clientX / innerWidth - 0.5;
              y = e.clientY / innerHeight - 0.5;
            };
            window.addEventListener("pointermove", move);

            const tick = (t: number) => {
              if (scrollY > innerHeight * 1.5) return;
              material.uniforms.time.value = t * 0.55;
              mesh.rotation.y +=
                (x * 0.48 + 0.12 * Math.sin(t * 0.6) - mesh.rotation.y) * 0.055;
              mesh.rotation.x +=
                (-y * 0.42 + 0.09 * Math.cos(t * 0.5) - mesh.rotation.x) *
                0.055;
              mesh.rotation.z = 0.32 + 0.04 * Math.sin(t * 0.7);
              particles.rotation.y = t * 0.08 + x * 0.25;
              particles.rotation.x = -y * 0.2;
              renderer.render(scene, camera);
            };
            gsap.ticker.add(tick);

            const intro = gsap
              .timeline()
              .to(canvas, { opacity: 1, duration: 0.45 }, 0)
              .to(".art .mark", { opacity: 0, duration: 0.45 }, 0)
              .from(
                mesh.scale,
                { z: 0.01, duration: 1.6, ease: "power3.out" },
                0
              );

            const drift = gsap.to(canvas, {
              yPercent: 18,
              scale: 0.92,
              scrollTrigger: {
                trigger: ".hero",
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            });

            release = () => {
              intro.revert();
              drift.revert();
              gsap.ticker.remove(tick);
              window.removeEventListener("pointermove", move);
              resize.disconnect();
              pGeo.dispose();
              pMat.dispose();
              geometry.dispose();
              material.dispose();
              renderer.dispose();
            };
          });

        return () => {
          disposed = true;
          release();
        };
      }
    );

    return () => media.revert();
  }, []);

  return (
    <div className="art relative w-full h-full">
      <div className="mark absolute inset-0 w-full h-full -rotate-[17deg] scale-[0.89]">
        <InfinityMark />
      </div>
      <canvas
        aria-hidden="true"
        ref={ref}
        className="absolute inset-0 w-full h-full opacity-0"
      />
    </div>
  );
}
