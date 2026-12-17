"use client";
import { useEffect } from "react";

/** Fires the lead conversion event once, then clears the flag so a reload does not count twice. */
export function ConversionPing() {
  useEffect(() => {
    try {
      const form = sessionStorage.getItem("gn-lead");
      if (!form) return;
      sessionStorage.removeItem("gn-lead");
      window.gnTrack?.("conversion", { form });
    } catch {
      /* storage blocked: nothing to report */
    }
  }, []);
  return null;
}
