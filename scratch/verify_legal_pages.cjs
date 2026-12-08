const { chromium } = require('playwright');
const path = require('path');

const routes = ['/privacy-policy', '/terms', '/disclaimer', '/sitemap'];

(async () => {
  const browser = await chromium.launch({ headless: true });

  for (const route of routes) {
    console.log(`\n--- Testing ${route} ---`);

    // 1. Mobile 375px
    const page375 = await browser.newPage({ viewport: { width: 375, height: 667 }, isMobile: true });
    await page375.goto(`http://localhost:3000${route}`, { waitUntil: 'networkidle' });
    await page375.waitForTimeout(1000);

    const sw375 = await page375.evaluate(() => document.documentElement.scrollWidth);
    const cw375 = await page375.evaluate(() => document.documentElement.clientWidth);
    console.log(`375px: scrollWidth=${sw375}, clientWidth=${cw375} -> ${sw375 <= cw375 ? 'PASSED' : 'FAILED'}`);

    if (route === '/privacy-policy') {
      await page375.screenshot({
        path: path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/legal_mobile_fixed.png')
      });
    }
    await page375.close();

    // 2. Mobile 360px
    const page360 = await browser.newPage({ viewport: { width: 360, height: 640 }, isMobile: true });
    await page360.goto(`http://localhost:3000${route}`, { waitUntil: 'networkidle' });
    await page360.waitForTimeout(500);

    const sw360 = await page360.evaluate(() => document.documentElement.scrollWidth);
    const cw360 = await page360.evaluate(() => document.documentElement.clientWidth);
    console.log(`360px: scrollWidth=${sw360}, clientWidth=${cw360} -> ${sw360 <= cw360 ? 'PASSED' : 'FAILED'}`);
    await page360.close();

    // 3. Tablet 768px
    const page768 = await browser.newPage({ viewport: { width: 768, height: 1024 } });
    await page768.goto(`http://localhost:3000${route}`, { waitUntil: 'networkidle' });
    await page768.waitForTimeout(500);

    const sw768 = await page768.evaluate(() => document.documentElement.scrollWidth);
    const cw768 = await page768.evaluate(() => document.documentElement.clientWidth);
    console.log(`768px: scrollWidth=${sw768}, clientWidth=${cw768} -> ${sw768 <= cw768 ? 'PASSED' : 'FAILED'}`);

    if (route === '/privacy-policy') {
      await page768.screenshot({
        path: path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/legal_tablet_fixed.png')
      });
    }
    await page768.close();
  }

  await browser.close();
  console.log('\nAll tests complete!');
})();
