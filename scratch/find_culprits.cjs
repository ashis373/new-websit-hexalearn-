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

  const culprits = await page.evaluate(() => {
    const docWidth = document.documentElement.clientWidth;
    return Array.from(document.querySelectorAll('*'))
      .map(el => {
        const rect = el.getBoundingClientRect();
        return {
          tag: el.tagName,
          className: el.className,
          id: el.id,
          right: rect.right,
          width: rect.width,
          html: el.outerHTML.substring(0, 100)
        };
      })
      .filter(x => x.right > docWidth + 1);
  });

  console.log('Culprits:', JSON.stringify(culprits, null, 2));
  await browser.close();
})();
