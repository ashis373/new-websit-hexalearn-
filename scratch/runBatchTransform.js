import fs from 'fs';
import path from 'path';
import { toSentenceCase } from './sentenceCaseHelper.js';

function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = 0;

  // Replace title case in properties: title, heading, subtitle, tagline, name, label, eyebrow, deliverable, question, focus
  // e.g. title: 'Some Title String'
  const propRegex = /(\b(?:title|heading|subtitle|tagline|name|label|deliverable|question|focus|subject)\s*:\s*)(['"`])([^'"`\n\r]+)(['"`])/g;

  let newContent = content.replace(propRegex, (match, prefix, quote, val, closingQuote) => {
    // Skip if val has dynamic template string or code or URL slug or component import
    if (val.startsWith('/') || val.startsWith('#') || val.startsWith('http') || val.includes('${') || val.length < 2) {
      return match;
    }
    // Skip single identifiers or pure uppercase codes if desired, but toSentenceCase handles it
    const converted = toSentenceCase(val);
    if (converted !== val) {
      changed++;
      return `${prefix}${quote}${converted}${closingQuote}`;
    }
    return match;
  });

  // Also replace in arrays of strings like: deliverables: ['Item One', 'Item Two'] or painPoints: [...] or commitments: [...]
  const arrayPropRegex = /(\b(?:deliverables|painPoints|commitments|strategicTakeaways|frictionPoints|outputs|whatHappens|keyFeatures|highlights|strategicGains)\s*:\s*\[)([\s\S]*?)(\])/g;
  
  newContent = newContent.replace(arrayPropRegex, (match, openBracket, innerArray, closeBracket) => {
    const stringItemRegex = /(['"`])([^'"`\n\r]+)(['"`])/g;
    const transformedInner = innerArray.replace(stringItemRegex, (itemMatch, q1, val, q2) => {
      if (val.startsWith('/') || val.startsWith('#') || val.startsWith('http') || val.includes('${') || val.length < 2) {
        return itemMatch;
      }
      const converted = toSentenceCase(val);
      if (converted !== val) {
        changed++;
        return `${q1}${converted}${q2}`;
      }
      return itemMatch;
    });
    return `${openBracket}${transformedInner}${closeBracket}`;
  });

  if (changed > 0) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log(`Updated ${filePath} (${changed} changes)`);
  } else {
    console.log(`No changes needed for ${filePath}`);
  }
}

const targetFiles = [
  'src/data/priorityServices.ts',
  'src/data/caseStudies.ts',
  'src/data/industries.ts',
  'src/data/careersData.ts',
  'src/data/insightsData.ts',
  'src/data/glossaryData.ts',
  'src/pages/company/HowWeWork.tsx',
  'src/pages/company/QualitySecurity.tsx',
  'src/pages/company/Careers.tsx',
  'src/pages/contact/Contact.tsx',
  'src/pages/services/SoftwareLandingPage.tsx',
  'src/pages/services/ElearningLandingPage.tsx',
  'src/pages/resources/Insights.tsx',
  'src/pages/resources/Glossary.tsx',
  'src/pages/resources/CaseStudies.tsx',
  'src/pages/industries/Industries.tsx'
];

targetFiles.forEach(file => {
  if (fs.existsSync(file)) {
    processFile(file);
  } else {
    console.warn(`File not found: ${file}`);
  }
});
