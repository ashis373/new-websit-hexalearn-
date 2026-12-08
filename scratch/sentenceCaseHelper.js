import fs from 'fs';
import path from 'path';

// Master list of preserved terms (brands, acronyms, proper nouns, certifications, standards, tech)
export const PRESERVED_EXACT = [
  'HexaLearn', 'Hexa LMS', 'Hexa Studio', 'Hexa',
  'SCORM 1.2 / 2004', 'SCORM 1.2/2004', 'SCORM 1.2', 'SCORM 2004', 'SCORM', 'xAPI', 'cmi5', 'AICC', 'LTI 1.3', 'LTI',
  'LMS', 'LRS', 'LXD', 'VILT', 'ILT', 'HCD', 'ADDIE', 'SAM', 'Bloom’s', 'Blooms', 'Kirkpatrick',
  'WCAG 2.1 AA', 'WCAG 2.2', 'WCAG 2.0', 'WCAG 2.1', 'WCAG', 'Section 508', 'VPAT 2.4', 'VPAT', 'ACR', 'ADA',
  'ISO 9001:2015', 'ISO 27001:2022', 'ISO/IEC 27001:2022', 'ISO 9001', 'ISO 27001', 'ISO',
  'AI', 'GenAI', 'RAG', 'LLM', 'LLMs', 'NLP', 'API', 'APIs', 'REST', 'GraphQL', 'CI/CD', 'DevOps',
  'React', 'TypeScript', 'JavaScript', 'Node.js', 'NodeJS', 'PHP', 'Python', 'WordPress', 'Next.js', 'Vite', 'HTML5', 'CSS3', 'WebGL', 'Three.js',
  'Figma', 'Articulate Storyline 360', 'Articulate 360', 'Storyline 360', 'Storyline', 'Captivate', 'Rise 360', 'Rise',
  'Docker', 'Kubernetes', 'Terraform', 'Kafka', 'Redis', 'PostgreSQL', 'MySQL', 'MongoDB', 'AWS', 'Azure', 'GCP', 'Postman',
  'Amazon', 'IKEA', 'Pandora', 'USC', 'ATROPS', 'Moodle', 'Canvas', 'Blackboard', 'Cornerstone', 'Docebo', 'Totara',
  'BFSI', 'AML', 'KYC', 'FINRA', 'SEC', 'SOX', 'SOC 2', 'SOC', 'HIPAA', 'FERPA', 'FDA', 'OSHA', 'GAMP 5', 'GAMP', 'GxP', 'CFR Part 11', 'CFR',
  'SME', 'SMEs', 'SLA', 'SLAs', 'NDA', 'NDAs', 'IP', 'MVP', 'POC', 'TCO', 'ROI', 'DMS', 'HRIS', 'CRM', 'ERP', 'SSO', 'SAML', 'OIDC', 'SCIM', 'JWT', 'RBAC',
  'SEO', 'CRO', 'GEO', 'SEM', 'PPC', 'GA4', 'GTM', 'Core Web Vitals', 'B2B', 'B2C', 'K-12', 'HEOR', 'UI/UX', 'UI', 'UX', 'E2E', 'QA', 'QC',
  'United States', 'United Kingdom', 'Europe', 'APAC', 'MENA', 'EMEA', 'India', 'UAE', 'Dubai', 'Singapore', 'London', 'Boston', 'California', 'Bhubaneswar', 'Noida',
  'English', 'French', 'German', 'Spanish', 'Japanese', 'Arabic', 'Mandarin'
];

const PRESERVED_WORDS = new Set(
  PRESERVED_EXACT.flatMap(term => term.split(/[\s/]+/)).filter(Boolean)
);

export function toSentenceCase(text) {
  if (!text || typeof text !== 'string') return text;
  
  if (text.length <= 4 && text === text.toUpperCase()) return text;
  
  let protectedText = text;
  const tokens = [];
  
  PRESERVED_EXACT.forEach((exact, idx) => {
    const regex = new RegExp('\\b' + exact.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&') + '\\b', 'gi');
    protectedText = protectedText.replace(regex, () => {
      const token = `__TOKEN_${idx}_${tokens.length}__`;
      tokens.push({ token, val: exact });
      return token;
    });
  });

  protectedText = protectedText.replace(/\b([0-9]+[a-zA-Z]?|[IVXLCDM]+)\b/g, (match) => {
    const token = `__NUM_${tokens.length}__`;
    tokens.push({ token, val: match });
    return token;
  });

  const chunks = protectedText.split(/([.:?!—–·|()]+|\s+-\s+)/);
  let isNewSentence = true;

  const processedChunks = chunks.map(chunk => {
    if (/^[.:?!—–·|()]|\s+-\s+/.test(chunk)) {
      isNewSentence = true;
      return chunk;
    }

    const words = chunk.split(/(\s+)/);
    const resultWords = words.map(w => {
      if (/^\s+$/.test(w)) return w;
      if (w.startsWith('__TOKEN_') || w.startsWith('__NUM_')) {
        isNewSentence = false;
        return w;
      }

      const clean = w.replace(/^[^a-zA-Z0-9]+|[^a-zA-Z0-9]+$/g, '');
      if (PRESERVED_WORDS.has(clean) || /^[A-Z0-9]{2,}$/.test(clean)) {
        isNewSentence = false;
        return w;
      }

      const lead = w.match(/^[^a-zA-Z0-9]*/)[0];
      const trail = w.match(/[^a-zA-Z0-9]*$/)[0];
      const core = clean.toLowerCase();

      if (!core) return w;

      if (isNewSentence) {
        isNewSentence = false;
        return lead + core.charAt(0).toUpperCase() + core.slice(1) + trail;
      } else {
        return lead + core + trail;
      }
    });

    return resultWords.join('');
  });

  let result = processedChunks.join('');

  tokens.forEach(({ token, val }) => {
    result = result.replace(token, val);
  });

  return result;
}
