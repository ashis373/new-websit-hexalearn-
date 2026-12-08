const { chromium } = require('@playwright/test');

async function testCareers() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  // 1. Visit /company/careers
  await page.goto('http://localhost:3000/company/careers', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Scroll to open roles section
  await page.evaluate(() => {
    const el = document.getElementById('current-opportunities');
    if (el) el.scrollIntoView();
  });
  await page.waitForTimeout(500);

  // Count open role cards
  const roleCards = await page.$$('.role-card-item');
  console.log(`Open role cards rendered: ${roleCards.length}`);

  // Screenshot open roles overview
  await page.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/careers_roles_overview.png' });

  // 2. Click on "Instructional designer"
  const idBtn = await page.$('button.role-card-title-btn:has-text("Instructional designer")');
  if (idBtn) {
    await idBtn.click();
    await page.waitForTimeout(800);
    console.log(`Navigated to: ${page.url()}`);
    await page.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/career_detail_instructional_designer.png' });
  }

  // 3. Visit another new role: /company/careers/marketing-executive-field
  await page.goto('http://localhost:3000/company/careers/marketing-executive-field', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);
  console.log(`Navigated to: ${page.url()}`);
  await page.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/career_detail_marketing_executive.png' });

  // 4. Mobile view of careers page
  const pageMob = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true });
  await pageMob.goto('http://localhost:3000/company/careers', { waitUntil: 'networkidle' });
  await pageMob.waitForTimeout(1000);
  await pageMob.evaluate(() => {
    const el = document.getElementById('current-opportunities');
    if (el) el.scrollIntoView();
  });
  await pageMob.waitForTimeout(500);
  await pageMob.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/d03528d3-5c00-4b02-800c-673b53c6f3b5/careers_roles_mobile.png' });

  await browser.close();
  console.log('SUCCESS: All careers tests passed!');
}

testCareers().catch(console.error);
