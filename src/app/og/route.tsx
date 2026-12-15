import { ImageResponse } from "next/og";

export const runtime = "edge";

const CHEV = "M0 0 L0 33 L53 67 L0 101 L0 134 L90 76 Q100 67 90 58 Z";

async function font(weight: number) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=Montserrat:wght@${weight}`, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 6.1) AppleWebKit/534" } })).text();
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch { return null; }
}

/** Branded 1200×630 share banner. /og?t=Title&e=EYEBROW */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const title = (searchParams.get("t") || "Engineering what's next.").slice(0, 90);
  const eyebrow = (searchParams.get("e") || "AI · Software · Cloud · Cybersecurity").slice(0, 60);
  const [medium, bold] = await Promise.all([font(500), font(800)]);
  const fonts = [
    ...(medium ? [{ name: "Montserrat", data: medium, weight: 500 as const }] : []),
    ...(bold ? [{ name: "Montserrat", data: bold, weight: 800 as const }] : []),
  ];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#F2F0ED", fontFamily: "Montserrat", color: "#0C0D10" }}>
        {/* glass chevron panel */}
        <div style={{ position: "absolute", right: 0, top: 0, width: 470, height: 630, display: "flex", alignItems: "center", justifyContent: "center", background: "radial-gradient(70% 60% at 50% 45%, #0B2A5C 0%, #05070D 78%)" }}>
          <svg width="230" height="310" viewBox="-4 -4 104 142">
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#E6F6FF" />
                <stop offset="0.45" stopColor="#45B1E5" />
                <stop offset="1" stopColor="#0B5FB8" />
              </linearGradient>
            </defs>
            <path d={CHEV} fill="url(#g)" stroke="#C9E6F7" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 730, height: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <svg width="22" height="30" viewBox="0 0 100 134"><path d={CHEV} fill="#0C0D10" /></svg>
            <div style={{ display: "flex", fontSize: 30, fontWeight: 800, letterSpacing: -1 }}>
              <span style={{ color: "#0A5AAD" }}>G</span>ulf<span style={{ color: "#0A5AAD" }}>N</span>ext
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ fontSize: 18, letterSpacing: 4, color: "#0A5AAD", textTransform: "uppercase" }}>{eyebrow}</div>
            <div style={{ fontSize: title.length > 48 ? 54 : 66, fontWeight: 500, lineHeight: 1.06, letterSpacing: -2 }}>{title}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: "#55585F" }}>
            <span>Dubai · Riyadh</span>
            <span>gulfnext.vercel.app</span>
          </div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts, headers: { "Cache-Control": "public, max-age=86400, s-maxage=31536000, immutable" } },
  );
}
