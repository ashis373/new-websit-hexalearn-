import { test, expect } from '@playwright/test';
import { checkEmDash, detectMissingOxfordComma, checkControlledTerminology, analyzeSentenceCase } from '../utils/domHelpers';

/**
 * HexaLearn Quality Gate — Negative Test Suite
 * Proves that every content rule reliably and deterministically FAILS when violations are introduced,
 * and PASSES when compliant content is provided.
 */
test.describe('Negative Test Suite — Deliberate Rule Violation Verification', () => {

  // 1. Em Dash Rule (CONTENT-DASH-001)
  test('Rule CONTENT-DASH-001: Must flag and reject em dash (—)', () => {
    // Deliberate negative violation
    const violationSnippet = 'Enterprise learning solutions—built for scale and outcome.';
    expect(checkEmDash(violationSnippet)).toBe(true);

    // Corrected compliant text (using hyphen/en-dash or comma structure)
    const compliantSnippet = 'Enterprise learning solutions – built for scale and outcome.';
    expect(checkEmDash(compliantSnippet)).toBe(false);
  });

  // 2. Brand Name Exact CamelCase Rule (BRAND-NAME-001)
  test('Rule BRAND-NAME-001: Must flag incorrect casing of HexaLearn', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('At Hexalearn, we engineer learning solutions.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Contact the hexalearn team today.').hasViolation).toBe(true);
    expect(checkControlledTerminology('The HEXAlearn platform delivers results.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Hexa Learn is our partner.').hasViolation).toBe(true);

    // Compliant usage
    expect(checkControlledTerminology('At HexaLearn, we engineer learning solutions.').hasViolation).toBe(false);
    expect(checkControlledTerminology('CAREERS AT HEXALEARN').hasViolation).toBe(false); // uppercase stylistic badge
  });

  // 3. eLearning Spelling Rule (TERM-ELEARNING-001)
  test('Rule TERM-ELEARNING-001: Must flag incorrect spelling and hyphenation of eLearning', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('We offer custom Elearning development.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Explore our E-learning catalog.').hasViolation).toBe(true);
    expect(checkControlledTerminology('High impact e-Learning experiences.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Corporate elearning programs.').hasViolation).toBe(true);

    // Compliant usage
    expect(checkControlledTerminology('We offer custom eLearning development.').hasViolation).toBe(false);
  });

  // 4. Microlearning Spelling Rule (TERM-MICROLEARNING-001)
  test('Rule TERM-MICROLEARNING-001: Must flag hyphenated or split microlearning', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('Bite-sized Micro-learning modules.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Fast micro learning nuggets.').hasViolation).toBe(true);

    // Compliant usage
    expect(checkControlledTerminology('Bite-sized Microlearning modules.').hasViolation).toBe(false);
    expect(checkControlledTerminology('Adaptive microlearning pathways.').hasViolation).toBe(false);
  });

  // 5. ISO Standard Versioning Rule (TERM-ISO-27001-001 & TERM-ISO-9001-001)
  test('Rule TERM-ISO-*: Must flag unversioned ISO references', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('Our operations are ISO 27001 certified.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Audited under ISO 9001 standards.').hasViolation).toBe(true);

    // Compliant usage
    expect(checkControlledTerminology('Our operations are ISO/IEC 27001:2022 certified.').hasViolation).toBe(false);
    expect(checkControlledTerminology('Audited under ISO 9001:2015 quality standards.').hasViolation).toBe(false);
  });

  // 6. Prohibited AI Marketing Fluff (PROHIBITED-FLUFF-001)
  test('Rule PROHIBITED-FLUFF-001: Must flag generic AI marketing buzzwords', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('Let us delve into the possibilities.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Unlock the power of digital transformation.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Supercharge your engineering team.').hasViolation).toBe(true);
    expect(checkControlledTerminology('A game-changing paradigm shift for enterprises.').hasViolation).toBe(true);

    // Compliant usage
    expect(checkControlledTerminology('Accelerate digital transformation with verified enterprise architecture.').hasViolation).toBe(false);
  });

  // 7. Unverifiable Superlative Claims (CLAIM-UNVERIFIED-001)
  test('Rule CLAIM-UNVERIFIED-001: Must flag unsupported superlative claims', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('We are the best in the world at software engineering.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Unrivaled #1 provider in enterprise learning.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Guaranteed 100% ROI on every rollout.').hasViolation).toBe(true);

    // Compliant usage
    expect(checkControlledTerminology('Combining software engineering with 15+ Years of Experience.').hasViolation).toBe(false);
  });

  // 8. Cross-Page Terminology Consistency (CROSS-PAGE-SYN-*)
  test('Rule CROSS-PAGE-SYN-*: Must flag unauthorized cross-page concept synonyms', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('Our tech development team builds apps.').hasViolation).toBe(true);
    expect(checkControlledTerminology('We provide software coding for enterprises.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Trusted by hundreds of clients globally.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Backed by over two decades of experience.').hasViolation).toBe(true);

    // Compliant usage
    expect(checkControlledTerminology('Our software engineering team builds custom web applications.').hasViolation).toBe(false);
    expect(checkControlledTerminology('Trusted by 120+ Enterprise Clients across North America and Europe.').hasViolation).toBe(false);
    expect(checkControlledTerminology('Delivering learning technology with 15+ Years of Experience.').hasViolation).toBe(false);
  });

  // 9. Sentence Case vs. Title Case Rule (CASE-TITLE-001)
  test('Rule CASE-TITLE-001: Must flag Title Case in regular headlines and accept Sentence Case', () => {
    // Deliberate negative violations
    const titleCaseHeading = 'Enterprise Learning Technology And Modern Engineering Solutions';
    const analysisFail = analyzeSentenceCase(titleCaseHeading);
    expect(analysisFail.isViolating).toBe(true);

    // Compliant Sentence Case heading with preserved acronyms
    const sentenceCaseHeading = 'Enterprise learning technology and modern engineering solutions';
    const analysisPass = analyzeSentenceCase(sentenceCaseHeading);
    expect(analysisPass.isViolating).toBe(false);

    // Approved acronym preservation
    const acronymHeading = 'Custom eLearning and SCORM compliance for enterprise LMS';
    expect(analyzeSentenceCase(acronymHeading).isViolating).toBe(false);
  });

  // 10. Oxford Comma Rule (CONTENT-PUNCTUATION-001)
  test('Rule CONTENT-PUNCTUATION-001: Must detect missing Oxford comma in 3+ item series', () => {
    // Deliberate negative violations
    expect(detectMissingOxfordComma('We combine eLearning, software and multimedia.').isMissing).toBe(true);
    expect(detectMissingOxfordComma('Strategy, design, development or testing').isMissing).toBe(true);

    // Compliant lists with Oxford comma
    expect(detectMissingOxfordComma('We combine eLearning, software, and multimedia.').isMissing).toBe(false);
    expect(detectMissingOxfordComma('Strategy, design, development, or testing').isMissing).toBe(false);

    // 2-item lists should not require comma before conjunction
    expect(detectMissingOxfordComma('We provide learning design and development services.').isMissing).toBe(false);
  });

  // 11. Accessibility Standard Copy Standard (TERM-A11Y-STANDARD-001)
  test('Rule TERM-A11Y-STANDARD-001: Must enforce WCAG, ADA, and 508 compliance baseline', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('Our courseware undergoes WCAG 2.1 AA Testing.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Strict adherence to WCAG Compliance Only.').hasViolation).toBe(true);

    // Compliant usage
    expect(checkControlledTerminology('We ensure full WCAG, ADA, and 508 compliance across digital assets.').hasViolation).toBe(false);
  });

  // 12. Business Fact Drift Detection (FACT-DRIFT-*)
  test('Rule FACT-DRIFT-*: Must flag suspicious hardcoded copies of canonical facts', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('With over 15 years of industry leadership.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Trusted by over 120 clients globally.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Delivered 14,000+ modules for enterprise teams.').hasViolation).toBe(true);

    // Compliant canonical phrase or useBusinessFact hook output
    expect(checkControlledTerminology('15+ Years of Experience').hasViolation).toBe(false);
    expect(checkControlledTerminology('120+ Enterprise Clients').hasViolation).toBe(false);
  });

  // 13. Unsupported Superiority & Headcount Claims (CLAIM-*)
  test('Rule CLAIM-*: Must flag unverifiable superiority and scale claims for review', () => {
    // Deliberate negative violations
    expect(checkControlledTerminology('We are the number one in custom LMS integration.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Guaranteed 100% bug-free delivery on every sprint.').hasViolation).toBe(true);
    expect(checkControlledTerminology('Powered by 1,000+ engineers in 50+ delivery centers.').hasViolation).toBe(true);

    // Compliant evidence-based descriptions
    expect(checkControlledTerminology('Enterprise-grade agile delivery backed by ISO 9001:2015 quality processes.').hasViolation).toBe(false);
  });

});
