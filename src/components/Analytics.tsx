"use client";
import { useEffect } from "react";

/**
 * GA4, loaded only after the visitor accepts analytics cookies (as the privacy policy promises).
 * Set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXX) in Vercel to switch it on. Exposes window.gnTrack().
 */
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void; gnTrack?: (event: string, params?: Record<string, unknown>) => void }
}

function consented() {
  try { return !!JSON.parse(localStorage.getItem("gn-consent") || "null")?.analytics; } catch { return false; }
}

function load() {
  if (!GA_ID || window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  window.gtag("js", new Date());
  window.gtag("config", GA_ID, { anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

export function Analytics() {
  useEffect(() => {
    window.gnTrack = (event, params) => { if (window.gtag && consented()) window.gtag("event", event, params); };
    if (consented()) load();
    const onConsent = () => { if (consented()) load(); };
    window.addEventListener("gn:consent", onConsent);

    // Conversions: phone, WhatsApp and email clicks anywhere on the site.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href") || "";
      if (href.startsWith("tel:")) window.gnTrack?.("phone_click", { link_url: href });
      else if (href.includes("wa.me")) window.gnTrack?.("whatsapp_click", { link_url: href });
      else if (href.startsWith("mailto:")) window.gnTrack?.("email_click", { link_url: href });
    };
    document.addEventListener("click", onClick);
    return () => { window.removeEventListener("gn:consent", onConsent); document.removeEventListener("click", onClick); };
  }, []);
  return null;
}
