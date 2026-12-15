// Full page screenshots of every route for visual QA.
// Usage: node scripts/shots.mjs <outDir> <width> <theme> [route...]
import { chromium } from "playwright-core";
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const [out = "shots", w = "1440", theme = "dark", ...only] = process.argv.slice(2);
const routes = only.length ? only : [
  "/", "/services", "/industries", "/about", "/contact", "/partners",
  "/platforms/joya", "/platforms/business-brain", "/platforms/beto",
  "/case-studies", "/case-studies/ai-dispatch-routing-uae", "/insights", "/insights/arabic-ai-2027",
  "/careers", "/careers/senior-ai-engineer-arabic-nlp", "/legal", "/thank-you", "/ar", "/missing-page",
];
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const ctx = await browser.newContext({ viewport: { width: +w, height: 900 }, reducedMotion: "reduce", deviceScaleFactor: 1 });
await ctx.addInitScript((t) => {
  localStorage.setItem("gn-theme", t);
  localStorage.setItem("gn-consent", "{}");
  sessionStorage.setItem("gn-loaded", "1");
}, theme);
const page = await ctx.newPage();
for (const r of routes) {
  await page.goto("http://localhost:3000" + r, { waitUntil: "networkidle" });
  // Scroll through so lazy images load, then return to the top.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 80)); }
    window.scrollTo(0, 0);
  });
  await page.waitForLoadState("networkidle");
  await page.waitForTimeout(400);
  const buf = await page.screenshot({ fullPage: true });
  const name = (r === "/" ? "home" : r.slice(1).replace(/\//g, "_")) + `-${w}-${theme}.jpg`;
  await sharp(buf).resize({ width: Math.min(+w, 720) }).jpeg({ quality: 70 }).toFile(`${out}/${name}`);
  console.log(name);
}
await browser.close();
