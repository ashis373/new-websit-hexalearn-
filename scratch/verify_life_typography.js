const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const page = await context.newPage();

  console.log('Navigating to http://localhost:3000/company/life-at-hexalearn...');
  await page.goto('http://localhost:3000/company/life-at-hexalearn', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // 1. Screenshot of Collaboration section
  const collabEl = await page.$('#collaboration');
  if (collabEl) {
    await collabEl.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    const collabPath = path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/collab_with_favicon.png');
    await collabEl.screenshot({ path: collabPath });
    console.log('Captured collaboration section to:', collabPath);
  } else {
    console.log('#collaboration not found');
  }

  // 2. Screenshot of Benefits section
  const benefitsEl = await page.$('#benefits');
  if (benefitsEl) {
    await benefitsEl.scrollIntoViewIfNeeded();
    await page.waitForTimeout(1000);
    const benefitsPath = path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/benefits_standardized.png');
    await benefitsEl.screenshot({ path: benefitsPath });
    console.log('Captured benefits section to:', benefitsPath);
  } else {
    console.log('#benefits not found');
  }

  // 3. Screenshot of full page
  const fullPagePath = path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/life_page_full_verified.png');
  await page.screenshot({ path: fullPagePath, fullPage: true });
  console.log('Captured full page to:', fullPagePath);

  await browser.close();
  console.log('Done!');
})();
