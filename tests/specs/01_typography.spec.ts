import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { WEBSITE_QUALITY_RULES } from '../config/websiteQualityRules';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('01. Typography & Hierarchy Quality Gate', () => {
  for (const route of ALL_WEBSITE_ROUTES) {
    test(`Validate typography on ${route.path} (${route.name})`, async ({ page }) => {
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await page.waitForSelector('h1', { timeout: 5000 }).catch(() => {});
      await page.waitForTimeout(300);

      // 1. Validate H1 presence and hierarchy
      const h1Elements = await page.locator('h1').all();
      
      if (h1Elements.length === 0) {
        const violation = {
          ruleId: 'TYPO-H1-001',
          category: 'TYPOGRAPHY' as const,
          page: route.path,
          element: 'h1',
          observed: '0 H1 elements found on page',
          expected: 'Exactly 1 H1 heading per page',
          severity: 'P1' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(h1Elements.length, globalQualityReporter.formatViolation(violation)).toBe(1);
        }
      } else if (h1Elements.length > 1) {
        const violation = {
          ruleId: 'TYPO-H1-002',
          category: 'TYPOGRAPHY' as const,
          page: route.path,
          element: 'h1',
          observed: `${h1Elements.length} H1 elements found on page`,
          expected: 'Exactly 1 H1 heading per page',
          severity: 'P2' as const
        };
        globalQualityReporter.addViolation(violation);
        if (!globalBaselineManager.isBaselineViolation(violation)) {
          expect(h1Elements.length, globalQualityReporter.formatViolation(violation)).toBeLessThanOrEqual(1);
        }
      }

      // 2. Validate Computed Font Families on Headings and Body
      const headingsData = await page.$$eval('h1, h2, h3, h4', (elements) => {
        return elements.map((el) => {
          const style = window.getComputedStyle(el);
          return {
            tag: el.tagName.toLowerCase(),
            text: el.innerText.slice(0, 60),
            fontFamily: style.fontFamily,
            fontWeight: parseInt(style.fontWeight, 10) || 400,
            fontSize: style.fontSize,
            lineHeight: style.lineHeight
          };
        });
      });

      // 3. Validate Hero Heading Font Consistency across all pages (TYPO-HERO-FONT-001)
      const heroHeading = await page.$('h1');
      if (heroHeading) {
        const heroFontData = await heroHeading.evaluate((el) => {
          const style = window.getComputedStyle(el);
          return {
            fontFamily: style.fontFamily,
            text: el.innerText.slice(0, 60),
            fontWeight: parseInt(style.fontWeight, 10) || 400
          };
        });

        const isStandardHeroFont = ['plus jakarta sans', 'inter'].some((font) =>
          heroFontData.fontFamily.toLowerCase().includes(font)
        );

        if (!isStandardHeroFont) {
          const violation = {
            ruleId: 'TYPO-HERO-FONT-001',
            category: 'TYPOGRAPHY' as const,
            page: route.path,
            element: `H1 (Hero): "${heroFontData.text}"`,
            observed: heroFontData.fontFamily,
            expected: 'Standard Hero heading font (Plus Jakarta Sans / Inter from var(--font-heading))',
            severity: 'P1' as const
          };
          globalQualityReporter.addViolation(violation);
          if (!globalBaselineManager.isBaselineViolation(violation)) {
            expect(isStandardHeroFont, globalQualityReporter.formatViolation(violation)).toBeTruthy();
          }
        }

        // 4. Validate Hero Heading Font Size & Weight Consistency (TYPO-HERO-SIZE-001)
        if (heroFontData.fontWeight < 700) {
          const violation = {
            ruleId: 'TYPO-HERO-SIZE-001',
            category: 'TYPOGRAPHY' as const,
            page: route.path,
            element: `H1 (Hero): "${heroFontData.text}"`,
            observed: `fontWeight: ${heroFontData.fontWeight}`,
            expected: 'Standard Hero heading font-weight: 800 (minimum 700)',
            severity: 'P2' as const
          };
          globalQualityReporter.addViolation(violation);
          if (!globalBaselineManager.isBaselineViolation(violation)) {
            expect(heroFontData.fontWeight, globalQualityReporter.formatViolation(violation)).toBeGreaterThanOrEqual(700);
          }
        }
      }
    });
  }
});
