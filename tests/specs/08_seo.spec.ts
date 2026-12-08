import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('08. SEO & Head Metadata Quality Gate', () => {
  for (const route of ALL_WEBSITE_ROUTES) {
    test(`Validate SEO metadata on ${route.path} (${route.name})`, async ({ page }) => {
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(300);

      // 1. Page Title
      const title = await page.title();
      if (!title || title.trim().length < 5) {
        const violation = {
          ruleId: 'SEO-TITLE-001',
          category: 'SEO' as const,
          page: route.path,
          element: '<title>',
          observed: `title="${title}"`,
          expected: 'Non-empty, descriptive title tag',
          severity: 'P1' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(title.trim().length, globalQualityReporter.formatViolation(violation)).toBeGreaterThanOrEqual(5);
        }
      }

      // 2. Meta Description
      const metaDesc = await page.$eval('meta[name="description"]', (el) => el.getAttribute('content')).catch(() => null);
      if (!metaDesc || metaDesc.trim().length < 10) {
        const violation = {
          ruleId: 'SEO-DESC-001',
          category: 'SEO' as const,
          page: route.path,
          element: '<meta name="description">',
          observed: `content="${metaDesc}"`,
          expected: 'Non-empty meta description (>10 characters)',
          severity: 'P1' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(metaDesc, globalQualityReporter.formatViolation(violation)).toBeTruthy();
        }
      }

      // 3. Canonical Link
      const canonical = await page.$eval('link[rel="canonical"]', (el) => el.getAttribute('href')).catch(() => null);
      if (!canonical) {
        const violation = {
          ruleId: 'SEO-CANONICAL-001',
          category: 'SEO' as const,
          page: route.path,
          element: '<link rel="canonical">',
          observed: 'Missing canonical link element in head',
          expected: 'Valid environment-aware canonical link',
          severity: 'P2' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(canonical, globalQualityReporter.formatViolation(violation)).toBeTruthy();
        }
      }

      // 4. Open Graph Tags
      const ogTitle = await page.$eval('meta[property="og:title"]', (el) => el.getAttribute('content')).catch(() => null);
      if (!ogTitle) {
        const violation = {
          ruleId: 'SEO-OG-001',
          category: 'SEO' as const,
          page: route.path,
          element: '<meta property="og:title">',
          observed: 'Missing og:title tag',
          expected: 'Valid og:title meta property',
          severity: 'P2' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(ogTitle, globalQualityReporter.formatViolation(violation)).toBeTruthy();
        }
      }
    });
  }
});
