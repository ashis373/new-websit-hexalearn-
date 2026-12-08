import { test, expect } from '@playwright/test';
import { INDUSTRY_ROUTES } from '../config/pageRegistry';
import { INDUSTRIES_DATA } from '../../src/data/industries';
import { checkControlledTerminology } from '../utils/domHelpers';

test.describe('QA Checklist: Industry Specific Pages', () => {
  for (const route of INDUSTRY_ROUTES) {
    test(`Verify QA checklist on ${route.path} (${route.name})`, async ({ page }) => {
      // 1. Navigation & Page Load
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      
      // Wait for main content to render (accounting for React Suspense code-splitting)
      await page.waitForSelector('h1', { timeout: 15000 });
      await page.waitForTimeout(300);

      // 2. Exact Single H1 Tag Check
      const h1List = await page.locator('h1').all();
      expect(h1List.length, `Expected exactly 1 H1 heading on ${route.path}`).toBe(1);

      const h1 = page.locator('h1').first();
      await expect(h1).toBeVisible();

      // 3. Two-phase Headline Style Check (for industry specific pages)
      if (route.path !== '/industries') {
        const slug = route.path.replace('/industries/', '');
        const industryData = INDUSTRIES_DATA[slug];
        expect(industryData, `Industry data found for slug ${slug}`).toBeDefined();

        // Check that H1 contains a green / gradient highlighted second phase
        const gradientSpan = h1.locator('.expertise-hero-title-gradient, span[style*="background"]');
        await expect(gradientSpan, `H1 on ${route.path} must contain a gradient/green phase 2 span`).toBeVisible();

        const gradientText = (await gradientSpan.innerText()).trim();
        expect(gradientText.length, `Phase 2 text on ${route.path} should not be empty`).toBeGreaterThan(0);

        // Check 1st letter capital in phase 2
        const firstChar = gradientText.charAt(0);
        expect(firstChar, `First character of phase 2 "${gradientText}" must be uppercase`).toBe(firstChar.toUpperCase());

        // 4. Breadcrumbs Check
        const breadcrumbNav = page.locator('nav[aria-label="Breadcrumb"]');
        await expect(breadcrumbNav).toBeVisible();
        await expect(breadcrumbNav.getByText('Home')).toBeVisible();
        await expect(breadcrumbNav.getByText('Industries')).toBeVisible();

        // 5. CTAs / Action Buttons Check
        const primaryBtn = page.locator('button.btn-primary').first();
        await expect(primaryBtn).toBeVisible();

        // 6. Signature Sections Check
        // Reality / Challenges Section
        const realityHeading = page.getByRole('heading', { level: 2 }).filter({ hasText: industryData.challenges.heading });
        await expect(realityHeading).toBeVisible();

        // What We Deliver / Capability Pillars
        const deliveryHeading = page.getByRole('heading', { level: 2 }).filter({ hasText: industryData.whatWeDeliver.heading });
        await expect(deliveryHeading).toBeVisible();

        // Integrated Squad Delivery / Practice Matrix
        const matrixSection = page.locator('text=INTEGRATED SQUAD DELIVERY');
        await expect(matrixSection).toBeVisible();

        // 7. Global Brand Integrity & Controlled Terminology Check on all visible text
        const visibleTextBlocks = await page.$$eval(
          'main h1, main h2, main h3, main h4, main p, main span, main li',
          (els) => els.filter(el => el.offsetParent !== null).map(el => (el.innerText || '').trim())
        );

        for (const text of visibleTextBlocks) {
          if (!text) continue;
          // Verify brand name casing
          expect(text).not.toMatch(/\bHexalearn\b/);
          expect(text).not.toMatch(/\bHEXAlearn\b/);

          // Verify controlled terminology
          const termCheck = checkControlledTerminology(text);
          if (termCheck.hasViolation) {
            for (const v of termCheck.violations) {
              expect(false, `Terminology Violation on ${route.path}: ${v.ruleId} - observed "${v.observed}", recommendation: ${v.recommendation}`).toBeTruthy();
            }
          }
        }
      }
    });
  }
});
