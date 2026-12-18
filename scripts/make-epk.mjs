// Generates a minimal one-page placeholder EPK PDF. Run: node scripts/make-epk.mjs
import { mkdirSync, writeFileSync } from 'node:fs';

const lines = [
  ['F2', 24, 'cnotsp'],
  ['F1', 12, "compound notice of the student's personality"],
  ['F1', 11, ''],
  ['F1', 11, 'contact: thisbandofhis@gmail.com'],
  ['F1', 11, 'bandcamp: compoundnoticeofthestudentspersonality.bandcamp.com'],
  ['F1', 11, 'instagram: instagram.com/cnotsp'],
  ['F1', 11, 'youtube: youtube.com/channel/UCdSrPknDBa2nWKON8OrYRCw'],
];
let y = 760;
const stream = lines
  .map(([f, s, t]) => {
    const out = `BT /${f} ${s} Tf 72 ${y} Td (${t.replace(/[()\\]/g, '\\$&')}) Tj ET`;
    y -= s + 12;
    return out;
  })
  .join('\n');

const objs = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>',
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
];

let pdf = '%PDF-1.4\n';
const offsets = objs.map((o, i) => {
  const off = Buffer.byteLength(pdf);
  pdf += `${i + 1} 0 obj\n${o}\nendobj\n`;
  return off;
});
const xref = Buffer.byteLength(pdf);
pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
pdf += offsets.map((o) => `${String(o).padStart(10, '0')} 00000 n \n`).join('');
pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;

mkdirSync('public/epk', { recursive: true });
writeFileSync('public/epk/cnotsp-epk.pdf', pdf);
console.log('wrote public/epk/cnotsp-epk.pdf');
