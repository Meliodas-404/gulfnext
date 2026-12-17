import clsx from "clsx";
import { socials } from "@/lib/site";

const paths: Record<string, string> = {
  LinkedIn: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z",
  Facebook: "M14 8.5V6.6c0-.9.6-1.1 1-1.1h2.6V1.6L14 1.5c-3.9 0-4.8 2.9-4.8 4.8v2.2H6.8v4H9.2V22.5h4.8V12.5h3.2l.4-4z",
  Instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.7a5.1 5.1 0 1 0 0 10.2 5.1 5.1 0 0 0 0-10.2zm0 8.4a3.3 3.3 0 1 1 0-6.6 3.3 3.3 0 0 1 0 6.6zm5.3-9.8a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z",
  YouTube: "M23 7s-.2-1.6-.9-2.3c-.9-.9-1.9-.9-2.3-1C16.6 3.5 12 3.5 12 3.5s-4.6 0-7.8.2c-.4.1-1.4.1-2.3 1C1.2 5.4 1 7 1 7S.8 8.9.8 10.8v1.8c0 1.9.2 3.8.2 3.8s.2 1.6.9 2.3c.9.9 2 .9 2.5 1 1.8.2 7.6.2 7.6.2s4.6 0 7.8-.2c.4-.1 1.4-.1 2.3-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.8C23.2 8.9 23 7 23 7zM9.7 14.9V8.4l6.1 3.3z",
  "X (Twitter)": "M18.2 2h3.4l-7.4 8.5L23 22h-6.8l-5.3-7-6.1 7H1.4l7.9-9L1 2h7l4.8 6.4zm-1.2 18h1.9L7.1 3.9H5.1z",
};

/** The five official social profiles as labelled icon links (new tab, noopener). */
export function Socials({ className, tone = "light", locale = "en" }: { className?: string; tone?: "light" | "dark"; locale?: "en" | "ar" }) {
  return (
    <ul className={clsx("flex flex-wrap items-center gap-2", className)} aria-label={locale === "ar" ? "جلف نكست ديجيتال على وسائل التواصل" : "GulfNext Digital on social media"}>
      {socials.map((s) => (
        <li key={s.label}>
          <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={locale === "ar" ? `جلف نكست ديجيتال على ${s.label} (يفتح في علامة تبويب جديدة)` : `GulfNext Digital on ${s.label} (opens in a new tab)`}
            className={clsx("flex size-10 items-center justify-center rounded-sm border transition-colors",
              tone === "dark" ? "border-white/20 text-white hover:border-[#2FB7AE] hover:text-[#2FB7AE]" : "border-line text-fg hover:border-accent hover:text-accent")}>
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden><path d={paths[s.label]} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
