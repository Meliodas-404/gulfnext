"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const GlassChevron = dynamic(() => import("./GlassChevron"), { ssr: false });

/** Loads three.js only on capable, larger screens after the page is idle. */
export function LazyChevron({ className, fallback }: { className?: string; fallback?: React.ReactNode }) {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const big = window.matchMedia("(min-width: 1024px)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (!big || reduce || conn?.saveData) return;
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void) => number }).requestIdleCallback;
    const id = idle ? idle(() => setOk(true)) : window.setTimeout(() => setOk(true), 1200);
    return () => { if (!idle) clearTimeout(id); };
  }, []);
  return ok ? <GlassChevron className={className} /> : <>{fallback}</>;
}
