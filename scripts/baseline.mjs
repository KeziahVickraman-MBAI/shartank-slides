// Screenshot each <section class="slide"> of the original reference/deck.html at 1280x720.
import { chromium } from 'playwright';
import path from 'node:path';
const src = path.resolve('reference/deck.html');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto('file://' + src);
await page.evaluate(() => document.fonts.ready);
const n = await page.locator('section.slide').count();
for (let i = 0; i < n; i++) {
  await page.locator('section.slide').nth(i).screenshot({ path: `qa/baseline/${String(i + 1).padStart(2, '0')}.png` });
}
console.log('slides', n);
await browser.close();
