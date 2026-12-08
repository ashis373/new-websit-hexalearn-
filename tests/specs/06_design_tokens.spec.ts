import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { WEBSITE_QUALITY_RULES } from '../config/websiteQualityRules';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('06. Design Tokens & Color Discipline Quality Gate', () => {
  for (const route of ALL_WEBSITE_ROUTES) {
    test(`Validate design token usage on ${route.path} (${route.name})`, async ({ page }) => {
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(300);

      // 1. Verify that root CSS variables exist and have calibrated values
      const rootTokens = await page.evaluate(() => {
        const style = window.getComputedStyle(document.documentElement);
        return {
          brandPrimary: style.getPropertyValue('--brand-primary').trim(),
          brandAccent: style.getPropertyValue('--brand-accent').trim(),
          bgPrimary: style.getPropertyValue('--bg-primary').trim(),
          fontSans: style.getPropertyValue('--font-sans').trim(),
          fontHeading: style.getPropertyValue('--font-heading').trim()
        };
      });

      expect(rootTokens.brandPrimary, 'CSS variable --brand-primary must be defined').toBeTruthy();
      expect(rootTokens.fontHeading, 'CSS variable --font-heading must be defined').toBeTruthy();

      // 2. Scan elements for unapproved hardcoded inline style colors
      const elementsWithInlineColor = await page.$$eval('[style*="color"], [style*="background"]', (elements) => {
        return elements.map((el) => ({
          tag: el.tagName.toLowerCase(),
          className: el.className,
          style: el.getAttribute('style') || ''
        }));
      });

      const unapprovedColorRegex = /#(?:[0-9a-fA-F]{3}){1,2}\b/g;
      const approvedColorsSet = new Set(WEBSITE_QUALITY_RULES.designTokens.approvedColors.map(c => c.toLowerCase()));

      for (const item of elementsWithInlineColor) {
        const matches = item.style.match(unapprovedColorRegex);
        if (matches) {
          for (const hex of matches) {
            if (!approvedColorsSet.has(hex.toLowerCase())) {
              const violation = {
                ruleId: 'COLOR-TOKEN-001',
                category: 'DESIGN_TOKENS' as const,
                page: route.path,
                element: `${item.tag.toUpperCase()} [${item.className || 'inline-styled'}]`,
                observed: `Unapproved inline color ${hex} in style="${item.style}"`,
                expected: `Use approved HexaLearn CSS design token color from design-tokens.css`,
                severity: 'P2' as const
              };
              globalQualityReporter.addViolation(violation);
              if (!globalBaselineManager.isBaselineViolation(violation)) {
                expect(false, globalQualityReporter.formatViolation(violation)).toBeTruthy();
              }
            }
          }
        }
      }
    });
  }
});
