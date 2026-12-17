// Brand colour grade for site imagery. Identical colour treatment to scripts/brand-grade-dir.mjs
// (used for the Paper file), so the website and the design file match.
// Mid and bright blues lean to brand teal (deep navy kept), then a split tone: shadows toward navy 900,
// highlights toward sand 100. Plus Lanczos upscale, light sharpen, WebP q88.
// Usage: node scripts/brand-grade.mjs <sourceDir>
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const [src] = process.argv.slice(2);
const out = "public/img";
const skip = /^(logo-|bb-|beto-avatar|joya-gov-blue|joya-hotel-blue)/; // product art keeps its own branding
const NAVY = [11, 31, 58], SAND = [241, 235, 221];

export function gradePixels(data) {
  for (let i = 0; i < data.length; i += 3) {
    let r = data[i], g = data[i + 1], b = data[i + 2];
    const lum0 = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    if (b > r + 12 && b > g) {
      const w = Math.min(1, Math.max(0, (lum0 - 0.18) / 0.3));
      const d = b - g; g = g + d * 0.65 * w; b = b - d * 0.2 * w; r = r * (1 - 0.05 * w);
    }
    const l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, a = 0.16;
    data[i] = r + (NAVY[0] + (SAND[0] - NAVY[0]) * l - r) * a;
    data[i + 1] = g + (NAVY[1] + (SAND[1] - NAVY[1]) * l - g) * a;
    data[i + 2] = b + (NAVY[2] + (SAND[2] - NAVY[2]) * l - b) * a;
  }
}

if (src) {
  const done = [];
  for (const f of fs.readdirSync(src).filter((f) => /\.(png|webp)$/.test(f))) {
    const name = f.replace(/\.(png|webp)$/, "");
    if (skip.test(name)) continue;
    const p = path.join(src, f);
    const meta = await sharp(p).metadata();
    const wide = meta.width >= meta.height * 1.2;
    const target = Math.min(wide ? 2400 : 1600, Math.round(meta.width * 2));
    const { data, info } = await sharp(p).resize({ width: target, kernel: "lanczos3" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    gradePixels(data);
    await sharp(data, { raw: info }).sharpen({ sigma: 0.6 }).webp({ quality: 88, effort: 6 }).toFile(path.join(out, name + ".webp"));
    done.push(name);
  }
  console.log(done.length, "graded");
}
