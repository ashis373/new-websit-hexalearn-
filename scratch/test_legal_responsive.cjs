const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });

  // Mobile test: 375x667
  const mobileContext = await browser.newContext({
    viewport: { width: 375, height: 667 },
    isMobile: true
  });
  const mobilePage = await mobileContext.newPage();
  await mobilePage.goto('http://localhost:3000/privacy-policy', { waitUntil: 'networkidle' });
  await mobilePage.waitForTimeout(1000);

  // Check for horizontal overflow
  const mobileScrollWidth = await mobilePage.evaluate(() => document.documentElement.scrollWidth);
  const mobileClientWidth = await mobilePage.evaluate(() => document.documentElement.clientWidth);
  console.log(`Mobile: scrollWidth=${mobileScrollWidth}, clientWidth=${mobileClientWidth}`);

  await mobilePage.screenshot({
    path: path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/legal_mobile_before.png')
  });

  // Tablet test: 768x1024
  const tabletContext = await browser.newContext({
    viewport: { width: 768, height: 1024 }
  });
  const tabletPage = await tabletContext.newPage();
  await tabletPage.goto('http://localhost:3000/privacy-policy', { waitUntil: 'networkidle' });
  await tabletPage.waitForTimeout(1000);

  const tabletScrollWidth = await tabletPage.evaluate(() => document.documentElement.scrollWidth);
  const tabletClientWidth = await tabletPage.evaluate(() => document.documentElement.clientWidth);
  console.log(`Tablet: scrollWidth=${tabletScrollWidth}, clientWidth=${tabletClientWidth}`);

  await tabletPage.screenshot({
    path: path.resolve('C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/legal_tablet_before.png')
  });

  // Find offending elements overflowing on mobile
  const overflowingElements = await mobilePage.evaluate(() => {
    const docWidth = document.documentElement.clientWidth;
    const elements = document.querySelectorAll('*');
    const offenders = [];
    elements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.right > docWidth + 1 || rect.width > docWidth + 1) {
        offenders.push({
          tag: el.tagName,
          className: el.className,
          id: el.id,
          right: rect.right,
          width: rect.width,
          outerHTML: el.outerHTML.substring(0, 80)
        });
      }
    });
    return offenders.slice(0, 10);
  });

  console.log('Overflowing elements on mobile:', JSON.stringify(overflowingElements, null, 2));

  await browser.close();
})();
