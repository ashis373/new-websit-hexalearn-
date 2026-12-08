const fs = require('fs');

const files = [
  'src/pages/company/GlobalPresence.tsx',
  'src/pages/company/HowWeWork.tsx',
  'src/pages/company/AboutHexaLearn.tsx',
  'src/pages/company/Careers.tsx',
  'src/pages/resources/CaseStudies.tsx',
  'src/pages/resources/Glossary.tsx',
  'src/pages/resources/Insights.tsx',
  'src/pages/contact/Contact.tsx'
];

files.forEach(relPath => {
  const fullPath = 'c:/xampp/htdocs/NEW WEBSITE REDESGIN/' + relPath;
  if (!fs.existsSync(fullPath)) return;
  console.log('\n==================================================');
  console.log(relPath);
  console.log('==================================================');
  const lines = fs.readFileSync(fullPath, 'utf8').split('\n');
  lines.forEach((line, idx) => {
    // Check if line contains a paragraph tag under a heading
    if (line.includes('<p') || line.includes('section-description')) {
      const windowPrev = lines.slice(Math.max(0, idx - 12), idx);
      const hasHeading = windowPrev.some(pl => pl.includes('<h2') || pl.includes('section-header') || pl.includes('badge-pill') || pl.includes('section-title'));
      if (hasHeading && !line.includes('clamp(1.05rem, 1.5vw, 19.2px)')) {
        console.log(`Line ${idx + 1}: ${line.trim()}`);
      }
    }
  });
});
