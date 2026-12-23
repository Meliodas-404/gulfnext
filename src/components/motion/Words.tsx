import type { ReactNode } from "react";

/** Splits a sentence into words that light up as the user scrolls. Use `<Hl>` for emerald words. */
export function Words({ parts, className }: { parts: (string | { hl: string })[]; className?: string }) {
  const nodes: ReactNode[] = [];
  parts.forEach((p, i) => {
    const text = typeof p === "string" ? p : p.hl;
    const hl = typeof p !== "string";
    text.split(" ").filter(Boolean).forEach((w, j) => {
      nodes.push(
        <span key={`${i}-${j}`} data-w className={hl ? "text-primary" : undefined}>{w} </span>,
      );
    });
  });
  return <p data-words className={className}>{nodes}</p>;
}
