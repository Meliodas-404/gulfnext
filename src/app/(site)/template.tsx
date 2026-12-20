"use client";
/**
 * Page change (Round 2 brief): a soft fade under 0.3 s, never a full screen splash.
 * CSS only, so it costs no JavaScript and is skipped for "reduce motion" visitors.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-fade">{children}</div>;
}
