import fs from 'fs';
import path from 'path';
import { toSentenceCase } from './sentenceCaseHelper.js';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(walk(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      results.push(file);
    }
  });
  return results;
}

// We will target all pages in src/pages and components in src/components
const files = walk('src/pages').concat(walk('src/components'));

// Pattern for JSX text: >Text<
// e.g. <h3>Some Title Here</h3> or <span>Some Label</span>
// Also buttons, headings, paragraphs, labels

const tagsToTarget = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'button', 'span', 'p', 'div', 'label', 'strong', 'em', 'li', 'a'];

let totalChanges = 0;

files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  let fileChanged = 0;

  // 1. Target direct JSX text inside tags
  // Regex to match > Visible Text < where Visible Text contains at least two words and has title casing
  // Avoid matching lines with JSX tags inside or expressions {}
  const jsxTextRegex = />\s*([A-Za-z0-9][A-Za-z0-9\s,.:;!?'"—–·/&()\-]+?)\s*</g;

  content = content.replace(jsxTextRegex, (match, textContent) => {
    // If text contains JS curly braces or HTML tags or is a single word or pure whitespace, skip
    if (textContent.includes('{') || textContent.includes('}') || textContent.includes('<') || textContent.includes('>')) {
      return match;
    }
    const trimmed = textContent.trim();
    if (trimmed.length < 3 || !trimmed.includes(' ')) {
      return match;
    }
    // Check if it looks like title case (e.g. contains capitalized non-first words that aren't preserved)
    const converted = toSentenceCase(trimmed);
    if (converted !== trimmed) {
      fileChanged++;
      totalChanges++;
      // preserve surrounding whitespace
      const leadSpace = textContent.match(/^\s*/)[0];
      const trailSpace = textContent.match(/\s*$/)[0];
      return `>${leadSpace}${converted}${trailSpace}<`;
    }
    return match;
  });

  // 2. Target common attributes: label="...", heading="...", title="...", subtitle="...", tagline="...", badge="..."
  const attrRegex = /\b(label|heading|title|subtitle|tagline|badge|placeholder|alt|desc|description)=(["'])([^"'{}]+)(["'])/g;
  content = content.replace(attrRegex, (match, attrName, q1, val, q2) => {
    if (val.startsWith('/') || val.startsWith('#') || val.startsWith('http') || val.length < 3 || !val.includes(' ')) {
      return match;
    }
    const converted = toSentenceCase(val);
    if (converted !== val) {
      fileChanged++;
      totalChanges++;
      return `${attrName}=${q1}${converted}${q2}`;
    }
    return match;
  });

  if (fileChanged > 0) {
    fs.writeFileSync(f, content, 'utf8');
    console.log(`Updated ${f} (${fileChanged} replacements)`);
  }
});

console.log(`\nAll done! Total replacements across repository: ${totalChanges}`);
