import sharp from "sharp";
import { readdirSync, unlinkSync } from "node:fs";
const dir = new URL("../public/img/", import.meta.url).pathname;
for (const f of readdirSync(dir)) {
  if (!/\.png$/i.test(f)) continue;
  const out = f.replace(/\.png$/i, ".webp");
  await sharp(dir + f).resize({ width: 2000, withoutEnlargement: true }).webp({ quality: 78 }).toFile(dir + out);
  unlinkSync(dir + f);
}
console.log("done");
