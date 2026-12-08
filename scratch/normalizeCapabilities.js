import fs from 'fs';
import { toSentenceCase } from './sentenceCaseHelper.js';

let homeContent = fs.readFileSync('src/data/homepageContent.ts', 'utf8');

const arrayRegex = /(\b(?:capabilities|standards|badges)\s*:\s*\[)([\s\S]*?)(\])/g;
homeContent = homeContent.replace(arrayRegex, (match, open, inner, close) => {
  const itemRegex = /(['"`])([^'"`\n\r]+)(['"`])/g;
  const transformed = inner.replace(itemRegex, (m, q1, val, q2) => {
    return q1 + toSentenceCase(val) + q2;
  });
  return open + transformed + close;
});
fs.writeFileSync('src/data/homepageContent.ts', homeContent, 'utf8');
console.log('homepageContent.ts updated');

let expContent = fs.readFileSync('src/pages/expertise/Expertise.tsx', 'utf8');
const expArrayRegex = /(\bkeyCapabilities\s*:\s*\[)([\s\S]*?)(\])/g;
expContent = expContent.replace(expArrayRegex, (match, open, inner, close) => {
  const itemRegex = /(['"`])([^'"`\n\r]+)(['"`])/g;
  const transformed = inner.replace(itemRegex, (m, q1, val, q2) => {
    return q1 + toSentenceCase(val) + q2;
  });
  return open + transformed + close;
});
fs.writeFileSync('src/pages/expertise/Expertise.tsx', expContent, 'utf8');
console.log('Expertise.tsx updated');
