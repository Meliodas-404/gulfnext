"use client";
import { useEffect, useRef, type RefObject } from "react";
import * as THREE from "three";

const smooth = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function chevronShape() {
  const s = new THREE.Shape();
  s.moveTo(0, 0); s.lineTo(0, 33); s.lineTo(53, 67); s.lineTo(0, 101); s.lineTo(0, 134);
  s.lineTo(90, 76); s.quadraticCurveTo(100, 67, 90, 58); s.lineTo(0, 0);
  return s;
}
function insideChevron(x: number, y: number) {
  const tri = (p: number[][]) => {
    const [a, b, c] = p;
    const d = (b[1] - c[1]) * (a[0] - c[0]) + (c[0] - b[0]) * (a[1] - c[1]);
    const l1 = ((b[1] - c[1]) * (x - c[0]) + (c[0] - b[0]) * (y - c[1])) / d;
    const l2 = ((c[1] - a[1]) * (x - c[0]) + (a[0] - c[0]) * (y - c[1])) / d;
    return l1 >= 0 && l2 >= 0 && 1 - l1 - l2 >= 0;
  };
  return tri([[0, 0], [95, 67], [0, 134]]) && !tri([[0, 33], [53, 67], [0, 101]]);
}

/**
 * The 3D stage of the Design → Build → Run chapter. Driven by `progress` (0..1):
 *  0.00–0.30  shards assemble into the chevron (Design)
 *  0.36–0.72  splits into three for Joya, Business Brain, Beto (Build)
 *  0.72–1.00  rejoins, turns and glows (Run)
 * Rendered only inside its container; pauses off screen.
 */
export default function StoryScene({ progress }: { progress: RefObject<number> }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 11);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envGeo = new THREE.SphereGeometry(10, 32, 16);
    const envMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      vertexShader: "varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "varying vec3 v; void main(){ float t=v.y*.5+.5; vec3 c=mix(vec3(.02,.05,.12),vec3(.27,.69,.9),pow(t,2.)); c+=vec3(1.)*smoothstep(.96,1.,dot(v,normalize(vec3(.6,.7,.4)))); c+=vec3(.8,.95,1.)*smoothstep(.985,1.,abs(v.x))*2.; c+=vec3(.6,.85,1.)*step(.97,fract(v.y*6.))*.8; gl_FragColor=vec4(c,1.); }",
    });
    envScene.add(new THREE.Mesh(envGeo, envMat));
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;

    const geo = new THREE.ExtrudeGeometry(chevronShape(), { depth: 26, bevelEnabled: true, bevelThickness: 6, bevelSize: 4, bevelSegments: 6, curveSegments: 16 });
    geo.center(); geo.scale(0.024, -0.024, 0.024);
    // Ice glass that reads on any background: reflective, see through, bright bevel edges.
    const mat = new THREE.MeshPhysicalMaterial({
      color: "#d3f1ee", roughness: 0.03, metalness: 0, transparent: true, opacity: 0,
      clearcoat: 1, clearcoatRoughness: 0.02, iridescence: 0.35, iridescenceIOR: 1.3,
      envMapIntensity: 3.2, side: THREE.DoubleSide, depthWrite: false, specularIntensity: 1,
    });
    const group = new THREE.Group();
    const pieces = [0, 1, 2].map(() => { const m = new THREE.Mesh(geo, mat); group.add(m); return m; });
    scene.add(group);

    const N = 140;
    const shardGeo = new THREE.TetrahedronGeometry(0.1);
    const shardMat = new THREE.MeshPhysicalMaterial({ color: "#d3f1ee", roughness: 0.03, clearcoat: 1, envMapIntensity: 3, transparent: true, opacity: 0.75 });
    const shards = new THREE.InstancedMesh(shardGeo, shardMat, N);
    const targets: THREE.Vector3[] = [], starts: THREE.Vector3[] = [], spins: THREE.Vector3[] = [];
    while (targets.length < N) {
      const x = Math.random() * 95, y = Math.random() * 134;
      if (!insideChevron(x, y)) continue;
      targets.push(new THREE.Vector3((x - 47.5) * 0.024, -(y - 67) * 0.024, (Math.random() - 0.5) * 0.6));
      starts.push(new THREE.Vector3().randomDirection().multiplyScalar(3 + Math.random() * 4));
      spins.push(new THREE.Vector3(Math.random() * 7, Math.random() * 7, Math.random() * 7));
    }
    group.add(shards);

    const key = new THREE.DirectionalLight("#cdeeea", 2.4); key.position.set(3, 4, 6); scene.add(key);
    const rim = new THREE.DirectionalLight("#2FB7AE", 3); rim.position.set(-4, -2, -3); scene.add(rim);
    const glow = new THREE.PointLight("#2FB7AE", 0, 12); glow.position.set(0, 0, 3); scene.add(glow);
    scene.add(new THREE.AmbientLight("#163559", 0.6));

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(el);

    const pointer = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => { pointer.x = e.clientX / window.innerWidth - 0.5; pointer.y = e.clientY / window.innerHeight - 0.5; };
    window.addEventListener("pointermove", onMove, { passive: true });
    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);

    const dummy = new THREE.Object3D();
    const cur = { p: 0, rx: 0, ry: 0 };
    let raf = 0;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      cur.p += ((progress.current ?? 0) - cur.p) * 0.09;
      const p = cur.p;

      const assemble = smooth(0.02, 0.28, p);
      const split = smooth(0.36, 0.5, p) * (1 - smooth(0.62, 0.74, p));
      const run = smooth(0.72, 1, p);

      // Solid chevron fades in as the shards land; shards fade out.
      mat.opacity = smooth(0.78, 1, assemble) * 0.62;
      shards.visible = assemble < 1;
      if (shards.visible) {
        for (let i = 0; i < N; i++) {
          dummy.position.lerpVectors(starts[i], targets[i], assemble);
          dummy.rotation.set(spins[i].x * (1 - assemble), spins[i].y * (1 - assemble), spins[i].z * (1 - assemble));
          dummy.scale.setScalar(1 - smooth(0.85, 1, assemble));
          dummy.updateMatrix();
          shards.setMatrixAt(i, dummy.matrix);
        }
        shards.instanceMatrix.needsUpdate = true;
      }

      cur.ry += (-0.45 + pointer.x * 0.5 + run * Math.PI * 2 - cur.ry) * 0.08;
      cur.rx += (-0.1 + pointer.y * 0.3 - cur.rx) * 0.08;
      pieces.forEach((m, i) => {
        m.position.set((i - 1) * 1.55 * split, (i === 1 ? 0.15 : -0.05) * split, (i === 1 ? 0.3 : 0) * split);
        m.scale.setScalar(1 - split * 0.55);
        m.rotation.set(cur.rx, cur.ry + (i - 1) * 0.18 * split, 0);
        m.visible = i === 1 || split > 0.01;
      });
      shards.rotation.copy(pieces[1].rotation);
      group.position.y = Math.sin(now / 1200) * 0.08 + split * 0.25;
      group.scale.setScalar(1 + run * 0.12);
      glow.intensity = run * 18;

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      geo.dispose(); mat.dispose(); shardGeo.dispose(); shardMat.dispose(); envGeo.dispose(); envMat.dispose(); pmrem.dispose(); renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, [progress]);

  return <div ref={host} aria-hidden className="absolute inset-0 [&>canvas]:h-full [&>canvas]:w-full" />;
}
