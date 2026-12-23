"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import clsx from "clsx";

type Beto = {
  root: import("three").Group; mood: string;
  set: (mood: string) => void; jump: (power?: number) => void;
  update: (dt: number, t: number, o: { look: number; lookUp: number; reduce: boolean }) => void;
};

/**
 * Beto in 3D, the same character and moves as beto.sh: he waves when he arrives, turns to follow
 * the pointer, and hops with happy eyes when tapped. The still picture stays if WebGL is missing.
 */
export function BetoBot({ label, className }: { label: string; className?: string }) {
  const btn = useRef<HTMLButtonElement>(null);
  const holder = useRef<HTMLSpanElement>(null);
  const poke = useRef<(() => void) | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = btn.current, host = holder.current;
    if (!el || !host) return;
    let dead = false;
    let cleanup = () => {};

    const start = async () => {
      const [THREE, { GLTFLoader }, { RoomEnvironment }, { makeBeto }] = await Promise.all([
        import("three"), import("three/addons/loaders/GLTFLoader.js"),
        import("three/addons/environments/RoomEnvironment.js"), import("@/lib/beto-rig.js"),
      ]);
      const gltf = await new GLTFLoader().loadAsync("/models/beto.glb");
      if (dead) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      const canvas = renderer.domElement;
      canvas.style.cssText = "display:block;width:100%;height:100%";
      host.appendChild(canvas);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = env.texture;
      scene.environmentIntensity = 0.3;
      const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
      camera.position.set(0, 1.25, 6.4);
      camera.lookAt(0, 1.2, 0);
      scene.add(new THREE.HemisphereLight(0xffffff, 0x6a5a4a, 0.4));
      const key = new THREE.DirectionalLight(0xffffff, 1.3); key.position.set(2.5, 4, 5); scene.add(key);
      const warm = new THREE.PointLight(0xf79549, 10, 9); warm.position.set(-2.2, 1.6, 2.2); scene.add(warm);
      const turn = new THREE.Group(); scene.add(turn);
      const beto = makeBeto(gltf) as unknown as Beto;
      turn.add(beto.root);

      const size = () => {
        const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
        renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
      };
      const ro = new ResizeObserver(size); ro.observe(host); size();

      let px = 0, py = 0;
      const track = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        px = THREE.MathUtils.clamp((e.clientX - r.left - r.width / 2) / (window.innerWidth / 2), -1, 1);
        py = THREE.MathUtils.clamp((e.clientY - r.top - r.height * 0.35) / (window.innerHeight / 2), -1, 1);
      };
      window.addEventListener("pointermove", track, { passive: true });
      window.addEventListener("pointerdown", track, { passive: true });

      let last = performance.now(), t = 0;
      const frame = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05); last = now; t += dt;
        if (!reduce) turn.rotation.y += (px * 0.35 + Math.sin(t * 0.45) * 0.05 - turn.rotation.y) * 0.07;
        beto.update(dt, t, { look: px * 0.6, lookUp: py, reduce });
        warm.intensity = 10 + (reduce ? 0 : Math.sin(t * 1.3) * 2.5);
        renderer.render(scene, camera);
      };
      const io = new IntersectionObserver(([e]) => { last = performance.now(); renderer.setAnimationLoop(e.isIntersecting ? frame : null); }, { rootMargin: "80px" });
      io.observe(el);

      let back = 0;
      const mood = (m: string, ms: number) => { window.clearTimeout(back); beto.set(m); back = window.setTimeout(() => beto.set("stand"), ms); };
      mood("wave", 2400);
      poke.current = () => { if (!reduce) beto.jump(1); mood("happy", 1400); };
      const enter = (e: PointerEvent) => { if (e.pointerType === "mouse" && !reduce) beto.jump(0.4); };
      el.addEventListener("pointerenter", enter);
      const lost = () => setReady(false);
      canvas.addEventListener("webglcontextlost", lost);
      setReady(true);

      cleanup = () => {
        window.clearTimeout(back); poke.current = null;
        renderer.setAnimationLoop(null); io.disconnect(); ro.disconnect();
        window.removeEventListener("pointermove", track); window.removeEventListener("pointerdown", track);
        el.removeEventListener("pointerenter", enter); canvas.removeEventListener("webglcontextlost", lost);
        scene.traverse((o) => {
          const m = o as import("three").Mesh; if (!m.isMesh) return;
          m.geometry.dispose(); (Array.isArray(m.material) ? m.material : [m.material]).forEach((x) => x.dispose());
        });
        env.dispose(); pmrem.dispose(); renderer.dispose(); canvas.remove();
      };
    };
    start().catch(() => { if (!dead) setReady(false); });
    return () => { dead = true; cleanup(); };
  }, []);

  return (
    <button ref={btn} type="button" aria-label={label} onClick={() => poke.current?.()} className={clsx("relative block cursor-pointer touch-manipulation", className)}>
      <Image src="/img/beto-avatar.webp" alt="" fill priority sizes="420px" className={clsx("object-contain transition-opacity duration-500", ready ? "opacity-0" : "opacity-100")} />
      <span ref={holder} aria-hidden className={clsx("absolute inset-0 transition-opacity duration-500", ready ? "opacity-100" : "opacity-0")} />
    </button>
  );
}
