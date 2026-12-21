"use client";
import { useEffect, useRef, useState } from "react";

/**
 * Silent looping cover video laid over the hero photo. The photo stays the first paint;
 * the video fades in once it plays. Skipped for reduced motion and data saver.
 */
export function HeroVideo({ name, position = "50% 50%" }: { name: string; position?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const [use, setUse] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (reduce || save) return;
    const t = window.setTimeout(() => setUse(true), 600); // after first paint, so the photo stays the LCP
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const v = ref.current; if (!use || !v) return;
    const small = window.matchMedia("(max-width: 767px)").matches;
    v.src = small ? `/video/${name}-960.mp4` : (v.canPlayType("video/webm") ? `/video/${name}.webm` : `/video/${name}.mp4`);
    v.play().catch(() => {});
  }, [use, name]);

  if (!use) return null;
  return (
    <video ref={ref} muted loop playsInline autoPlay aria-hidden preload="auto" onPlaying={() => setOn(true)}
      className="absolute inset-0 size-full object-cover transition-opacity duration-1000"
      style={{ objectPosition: position, opacity: on ? 1 : 0 }} />
  );
}
