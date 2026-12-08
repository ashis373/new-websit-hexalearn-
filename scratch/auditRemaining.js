import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.ts') || file.endsWith('.tsx')) {
      results.push(file);
    }
  });
  return results;
}

const files = walk('src');
let suspectCount = 0;
const titleCaseRegex = /\b([A-Z][a-z]{3,})\s+([A-Z][a-z]{3,})\b/g;

const whitelist = new Set([
  'HexaLearn', 'About', 'Contact', 'Learning', 'Experience', 'Design', 'Custom', 'Software', 'Development',
  'United', 'States', 'Kingdom', 'North', 'America', 'Latin', 'Middle', 'East',
  'Saudi', 'Arabia', 'New', 'York', 'San', 'Francisco', 'Los', 'Angeles',
  'Articulate', 'Storyline', 'Adobe', 'Captivate', 'Zero', 'Defect',
  'React', 'Node', 'TypeScript', 'JavaScript', 'Google', 'Amazon', 'IKEA', 'Pandora',
  'Bloom', 'Taxonomy', 'Gagne', 'Nine', 'Events', 'Kirkpatrick', 'Model',
  'Strangler', 'Pattern', 'PostgreSQL', 'MySQL', 'MongoDB',
  'Company', 'Hero', 'Case', 'Study', 'Studies', 'Page', 'Template', 'Props', 'State', 'Effect', 'Ref'
]);

files.forEach(f => {
  const content = fs.readFileSync(f, 'utf8');
  const lines = content.split('\n');
  lines.forEach((line, lineNum) => {
    if (line.trim().startsWith('import ') || line.trim().startsWith('//') || line.trim().startsWith('/*') || line.includes('className=') || line.includes('style=')) {
      return;
    }
    let match;
    while ((match = titleCaseRegex.exec(line)) !== null) {
      const word1 = match[1];
      const word2 = match[2];
      if (!whitelist.has(word1) && !whitelist.has(word2)) {
        suspectCount++;
        if (suspectCount <= 30) {
          console.log(f + ':' + (lineNum + 1) + ' -> ' + match[0] + ' in line: ' + line.trim().slice(0, 80));
        }
      }
    }
  });
});

console.log('Total suspect instances found:', suspectCount);
