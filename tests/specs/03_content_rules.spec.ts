import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { WEBSITE_QUALITY_RULES } from '../config/websiteQualityRules';
import { checkEmDash, detectMissingOxfordComma, checkControlledTerminology, checkHeadingTrailingPeriod } from '../utils/domHelpers';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('03. Content Rules & No Em Dash Quality Gate', () => {
  for (const route of ALL_WEBSITE_ROUTES) {
    test(`Validate content discipline on ${route.path} (${route.name})`, async ({ page }) => {
      await page.goto(route.path, { waitUntil: 'networkidle' });
      await page.waitForTimeout(600);

      // 1. Scan all visible textual elements for forbidden Em Dash (—), Oxford comma consistency, terminology taxonomy, and placeholder fragments
      const textBlocks = await page.$$eval(
        'h1, h2, h3, h4, h5, p, span, a, button, li, .badge-pill',
        (elements) => {
          return elements
            .filter((el) => el.offsetParent !== null) // visible only
            .map((el) => ({
              tag: el.tagName.toLowerCase(),
              className: el.className,
              text: el.innerText ? el.innerText.trim() : ''
            }))
            .filter((item) => item.text.length > 0);
        }
      );

      for (const item of textBlocks) {
        // Check Rule: NO TRAILING FULL STOP IN HEADINGS & SUBHEADINGS (CONTENT-HEADING-PERIOD-001)
        if (checkHeadingTrailingPeriod(item.tag, item.className, item.text)) {
          const violation = {
            ruleId: 'CONTENT-HEADING-PERIOD-001',
            category: 'CONTENT' as const,
            page: route.path,
            element: `${item.tag.toUpperCase()} [${item.className || 'default'}]`,
            observed: item.text,
            expected: 'Headings and subheadings should not end with a full stop (period)',
            severity: 'P2' as const
          };
          globalQualityReporter.addViolation(violation);
          if (!globalBaselineManager.isBaselineViolation(violation)) {
            expect(checkHeadingTrailingPeriod(item.tag, item.className, item.text), globalQualityReporter.formatViolation(violation)).toBeFalsy();
          }
        }

        // Check Rule: NO EM DASH (—)
        if (checkEmDash(item.text)) {
          const violation = {
            ruleId: 'CONTENT-DASH-001',
            category: 'CONTENT' as const,
            page: route.path,
            element: `${item.tag.toUpperCase()} [${item.className || 'default'}]`,
            observed: item.text.slice(0, 100),
            expected: 'No em dash character (—) permitted in website copy',
            severity: 'P1' as const
          };
          globalQualityReporter.addViolation(violation);
          if (!globalBaselineManager.isBaselineViolation(violation)) {
            expect(checkEmDash(item.text), globalQualityReporter.formatViolation(violation)).toBeFalsy();
          }
        }

        // Check Rule: OXFORD COMMA CONSISTENCY (CONTENT-PUNCTUATION-001)
        const oxfordCheck = detectMissingOxfordComma(item.text);
        if (oxfordCheck.isMissing) {
          const violation = {
            ruleId: 'CONTENT-PUNCTUATION-001',
            category: 'CONTENT' as const,
            page: route.path,
            element: `${item.tag.toUpperCase()} [${item.className || 'default'}]`,
            observed: oxfordCheck.observedSnippet || item.text.slice(0, 100),
            expected: oxfordCheck.expectedSnippet || 'Use an Oxford comma before the final "and" or "or" in lists containing three or more items.',
            severity: 'P2' as const
          };
          globalQualityReporter.addViolation(violation);
          if (!globalBaselineManager.isBaselineViolation(violation)) {
            expect(!oxfordCheck.isMissing, globalQualityReporter.formatViolation(violation)).toBeTruthy();
          }
        }

        // Check Rule: CONTROLLED TERMINOLOGY & PROHIBITED TERMS
        const termCheck = checkControlledTerminology(item.text);
        if (termCheck.hasViolation) {
          for (const tv of termCheck.violations) {
            const violation = {
              ruleId: tv.ruleId,
              category: 'CONTENT' as const,
              page: route.path,
              element: `${item.tag.toUpperCase()} [${item.className || 'default'}]`,
              observed: `Observed "${tv.observed}" in: "${item.text.slice(0, 80)}"`,
              expected: `${tv.recommendation} (Approved: ${tv.expected})`,
              severity: tv.severity
            };
            globalQualityReporter.addViolation(violation);
            if (!globalBaselineManager.isBaselineViolation(violation)) {
              expect(false, globalQualityReporter.formatViolation(violation)).toBeTruthy();
            }
          }
        }

        // Check Rule: Forbidden Patterns (Lorem ipsum, TODO, undefined, etc.)
        for (const forbidden of WEBSITE_QUALITY_RULES.content.forbiddenPatterns) {
          if (forbidden.pattern.test(item.text)) {
            const violation = {
              ruleId: forbidden.code,
              category: 'CONTENT' as const,
              page: route.path,
              element: `${item.tag.toUpperCase()} [${item.className || 'default'}]`,
              observed: item.text.slice(0, 100),
              expected: forbidden.description,
              severity: 'P1' as const
            };
            globalQualityReporter.addViolation(violation);
            if (!globalBaselineManager.isBaselineViolation(violation)) {
              expect(forbidden.pattern.test(item.text), globalQualityReporter.formatViolation(violation)).toBeFalsy();
            }
          }
        }
      }

      // 2. Check for Empty Headings or Broken Text Nodes
      const emptyHeadings = await page.$$eval('h1, h2, h3', (elements) => {
        return elements
          .filter((el) => !el.innerText || el.innerText.trim().length === 0)
          .map((el) => el.tagName.toLowerCase());
      });

      if (emptyHeadings.length > 0) {
        const violation = {
          ruleId: 'CONTENT-EMPTY-001',
          category: 'CONTENT' as const,
          page: route.path,
          element: emptyHeadings.join(', '),
          observed: `${emptyHeadings.length} empty heading(s) found`,
          expected: 'All headings must contain meaningful text',
          severity: 'P1' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(emptyHeadings.length, globalQualityReporter.formatViolation(violation)).toBe(0);
        }
      }
    });
  }

  // 3. Unit Validation for Oxford Comma Rules Engine & Terminology Engine
  test.describe('Oxford Comma & Controlled Terminology Unit Validation', () => {
    test('Correct Oxford comma usage must pass', () => {
      expect(detectMissingOxfordComma('mango, banana, and apple').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('eLearning, software, and multimedia').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('strategy, design, development, and testing').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('HTML, PDF, or SCORM').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('quality, security, governance, and client ownership').isMissing).toBeFalsy();
    });

    test('Two-item constructions and approved phrases must pass', () => {
      expect(detectMissingOxfordComma('design and development').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('quality and security').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('learning or development').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('HTML or PDF').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('BFSI & Banking').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('Media & Entertainment').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('Healthcare & Life Sciences').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('We design and develop learning solutions.').isMissing).toBeFalsy();
      expect(detectMissingOxfordComma('We provide learning design, development, and testing services.').isMissing).toBeFalsy();
    });

    test('Three or more item series missing Oxford comma must be flagged', () => {
      expect(detectMissingOxfordComma('mango, banana and apple').isMissing).toBeTruthy();
      expect(detectMissingOxfordComma('eLearning, software and multimedia').isMissing).toBeTruthy();
      expect(detectMissingOxfordComma('strategy, design, development and testing').isMissing).toBeTruthy();
      expect(detectMissingOxfordComma('HTML, PDF or SCORM').isMissing).toBeTruthy();
      expect(detectMissingOxfordComma('quality, security, governance and client ownership').isMissing).toBeTruthy();
      expect(detectMissingOxfordComma('Learning design, development and testing').isMissing).toBeTruthy();
    });

    test('Controlled Terminology unit checks', () => {
      // Brand Name check
      expect(checkControlledTerminology('Welcome to HexaLearn enterprise portal').hasViolation).toBeFalsy();
      expect(checkControlledTerminology('Welcome to Hexalearn enterprise portal').hasViolation).toBeTruthy();

      // eLearning spelling check
      expect(checkControlledTerminology('We offer custom eLearning solutions').hasViolation).toBeFalsy();
      expect(checkControlledTerminology('We offer custom Elearning solutions').hasViolation).toBeTruthy();

      // Prohibited AI marketing fluff check
      expect(checkControlledTerminology('Let us delve into how we supercharge your systems').hasViolation).toBeTruthy();

      // Prohibited superlative claim check
      expect(checkControlledTerminology('We are the best in the world for courseware').hasViolation).toBeTruthy();

      // HR system terminology standard check (HRIS prohibited)
      expect(checkControlledTerminology('Ensures reliable data exchange across HR systems and LMS platforms').hasViolation).toBeFalsy();
      expect(checkControlledTerminology('Ensures reliable data exchange across HRIS and LMS platforms').hasViolation).toBeTruthy();

      // Official 5 Service Categories checks
      expect(checkControlledTerminology('Delivering scalable eLearning & LXD and software engineering solutions').hasViolation).toBeFalsy();
      expect(checkControlledTerminology('Services covering eLearning & experience design').hasViolation).toBeTruthy();
      expect(checkControlledTerminology('Integrated digital marketing services across channels').hasViolation).toBeTruthy();
      expect(checkControlledTerminology('Delivered by our Quality Assurance/Testing group').hasViolation).toBeTruthy();
      expect(checkControlledTerminology('Partner with our Software Engineering & Development team').hasViolation).toBeTruthy();
      expect(checkControlledTerminology('We integrate digital growth with eLearning & Lxd expertise').hasViolation).toBeTruthy();
    });
  });
});
