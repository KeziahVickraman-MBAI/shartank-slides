// axe-core accessibility scan of every slide (Lighthouse only sees the slide open at load).
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
const base = process.argv[2] || 'http://localhost:4310/';
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
const page = await ctx.newPage();
await page.goto(base + '#1');
await page.waitForSelector('.deck.is-ready');
let total = 0;
for (let i = 1; i <= 15; i++) {
  await page.evaluate((n) => (location.hash = '#' + n), i);
  await page.waitForTimeout(200);
  const r = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
  for (const v of r.violations) {
    total++;
    console.log(`#${i} [${v.impact}] ${v.id}: ${v.help}`);
    v.nodes.slice(0, 4).forEach((n) => console.log('     ', n.target.join(' '), '|', (n.any[0] || n.all[0] || n.none[0])?.message?.slice(0, 140)));
  }
}
console.log(total ? `${total} violation group(s)` : 'axe: no violations on any slide');
await browser.close();
