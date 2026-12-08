import { test } from '@playwright/test';

test('verify faq question 5 open', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/services/software/enterprise-applications', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Click on question 5
  const q5 = page.locator('text=How do you approach enterprise application security?').first();
  await q5.click();
  await page.waitForTimeout(500);

  const faq = page.locator('section').nth(3);
  await faq.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/enterprise_faq_q5_open.png' });
});

