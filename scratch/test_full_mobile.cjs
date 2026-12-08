const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 375, height: 667 },
    isMobile: true
  });
  const page = await context.newPage();
  await page.goto('http://localhost:3000/privacy-policy', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);
  await page.screenshot({
    path: path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/legal_mobile_full_before.png'),
    fullPage: true
  });
  await browser.close();
  console.log('Saved full mobile screenshot');
})();
