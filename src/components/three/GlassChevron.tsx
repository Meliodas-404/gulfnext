"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Glass chevron (the GulfNext mark, extruded) rendered with three.js.
 * Tilts toward the pointer, floats gently and rotates with scroll progress.
 * Pauses when off screen and respects prefers-reduced-motion.
 */
export default function GlassChevron({ className }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 0, 9);

    // Simple gradient environment for reflections, no HDR download needed.
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    const envGeo = new THREE.SphereGeometry(10, 32, 16);
    const envMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {},
      vertexShader: "varying vec3 v; void main(){ v = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",
      fragmentShader: "varying vec3 v; void main(){ float t = v.y*.5+.5; vec3 c = mix(vec3(.02,.05,.12), vec3(.27,.69,.9), pow(t,2.)); c += vec3(.6,.85,1.)*smoothstep(.92,1.,dot(v, normalize(vec3(.6,.7,.4)))); gl_FragColor = vec4(c,1.); }",
    });
    envScene.add(new THREE.Mesh(envGeo, envMat));
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;

    // Chevron shape from the logo path (95 x 134 units), centred and scaled.
    const s = new THREE.Shape();
    s.moveTo(0, 0); s.lineTo(0, 33); s.lineTo(53, 67); s.lineTo(0, 101); s.lineTo(0, 134);
    s.lineTo(90, 76); s.quadraticCurveTo(100, 67, 90, 58); s.lineTo(0, 0);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 26, bevelEnabled: true, bevelThickness: 6, bevelSize: 4, bevelSegments: 6, curveSegments: 16 });
    geo.center();
    geo.scale(0.024, -0.024, 0.024);

    const mat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#7fcdf2"), metalness: 0, roughness: 0.08,
      transmission: 0.92, thickness: 1.4, ior: 1.45, clearcoat: 1, clearcoatRoughness: 0.05,
      attenuationColor: new THREE.Color("#2FB7AE"), attenuationDistance: 2.2, envMapIntensity: 1.4,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.rotation.set(-0.15, -0.5, 0.05);
    scene.add(mesh);

    const key = new THREE.DirectionalLight("#cdeeea", 2.2); key.position.set(3, 4, 5); scene.add(key);
    const rim = new THREE.DirectionalLight("#2FB7AE", 3); rim.position.set(-4, -2, -3); scene.add(rim);
    scene.add(new THREE.AmbientLight("#163559", 0.6));

    const resize = () => {
      const { clientWidth: w, clientHeight: h } = el;
      renderer.setSize(w, h, false);
      camera.aspect = w / h; camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(el);

    const target = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 0.8;
      target.y = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(el);

    const clock = new THREE.Clock();
    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      const t = clock.getElapsedTime();
      const scroll = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      if (!reduce) {
        mesh.rotation.y += (-0.5 + target.x + scroll * Math.PI * 1.2 - mesh.rotation.y) * 0.06;
        mesh.rotation.x += (-0.15 + target.y - mesh.rotation.x) * 0.06;
        mesh.position.y = Math.sin(t * 0.9) * 0.12;
      }
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onMove);
      geo.dispose(); mat.dispose(); envGeo.dispose(); envMat.dispose(); pmrem.dispose(); renderer.dispose();
      el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={host} className={className} aria-hidden />;
}
