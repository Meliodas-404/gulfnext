// Grade every image in a folder with the brand grade (no resize). Skips transparent and tiny images.
// Usage: node scripts/brand-grade-dir.mjs <in> <out>
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
const [src, out] = process.argv.slice(2);
const NAVY = [11, 31, 58], SAND = [241, 235, 221];
let n = 0, skipped = [];
for (const f of fs.readdirSync(src)) {
  const p = path.join(src, f);
  let meta; try { meta = await sharp(p).metadata(); } catch { skipped.push(f + " (unreadable)"); continue; }
  if (meta.hasAlpha || meta.width < 300) { skipped.push(f); continue; }
  const { data, info } = await sharp(p).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 3) {
    let r = data[i], g = data[i + 1], b = data[i + 2];
    const lum0 = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    if (b > r + 12 && b > g) {
      const w = Math.min(1, Math.max(0, (lum0 - 0.18) / 0.3)); // mid and bright blues -> teal; deep navy kept
      const d = b - g; g = g + d * 0.65 * w; b = b - d * 0.2 * w; r = r * (1 - 0.05 * w);
    }
    const l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255, a = 0.16;
    data[i] = r + (NAVY[0] + (SAND[0] - NAVY[0]) * l - r) * a;
    data[i + 1] = g + (NAVY[1] + (SAND[1] - NAVY[1]) * l - g) * a;
    data[i + 2] = b + (NAVY[2] + (SAND[2] - NAVY[2]) * l - b) * a;
  }
  await sharp(data, { raw: info }).webp({ quality: 90 }).toFile(path.join(out, f.replace(/\.\w+$/, ".webp")));
  n++;
}
console.log(n, "graded;", skipped.length, "skipped:", skipped.join(", "));
