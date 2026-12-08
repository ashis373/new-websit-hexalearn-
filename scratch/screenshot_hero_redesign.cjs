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

  await page.waitForTimeout(1000);

  console.log('Capturing Hero Section with new animation design...');
  await page.screenshot({
    path: path.join(__dirname, '../new_hero_section_design.png'),
    clip: { x: 0, y: 0, width: 1440, height: 860 }
  });

  // Also test hovering to show hover states and tilt
  const card = page.locator('.hero-main-stage-card');
  if (await card.count() > 0) {
    await card.hover();
    await page.waitForTimeout(500);
    await page.screenshot({
      path: path.join(__dirname, '../new_hero_section_hover.png'),
      clip: { x: 0, y: 0, width: 1440, height: 860 }
    });
  }

  // Also test mobile view
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('http://localhost:3000/company/life-at-hexalearn', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  await page.screenshot({
    path: path.join(__dirname, '../new_hero_mobile.png'),
    clip: { x: 0, y: 0, width: 375, height: 950 }
  });

  console.log('Screenshots captured successfully!');
  await browser.close();
})();
