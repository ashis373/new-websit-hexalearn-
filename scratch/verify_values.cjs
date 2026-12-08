const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

  console.log('Navigating to http://localhost:3000/company/life-at-hexalearn...');
  await page.goto('http://localhost:3000/company/life-at-hexalearn', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // 1. Screenshot of Thrive Section with THE VALUES BEHIND OUR WORK
  const thriveEl = await page.$('#why-thrive');
  if (thriveEl) {
    await thriveEl.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    const thrivePath = path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/thrive_values_designed.png');
    await thriveEl.screenshot({ path: thrivePath });
    console.log('Captured Thrive section to:', thrivePath);
  }

  // 2. Eyebrow screenshot specifically
  const eyebrowEl = await page.$('.thrive-eyebrow');
  if (eyebrowEl) {
    const eyebrowPath = path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/eyebrow_values_pill.png');
    await eyebrowEl.screenshot({ path: eyebrowPath });
    console.log('Captured Eyebrow pill to:', eyebrowPath);
  }

  await browser.close();
  console.log('Done');
})();
