const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 375, height: 667 } });
  await page.goto('http://localhost:3000/privacy-policy', { waitUntil: 'networkidle' });
  await page.addStyleTag({
    content: `
      html, body {
        overflow-x: hidden !important;
      }
      .legal-page-root {
        overflow-x: hidden !important;
        width: 100% !important;
        max-width: 100% !important;
      }
      .legal-document-layout {
        grid-template-columns: minmax(0, 1fr) !important;
        width: 100% !important;
        max-width: 100% !important;
        gap: 1.5rem !important;
      }
      .legal-document-layout > * {
        min-width: 0 !important;
        max-width: 100% !important;
      }
      .legal-toc-sidebar {
        min-width: 0 !important;
        max-width: 100% !important;
        width: 100% !important;
        box-sizing: border-box !important;
        position: relative !important;
        top: 0 !important;
        max-height: none !important;
      }
      .toc-item-btn {
        width: 100% !important;
        min-width: 0 !important;
        box-sizing: border-box !important;
      }
      .toc-item-btn > div {
        min-width: 0 !important;
        flex: 1 !important;
      }
      article, article p, article a, article li, article h2, article h3 {
        overflow-wrap: break-word !important;
        word-break: break-word !important;
        min-width: 0 !important;
        max-width: 100% !important;
      }
      footer, footer svg {
        overflow: hidden !important;
        max-width: 100% !important;
      }
    `
  });
  await page.waitForTimeout(500);

  const scroll375 = await page.evaluate(() => document.documentElement.scrollWidth);
  const client375 = await page.evaluate(() => document.documentElement.clientWidth);
  console.log('Mobile 375px: scrollWidth =', scroll375, 'clientWidth =', client375);

  await page.setViewportSize({ width: 360, height: 640 });
  await page.waitForTimeout(300);
  const scroll360 = await page.evaluate(() => document.documentElement.scrollWidth);
  const client360 = await page.evaluate(() => document.documentElement.clientWidth);
  console.log('Mobile 360px: scrollWidth =', scroll360, 'clientWidth =', client360);

  await page.setViewportSize({ width: 768, height: 1024 });
  await page.waitForTimeout(300);
  const scroll768 = await page.evaluate(() => document.documentElement.scrollWidth);
  const client768 = await page.evaluate(() => document.documentElement.clientWidth);
  console.log('Tablet 768px: scrollWidth =', scroll768, 'clientWidth =', client768);

  await page.setViewportSize({ width: 1024, height: 768 });
  await page.waitForTimeout(300);
  const scroll1024 = await page.evaluate(() => document.documentElement.scrollWidth);
  const client1024 = await page.evaluate(() => document.documentElement.clientWidth);
  console.log('Tablet 1024px: scrollWidth =', scroll1024, 'clientWidth =', client1024);

  await browser.close();
})();
