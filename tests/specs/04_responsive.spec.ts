import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { WEBSITE_QUALITY_RULES } from '../config/websiteQualityRules';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('04. Responsive Layout & Horizontal Overflow Quality Gate', () => {
  // Test across critical representative page categories at each breakpoint
  const sampleRoutes = [
    ALL_WEBSITE_ROUTES.find((r) => r.path === '/')!,
    ALL_WEBSITE_ROUTES.find((r) => r.path === '/why-hexalearn')!,
    ALL_WEBSITE_ROUTES.find((r) => r.path === '/services/elearning/custom-elearning')!,
    ALL_WEBSITE_ROUTES.find((r) => r.path === '/industries/technology-saas')!,
    ALL_WEBSITE_ROUTES.find((r) => r.path === '/contact')!,
    ALL_WEBSITE_ROUTES.find((r) => r.path === '/resources/glossary')!
  ].filter(Boolean);

  for (const viewport of WEBSITE_QUALITY_RULES.responsive.viewports) {
    test.describe(`Viewport: ${viewport.name} (${viewport.width}px)`, () => {
      for (const route of sampleRoutes) {
        test(`Check overflow at ${viewport.width}px on ${route.path}`, async ({ page }) => {
          await page.setViewportSize({ width: viewport.width, height: viewport.height });
          await page.goto(route.path, { waitUntil: 'domcontentloaded' });
          await page.waitForTimeout(300);

          // Measure horizontal scrollbar / document width vs viewport width
          const overflowMetrics = await page.evaluate((vpWidth) => {
            const docWidth = document.documentElement.scrollWidth;
            const bodyWidth = document.body.scrollWidth;
            const maxScroll = Math.max(docWidth, bodyWidth);
            const hasHorizontalScroll = maxScroll > vpWidth + 2; // allowance for 2px subpixel rounding

            // Find elements overflowing the viewport
            const overflowingElements: string[] = [];
            if (hasHorizontalScroll) {
              const allElements = document.querySelectorAll('*');
              allElements.forEach((el) => {
                const rect = el.getBoundingClientRect();
                if (rect.right > vpWidth + 5 && rect.width > 0) {
                  overflowingElements.push(
                    `${el.tagName.toLowerCase()}.${Array.from(el.classList).join('.')} (width: ${Math.round(rect.width)}px, right: ${Math.round(rect.right)}px)`
                  );
                }
              });
            }

            return {
              hasHorizontalScroll,
              maxScroll,
              vpWidth,
              overflowingElements: overflowingElements.slice(0, 5)
            };
          }, viewport.width);

          if (overflowMetrics.hasHorizontalScroll) {
            const violation = {
              ruleId: 'RESP-OVERFLOW-001',
              category: 'RESPONSIVE' as const,
              page: route.path,
              element: `Viewport ${viewport.width}px (${viewport.name})`,
              observed: `Document scrollWidth: ${overflowMetrics.maxScroll}px > ${viewport.width}px. Offending: [${overflowMetrics.overflowingElements.join('; ')}]`,
              expected: 'Zero horizontal page overflow at all supported viewports',
              severity: 'P0' as const
            };
            globalQualityReporter.addViolation(violation);
            if (!globalBaselineManager.isBaselineViolation(violation)) {
              expect(overflowMetrics.hasHorizontalScroll, globalQualityReporter.formatViolation(violation)).toBeFalsy();
            }
          }
        });
      }
    });
  }
});
