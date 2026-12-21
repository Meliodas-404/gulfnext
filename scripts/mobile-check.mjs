import { chromium } from "playwright-core";
const ALL = ["/", "/services", "/industries", "/industries/banking", "/industries/retail", "/about", "/about/leadership", "/contact", "/partners", "/platforms/joya", "/platforms/business-brain", "/platforms/beto", "/case-studies", "/case-studies/ai-dispatch-routing-uae", "/insights", "/insights/arabic-ai-2027", "/careers", "/careers/senior-ai-engineer-arabic-nlp", "/legal", "/thank-you"];
const routes = process.env.AR ? ALL.map((r) => (r === "/" ? "/ar" : "/ar" + r)) : ["/", "/services", "/industries", "/industries/banking", "/industries/retail", "/about", "/about/leadership", "/contact", "/partners", "/platforms/joya", "/platforms/business-brain", "/platforms/beto", "/case-studies", "/case-studies/ai-dispatch-routing-uae", "/insights", "/insights/arabic-ai-2027", "/careers", "/careers/senior-ai-engineer-arabic-nlp", "/legal", "/thank-you", "/nope"];
const W = +(process.argv[2] || 390);
const b = await chromium.launch({ channel: "chrome", headless: true });
const ctx = await b.newContext({ viewport: { width: W, height: 1024 }, reducedMotion: "reduce", isMobile: true, hasTouch: true });
await ctx.addInitScript(() => { localStorage.setItem("gn-consent", "{}"); sessionStorage.setItem("gn-loaded", "1"); });
const p = await ctx.newPage();
for (const r of routes) {
  await p.goto("http://localhost:3000" + r, { waitUntil: "load" }); await p.waitForTimeout(800);
  const res = await p.evaluate(() => {
    const W = document.documentElement.clientWidth;
    const over = [...document.querySelectorAll("body *")].filter((e) => { const rc = e.getBoundingClientRect(); return rc.width > 0 && (rc.right > W + 1 || rc.left < -1) && getComputedStyle(e).position !== "fixed"; })
      .filter((e) => !e.closest("[class*=overflow-x-auto],[class*=overflow-hidden],[class*=snap-x],.marquee,[aria-hidden=true]"))
      .slice(0, 4).map((e) => `${e.tagName.toLowerCase()}.${String(e.className).slice(0, 50)} l=${Math.round(e.getBoundingClientRect().left)} r=${Math.round(e.getBoundingClientRect().right)}`);
    const small = [...document.querySelectorAll("a,button,input,select")].filter((e) => { const rc = e.getBoundingClientRect(); return rc.width > 0 && rc.height > 0 && (rc.height < 24 || rc.width < 24) && getComputedStyle(e).visibility !== "hidden"; }).length;
    return { scroll: document.documentElement.scrollWidth > W || document.body.scrollWidth > W, over, small };
  });
  console.log(r, res.scroll ? "OVERFLOW" : "ok", "smallTargets=" + res.small, res.over.join(" | "));
}
await b.close();
