// Verifies wording is unchanged: each app slide's text (minus UI marked [data-added])
// must equal the matching <section> in reference/deck.html, whitespace-normalised.
import { chromium } from 'playwright';
import path from 'node:path';
const base = process.argv[2] || 'http://localhost:4310/';
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto('file://' + path.resolve('reference/deck.html'));
// Sequence of non-empty text nodes (inter-element whitespace is covered by the pixel diff).
const nodesOf = (root) => {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const out = [];
  for (let n = w.nextNode(); n; n = w.nextNode()) {
    const t = n.nodeValue.replace(/\s+/g, ' ').trim();
    if (t) out.push(t);
  }
  return out.join(' | ');
};
const ref = await page.$$eval('section.slide', (els, f) => els.map((e) => new Function('return ' + f)()(e)), nodesOf.toString());
await page.goto(base + '#1');
await page.waitForSelector('.deck.is-ready');
const app = await page.$$eval('.frame > .slide', (els, f) =>
  els.map((e) => { const c = e.cloneNode(true); c.querySelectorAll('[data-added]').forEach((x) => x.remove()); return new Function('return ' + f)()(c); }),
  nodesOf.toString());
let bad = 0;
console.log('slides: ref', ref.length, 'app', app.length);
ref.forEach((t, i) => {
  if (t !== app[i]) {
    bad++;
    let k = 0; while (t[k] === app[i]?.[k]) k++;
    console.log(`#${i + 1} DIFFERS at ${k}:\n  ref: …${t.slice(Math.max(0, k - 40), k + 60)}\n  app: …${(app[i] || '').slice(Math.max(0, k - 40), k + 60)}`);
  }
});
console.log(bad ? `${bad} slide(s) differ` : 'all 15 slides: wording identical');
await browser.close();
process.exit(bad ? 1 : 0);
