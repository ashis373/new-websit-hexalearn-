import fs from 'fs';
import { toSentenceCase } from './sentenceCaseHelper.js';

let contentFile = fs.readFileSync('src/data/content.ts', 'utf8');

// Target DEPARTMENTS name, highlights, capabilities, INTEGRATED_SOLUTIONS title, benefits
const propRegex = /(\b(?:name|title|badge|tagline|ctaText)\s*:\s*)(['"`])([^'"`\n\r]+)(['"`])/g;
contentFile = contentFile.replace(propRegex, (match, prefix, q1, val, q2) => {
  if (val.startsWith('/') || val.startsWith('#') || val.startsWith('http') || val.length < 3) return match;
  return `${prefix}${q1}${toSentenceCase(val)}${q2}`;
});

const arrayRegex = /(\b(?:highlights|capabilities|benefits|ecosystem)\s*:\s*\[)([\s\S]*?)(\])/g;
contentFile = contentFile.replace(arrayRegex, (match, open, inner, close) => {
  const itemRegex = /(['"`])([^'"`\n\r]+)(['"`])/g;
  const transformed = inner.replace(itemRegex, (m, q1, val, q2) => {
    return q1 + toSentenceCase(val) + q2;
  });
  return open + transformed + close;
});

fs.writeFileSync('src/data/content.ts', contentFile, 'utf8');
console.log('src/data/content.ts normalized to sentence case');
