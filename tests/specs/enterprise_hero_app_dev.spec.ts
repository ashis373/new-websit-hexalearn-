import { test } from '@playwright/test';

test('capture updated enterprise application development hero', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/services/software/enterprise-applications', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const hero = page.locator('section').first();
  await hero.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/enterprise_hero_app_dev.png' });
});

