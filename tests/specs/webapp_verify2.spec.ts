import { test } from '@playwright/test';

test('capture related capabilities and faq sections', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/services/software/web-applications', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // Related capabilities
  const rel = page.locator('text=Related Capabilities').first();
  const relSection = rel.locator('xpath=ancestor::section');
  await relSection.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/webapp_related_fixed.png' });

  // FAQ
  const faq = page.locator('#faq-section');
  await faq.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/webapp_faq_fixed.png' });
});

