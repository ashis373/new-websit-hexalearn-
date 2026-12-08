import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('09. Route Integrity & Link Resolution Quality Gate', () => {
  const routesToTest = [
    ...ALL_WEBSITE_ROUTES.slice(0, 15),
    ...ALL_WEBSITE_ROUTES.filter((r) =>
      ['/services/elearning/ai-assisted', '/services/elearning/course-rebranding', '/services/elearning/localization'].includes(r.path)
    )
  ];
  const uniqueRoutes = Array.from(new Map(routesToTest.map((r) => [r.path, r])).values());

  for (const route of uniqueRoutes) {
    test(`Validate route navigation & internal links on ${route.path}`, async ({ page }) => {
      const response = await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `Route ${route.path} should return HTTP 200`).toBe(200);

      // Verify that Header and Footer render properly
      const headerVisible = await page.locator('header').isVisible();
      const footerVisible = await page.locator('footer').isVisible();

      expect(headerVisible, `Header must be visible on ${route.path}`).toBeTruthy();
      expect(footerVisible, `Footer must be visible on ${route.path}`).toBeTruthy();

      // Collect internal links on page
      const internalLinks = await page.$$eval('a[href^="/"]', (elements) => {
        return elements
          .map((el) => el.getAttribute('href'))
          .filter((href): href is string => !!href && !href.startsWith('//') && !href.includes('#'));
      });

      // Assert no broken internal root links
      const invalidLinks = internalLinks.filter((l) => l === '/undefined' || l === '/null');
      if (invalidLinks.length > 0) {
        const violation = {
          ruleId: 'ROUTE-BROKEN-001',
          category: 'ROUTES' as const,
          page: route.path,
          element: 'a[href]',
          observed: `Broken links found: ${invalidLinks.join(', ')}`,
          expected: 'All internal links must resolve to valid route paths',
          severity: 'P0' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(invalidLinks.length, globalQualityReporter.formatViolation(violation)).toBe(0);
        }
      }
    });
  }
});
