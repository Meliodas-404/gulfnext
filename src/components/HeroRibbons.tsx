"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Flowing light ribbons in brand emerald, drawn by one full-screen shader (Three.js).
 * Starts after first paint, pauses when the hero is off screen, bends toward the pointer,
 * and renders a single still frame for reduce motion.
 */
export function HeroRibbons() {
  const host = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = host.current; if (!el) return;
    let disposed = false;
    let cleanup = () => {};
    const start = async () => {
      const THREE = await import("three");
      if (disposed || !el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      const uniforms = {
        uTime: { value: 0 }, uRes: { value: new THREE.Vector2(1, 1) },
        uMouse: { value: new THREE.Vector2(0.6, 0.45) }, uRtl: { value: el.closest("[dir=rtl]") ? 1 : 0 },
      };
      const mat = new THREE.ShaderMaterial({
        uniforms, transparent: true,
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
        fragmentShader: `
          precision highp float;
          varying vec2 vUv; uniform float uTime; uniform vec2 uRes; uniform vec2 uMouse; uniform float uRtl;
          float band(vec2 p, float off, float amp, float freq, float speed, float width){
            float y = off + amp * sin(p.x * freq + uTime * speed) + 0.35 * amp * sin(p.x * freq * 2.3 - uTime * speed * 1.4);
            float d = abs(p.y - y);
            return width / (d + width * 0.6);
          }
          void main(){
            vec2 uv = vUv; if (uRtl > 0.5) uv.x = 1.0 - uv.x;
            float aspect = uRes.x / max(uRes.y, 1.0);
            vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);
            vec2 m = vec2((uMouse.x - 0.5) * aspect, uMouse.y - 0.5);
            float pull = exp(-dot(p - m, p - m) * 3.0);
            p.y += pull * 0.06 * sin(uTime * 0.8);
            p = mat2(cos(-0.32), -sin(-0.32), sin(-0.32), cos(-0.32)) * p;
            float g = 0.0;
            for (int i = 0; i < 7; i++) {
              float fi = float(i);
              g += band(p, 0.04 + fi * 0.018, 0.12 + fi * 0.012, 1.6 + fi * 0.22, 0.22 + fi * 0.035, 0.0016 + fi * 0.0005) * (1.0 - fi * 0.1);
            }
            float haze = band(p, 0.06, 0.13, 1.7, 0.2, 0.04) * 0.35;
            vec3 deep = vec3(0.027, 0.071, 0.110);
            vec3 emerald = vec3(0.031, 0.478, 0.373);
            vec3 cyan = vec3(0.043, 0.710, 0.549);
            vec3 col = deep;
            col += emerald * haze;
            col += mix(emerald, cyan, clamp(g * 0.25, 0.0, 1.0)) * g * 0.22;
            col += vec3(0.86, 1.0, 0.95) * pow(clamp(g * 0.12, 0.0, 1.0), 3.0);
            float vign = smoothstep(1.25, 0.2, length(vec2((uv.x - 0.5) * 1.2, uv.y - 0.55)));
            col *= mix(0.55, 1.0, vign);
            gl_FragColor = vec4(col, 1.0);
          }`,
      });
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));
      const size = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h, false); uniforms.uRes.value.set(w, h); };
      size();
      const ro = new ResizeObserver(size); ro.observe(el);
      const target = new THREE.Vector2(0.6, 0.45);
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); target.set((e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height); };
      window.addEventListener("pointermove", move, { passive: true });
      let raf = 0, visible = true, t0 = performance.now();
      const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !reduce) { t0 = performance.now() - uniforms.uTime.value * 1000; loop(); } });
      io.observe(el);
      const loop = () => {
        cancelAnimationFrame(raf);
        if (!visible) return;
        uniforms.uTime.value = (performance.now() - t0) / 1000;
        uniforms.uMouse.value.lerp(target, 0.04);
        renderer.render(scene, camera);
        if (!reduce) raf = requestAnimationFrame(loop);
      };
      uniforms.uTime.value = 6.0; loop();
      setOn(true);
      cleanup = () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); window.removeEventListener("pointermove", move); renderer.dispose(); mat.dispose(); renderer.domElement.remove(); };
    };
    const id = window.setTimeout(start, 120);
    return () => { disposed = true; window.clearTimeout(id); cleanup(); };
  }, []);

  return <div ref={host} aria-hidden className="absolute inset-0 transition-opacity duration-[1200ms]" style={{ opacity: on ? 1 : 0 }} />;
}
