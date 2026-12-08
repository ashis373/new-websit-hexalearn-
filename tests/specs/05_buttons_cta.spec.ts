import { test, expect } from '@playwright/test';
import { ALL_WEBSITE_ROUTES } from '../config/pageRegistry';
import { globalQualityReporter } from '../utils/qualityReporter';
import { globalBaselineManager } from '../utils/baselineManager';

test.describe('05. Buttons & Interactive CTA Quality Gate', () => {
  for (const route of ALL_WEBSITE_ROUTES) {
    test(`Validate buttons and CTAs on ${route.path} (${route.name})`, async ({ page }) => {
      await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(300);

      const buttonsData = await page.$$eval('button, a.btn, a.btn-primary, a.btn-secondary, a.btn-cyan, a.cta-button', (elements) => {
        return elements.map((el) => {
          const isButton = el.tagName.toLowerCase() === 'button';
          const href = el.getAttribute('href');
          const ariaLabel = el.getAttribute('aria-label');
          const innerText = el.innerText ? el.innerText.trim() : '';
          const hasVisibleText = innerText.length > 0;
          const accessibleName = ariaLabel || innerText || el.getAttribute('title') || '';
          
          return {
            tag: el.tagName.toLowerCase(),
            className: el.className,
            href,
            accessibleName,
            hasVisibleText,
            innerText,
            isButton
          };
        });
      });

      for (const btn of buttonsData) {
        // 1. Accessible name check
        if (!btn.accessibleName) {
          const violation = {
            ruleId: 'BUTTON-A11Y-001',
            category: 'BUTTONS' as const,
            page: route.path,
            element: `${btn.tag.toUpperCase()} [${btn.className || 'default'}]`,
            observed: 'No visible text and no aria-label/title provided',
            expected: 'All interactive buttons/CTAs must have an accessible name',
            severity: 'P1' as const
          };
          globalQualityReporter.addViolation(violation);
          if (!globalBaselineManager.isBaselineViolation(violation)) {
            expect(btn.accessibleName, globalQualityReporter.formatViolation(violation)).toBeTruthy();
          }
        }

        // 2. Link destination check
        if (btn.tag === 'a' && btn.href) {
          const isInvalidHref = btn.href === '#' || btn.href === 'javascript:void(0)';
          if (isInvalidHref) {
            const violation = {
              ruleId: 'BUTTON-LINK-001',
              category: 'BUTTONS' as const,
              page: route.path,
              element: `A.btn [${btn.innerText}]`,
              observed: `href="${btn.href}"`,
              expected: 'Buttons styled as links must have a valid internal or external destination',
              severity: 'P2' as const
            };
            globalQualityReporter.addViolation(violation);
            if (!globalBaselineManager.isBaselineViolation(violation)) {
              expect(isInvalidHref, globalQualityReporter.formatViolation(violation)).toBeFalsy();
            }
          }
        }
      }
    });
  }
});
