// Re-grade site photos from the old teal tint to the GulfNext brand blue (#43B2E5, from the logo).
// Only cyan and teal tones move (toward the logo's blue ratio); neutrals, skin, sand and navy are untouched.
// Skips product art, logos, leadership portraits and the client supplied hero photos.
// Usage: node scripts/brand-blue-regrade.mjs [--preview outDir] [files...]
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const dir = "public/img";
const skip = /^(logo-|bb-|beto-|joya-gov-blue|joya-hotel-blue|home-hero-|services-hero-)/;
const args = process.argv.slice(2);
const pi = args.indexOf("--preview");
const preview = pi >= 0 ? args.splice(pi, 2)[1] : null;
const files = args.length ? args : fs.readdirSync(dir).filter((f) => f.endsWith(".webp") && !skip.test(f));

function regrade(data, ch) {
  for (let i = 0; i < data.length; i += ch) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const cool = Math.min(g, b) - r;              // how cyan/teal the pixel is
    if (cool < 8 || g < b * 0.86) continue;       // already blue, or not a cool tone
    const w = Math.min(1, (cool - 8) / 50);       // weight: stronger for stronger teal
    const tg = b * 0.78;                          // logo blue keeps green at about 78% of blue
    const ng = g - (g - tg) * 0.7 * w;
    const nb = Math.min(255, b + (g - b > 0 ? (g - b) * 0.45 : 0) * w + 6 * w);
    data[i + 1] = ng; data[i + 2] = nb; data[i] = r * (1 - 0.06 * w);
  }
}

let n = 0;
for (const f of files) {
  const p = path.join(dir, f);
  const { data, info } = await sharp(p).raw().toBuffer({ resolveWithObject: true });
  regrade(data, info.channels);
  const outP = preview ? path.join(preview, f) : p + ".tmp";
  await sharp(data, { raw: info }).webp({ quality: 90, effort: 6, alphaQuality: 100 }).toFile(outP);
  if (!preview) fs.renameSync(outP, p);
  n++;
}
console.log(n, preview ? "previewed" : "regraded");
