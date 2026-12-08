const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const page = await context.newPage();

  const failedRequests = [];
  page.on('response', response => {
    if (response.status() >= 400 && response.url().includes('/images/')) {
      failedRequests.push({ url: response.url(), status: response.status() });
    }
  });

  console.log('Navigating to http://localhost:3000/company/life-at-hexalearn...');
  await page.goto('http://localhost:3000/company/life-at-hexalearn', { waitUntil: 'networkidle' });

  console.log('Checking Hero Section...');
  const heroAnimation = await page.locator('.life-hero-right, [style*="floatSlow"]').first();
  await page.screenshot({
    path: path.join(__dirname, '../hero_animation_with_images.png'),
    clip: { x: 0, y: 0, width: 1440, height: 800 }
  });

  console.log('Scrolling to Thrive section...');
  const thriveSection = page.locator('#why-thrive');
  if (await thriveSection.count() > 0) {
    await thriveSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(__dirname, '../thrive_with_real_images.png'),
      clip: { x: 0, y: 0, width: 1440, height: 900 }
    });
  }

  console.log('Scrolling to Moments section...');
  const momentsSection = page.locator('#moments');
  if (await momentsSection.count() > 0) {
    await momentsSection.scrollIntoViewIfNeeded();
    await page.waitForTimeout(600);
    await page.screenshot({
      path: path.join(__dirname, '../moments_with_real_images.png')
    });
  }

  console.log('Failed image requests:', failedRequests);
  await browser.close();

  if (failedRequests.length > 0) {
    console.error('FAILED: Some images returned 404 or >= 400 error!');
    process.exit(1);
  } else {
    console.log('SUCCESS: All images loaded with 200 OK!');
  }
})();
