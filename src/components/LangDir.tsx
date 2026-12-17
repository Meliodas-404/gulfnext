"use client";
import { useEffect } from "react";

/** Keeps <html lang dir> in sync when navigating between the English and Arabic sites. */
export function LangDir({ lang }: { lang: "en" | "ar" }) {
  useEffect(() => {
    const d = document.documentElement;
    d.lang = lang;
    d.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  return null;
}
