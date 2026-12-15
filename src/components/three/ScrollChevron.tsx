"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * "The chevron that travels the page" (Paper storyboard).
 * One glass chevron, pinned in a fixed canvas, flies between dock elements marked
 * with data-chev="hero | manifesto | services | cta" and finally into data-chev="logo".
 *  0  Load:      glass shards assemble into the chevron
 *  1  Hero:      large, tilted, on the right
 *  2  Manifesto: turns 90° and refracts the text behind it (semi transparent)
 *  3  Services:  splits into three chevrons
 *  4  CTA:       rejoins
 *  5  Footer:    shrinks into the nav logo and fades
 */
type Dock = { rotY: number; rotX: number; opacity: number; split: number };
const DOCKS: Record<string, Dock> = {
  hero: { rotY: -0.55, rotX: -0.12, opacity: 1, split: 0 },
  manifesto: { rotY: Math.PI / 2 - 0.35, rotX: 0.08, opacity: 0.55, split: 0 },
  services: { rotY: -0.25, rotX: -0.05, opacity: 1, split: 1 },
  cta: { rotY: -0.45, rotX: -0.1, opacity: 1, split: 0 },
  logo: { rotY: 0, rotX: 0, opacity: 0, split: 0 },
};
const ORDER = ["hero", "manifesto", "services", "cta"];
const GEO_H = 134 * 0.024; // world height of one chevron at scale 1

function chevronShape() {
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(0, 33); s.lineTo(53, 67); s.lineTo(0, 101); s.lineTo(0, 134);
  s.lineTo(90, 76); s.quadraticCurveTo(100, 67, 90, 58); s.lineTo(0, 0);
  return s;
}
// Point inside the chevron (logo units), used to place assembling shards.
function insideChevron(x: number, y: number) {
  const outer = [[0, 0], [95, 67], [0, 134]];
  const inner = [[0, 33], [53, 67], [0, 101]];
  const inTri = (p: number[][]) => {
    const [a, b, c] = p;
    const d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
    const l1 = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / d;
    const l2 = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / d;
    return l1 >= 0 && l2 >= 0 && 1 - l1 - l2 >= 0;
  };
  return inTri(outer) && !inTri(inner);
}

export default function ScrollChevron() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    // Procedural environment for glass reflections (no HDR download).
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envGeo = new THREE.SphereGeometry(10, 32, 16);
    const envMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: "varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "varying vec3 v; void main(){ float t=v.y*.5+.5; vec3 c=mix(vec3(.02,.05,.12),vec3(.27,.69,.9),pow(t,2.)); c+=vec3(.6,.85,1.)*smoothstep(.9,1.,dot(v,normalize(vec3(.6,.7,.4)))); gl_FragColor=vec4(c,1.); }",
    });
    envScene.add(new THREE.Mesh(envGeo, envMat));
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;

    const geo = new THREE.ExtrudeGeometry(chevronShape(), { depth: 26, bevelEnabled: true, bevelThickness: 6, bevelSize: 4, bevelSegments: 5, curveSegments: 14 });
    geo.center();
    geo.scale(0.024, -0.024, 0.024);
    const mat = new THREE.MeshPhysicalMaterial({
      color: "#8fd4f5", roughness: 0.06, transmission: 0.9, thickness: 1.4, ior: 1.45,
      clearcoat: 1, clearcoatRoughness: 0.04, attenuationColor: "#45b1e5", attenuationDistance: 2.4,
      envMapIntensity: 1.5, transparent: true, opacity: 0,
    });
    const group = new THREE.Group();
    const pieces = [0, 1, 2].map(() => { const m = new THREE.Mesh(geo, mat); group.add(m); return m; });
    scene.add(group);

    // Shards that fly in and assemble the chevron on load.
    const SHARDS = 110;
    const shardGeo = new THREE.TetrahedronGeometry(0.09);
    const shardMat = new THREE.MeshPhysicalMaterial({ color: "#a7defa", roughness: 0.1, transmission: 0.6, thickness: 0.4, envMapIntensity: 1.6, transparent: true });
    const shards = new THREE.InstancedMesh(shardGeo, shardMat, SHARDS);
    const targets: THREE.Vector3[] = [];
    const starts: THREE.Vector3[] = [];
    const spins: THREE.Vector3[] = [];
    while (targets.length < SHARDS) {
      const x = Math.random() * 95, y = Math.random() * 134;
      if (!insideChevron(x, y)) continue;
      targets.push(new THREE.Vector3((x - 47.5) * 0.024, -(y - 67) * 0.024, (Math.random() - 0.5) * 0.5));
      const dir = new THREE.Vector3().randomDirection().multiplyScalar(4 + Math.random() * 5);
      starts.push(dir);
      spins.push(new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6));
    }
    group.add(shards);

    const key = new THREE.DirectionalLight("#bfe9ff", 2.4); key.position.set(3, 4, 6); scene.add(key);
    const rim = new THREE.DirectionalLight("#45b1e5", 3); rim.position.set(-4, -2, -3); scene.add(rim);
    scene.add(new THREE.AmbientLight("#1b3a66", 0.6));

    let vw = 1, vh = 1, halfH = 1, halfW = 1;
    const resize = () => {
      vw = window.innerWidth; vh = window.innerHeight;
      renderer.setSize(vw, vh, false);
      camera.aspect = vw / vh; camera.updateProjectionMatrix();
      halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
      halfW = halfH * camera.aspect;
    };
    resize();
    window.addEventListener("resize", resize);

    const pointer = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => { pointer.x = e.clientX / vw - 0.5; pointer.y = e.clientY / vh - 0.5; };
    window.addEventListener("pointermove", onMove, { passive: true });

    // Smoothed state.
    const cur = { x: halfW * 0.5, y: 0, size: 300, rotY: -0.55, rotX: 0, opacity: 0, split: 0, spread: 1 };
    const start = performance.now();
    const ASSEMBLE = 1700;
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const dummy = new THREE.Object3D();

    const dockRect = (name: string) => document.querySelector<HTMLElement>(`[data-chev="${name}"]`)?.getBoundingClientRect();

    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);

      // 1. Work out the target between the two nearest docks by viewport centre.
      const rects = ORDER.map((n) => ({ n, r: dockRect(n) })).filter((d) => d.r) as { n: string; r: DOMRect }[];
      if (!rects.length) return;
      const c = vh / 2;
      const mid = (r: DOMRect) => r.top + r.height / 2;
      let a = rects[0], b = rects[0], t = 0;
      if (c <= mid(rects[0].r)) { a = b = rects[0]; }
      else if (c >= mid(rects[rects.length - 1].r)) { a = b = rects[rects.length - 1]; }
      else for (let i = 0; i < rects.length - 1; i++) {
        if (c >= mid(rects[i].r) && c < mid(rects[i + 1].r)) {
          a = rects[i]; b = rects[i + 1];
          t = (c - mid(a.r)) / (mid(b.r) - mid(a.r));
          t = t * t * (3 - 2 * t); // smoothstep
          break;
        }
      }
      const da = DOCKS[a.n], db = DOCKS[b.n];
      let tx = lerp(a.r.left + a.r.width / 2, b.r.left + b.r.width / 2, t);
      let ty = lerp(mid(a.r), mid(b.r), t);
      let tsize = lerp(Math.min(a.r.height, a.r.width * 1.2), Math.min(b.r.height, b.r.width * 1.2), t);
      let trotY = lerp(da.rotY, db.rotY, t), trotX = lerp(da.rotX, db.rotX, t);
      let top = lerp(da.opacity, db.opacity, t);
      const tsplit = lerp(da.split, db.split, t);
      const tspread = lerp(a.r.width, b.r.width, t);

      // 2. After the CTA, travel into the nav logo and fade out.
      const last = rects[rects.length - 1];
      const logo = dockRect("logo");
      if (logo && last.n === "cta" && c > mid(last.r)) {
        const p = Math.min(1, (c - mid(last.r)) / (vh * 0.9));
        const e = p * p * (3 - 2 * p);
        tx = lerp(tx, logo.left + logo.width / 2, e);
        ty = lerp(ty, logo.top + logo.height / 2, e);
        tsize = lerp(tsize, logo.height, e);
        trotY = lerp(trotY, 0, e); trotX = lerp(trotX, 0, e);
        top = lerp(top, 0, Math.max(0, (p - 0.75) / 0.25));
      }

      // 3. Assemble on load.
      const ap = Math.min(1, (now - start) / ASSEMBLE);
      const ae = 1 - Math.pow(1 - ap, 3);

      // 4. Smoothly follow the target.
      const k = 0.1;
      cur.x = lerp(cur.x, tx, k); cur.y = lerp(cur.y, ty, k); cur.size = lerp(cur.size, tsize, k);
      cur.rotY = lerp(cur.rotY, trotY + pointer.x * 0.5, k); cur.rotX = lerp(cur.rotX, trotX + pointer.y * 0.3, k);
      cur.opacity = lerp(cur.opacity, top * (ap >= 0.85 ? 1 : 0), 0.08);
      cur.split = lerp(cur.split, tsplit, k); cur.spread = lerp(cur.spread, tspread, k);

      const wx = (cur.x / vw * 2 - 1) * halfW;
      const wy = -(cur.y / vh * 2 - 1) * halfH;
      const scale = Math.max(0.02, (cur.size / vh) * 2 * halfH / GEO_H) * 0.82;
      group.position.set(wx, wy + Math.sin(now / 1100) * 0.06, 0);
      group.scale.setScalar(scale);
      mat.opacity = cur.opacity;

      const spreadW = ((cur.spread / vw) * 2 * halfW) / scale / 3;
      pieces.forEach((m, i) => {
        const off = (i - 1) * spreadW * cur.split;
        m.position.set(off, 0, 0);
        m.scale.setScalar(1 - cur.split * 0.45);
        m.rotation.set(cur.rotX, cur.rotY + (i - 1) * 0.12 * cur.split, 0);
        m.visible = i === 1 || cur.split > 0.02;
      });

      // Shards: fly in, then fade as the solid chevron appears.
      shards.visible = ap < 1;
      if (shards.visible) {
        for (let i = 0; i < SHARDS; i++) {
          const p = new THREE.Vector3().lerpVectors(starts[i], targets[i], ae);
          dummy.position.copy(p);
          dummy.rotation.set(spins[i].x * (1 - ae), spins[i].y * (1 - ae), spins[i].z * (1 - ae));
          dummy.scale.setScalar(1 - Math.max(0, (ap - 0.8) / 0.2));
          dummy.updateMatrix();
          shards.setMatrixAt(i, dummy.matrix);
        }
        shards.instanceMatrix.needsUpdate = true;
        shards.rotation.copy(pieces[1].rotation);
      }

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      geo.dispose(); mat.dispose(); shardGeo.dispose(); shardMat.dispose(); envGeo.dispose(); envMat.dispose(); pmrem.dispose();
      renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={host} aria-hidden className="pointer-events-none fixed inset-0 z-30 [&>canvas]:h-full [&>canvas]:w-full" />;
}
