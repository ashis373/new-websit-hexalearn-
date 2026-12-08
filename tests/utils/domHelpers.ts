import { WEBSITE_QUALITY_RULES } from '../config/websiteQualityRules';
import {
  isApprovedPhrase,
  maskApprovedPhrases,
  isApprovedWord,
  CONTROLLED_TERMINOLOGY_RULES,
  CROSS_PAGE_CONCEPT_REGISTRY,
  ControlledTermRule
} from '../config/contentTerminology';

/**
 * Checks if a string has unintended Title Case patterns.
 * e.g., "Enterprise Learning Technology" -> flags "Learning", "Technology"
 * while preserving whitelisted terms and approved industry phrases like "BFSI & Banking", "SCORM & xAPI", "HexaLearn", etc.
 */
export function analyzeSentenceCase(
  text: string,
  whitelistWords: readonly string[] = WEBSITE_QUALITY_RULES.sentenceCase.whitelistWords,
  whitelistPhrases: readonly string[] = WEBSITE_QUALITY_RULES.sentenceCase.whitelistPhrases
): { isViolating: boolean; flaggedWords: string[]; reason?: string } {
  let cleanText = text.trim();
  if (!cleanText || cleanText.length < 3) {
    return { isViolating: false, flaggedWords: [] };
  }

  // 1. Check if entire text matches an approved phrase or whitelisted phrase
  if (isApprovedPhrase(cleanText)) {
    return { isViolating: false, flaggedWords: [] };
  }

  for (const phrase of whitelistPhrases) {
    if (cleanText.toLowerCase() === phrase.toLowerCase()) {
      return { isViolating: false, flaggedWords: [] };
    }
  }

  // 2. Strip leading numeric/bullet/step prefixes like "04. ", "1. ", "Step 2: ", "A) "
  cleanText = cleanText.replace(/^(?:\d+[\.\)\-:]\s*|(?:step|part|item|phase)\s+\d+[\.\)\-:]\s*|[A-Z]\)\s*)/i, '').trim();
  if (!cleanText || cleanText.length < 3) {
    return { isViolating: false, flaggedWords: [] };
  }

  // 3. Mask approved multi-word phrases so their capitalization does not create false positive title case ratios
  const maskedText = maskApprovedPhrases(cleanText);

  // 4. Split on major clause delimiters like colon, em dash, semicolon to analyze clauses independently
  // e.g., "Build vs. Buy: Why global enterprises..." -> Clause 1: "Build vs. Buy", Clause 2: "Why global enterprises..."
  const clauses = maskedText.split(/[:;—–]\s+/).filter(Boolean);

  let totalWordsCount = 0;
  const flaggedWords: string[] = [];

  for (const clause of clauses) {
    // Tokenize words while preserving internal hyphens (e.g. "high-precision", "client-owned")
    const words = clause
      .replace(/[—–—―:;/\\()[\],."“”?]/g, ' ')
      .split(/\s+/)
      .filter(Boolean);

    totalWordsCount += words.length;

    if (words.length <= 1) {
      continue;
    }

    // Ignore the very first word in the clause (which should be capitalized)
    for (let i = 1; i < words.length; i++) {
      const word = words[i];

      // Skip masked placeholder tokens (from approved phrases)
      if (/^approvedtoken\d+$/i.test(word)) {
        continue;
      }

      // Skip small connectors / prepositions / abbreviations like 'vs', 'vs.'
      const lower = word.toLowerCase();
      if (['and', 'or', 'the', 'in', 'on', 'at', 'to', 'for', 'with', 'by', '&', '/', '-', 'vs', 'vs.'].includes(lower)) {
        continue;
      }

      // Check if word is whitelisted in rule config or centralized dictionary
      if (isApprovedWord(word) || whitelistWords.some((w) => w.toLowerCase() === lower)) {
        continue;
      }

      // If word contains a hyphen (e.g., "high-precision", "AI-powered", "enterprise-grade"),
      // check sub-parts to verify legitimate hyphenated compound words
      if (word.includes('-')) {
        const parts = word.split('-');
        const nonFirstCapParts = parts.slice(1).filter((p) => /^[A-Z][a-z]{2,}$/.test(p) && !isApprovedWord(p));
        if (nonFirstCapParts.length === 0) {
          continue;
        }
      }

      // Check if word looks like an acronym or technical version (e.g., WCAG, VPAT, ISO9001, v2.0, 15+)
      if (/^[A-Z0-9.\-_+/]+$/.test(word) || /\d/.test(word)) {
        continue;
      }

      // If word starts with an uppercase letter and follows standard word structure (e.g., "Learning", "Solutions", "Enterprise")
      if (/^[A-Z][a-z]{2,}$/.test(word)) {
        flaggedWords.push(word);
      }
    }
  }

  // If 2 or more non-first words are capitalized (or >40% of subsequent words), flag as obvious Title Case
  if (flaggedWords.length >= 2 || (totalWordsCount >= 3 && flaggedWords.length / (totalWordsCount - 1) >= 0.5)) {
    return {
      isViolating: true,
      flaggedWords,
      reason: `Detected Title Case pattern with capitalized words: ${flaggedWords.join(', ')}`
    };
  }

  return { isViolating: false, flaggedWords: [] };
}

/**
 * Checks for em dash character (—) in text.
 */
export function checkEmDash(text: string): boolean {
  return text.includes('—') || text.includes('\u2014');
}

/**
 * Checks if a heading or subheading has an unnecessary trailing full stop (period).
 * Headings (H1, H2, H3, H4, H5, H6, .section-title, .card-title, .eyebrow, .badge-pill)
 * must not end with a full stop per QA guidelines.
 */
export function checkHeadingTrailingPeriod(tag: string, className: string, text: string): boolean {
  const clean = text.trim();
  if (!clean || clean.length < 2) return false;

  const isHeading = /^(h1|h2|h3|h4|h5|h6)$/i.test(tag) ||
    /section-title|card-title|section-header-title|eyebrow|badge-pill/i.test(className);

  if (!isHeading) return false;

  // Allow abbreviations like "Inc.", "Co.", "vs." if they end the string (rare in headings, but good practice)
  if (/\b(?:vs|inc|co|ltd|corp|etc)\.$/i.test(clean)) {
    return false;
  }

  // Flag if ends with a period '.' (and not an ellipsis '...')
  return clean.endsWith('.') && !clean.endsWith('...');
}

export interface OxfordCommaResult {
  isMissing: boolean;
  observedSnippet?: string;
  expectedSnippet?: string;
  reason?: string;
}

/**
 * Detects missing Oxford commas in 3+ item grammatical series (joined by "and" or "or").
 * Ensures 2-item lists, ampersand phrases, and approved terminology pass without false positives.
 */
export function detectMissingOxfordComma(text: string): OxfordCommaResult {
  if (!text || text.length < 10) {
    return { isMissing: false };
  }

  // 1. Mask approved phrases from the terminology dictionary (e.g., "BFSI & Banking", "Healthcare & Life Sciences")
  const maskedText = maskApprovedPhrases(text);

  // 2. Identify 3+ item comma series followed by conjunction
  // Avoid introductory clauses ("In 2024,", "For example,", "However,") and 2-item sentences ("We design and develop")
  const clauses = maskedText.split(/[\.\?!;]\s+/);
  
  for (const clause of clauses) {
    const trimmed = clause.trim();
    if (trimmed.length < 10) continue;

    // Matches lists of 3+ items: "A, B and C" or "A, B, C and D"
    // Regex looks for a comma followed by words, then unpunctuated 'and' / 'or' before the final item
    const listMatch = /(?:^|[\s\(])([A-Za-z0-9][A-Za-z0-9\s\/\-]{1,25}),\s+([A-Za-z0-9][A-Za-z0-9\s\/\-]{1,25})\s+(and|or)\s+([A-Za-z0-9][A-Za-z0-9\s\/\-]{1,25})(?=[,\.\?!;\s\)]|$)/i.exec(trimmed);

    if (listMatch) {
      const item1 = listMatch[1].trim();
      const item2 = listMatch[2].trim();
      const conjunction = listMatch[3].toLowerCase();
      const item3 = listMatch[4].trim();

      // Skip introductory clauses or transition words
      if (/^(?:in\s+\d{4}|for\s+example|however|moreover|therefore|furthermore|additionally|namely|as\s+a\s+result|in\s+addition)$/i.test(item1)) {
        continue;
      }

      // Skip if item2 is a full clause starting with pronoun or auxiliary verb (e.g., "In summary, we design and build...")
      if (/^(?:we|you|they|it|he|she|our|their|this|these|is|are|was|were|will|to)\s+/i.test(item2)) {
        continue;
      }

      // Skip if item2 already ends with a comma
      if (item2.endsWith(',')) {
        continue;
      }

      // Skip if item3 is a verb or clause marker not matching parallel list nouns
      if (/^(?:to\s+build|to\s+create|to\s+deliver|to\s+ensure)\b/i.test(item3)) {
        continue;
      }

      const observed = `${item1}, ${item2} ${conjunction} ${item3}`;
      const expected = `${item1}, ${item2}, ${conjunction} ${item3}`;

      return {
        isMissing: true,
        observedSnippet: observed,
        expectedSnippet: `Oxford comma required in three or more item lists: "${expected}"`,
        reason: `Missing Oxford comma before final "${conjunction}" in serial list: "${observed}"`
      };
    }
  }

  return { isMissing: false };
}

export interface ControlledTerminologyCheckResult {
  hasViolation: boolean;
  violations: Array<{
    ruleId: string;
    concept: string;
    observed: string;
    expected: string;
    recommendation: string;
    severity: 'P0' | 'P1' | 'P2' | 'P3';
  }>;
}

/**
 * Validates text against the centralized Controlled Terminology Taxonomy and Prohibited Rules.
 */
export function checkControlledTerminology(text: string): ControlledTerminologyCheckResult {
  if (!text || text.length < 3) {
    return { hasViolation: false, violations: [] };
  }

  const violations: ControlledTerminologyCheckResult['violations'] = [];

  for (const rule of CONTROLLED_TERMINOLOGY_RULES) {
    // Check specific brand name case rule
    if (rule.id === 'BRAND-NAME-001') {
      const brandMatch = text.match(rule.pattern);
      if (brandMatch) {
        const found = brandMatch[0];
        // AGENTS.md allows exact 'HexaLearn' or uppercase 'HEXALEARN' in stylistic badges/headings
        if (found !== 'HexaLearn' && found !== 'HEXALEARN') {
          violations.push({
            ruleId: rule.id,
            concept: rule.concept,
            observed: found,
            expected: rule.approvedForm,
            recommendation: rule.recommendation,
            severity: 'P1'
          });
        }
      }
      continue;
    }

    // Check generic regex rule patterns
    const match = text.match(rule.pattern);
    if (match) {
      const sev = rule.severity === 'CRITICAL' ? 'P0' : rule.severity === 'HIGH' ? 'P1' : 'P2';
      violations.push({
        ruleId: rule.id,
        concept: rule.concept,
        observed: match[0],
        expected: rule.approvedForm,
        recommendation: rule.recommendation,
        severity: sev
      });
    }
  }

  // Cross-Page Concept Synonym Check
  for (const concept of CROSS_PAGE_CONCEPT_REGISTRY) {
    for (const disallowed of concept.prohibitedSynonyms) {
      const synRegex = new RegExp(`\\b${disallowed.synonym.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      const synMatch = text.match(synRegex);
      if (synMatch) {
        violations.push({
          ruleId: `CROSS-PAGE-SYN-${concept.conceptKey}`,
          concept: `Cross-Page Terminology Consistency (${concept.conceptKey})`,
          observed: synMatch[0],
          expected: concept.approvedTerm,
          recommendation: disallowed.reason,
          severity: 'P2'
        });
      }
    }
  }

  return {
    hasViolation: violations.length > 0,
    violations
  };
}
