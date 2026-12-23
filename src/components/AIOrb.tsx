"use client";
import { useEffect, useRef, useState } from "react";

/**
 * A glossy orb drawn by one shader (Three.js): navy shell, emerald and mint currents swirling
 * inside, a soft rim light and fine grain. Drifts slowly, leans toward the pointer, pauses off screen.
 */
export function AIOrb({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = host.current; if (!el) return;
    let disposed = false, cleanup = () => {};
    const io0 = new IntersectionObserver(async ([e]) => {
      if (!e.isIntersecting || disposed) return;
      io0.disconnect();
      const THREE = await import("three");
      if (disposed) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms = { uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) }, uMouse: { value: new THREE.Vector2(0, 0) } };
      const mat = new THREE.ShaderMaterial({
        uniforms, transparent: true,
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
        fragmentShader: `
          precision highp float; varying vec2 vUv; uniform float uTime; uniform vec2 uRes; uniform vec2 uMouse;
          float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
          float noise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
            return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y); }
          float fbm(vec2 p){ float v = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ v += a * noise(p); p *= 2.02; a *= 0.5; } return v; }
          void main(){
            float aspect = uRes.x / max(uRes.y, 1.0);
            vec2 p = vec2((vUv.x - 0.5) * aspect, vUv.y - 0.5);
            vec2 c = uMouse * 0.04 + vec2(0.0, 0.012 * sin(uTime * 0.6));
            float r = 0.42;
            vec2 d = (p - c) / r; float l = length(d);
            vec3 col = vec3(0.0);
            float alpha = 0.0;
            // outer glow
            float glow = exp(-max(l - 1.0, 0.0) * 3.2) * 0.55;
            col += vec3(0.03, 0.45, 0.36) * glow; alpha += glow * 0.8;
            if (l < 1.0) {
              vec3 n = vec3(d, sqrt(1.0 - l * l));
              vec2 q = n.xy * 1.6 + vec2(uTime * 0.05, -uTime * 0.035);
              float f = fbm(q + fbm(q * 1.7 + uTime * 0.08));
              vec3 deep = vec3(0.020, 0.055, 0.085);
              vec3 emerald = vec3(0.031, 0.478, 0.373);
              vec3 cyan = vec3(0.35, 0.88, 0.72);
              vec3 inner = mix(deep, emerald, smoothstep(0.25, 0.75, f));
              inner = mix(inner, cyan, smoothstep(0.62, 0.95, f) * (0.6 + 0.4 * n.x));
              vec3 L = normalize(vec3(-0.55, 0.6, 0.6));
              float diff = clamp(dot(n, L), 0.0, 1.0);
              float spec = pow(clamp(dot(reflect(-L, n), vec3(0, 0, 1)), 0.0, 1.0), 40.0);
              float fres = pow(1.0 - n.z, 2.6);
              vec3 s = inner * (0.35 + 0.85 * diff) + vec3(0.80, 1.0, 0.93) * spec * 0.9 + cyan * fres * 0.7;
              float edge = smoothstep(1.0, 0.985, l);
              col = mix(col, s, edge); alpha = mix(alpha, 1.0, edge);
            }
            col += (hash(vUv * uRes + uTime) - 0.5) * 0.035;
            gl_FragColor = vec4(col, alpha);
          }`,
      });
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
      const size = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); uniforms.uRes.value.set(w, h); };
      size(); const ro = new ResizeObserver(size); ro.observe(el);
      const target = new THREE.Vector2();
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); target.set((e.clientX - r.left) / r.width - 0.5, 0.5 - (e.clientY - r.top) / r.height).multiplyScalar(2); };
      window.addEventListener("pointermove", move, { passive: true });
      let raf = 0, visible = true; const t0 = performance.now();
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !reduce) loop(); }); io.observe(el);
      const loop = () => { cancelAnimationFrame(raf); if (!visible) return; uniforms.uTime.value = (performance.now() - t0) / 1000 + 3; uniforms.uMouse.value.lerp(target, 0.05); renderer.render(scene, camera); if (!reduce) raf = requestAnimationFrame(loop); };
      loop(); setOn(true);
      cleanup = () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", move); renderer.dispose(); mat.dispose(); renderer.domElement.remove(); };
    }, { rootMargin: "200px" });
    io0.observe(el);
    return () => { disposed = true; io0.disconnect(); cleanup(); };
  }, []);

  return <div ref={host} aria-hidden className={className} style={{ opacity: on ? 1 : 0, transition: "opacity 1.2s ease" }} />;
}
