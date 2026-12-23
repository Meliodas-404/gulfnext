"use client";
import clsx from "clsx";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";

export type OrbitItem = { id: string; label: string; icon: ReactNode };

const RINGS = [0.5, 0.74, 1, 1.34, 1.76, 2.3, 3];
const TAU = Math.PI * 2;
const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Specks of light that run along the rings. Fixed values, so they are the same on every visit. */
const SPECKS = Array.from({ length: 34 }, (_, i) => ({
  ring: RINGS[1 + (i * 5) % 6], a: (i * 2.399) % TAU, speed: (0.1 + ((i * 7) % 10) / 45) * (i % 4 ? 1 : -1), size: 0.8 + ((i * 3) % 5) * 0.35,
}));

/**
 * A deep, tilted orbit that fills its parent. The hub floats in the middle; items pass behind it, small and dim,
 * and come round to the front, large and bright. `goal` is the item wanted at the front (it may run past the item
 * count, or be a fraction while scrolling); the wheel eases toward it. Nothing runs while it is off screen.
 *
 * `anchorClass` places an invisible box: the orbit is centred on it and as wide as it.
 */
export function OrbitScene({ items, hub, goal, onFront, onPick, anchorClass, tone = "brand", labels = "all" }: {
  items: OrbitItem[]; hub: ReactNode; goal: RefObject<number>; onFront: (i: number) => void; onPick: (i: number) => void;
  anchorClass: string; tone?: "brand" | "light"; labels?: "all" | "wide";
}) {
  const root = useRef<HTMLDivElement>(null);
  const anchor = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const hubEl = useRef<HTMLDivElement>(null);
  const front = useRef(onFront);
  useEffect(() => { front.current = onFront; });

  useEffect(() => {
    const el = root.current, box = anchor.current, cv = canvas.current, hb = hubEl.current;
    const ctx = cv?.getContext("2d");
    if (!el || !box || !cv || !hb || !ctx) return;
    const nodes = [...el.querySelectorAll<HTMLElement>("[data-orbit-node]")], n = nodes.length;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, cx = 0, cy = 0, R = 0, cur = goal.current, last = -1, raf = 0, before = 0, time = 0;
    let px = 0, py = 0, tx = 0, ty = 0; // pointer, eased and wanted

    const size = () => {
      const r = el.getBoundingClientRect(), a = box.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
      W = r.width; H = r.height; R = a.width / 2; cx = a.left - r.left + R; cy = a.top - r.top + a.height / 2;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      el.style.setProperty("--orbit-r", `${R}px`);
    };

    const draw = () => {
      const tilt = 0.4 + py * 0.07, ox = cx + px * R * 0.05, oy = cy + py * R * 0.03;
      ctx.clearRect(0, 0, W, H);
      const ring = (f: number, alpha: number, w: number) => {
        ctx.beginPath(); ctx.ellipse(ox, oy, R * f, R * f * tilt, 0, 0, TAU);
        ctx.strokeStyle = `rgba(122,201,178,${alpha})`; ctx.lineWidth = w; ctx.stroke();
      };
      RINGS.forEach((f) => ring(f, f === 1 ? 0.35 : 0.2 / Math.max(0.8, f * 0.8), 1));
      // ripples running outward from the hub
      for (let k = 0; k < 3; k++) { const q = mod(time / 4.2 + k / 3, 1); ring(0.25 + q * 2.6, (1 - q) ** 2 * 0.5, 1 + (1 - q) * 2); }
      // the main orbit: a band of light, brightest at the front
      for (let k = 0; k < 90; k++) {
        const a = (k / 90) * TAU, d = (Math.sin(a) + 1) / 2;
        ctx.beginPath(); ctx.ellipse(ox, oy, R, R * tilt, 0, a, a + TAU / 88);
        ctx.strokeStyle = `rgba(11,181,140,${0.12 + d ** 3 * 0.8})`; ctx.lineWidth = 1.5 + d ** 2 * 7; ctx.stroke();
      }
      // specks with a short tail
      for (const s of SPECKS) {
        const a = s.a + time * s.speed, dir = Math.sign(s.speed);
        const d = (Math.sin(a) + 1) / 2, len = 0.028;
        for (let k = 0; k < 8; k++) {
          const b0 = a - dir * k * len, b1 = b0 - dir * len;
          ctx.beginPath(); ctx.ellipse(ox, oy, R * s.ring, R * s.ring * tilt, 0, b0, b1, dir > 0);
          ctx.strokeStyle = `rgba(150,235,208,${(0.2 + d * 0.6) * (1 - k / 8) ** 1.6})`; ctx.lineWidth = s.size * (0.6 + d) * 1.3; ctx.stroke();
        }
        ctx.beginPath(); ctx.arc(ox + Math.cos(a) * R * s.ring, oy + Math.sin(a) * R * s.ring * tilt, s.size * (0.6 + d) * 1.1, 0, TAU);
        ctx.fillStyle = `rgba(225,255,246,${0.35 + d * 0.6})`; ctx.fill();
      }
      nodes.forEach((node, i) => {
        const a = ((i - cur) / n) * TAU, d = (Math.cos(a) + 1) / 2, near = Math.max(0, 1 - Math.abs(mod(i - cur + n / 2, n) - n / 2));
        node.style.transform = `translate(-50%,-50%) translate(${ox + Math.sin(a) * R}px,${oy + Math.cos(a) * R * tilt}px) scale(${0.5 + d * 0.42 + near * 0.33})`;
        node.toggleAttribute("data-front", near > 0.6); // its name is already written large
        node.style.opacity = String(0.4 + d * 0.6);
        node.style.zIndex = String(10 + Math.round(d * 20));
      });
      hb.style.transform = `translate(-50%,-50%) translate(${ox + px * R * 0.03}px,${oy - R * 0.12 + Math.sin(time * 1.1) * R * 0.012}px)`;
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - before) / 1000); before = now; time += dt;
      cur += (goal.current - cur) * (1 - Math.exp(-dt * 6));
      px += (tx - px) * (1 - Math.exp(-dt * 4)); py += (ty - py) * (1 - Math.exp(-dt * 4));
      report(); draw(); raf = requestAnimationFrame(frame);
    };
    const report = () => { const f = mod(Math.round(cur), n); if (f !== last) { last = f; front.current(f); } };

    size(); draw(); report();
    const ro = new ResizeObserver(() => { size(); draw(); }); ro.observe(el);
    if (still) { // no motion: jump straight to whatever is asked for
      const id = setInterval(() => { if (cur !== goal.current) { cur = Math.round(goal.current); report(); draw(); } }, 120);
      return () => { clearInterval(id); ro.disconnect(); };
    }
    const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const r = el.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width) * 2 - 1; ty = ((e.clientY - r.top) / r.height) * 2 - 1; };
    el.addEventListener("pointermove", move);
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) { before = performance.now(); raf = requestAnimationFrame(frame); } });
    io.observe(el);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); el.removeEventListener("pointermove", move); };
  }, [goal, items.length]);

  return (
    <div ref={root} className={clsx("orbit-scene absolute inset-0", tone === "light" && "is-light", labels === "wide" && "labels-wide")}>
      <div ref={anchor} aria-hidden className={clsx("pointer-events-none absolute", anchorClass)} />
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
      <div ref={hubEl} aria-hidden className="orbit-hub"><span>{hub}</span></div>
      <ul>
        {items.map((x, i) => (
          <li key={x.id} data-orbit-node className="orbit-node">
            <button type="button" onClick={() => onPick(i)} aria-label={x.label}>
              <span className="orbit-disc">{x.icon}</span>
              <span aria-hidden className="orbit-label">{x.label}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
