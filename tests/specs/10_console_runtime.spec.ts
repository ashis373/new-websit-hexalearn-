import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { WEBSITE_QUALITY_RULES } from '../config/websiteQualityRules';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('10. Console Errors & Runtime Exceptions Quality Gate', () => {
  for (const route of ALL_WEBSITE_ROUTES.slice(0, 15)) {
    test(`Monitor console & uncaught errors on ${route.path} (${route.name})`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          const text = msg.text();
          const isIgnored = WEBSITE_QUALITY_RULES.runtime.ignoreHarmlessConsolePatterns.some((pattern) =>
            pattern.test(text)
          );
          if (!isIgnored) {
            consoleErrors.push(text);
          }
        }
      });

      page.on('pageerror', (err) => {
        pageErrors.push(err.message);
      });

      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(400);

      // Report page uncaught errors
      if (pageErrors.length > 0) {
        const violation = {
          ruleId: 'RUNTIME-EXCEPTION-001',
          category: 'RUNTIME' as const,
          page: route.path,
          element: 'window.onerror',
          observed: pageErrors.join('; '),
          expected: 'Zero unhandled exceptions during page execution',
          severity: 'P0' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(pageErrors.length, globalQualityReporter.formatViolation(violation)).toBe(0);
        }
      }

      // Report console errors
      if (consoleErrors.length > 0) {
        const violation = {
          ruleId: 'RUNTIME-CONSOLE-001',
          category: 'RUNTIME' as const,
          page: route.path,
          element: 'console.error',
          observed: consoleErrors.slice(0, 3).join('; '),
          expected: 'Zero critical console errors during page execution',
          severity: 'P1' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(consoleErrors.length, globalQualityReporter.formatViolation(violation)).toBe(0);
        }
      }
    });
  }
});
