// Post-build step: make markdown tables readable on phones.
// Wraps each <table> in <div class="tbl ..."> and gives every <td> a data-label
// with its column header, so CSS can stack rows into cards under 700px.
// Tables with 5 or more columns get a horizontal-scroll wrapper instead.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const STACK_MAX_COLS = 4;
const strip = (h) => h.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const attr = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;');

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (p.endsWith('.html')) out.push(p);
  }
  return out;
}

let tables = 0;
for (const file of walk('dist')) {
  const src = readFileSync(file, 'utf8');
  if (!src.includes('<table')) continue;
  const out = src.replace(/<table>([\s\S]*?)<\/table>/g, (whole, inner) => {
    const head = (inner.match(/<thead>([\s\S]*?)<\/thead>/) || [])[1] || '';
    const labels = [...head.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => strip(m[1]));
    if (!labels.length) return whole;
    tables++;
    const body = inner.replace(/<tr>([\s\S]*?)<\/tr>/g, (row, cells) => {
      let i = 0;
      return '<tr>' + cells.replace(/<td(\s[^>]*)?>/g, (td, a = '') => `<td${a} data-label="${attr(labels[i++] ?? '')}">`) + '</tr>';
    });
    const kind = labels.length > STACK_MAX_COLS ? 'tbl-scroll' : 'tbl-stack';
    const extra = kind === 'tbl-scroll' ? ' tabindex="0" role="region" aria-label="Table, scrolls sideways"' : '';
    return `<div class="tbl ${kind}"${extra}><table>${body}</table></div>`;
  });
  if (out !== src) writeFileSync(file, out);
}
console.log(`table-labels: processed ${tables} tables`);
