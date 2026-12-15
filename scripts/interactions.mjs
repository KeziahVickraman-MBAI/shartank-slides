// End-to-end checks for deck controls and slide interactions.
// Usage: node scripts/interactions.mjs [baseUrl]   (serve ./out first, e.g. npx serve out -l 4310)
import { chromium } from 'playwright';
import fs from 'node:fs';

const base = process.argv[2] || 'http://localhost:4310/';
let failed = 0;
const ok = (cond, msg) => {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${msg}`);
  if (!cond) failed++;
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

const slideNo = () => page.evaluate(() => Number(document.querySelector('.frame.active')?.getAttribute('aria-label')?.split(' ')[0]));
const hash = () => page.evaluate(() => location.hash);
const go = async (n) => { await page.evaluate((x) => (location.hash = '#' + x), n); await page.waitForTimeout(350); };

await page.goto(base);
await page.waitForSelector('.deck.is-ready');
ok((await slideNo()) === 1, 'opens on the cover with no hash');

// ---- keyboard ----
await page.keyboard.press('ArrowRight'); ok((await hash()) === '#2' && (await slideNo()) === 2, '→ goes to slide 2 and updates #hash');
await page.keyboard.press('PageDown'); ok((await slideNo()) === 3, 'PageDown → next');
await page.keyboard.press('Space'); ok((await slideNo()) === 4, 'Space → next');
await page.keyboard.press('PageUp'); ok((await slideNo()) === 3, 'PageUp → previous');
await page.keyboard.press('ArrowLeft'); ok((await slideNo()) === 2, '← → previous');
await page.keyboard.press('End'); ok((await slideNo()) === 15, 'End → last slide (A5)');
await page.keyboard.press('Home'); ok((await slideNo()) === 1, 'Home → cover');
await page.keyboard.press('a'); ok((await slideNo()) === 11, 'A → Appendix A1');
await page.keyboard.press('Meta+a'); ok((await slideNo()) === 11, 'Cmd+A is ignored (no hijack)');

// ---- refresh keeps slide; deep link ----
await go(7); await page.reload(); await page.waitForSelector('.deck.is-ready');
ok((await slideNo()) === 7, `refresh on #7 stays on slide 7 (hash ${await hash()}, slide ${await slideNo()})`);
await page.goto(base + '#9'); await page.waitForSelector('.deck.is-ready'); await page.waitForTimeout(200);
ok((await slideNo()) === 9, 'deep link #9 opens slide 9');

// ---- footer bar ----
const bar = (label) => page.getByRole('button', { name: label });
// The control bar only appears when the pointer touches the bottom edge of the window.
const reveal = async () => { await page.mouse.move(720, 897); await page.waitForTimeout(250); };
await reveal(); await bar('Next slide').click(); await page.waitForTimeout(100); ok((await slideNo()) === 10, '▶ button');
await reveal(); await bar('Previous slide').click(); await page.waitForTimeout(100); ok((await slideNo()) === 9, '◀ button');
await reveal(); await bar('Appendix (go to A1)').click(); await page.waitForTimeout(100); ok((await slideNo()) === 11, '"Appendix →" button → A1');
await reveal(); await bar('Start (go to the cover)').click(); await page.waitForTimeout(100); ok((await slideNo()) === 1, '"⤒ Start" button → cover');
const visibleCounter = await page.locator('.counter').evaluate((c) => { const x = c.cloneNode(true); x.querySelectorAll('.sr-only').forEach((n) => n.remove()); return x.textContent; });
ok(visibleCounter === '1 / 15', `counter shows "1 / 15" (got "${visibleCounter}")`);
ok(await bar('Print / PDF (print or save as PDF)').isVisible(), '"Print / PDF" button present');
ok(await bar('Full screen').isVisible(), '"Full screen" button present');
await bar('Previous slide').isDisabled().then((d) => ok(d, '◀ disabled on the first slide'));
const prog = async () => page.evaluate(() => document.querySelector('.progress span').style.width);
await go(15); ok((await prog()) === '100%', 'progress bar at 100% on slide 15');
await page.mouse.move(640, 300); await page.waitForTimeout(250);
await bar('Start: back to the cover').click(); await page.waitForTimeout(100); ok((await slideNo()) === 1, 'faint bottom "Start" shortcut → cover');
await page.mouse.move(640, 300); await page.waitForTimeout(250);
await page.waitForTimeout(4500); // let the cover animation finish
await bar('Start: play the cover animation').click(); await page.waitForTimeout(1700);
ok((await slideNo()) === 1, 'cover "▶ Start" stays on the cover');
const swimT = await page.evaluate(() => document.querySelector('.frame.active .snarks-swim').getAnimations()[0]?.currentTime ?? -1);
ok(swimT >= 0 && swimT < 2600, `cover "▶ Start" replays the Snarks swim (t=${Math.round(swimT)}ms)`);
if (await page.evaluate(() => !!document.fullscreenElement)) await page.evaluate(() => document.exitFullscreen());

// ---- contents links ----
await go(2);
const toc = page.locator('.frame.active a.toc-link');
ok((await toc.count()) === 8, 'contents: 8 clickable lines');
const want = ['#3', '#4', '#5', '#6', '#7', '#8', '#9', '#11'];
ok(JSON.stringify(await toc.evaluateAll((as) => as.map((a) => a.getAttribute('href')))) === JSON.stringify(want), 'contents links → 3,4,5,6,7,8,9 and Appendix → 11');
await toc.nth(2).click(); await page.waitForTimeout(350); ok((await slideNo()) === 5, 'click "Meet our seller" → slide 5');

// ---- appendix back link returns to last main slide ----
await page.keyboard.press('a'); await page.waitForTimeout(350);
await page.locator('.frame.active .back-link').click(); await page.waitForTimeout(350);
ok((await slideNo()) === 5, '"← Back to the presentation" returns to last main slide (5)');
ok((await page.locator('.back-link').count()) === 5, 'back link on all five appendix slides');

// ---- thank-you + conclusion + demo links ----
await go(10); await page.locator('.frame.active a[href="#11"]').click(); await page.waitForTimeout(350);
ok((await slideNo()) === 11, 'thank-you line → A1');
await go(9); await page.locator('.frame.active a[href="#14"]').click(); await page.waitForTimeout(350);
ok((await slideNo()) === 14, 'conclusion note → A4');
await go(8);
const demo = page.locator('.frame.active a[href="https://syntheticsharktank.vercel.app"]');
ok((await demo.getAttribute('target')) === '_blank' && (await demo.getAttribute('rel')).includes('noopener'), 'demo URL is a real link opening in a new tab');

// ---- 01 ribbon ----
await go(3);
await page.locator('.frame.active .dia').nth(1).hover();
ok((await page.locator('.frame.active .ribbon').getAttribute('data-hl')) === '2', 'ribbon: hovering diamond 2 highlights it');
ok((await page.locator('.frame.active .pinch.on').count()) === 1, 'ribbon: its pinch-point label highlights too');
await page.locator('.frame.active .pinch').nth(2).click(); await page.mouse.move(5, 5);
ok((await page.locator('.frame.active .ribbon').getAttribute('data-hl')) === '3', 'ribbon: clicking pinch 3 pins the highlight');

// ---- 02 funnels replay ----
await go(4);
ok(await page.locator('.frame.active').getByRole('button', { name: /Replay/ }).isVisible(), 'funnels: Replay button');
await page.locator('.frame.active').getByRole('button', { name: /Replay/ }).click();
await page.waitForTimeout(60);
const op = await page.locator('.frame.active .a-pop').first().evaluate((e) => getComputedStyle(e).opacity);
ok(Number(op) < 0.5, 'funnels: Replay restarts the animation (gold box hidden at t≈0)');
await page.waitForTimeout(1800);
ok((await page.locator('.frame.active .a-pop').first().evaluate((e) => getComputedStyle(e).opacity)) === '1', 'funnels: gold box ends fully visible');

// ---- 03 seller ----
await go(5);
ok((await page.locator('.frame.active .a-light').count()) === 6, 'seller: six structure steps animated');

// ---- 04 process ----
await go(6);
await page.waitForTimeout(250);
const midCount = Number(await page.locator('.frame.active svg text tspan').filter({ hasText: '/ 30' }).locator('..').evaluate((t) => t.firstChild.textContent));
ok(midCount < 21, `process: total counts up (was ${midCount} mid-animation)`);
await page.waitForTimeout(1500);
const endCount = Number(await page.locator('.frame.active svg text tspan').filter({ hasText: '/ 30' }).locator('..').evaluate((t) => t.firstChild.textContent));
ok(endCount === 21, 'process: total ends at 21');
await page.locator('.frame.active .chart .grp .pt').first().hover();
ok((await page.locator('.frame.active .chart [data-added] text').textContent()) === 'Human + AI chat', 'process: hovering a diamond dot shows "Human + AI chat"');
await page.locator('.frame.active .chart .grp').nth(1).locator('.pt').first().hover();
ok((await page.locator('.frame.active .chart [data-added] text').textContent()) === 'Our platform', 'process: hovering a round dot shows "Our platform"');
await page.locator('.frame.active .chart .legend').first().click();
ok(await page.locator('.frame.active .chart .grp').first().evaluate((g) => g.classList.contains('off')), 'process: legend toggle hides "Human + AI chat"');
await page.locator('.frame.active .chart .legend').first().click();
ok(!(await page.locator('.frame.active .chart .grp').first().evaluate((g) => g.classList.contains('off'))), 'process: toggle again shows it');
ok((await page.locator('.frame.active .a-bar').count()) === 6, 'process: 3 prototype + 3 D/V/F bars animate');

// ---- 05 under the hood ----
await go(7);
const shark = page.locator('.frame.active .flip').first();
await shark.click();
ok((await shark.getAttribute('aria-pressed')) === 'true', 'hood: clicking a Shark flips its card');
await shark.click();
ok((await page.locator('.frame.active .lift').count()) === 6, 'hood: six "Our platform" steps lift on hover');

// ---- A4 + concept cards ----
await go(14);
await page.locator('.frame.active .cmp > div').nth(3).click();
ok((await page.locator('.frame.active .cmp').getAttribute('data-col')) === '3', 'A4: clicking "Synthetic Shark Tank" highlights column 3');
await go(12);
await page.locator('.frame.active .concepts > .card').nth(1).click();
ok((await page.locator('.frame.active .concepts').getAttribute('data-sel')) === '1', 'A2: clicking a concept card focuses it');
const hrefs = await page.locator('.frame.active a.ext-link, .frame a.ext-link').evaluateAll((as) => [...new Set(as.map((a) => a.href))]);
ok(['https://github.com/mankidev/antialgorithm', 'https://github.com/tt-a1i/archify', 'https://openscad.org/'].every((h) => hrefs.includes(h)), 'appendix: GitHub + OpenSCAD links are real');

ok(errors.length === 0, `no console/page errors${errors.length ? ': ' + errors.join(' | ') : ''}`);

// ---- Space after a mouse click turns the page (focus stays on the clicked control) ----
await go(1);
await reveal(); await bar('Next slide').click(); await page.waitForTimeout(50);
await page.keyboard.press('Space'); await page.waitForTimeout(50);
ok((await slideNo()) === 3, 'Space after clicking ▶ advances (does not re-click the button)');
await reveal(); await bar('Start (go to the cover)').click(); await page.waitForTimeout(50);
await page.keyboard.press('Space'); await page.waitForTimeout(50);
ok((await slideNo()) === 2, 'Space after clicking "⤒ Start" advances to slide 2');
await go(12);
await page.locator('.frame.active .concepts > .card').nth(0).click();
await page.keyboard.press('Space'); await page.waitForTimeout(350);
ok((await slideNo()) === 13, 'Space after clicking a concept card advances');
await go(12);
await page.locator('.frame.active .concepts > .card').nth(0).focus();
await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
await page.keyboard.press('Space'); await page.waitForTimeout(100);
ok((await slideNo()) === 12, 'Space on a keyboard-focused card activates it instead of turning the page');

// ---- print / PDF: clean, and with every interactive state switched on ----
const printPdf = async (file, dirty) => {
  const pp = await ctx.newPage();
  await pp.goto(base + '#1');
  await pp.waitForSelector('.deck.is-ready');
  await pp.evaluate(() => document.fonts.ready);
  const nav = async (n) => { await pp.evaluate((x) => (location.hash = '#' + x), n); await pp.waitForTimeout(350); };
  if (dirty) {
    await nav(3); await pp.locator('.frame.active .pinch').nth(1).click();
    await nav(6); await pp.waitForTimeout(1600); await pp.locator('.frame.active .chart .legend').first().click();
    await pp.locator('.frame.active .chart .grp').nth(1).locator('.pt').first().hover();
    await nav(7); await pp.locator('.frame.active .flip').nth(0).click(); await pp.locator('.frame.active .flip').nth(3).click();
    await nav(12); await pp.locator('.frame.active .concepts > .card').nth(2).click();
    await nav(14); await pp.locator('.frame.active .cmp > div').nth(2).click();
    await pp.waitForTimeout(700);
  }
  await pp.emulateMedia({ media: 'print' });
  await pp.pdf({ path: file, preferCSSPageSize: true, printBackground: true });
  await pp.close();
  return (fs.readFileSync(file, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
};
fs.mkdirSync('qa', { recursive: true });
const pages = await printPdf('qa/print.pdf', false);
ok(pages === 15, `print: ${pages} pages (expect 15)`);
const dirtyPages = await printPdf('qa/print-dirty.pdf', true);
ok(dirtyPages === 15, `print with interactive states on: ${dirtyPages} pages`);
const { execFileSync } = await import('node:child_process');
const { PNG } = await import('pngjs');
const pixelmatch = (await import('pixelmatch')).default;
fs.rmSync('qa/print-cmp', { recursive: true, force: true });
fs.mkdirSync('qa/print-cmp', { recursive: true });
execFileSync('pdftoppm', ['-r', '48', '-png', 'qa/print.pdf', 'qa/print-cmp/c']);
execFileSync('pdftoppm', ['-r', '48', '-png', 'qa/print-dirty.pdf', 'qa/print-cmp/d']);
let leaks = [];
for (let i = 1; i <= 15; i++) {
  const n = String(i).padStart(2, '0');
  const A = PNG.sync.read(fs.readFileSync(`qa/print-cmp/c-${n}.png`));
  const B = PNG.sync.read(fs.readFileSync(`qa/print-cmp/d-${n}.png`));
  const px = pixelmatch(A.data, B.data, null, A.width, A.height, { threshold: 0.1 });
  if (px > 0) leaks.push(`${i}:${px}px`);
}
ok(leaks.length === 0, `print ignores interactive states (flips, toggles, highlights, focus)${leaks.length ? ' leaks on ' + leaks.join(', ') : ''}`);

await browser.close();
console.log(failed ? `\n${failed} check(s) FAILED` : '\nall checks passed');
process.exit(failed ? 1 : 0);
