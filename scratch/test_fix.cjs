const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 667 } });
  await page.goto('http://localhost:3000/privacy-policy', { waitUntil: 'networkidle' });
  await page.addStyleTag({
    content: `
      .legal-document-layout {
        grid-template-columns: minmax(0, 1fr) !important;
        width: 100% !important;
        max-width: 100% !important;
      }
      .legal-toc-sidebar {
        min-width: 0 !important;
        max-width: 100% !important;
        width: 100% !important;
        box-sizing: border-box !important;
      }
      .toc-item-btn {
        width: 100% !important;
        min-width: 0 !important;
        box-sizing: border-box !important;
      }
      .legal-document-layout > * {
        min-width: 0 !important;
        max-width: 100% !important;
      }
    `
  });
  await page.waitForTimeout(500);
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  const clientWidth = await page.evaluate(() => document.documentElement.clientWidth);
  console.log('After fix: scrollWidth =', scrollWidth, 'clientWidth =', clientWidth);

  // Check tablet 768px
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(500);
  const tabletScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  const tabletClientWidth = await page.evaluate(() => document.documentElement.clientWidth);
  console.log('Tablet: scrollWidth =', tabletScrollWidth, 'clientWidth =', tabletClientWidth);

  // Check 360px
  await page.setViewportSize({ width: 360, height: 640 });
  await page.waitForTimeout(500);
  const smallScrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  const smallClientWidth = await page.evaluate(() => document.documentElement.clientWidth);
  console.log('360px: scrollWidth =', smallScrollWidth, 'clientWidth =', smallClientWidth);

  await browser.close();
})();
