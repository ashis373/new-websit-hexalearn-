import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { analyzeSentenceCase } from '../utils/domHelpers';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('02. Sentence Case Quality Gate', () => {
  for (const route of ALL_WEBSITE_ROUTES) {
    test(`Validate sentence casing on ${route.path} (${route.name})`, async ({ page }) => {
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(300);

      // Extract text from H1, H2, H3, H4, section titles, card titles, badges
      const textNodes = await page.$$eval(
        'h1, h2, h3, h4, .section-title, .badge-pill, .eyebrow',
        (elements) => {
          return elements.map((el) => ({
            tag: el.tagName.toLowerCase(),
            className: el.className,
            text: el.innerText ? el.innerText.trim() : ''
          }));
        }
      );

      for (const item of textNodes) {
        if (!item.text || item.text.length < 4) continue;

        const analysis = analyzeSentenceCase(item.text);
        if (analysis.isViolating) {
          const violation = {
            ruleId: 'CASE-TITLE-001',
            category: 'SENTENCE_CASE' as const,
            page: route.path,
            element: `${item.tag.toUpperCase()} [${item.className || 'default'}]`,
            observed: item.text,
            expected: `Sentence case formatting (Flagged: "${analysis.flaggedWords.join(', ')}")`,
            severity: 'P2' as const
          };
          globalQualityReporter.addViolation(violation);
          if (!globalBaselineManager.isBaselineViolation(violation)) {
            expect(!analysis.isViolating, globalQualityReporter.formatViolation(violation)).toBeTruthy();
          }
        }
      }
    });
  }
});
