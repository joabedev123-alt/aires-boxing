// Auditoria móvel: áreas de toque pequenas, textos minúsculos, imagens superdimensionadas e altura das páginas.
import { chromium } from "playwright";
const base = process.env.BASE_URL || "http://localhost:3000";
const b = await chromium.launch({ channel: process.env.PW_CHANNEL || "msedge" });
for (const path of ["/", "/es", "/pt", "/pt/career", "/about", "/programs", "/benefits", "/gym", "/career", "/gallery", "/location", "/partnerships", "/contact", "/privacy-policy"]) {
  const p = await b.newPage({ viewport: { width: 360, height: 780 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: "reduce" });
  await p.goto(base + path, { waitUntil: "load", timeout: 90000 });
  for (let y = 0; y < 40000; y += 700) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(30); }
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => {
    const visible = (e) => { const s = getComputedStyle(e); const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 && s.visibility !== "hidden" && !e.closest("[inert]") && !e.closest(".sr-only"); };
    const small = [...document.querySelectorAll("a, button, summary, select, input:not([type=checkbox]):not([tabindex='-1'])")]
      .filter((e) => visible(e) && e.getBoundingClientRect().height < 40 && !e.closest("p, figcaption, label"))
      .map((e) => `${e.tagName} "${(e.textContent || e.getAttribute("aria-label") || "").trim().slice(0, 22)}" ${Math.round(e.getBoundingClientRect().height)}px`);
    const tiny = [...document.querySelectorAll("main *, footer *")].filter((e) => e.childElementCount === 0 && e.textContent.trim() && visible(e) && parseFloat(getComputedStyle(e).fontSize) < 11).length;
    const heavy = [...document.images].filter((i) => i.naturalWidth && i.clientWidth && i.naturalWidth > i.clientWidth * devicePixelRatio * 1.6).map((i) => `${decodeURIComponent(i.currentSrc).match(/images\/([^&]+)/)?.[1]} ${i.naturalWidth}/${i.clientWidth}`);
    return { screens: +(document.body.scrollHeight / innerHeight).toFixed(1), small: [...new Set(small)], tiny, heavy };
  });
  console.log(path, `telas=${r.screens} textos<11px=${r.tiny}`, r.small.slice(0, 6).join(" | "), r.heavy.slice(0, 3).join(" | "));
  await p.close();
}
await b.close();
