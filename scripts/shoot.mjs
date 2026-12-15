// Screenshot every slide of the built deck at exactly 1:1 scale.
// Usage: node scripts/shoot.mjs [baseUrl] [outDir] [--with-ui]
//   default hides UI added on top of the original design (Replay / Back links) for pixel parity.
import { chromium } from 'playwright';
import fs from 'node:fs';
const args = process.argv.slice(2);
const base = args.find((a) => a.startsWith('http')) || 'http://localhost:4310/';
const out = args.find((a) => !a.startsWith('http') && !a.startsWith('--')) || 'qa/app';
const withUi = args.includes('--with-ui');
fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
// 1280 + 2*12 padding, 720 + 52 bar + 2*12 padding  => scale exactly 1
const page = await browser.newPage({ viewport: { width: 1304, height: 796 }, reducedMotion: 'reduce' });
await page.goto(base + '#1');
await page.evaluate(() => document.fonts.ready);
if (!withUi) await page.addStyleTag({ content: '[data-added]{visibility:hidden!important}' });
for (let i = 1; i <= 15; i++) {
  await page.evaluate((n) => (location.hash = '#' + n), i);
  await page.waitForFunction((n) => document.querySelector('.frame.active')?.getAttribute('aria-label')?.startsWith(n + ' of'), i);
  await page.waitForTimeout(120);
  await page.locator('.frame.active > .slide').screenshot({ path: `${out}/${String(i).padStart(2, '0')}.png` });
}
await browser.close();
console.log('shot 15 ->', out);
