// Layout audit: text overflow, text outside its card/slide, and orphaned last words.
// Runs on the original deck and on the app so new problems can be told apart from pre-existing ones.
// Usage: node scripts/layout-audit.mjs [baseUrl]
import { chromium } from 'playwright';
import path from 'node:path';

const base = process.argv[2] || 'http://localhost:4310/';

function audit(slides) {
  const out = [];
  slides.forEach((slide, si) => {
    const sr = slide.getBoundingClientRect();
    const label = `#${si + 1}`;
    // 1) Elements whose content is clipped/overflowing their own box.
    slide.querySelectorAll('*').forEach((el) => {
      if (el.closest('[data-added]') || el instanceof SVGElement) return;
      const cs = getComputedStyle(el);
      if (cs.display === 'inline' || !el.textContent.trim()) return;
      if (el.scrollWidth > el.clientWidth + 1 && cs.overflowX !== 'visible' && el.clientWidth > 0)
        out.push(`${label} clipped-x: "${el.textContent.trim().slice(0, 50)}"`);
      if (el.scrollHeight > el.clientHeight + 1 && cs.overflowY !== 'visible' && el.clientHeight > 0 && el !== slide)
        out.push(`${label} clipped-y: "${el.textContent.trim().slice(0, 50)}"`);
    });
    // 2) Text that pokes out of its nearest card / box, or out of the slide.
    const walker = document.createTreeWalker(slide, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!n.nodeValue.trim() || n.parentElement.closest('[data-added], svg')) continue;
      const r = document.createRange();
      r.selectNodeContents(n);
      const tr = r.getBoundingClientRect();
      if (tr.width === 0) continue;
      if (tr.left < sr.left - 0.5 || tr.right > sr.right + 0.5 || tr.top < sr.top - 0.5 || tr.bottom > sr.bottom + 0.5)
        out.push(`${label} outside-slide: "${n.nodeValue.trim().slice(0, 50)}"`);
      const box = n.parentElement.closest('.card, .chip, .step, .gate, .tag, [style*="border"]');
      if (box && box !== slide) {
        const br = box.getBoundingClientRect();
        if (tr.right > br.right + 0.5 || tr.left < br.left - 0.5 || tr.bottom > br.bottom + 0.5)
          out.push(`${label} outside-box: "${n.nodeValue.trim().slice(0, 50)}"`);
      }
    }
    // 3) Orphans: a wrapped block whose last line holds a single word.
    slide.querySelectorAll('p, div, b, span, h1, h3, li, a').forEach((el) => {
      if (el.closest('[data-added], svg')) return;
      const cs = getComputedStyle(el);
      if (cs.display === 'inline' && el.parentElement && getComputedStyle(el.parentElement).display !== 'flex') return;
      // only leaf-ish text blocks
      if ([...el.children].some((c) => getComputedStyle(c).display.includes('block') || getComputedStyle(c).display.includes('flex') || getComputedStyle(c).display.includes('grid'))) return;
      const r = document.createRange();
      r.selectNodeContents(el);
      const rects = [...r.getClientRects()].filter((x) => x.width > 0.5);
      const lines = [...new Set(rects.map((x) => Math.round(x.top)))];
      if (lines.length < 2) return;
      const words = el.textContent.trim().split(/\s+/);
      const last = words[words.length - 1];
      // find whether last line contains only the last word
      const lastTop = Math.max(...lines);
      const txt = el.textContent;
      const idx = txt.lastIndexOf(last);
      const wr = document.createRange();
      let node = null, off = 0;
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let t = tw.nextNode(), acc = 0; t; t = tw.nextNode()) {
        if (acc + t.nodeValue.length > idx) { node = t; off = idx - acc; break; }
        acc += t.nodeValue.length;
      }
      if (!node) return;
      // previous word: is it on an earlier line?
      const prevIdx = txt.lastIndexOf(words[words.length - 2] || '', idx - 1);
      let pnode = null, poff = 0;
      const tw2 = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let t = tw2.nextNode(), acc = 0; t; t = tw2.nextNode()) {
        if (acc + t.nodeValue.length > prevIdx) { pnode = t; poff = prevIdx - acc; break; }
        acc += t.nodeValue.length;
      }
      if (!pnode) return;
      wr.setStart(node, off); wr.setEnd(node, Math.min(node.nodeValue.length, off + 1));
      const pr = document.createRange(); pr.setStart(pnode, poff); pr.setEnd(pnode, Math.min(pnode.nodeValue.length, poff + 1));
      const a = wr.getBoundingClientRect(), b = pr.getBoundingClientRect();
      if (Math.round(a.top) === lastTop && a.top - b.top > 4 && words.length > 2)
        out.push(`${label} orphan "${last}" in: "${el.textContent.trim().replace(/\s+/g, ' ').slice(0, 70)}"`);
    });
  });
  return [...new Set(out)];
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 720 }, reducedMotion: 'reduce' });
await page.goto('file://' + path.resolve('reference/deck.html'));
await page.evaluate(() => document.fonts.ready);
const ref = await page.evaluate(`(${audit})([...document.querySelectorAll('section.slide')])`);

await page.goto(base + '#1');
await page.waitForSelector('.deck.is-ready');
await page.evaluate(() => document.fonts.ready);
const app = [];
for (let i = 1; i <= 15; i++) {
  await page.evaluate((n) => (location.hash = '#' + n), i);
  await page.waitForTimeout(150);
  const r = await page.evaluate(`(${audit})([document.querySelector('.frame.active > .slide')])`);
  app.push(...r.map((x) => x.replace(/^#1 /, `#${i} `)));
}
const newOnes = app.filter((x) => !ref.includes(x));
console.log('Pre-existing in original deck.html:', ref.length ? '\n  ' + ref.join('\n  ') : 'none');
console.log('Remaining in app:', app.length ? '\n  ' + app.join('\n  ') : 'none');
console.log('New in app (not in original):', newOnes.length ? '\n  ' + newOnes.join('\n  ') : 'none');
await browser.close();
