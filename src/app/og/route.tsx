import { ImageResponse } from "next/og";
import { site } from "@/lib/site";
import { MARK_ARROW, MARK_BOX, MARK_G } from "@/components/brand";

export const runtime = "edge";

async function font(weight: number) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Outfit:wght@${weight}`, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1) AppleWebKit/534" } })).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch { return null; }
}

/** Branded 1200×630 share banner. /og?t=Title&e=EYEBROW */
export async function GET(req: Request) {
  const { searchParams, origin } = new URL(req.url);
  const title = (searchParams.get("t") || "Engineering what's next.").slice(0, 90);
  const eyebrow = (searchParams.get("e") || "AI · Software · Cloud · Cybersecurity").slice(0, 60);
  const [medium, bold] = await Promise.all([font(500), font(700)]);
  const fonts = [
    ...(medium ? [{ name: "Outfit", data: medium, weight: 500 as const }] : []),
    ...(bold ? [{ name: "Outfit", data: bold, weight: 700 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#FFFFFF", fontFamily: "Outfit", color: "#0C1B29" }}>
        {/* brand mark panel */}
        <div style={{ position: "absolute", right: 0, top: 0, width: 470, height: 630, display: "flex", alignItems: "center", justifyContent: "center", background: "#0C1B29" }}>
          <svg width="270" height="274" viewBox={MARK_BOX}><path d={MARK_G} fill="#FFFFFF" /><path d={MARK_ARROW} fill="#0BB58C" /></svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 730, height: "100%" }}>
          {/* Official logo artwork (PNG: the image renderer cannot read WebP) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${origin}/brand/gulfnext-logo-2026.png`} width={274} height={62} alt="GulfNext Digital" />
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ fontSize: 18, letterSpacing: 4, color: "#087A5F", textTransform: "uppercase" }}>{eyebrow}</div>
            <div style={{ fontSize: title.length > 48 ? 54 : 66, fontWeight: 500, lineHeight: 1.06, letterSpacing: -2 }}>{title}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: "#5A6A7E" }}>
            <span>Engineering what&apos;s next</span>
            <span>{new URL(site.url).hostname}</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable" } },
  );
}
