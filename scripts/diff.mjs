// Usage: node scripts/diff.mjs <dirA> <dirB> [outDir] [prefixB]
// Compares 01..15.png pairs, prints % of differing pixels and writes diff images.
import fs from 'node:fs';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
const [a, b, out = 'qa/diff', pre = ''] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
let worst = 0;
for (let i = 1; i <= 15; i++) {
  const n = String(i).padStart(2, '0');
  const A = PNG.sync.read(fs.readFileSync(`${a}/${n}.png`));
  const B = PNG.sync.read(fs.readFileSync(`${b}/${pre}${n}.png`));
  const { width, height } = A;
  if (B.width !== width || B.height !== height) { console.log(n, 'size mismatch', width, height, B.width, B.height); continue; }
  const D = new PNG({ width, height });
  const px = pixelmatch(A.data, B.data, D.data, width, height, { threshold: 0.12 });
  fs.writeFileSync(`${out}/${n}.png`, PNG.sync.write(D));
  const pct = (100 * px) / (width * height);
  worst = Math.max(worst, pct);
  console.log(n, pct.toFixed(3) + '%');
}
console.log('worst', worst.toFixed(3) + '%');
