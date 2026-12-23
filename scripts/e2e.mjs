// Uso: npm run build && npm start   (em outro terminal)   npm run test:e2e
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const base = process.env.BASE_URL || "http://localhost:3000";
const routes = ["/", "/about", "/programs", "/benefits", "/gym", "/career", "/gallery", "/location", "/partnerships", "/contact", "/privacy-policy"];
const all = routes.flatMap((r) => [r, `/es${r === "/" ? "" : r}`, `/pt${r === "/" ? "" : r}`]);
const problems = [];
const fail = (msg) => problems.push(msg);
mkdirSync("screenshots", { recursive: true });

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL || "chrome" });

async function open(width, path, height = width < 768 ? 844 : 900) {
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: "reduce" });
  page.on("console", (m) => m.type() === "error" && !/status of (404|422|503)/.test(m.text()) && fail(`${path}@${width} console: ${m.text()}`));
  page.on("pageerror", (e) => fail(`${path}@${width} pageerror: ${e.message}`));
  const go = () => page.goto(base + path, { waitUntil: "load", timeout: 90000 });
  const res = await go().catch(() => go()); // uma nova tentativa para falhas de rede
  await page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
  if (res.status() !== 200) fail(`${path} status ${res.status()}`);
  return page;
}

// Rola a página para carregar as imagens lazy
const scrollAll = (page) => page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 60)); }
  window.scrollTo({ top: 0, behavior: "instant" });
});

const links = new Set();
for (const width of [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920]) {
  for (const path of all) {
    const page = await open(width, path);
    const r = await page.evaluate(() => {
      const vw = document.documentElement.clientWidth;
      const wide = [...document.querySelectorAll("main h1, main h2:not(.sr-only), main h3, main .btn, main p")]
        .filter((e) => { const b = e.getBoundingClientRect(); return b.width && (b.right > vw + 1 || e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline"); })
        .map((e) => `${e.tagName} "${e.textContent.trim().slice(0, 40)}"`);
      return {
        overflow: document.documentElement.scrollWidth - vw,
        wide: wide.slice(0, 4),
        h1: document.querySelectorAll("h1").length,
        lang: document.documentElement.lang,
        empty: [...document.querySelectorAll("a")].filter((a) => !a.getAttribute("href") || a.getAttribute("href") === "#").length,
        links: [...document.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href").split("#")[0]),
      };
    });
    if (r.overflow > 0) fail(`${path}@${width} horizontal overflow ${r.overflow}px`);
    if (r.wide.length) fail(`${path}@${width} clipped: ${r.wide.join(" | ")}`);
    if (r.h1 !== 1) fail(`${path}@${width} h1 count ${r.h1}`);
    if (r.empty) fail(`${path} empty links ${r.empty}`);
    const lang = path.startsWith("/es") ? "es" : path.startsWith("/pt") ? "pt-BR" : "en-US";
    if (r.lang !== lang) fail(`${path} lang ${r.lang}`);
    r.links.forEach((l) => links.add(l));
    if (width === 1440 || width === 390) {
      await scrollAll(page);
      await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
      const broken = await page.evaluate(() => [...document.images].filter((i) => i.complete && !i.naturalWidth).map((i) => i.src));
      if (broken.length) fail(`${path} broken images ${broken}`);
      await page.screenshot({ path: `screenshots/${width}${path.replaceAll("/", "_") || "_"}.png`, fullPage: true });
    }
    await page.close();
  }
  console.log(`checked ${width}px`);
}

for (const l of links) {
  const res = await fetch(base + l);
  if (res.status !== 200) fail(`internal link ${l} -> ${res.status}`);
}

// Interações
{
  const page = await open(390, "/");
  await page.getByRole("button", { name: "Open menu" }).click();
  const dialog = page.getByRole("dialog");
  if (!(await dialog.isVisible())) fail("mobile menu did not open");
  await page.screenshot({ path: "screenshots/menu.png" });
  await page.keyboard.press("Escape");
  if (await dialog.isVisible()) fail("menu did not close with Escape");
  if (!(await page.evaluate(() => document.activeElement?.getAttribute("aria-label") === "Open menu"))) fail("menu focus not restored");
  await page.getByRole("button", { name: "Open menu" }).click();
  await dialog.getByRole("link", { name: "Gallery" }).click();
  await page.waitForURL("**/gallery");
  await page.waitForTimeout(300);
  if (await dialog.isVisible()) fail("menu stayed open after navigation");
  await page.getByRole("button", { name: /^Enlarge photo/ }).first().click();
  if (!(await page.getByRole("dialog", { name: "Photo viewer" }).isVisible())) fail("lightbox did not open");
  await page.keyboard.press("ArrowRight");
  if (!(await page.getByText("2 / ").isVisible())) fail("lightbox arrow key failed");
  await page.screenshot({ path: "screenshots/lightbox.png" });
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Competitions" }).click();
  if ((await page.getByRole("button", { name: /^Enlarge photo/ }).count()) !== 3) fail("gallery filter count");
  await page.close();
}
{
  const page = await open(1440, "/about");
  await page.getByRole("banner").getByRole("link", { name: "Español" }).first().click();
  await page.waitForURL("**/es/about");
  await page.getByRole("banner").getByRole("link", { name: "English" }).first().click();
  await page.waitForURL((u) => u.pathname === "/about");
  await page.getByRole("banner").getByRole("link", { name: "Português (Brasil)" }).first().click();
  await page.waitForURL("**/pt/about");
  if (!(await page.getByRole("heading", { level: 1 }).innerText()).match(/treinador/i)) fail("portuguese content missing");
  await page.getByRole("banner").getByRole("link", { name: "English" }).first().click();
  await page.waitForURL((u) => u.pathname === "/about");
  await page.getByRole("button", { name: "Training" }).focus();
  await page.keyboard.press("Enter");
  if (!(await page.getByRole("link", { name: "Training facility" }).first().isVisible())) fail("submenu keyboard failed");
  await page.close();
}
{
  const page = await open(1440, "/contact");
  const submit = page.getByRole("button", { name: "Request training information" });
  await submit.click();
  if ((await page.locator(".field-error").count()) < 7) fail("contact validation errors missing");
  await page.getByLabel("Full name").fill("Test Person");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Phone number").fill("801 555 0100");
  await page.getByLabel("Experience level").selectOption("beginner");
  await page.getByLabel("Training goal").selectOption("learn");
  await page.getByLabel("Preferred contact method").selectOption("sms");
  await page.getByLabel("Message").fill("Automated test");
  await page.getByRole("checkbox").check();
  const [response] = await Promise.all([page.waitForResponse("**/api/contact"), submit.click()]);
  console.log("contact API:", response.status(), await response.text());
  await page.getByText("Your message was not sent.").or(page.getByText("Your message was sent.")).waitFor();
  await page.screenshot({ path: "screenshots/form.png" });
  await page.close();
}
{
  const post = (body, ip) => fetch(`${base}/api/partnerships`, { method: "POST", headers: { "x-forwarded-for": ip }, body });
  const invalid = await post("{}", "10.0.0.1");
  if (invalid.status !== 422) fail(`invalid payload -> ${invalid.status}`);
  let last;
  for (let i = 0; i < 6; i++) last = await post("{}", "10.0.0.2");
  if (last.status !== 429) fail(`rate limit -> ${last.status}`);
  for (const p of ["/sitemap.xml", "/robots.txt", "/images/og.jpg"]) if ((await fetch(base + p)).status !== 200) fail(`${p} missing`);
  if ((await fetch(`${base}/nope`)).status !== 404) fail("404 expected");
}

await browser.close();
console.log(problems.length ? `\n${problems.length} problems:\n${[...new Set(problems)].join("\n")}` : "\nAll checks passed");
process.exit(problems.length ? 1 : 0);
