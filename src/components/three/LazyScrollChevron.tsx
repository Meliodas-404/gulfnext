"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const ScrollChevron = dynamic(() => import("./ScrollChevron"), { ssr: false });

/** Mounts the scroll travelling chevron only on large screens with motion allowed. */
export function LazyScrollChevron() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => setOk(mq.matches && !conn?.saveData);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return ok ? <ScrollChevron /> : null;
}
