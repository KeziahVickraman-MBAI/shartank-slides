// One-off porting helper: splits reference/deck.html into 15 <section class="slide">
// blocks and converts each to a TSX component in components/slides/generated/ (then moved to components/slides/ and hand-edited).
// The generated files were then hand-edited (interactions) and moved to components/slides/.
// Kept for traceability; re-running overwrites only the generated/ folder.
import fs from 'node:fs';
import { parse } from 'parse5';

const html = fs.readFileSync('reference/deck.html', 'utf8');
const doc = parse(html);
const find = (n, pred, acc = []) => {
  if (pred(n)) acc.push(n);
  for (const c of n.childNodes || []) find(c, pred, acc);
  if (n.content) find(n.content, pred, acc);
  return acc;
};
const sections = find(doc, (n) => n.tagName === 'section');

const VOID = new Set(['img', 'br', 'hr', 'input', 'meta', 'link']);
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const ALT = {
  'parks.png': 'Parks, the retail Shark',
  'bucks.png': 'Bucks, the money Shark',
  'sparks.png': 'Sparks, the brand Shark',
};

function styleObj(css) {
  const out = [];
  for (const decl of css.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    const v = decl.slice(i + 1).trim();
    if (!k) continue;
    const key = k.startsWith('--') ? JSON.stringify(k) : camel(k);
    out.push(`${key}: ${JSON.stringify(v)}`);
  }
  return `{{ ${out.join(', ')} }}`;
}

function attrs(node) {
  const parts = [];
  for (const a of node.attrs) {
    let name = a.name;
    let val = a.value;
    if (name === 'class') { parts.push(`className=${JSON.stringify(val)}`); continue; }
    if (name === 'style') { parts.push(`style=${styleObj(val)}`); continue; }
    if (node.tagName === 'img' && name === 'src') val = '/' + val;
    if (!name.startsWith('data-') && !name.startsWith('aria-')) name = camel(name);
    parts.push(`${name}=${JSON.stringify(val)}`);
  }
  if (node.tagName === 'img') {
    const file = node.attrs.find((a) => a.name === 'src').value.split('/').pop();
    parts.push(`alt=${JSON.stringify(ALT[file] || '')}`);
  }
  return parts.length ? ' ' + parts.join(' ') : '';
}

const isFin = (n) => n.tagName === 'svg' && n.attrs.some((a) => a.name === 'viewBox' && a.value === '0 0 170 160');

function text(t, inSvg, inText) {
  if (inSvg && !inText && !t.trim()) return '';
  const collapsed = t.replace(/\s+/g, ' ');
  if (collapsed === ' ') return '{" "}';
  const lead = collapsed.startsWith(' ') ? '{" "}' : '';
  const trail = collapsed.endsWith(' ') ? '{" "}' : '';
  const core = collapsed.trim();
  const safe = /[{}<>]/.test(core) ? `{${JSON.stringify(core)}}` : core;
  return lead + safe + trail;
}

function conv(n, depth, inSvg = false, inText = false) {
  const pad = '  '.repeat(depth);
  if (n.nodeName === '#comment') return '';
  if (n.nodeName === '#text') {
    const t = text(n.value, inSvg, inText);
    return t ? pad + t + '\n' : '';
  }
  const tag = n.tagName;
  if (isFin(n)) {
    // Reuse the shared Snarks fin component; pass through sizing/style attrs.
    const keep = n.attrs.filter((a) => a.name !== 'viewBox');
    return pad + `<SnarksFin${attrs({ ...n, attrs: keep })} />\n`;
  }
  const svg = inSvg || tag === 'svg';
  const txt = inText || tag === 'text' || tag === 'tspan';
  const kids = n.childNodes || [];
  if (VOID.has(tag) || kids.length === 0) return pad + `<${tag}${attrs(n)} />\n`;
  // A lone text child goes inline: <b>Play</b>
  if (kids.length === 1 && kids[0].nodeName === '#text') {
    const t = text(kids[0].value, svg, txt);
    if (t) return pad + `<${tag}${attrs(n)}>${t}</${tag}>\n`;
  }
  // Whitespace-only first/last children of block containers never render.
  const BLOCK = new Set(['section', 'div', 'p', 'svg', 'li', 'ul', 'g', 'defs', 'pattern']);
  const ws = (c) => c && c.nodeName === '#text' && !c.value.trim();
  let list = kids.filter((c) => c.nodeName !== '#comment');
  if (BLOCK.has(tag)) {
    while (ws(list[0])) list = list.slice(1);
    while (ws(list[list.length - 1])) list = list.slice(0, -1);
  }
  let body = '';
  for (const c of list) body += conv(c, depth + 1, svg, txt);
  return pad + `<${tag}${attrs(n)}>\n${body}${pad}</${tag}>\n`;
}

fs.mkdirSync('components/slides/generated', { recursive: true });
sections.forEach((s, i) => {
  const nn = String(i + 1).padStart(2, '0');
  const jsx = conv(s, 2);
  const usesFin = jsx.includes('<SnarksFin');
  const src =
    (usesFin ? `import SnarksFin from '../SnarksFin';\n\n` : '') +
    `export default function Slide${nn}() {\n  return (\n${jsx}  );\n}\n`;
  fs.writeFileSync(`components/slides/generated/ (then moved to components/slides/ and hand-edited)Slide${nn}.tsx`, src);
});
console.log('converted', sections.length);
