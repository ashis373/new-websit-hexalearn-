const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

  console.log('Navigating to http://localhost:3000/company/life-at-hexalearn...');
  await page.goto('http://localhost:3000/company/life-at-hexalearn', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  // Scroll to collaboration with 100px offset for header
  await page.evaluate(() => {
    const el = document.getElementById('collaboration');
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: y, behavior: 'instant' });
    }
  });
  await page.waitForTimeout(1000);

  const collabPath = path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/collab_logo_only.png');
  await page.screenshot({ path: collabPath });
  console.log('Captured collab with logo only to:', collabPath);

  // Center hub screenshot specifically
  const centerEl = await page.$('.collab-center');
  if (centerEl) {
    const centerPath = path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/collab_center_hub.png');
    await centerEl.screenshot({ path: centerPath });
    console.log('Captured center hub to:', centerPath);
  }

  await browser.close();
  console.log('Done!');
})();
