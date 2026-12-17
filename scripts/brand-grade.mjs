// Brand colour grade for site imagery (Dec 2026 palette).
// Renders: blue glass -> brand teal via hue shift. Photos: split tone, shadows toward navy 900,
// highlights toward sand 100, skin and natural hues kept. All: Lanczos upscale + light sharpen, WebP q88.
// Usage: node scripts/brand-grade.mjs <sourceDir>
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = process.argv[2];
const out = "public/img";
const renders = new Set("home-hero-chevron home-cta-riyadh services-hero chevron-glass chevron-shards chevron-three practice-ai practice-cloud practice-security practice-software svc-ai-chip svc-cloud svc-code svc-shield svc-teams-glass case-control-room industries-banking insights-book about-hero".split(" "));
const skip = /^(logo-|bb-|beto-avatar|joya-gov-blue|joya-hotel-blue)/; // product art keeps its own branding
const NAVY = [11, 31, 58], SAND = [241, 235, 221];

async function grade(file) {
  const name = path.basename(file).replace(/\.(png|webp)$/, "");
  if (skip.test(name)) return null;
  const meta = await sharp(file).metadata();
  const wide = meta.width >= meta.height * 1.2;
  const target = Math.min(wide ? 2400 : 1600, Math.round(meta.width * 2));
  let img = sharp(file).resize({ width: target, kernel: "lanczos3" });
  if (renders.has(name)) img = img.modulate({ hue: -28, saturation: 0.92 });
  const { data, info } = await img.removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const photo = !renders.has(name);
  const a = photo ? 0.2 : 0.08; // photos get a stronger split tone
  for (let i = 0; i < data.length; i += 3) {
    let r = data[i], g = data[i + 1], b = data[i + 2];
    // Photos: cold blue (sky, glass, LED) leans to brand teal; warm and skin hues are untouched.
    if (photo && b > r + 12 && b > g) {
      const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
      const w = Math.min(1, Math.max(0, (lum - 0.3) / 0.3)); // skip dark navy fabric and shadows
      const d = b - g; g = g + d * 0.6 * w; b = b - d * 0.2 * w; r = r * (1 - 0.04 * w);
    }
    const l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    // smooth split: shadows pull to navy, highlights to sand, mid tones mostly untouched
    const tr = NAVY[0] + (SAND[0] - NAVY[0]) * l, tg = NAVY[1] + (SAND[1] - NAVY[1]) * l, tb = NAVY[2] + (SAND[2] - NAVY[2]) * l;
    data[i] = r + (tr - r) * a; data[i + 1] = g + (tg - g) * a; data[i + 2] = b + (tb - b) * a;
  }
  await sharp(data, { raw: info }).sharpen({ sigma: 0.6 }).webp({ quality: 88, effort: 6 }).toFile(path.join(out, name + ".webp"));
  return `${name} ${info.width}x${info.height}${renders.has(name) ? " render" : ""}`;
}

const files = fs.readdirSync(src).filter((f) => /\.(png|webp)$/.test(f)).map((f) => path.join(src, f));
const done = (await Promise.all(files.map(grade))).filter(Boolean);
console.log(done.length, "graded\n" + done.join("\n"));
