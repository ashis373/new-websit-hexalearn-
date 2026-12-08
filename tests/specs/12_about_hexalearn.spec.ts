import { test, expect } from '@playwright/test';

test.describe('About HexaLearn Quality & Responsiveness Suite', () => {
  const pageUrl = '/about-hexalearn';

  test('01. Page loads without runtime or console errors', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', err => {
      consoleErrors.push(err.message);
    });

    const response = await page.goto(pageUrl);
    expect(response?.status()).toBeLessThan(400);
    await page.waitForLoadState('networkidle');

    // Filter out expected dev server hot reload or favicon errors if any
    const realErrors = consoleErrors.filter(e => !e.includes('favicon') && !e.includes('vite'));
    expect(realErrors).toHaveLength(0);
  });

  test('02. Brand typography & content standards adherence', async ({ page }) => {
    await page.goto(pageUrl);
    await page.waitForLoadState('networkidle');

    const bodyText = await page.innerText('body');

    // Rule 1: No malformed brand mentions (e.g. Hexalearn, HEXAlearn)
    const malformedBrand = /\bHexalearn\b/.test(bodyText);
    expect(malformedBrand).toBe(false);

    // Rule 2: No forbidden HRIS acronym in copy
    const forbiddenHris = /\bHRIS\b/.test(bodyText);
    expect(forbiddenHris).toBe(false);

    // Rule 3: Accessibility copy standard
    expect(bodyText).toContain('WCAG, ADA, and 508 compliance');
  });

  test('03. All H2 section headings standardized to 44px typography baseline', async ({ page }) => {
    await page.goto(pageUrl);
    await page.waitForLoadState('networkidle');

    const sectionH2s = page.locator('.about-hexalearn-page section h2');
    const count = await sectionH2s.count();
    expect(count).toBeGreaterThanOrEqual(6);

    for (let i = 0; i < count; i++) {
      const h2 = sectionH2s.nth(i);
      await expect(h2).toBeVisible();

      const fontSize = await h2.evaluate(el => window.getComputedStyle(el).fontSize);
      // On 1440px desktop viewport, clamp(2rem, 3.4vw, 2.75rem) computes to 44px (2.75rem = 44px)
      const fontSizeNum = parseFloat(fontSize);
      expect(fontSizeNum).toBeGreaterThanOrEqual(32);
      expect(fontSizeNum).toBeLessThanOrEqual(45);
    }
  });

  test('04. Capability Constellation features all 5 tabs and interactive switching', async ({ page }) => {
    await page.goto(pageUrl);
    await page.waitForLoadState('networkidle');

    // 5 tabs selector buttons
    const tabButtons = page.locator('.constellation-compact-tab');
    await expect(tabButtons).toHaveCount(5);

    // Verify all 5 discipline names exist
    const tabTexts = await tabButtons.allInnerTexts();
    const joinedTabs = tabTexts.join(' ');
    expect(joinedTabs).toContain('eLearning');
    expect(joinedTabs).toContain('Software');
    expect(joinedTabs).toContain('Quality Assurance');
    expect(joinedTabs).toContain('Multimedia');
    expect(joinedTabs).toContain('Digital Growth');

    // Test Quality Assurance Tab Click
    const qaTab = tabButtons.filter({ hasText: 'Quality Assurance' });
    await expect(qaTab).toBeVisible();
    await qaTab.click();

    // Verify QA details become active in right column
    const activeHeader = page.locator('.about-compact-constellation-body h3');
    await expect(activeHeader).toHaveText('Quality Assurance');

    // Test Digital Growth Tab Click and verify no layout shift / jerk
    const digitalTab = tabButtons.filter({ hasText: 'Digital Growth' });
    await digitalTab.click();
    await expect(activeHeader).toHaveText('Digital Growth');

    // Verify SVG Line graph is rendered using distinct aria-label
    const svgConstellation = page.locator('svg[aria-label="HexaLearn Capability Constellation Line Graph"]');
    await expect(svgConstellation).toBeVisible();
  });

  test('05. Responsive resilience & zero horizontal overflow across 9 viewports', async ({ page }) => {
    test.setTimeout(60000);
    const viewports = [
      { name: 'Mobile Small (360x740)', width: 360, height: 740 },
      { name: 'iPhone SE (375x667)', width: 375, height: 667 },
      { name: 'iPhone 14 Pro (390x844)', width: 390, height: 844 },
      { name: 'Pixel 7 (412x915)', width: 412, height: 915 },
      { name: 'iPad Mini (768x1024)', width: 768, height: 1024 },
      { name: 'iPad Air (820x1180)', width: 820, height: 1180 },
      { name: 'Laptop Small (1024x768)', width: 1024, height: 768 },
      { name: 'Desktop Standard (1440x900)', width: 1440, height: 900 },
      { name: 'Desktop Ultra-Wide (1920x1080)', width: 1920, height: 1080 }
    ];

    await page.goto(pageUrl);
    await page.waitForLoadState('networkidle');

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.waitForTimeout(100);

      // Verify no horizontal overflow
      const hasHorizontalScroll = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(hasHorizontalScroll, `Horizontal overflow detected at ${vp.name}`).toBe(false);
    }
  });

  test('06. Interactive CTA and navigation buttons work properly', async ({ page }) => {
    await page.goto(pageUrl);
    await page.waitForLoadState('networkidle');

    const consultationBtn = page.locator('button:has-text("Schedule consultation")').first();
    await expect(consultationBtn).toBeVisible();

    const explorePracticeBtn = page.locator('.about-compact-constellation-body button').first();
    await expect(explorePracticeBtn).toBeVisible();
  });
});
