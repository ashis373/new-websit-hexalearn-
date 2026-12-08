import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { checkA11y } from '../utils/axeHelper';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('07. Accessibility & WCAG 2.1 AA Quality Gate', () => {
  // Test across representative pages across practices
  const targetRoutes = ALL_WEBSITE_ROUTES.slice(0, 12);

  for (const route of targetRoutes) {
    test(`A11y scan on ${route.path} (${route.name})`, async ({ page }) => {
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(400);

      const a11yResult = await checkA11y(page);

      for (const violation of a11yResult.violations) {
        const v = {
          ruleId: `A11Y-${violation.id.toUpperCase()}`,
          category: 'ACCESSIBILITY' as const,
          page: route.path,
          element: violation.nodes[0]?.target?.join(' ') || 'unknown element',
          observed: `${violation.impact?.toUpperCase()}: ${violation.help}`,
          expected: `WCAG 2.1 AA Compliance (${violation.description})`,
          severity: (violation.impact === 'critical' ? 'P0' : violation.impact === 'serious' ? 'P1' : 'P2') as any
        };
        globalQualityReporter.addViolation(v);

        if (!globalBaselineManager.isBaselineViolation(v)) {
          expect(
            violation.impact,
            `${globalQualityReporter.formatViolation(v)}\nDetails: ${violation.helpUrl}`
          ).not.toBe('critical');
        }
      }
    });
  }
});
