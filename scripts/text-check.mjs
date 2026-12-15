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
// Wording changes the team asked for after the port: [slide index, original, new].
const APPROVED = [
  [6, '(open-source GitHub skill)', '(open-source | skill from GitHub)'],
  [6, 'how far from the plain chatbot', 'how far from the plain chatbot (based on the current corpus of products)'],
  [6, 'the anchor: keeps ideas on brief', 'Sticks closely to the owner’s brief, so ideas stay relevant.'],
  [6, 'the top two open-weight models (Z.ai, Moonshot AI). Built by other labs, so their ideas don’t echo Claude’s; set wilder (temp 1.0)', 'Two of the best free-to-download models, from different labs (Z.ai and Moonshot AI, both Chinese), so they suggest different ideas. Set to be more creative (temp 1.0).'],
  [6, ' | Synthetic Shark Tank | · MGMT6114 Creative Idea Generation with AI | 05 / 07', ''], // footer removed
];
for (const [i, from, to] of APPROVED) ref[i] = ref[i].replace(from, to);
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
console.log(bad ? `${bad} slide(s) differ` : 'all 15 slides: wording identical (apart from approved edits)');
await browser.close();
process.exit(bad ? 1 : 0);
