import { test } from '@playwright/test';

test('capture enterprise applications sections for visual verification', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:3000/services/software/enterprise-applications', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  // 1. Hero Section
  const hero = page.locator('section').first();
  await hero.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/enterprise_hero_fixed.png' });

  // 2. Capabilities Section
  const cap = page.locator('#section-capabilities');
  await cap.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/enterprise_cap_fixed.png' });

  // 3. Architecture Section
  const arch = page.locator('#section-architecture');
  await arch.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/enterprise_arch_fixed.png' });

  // 4. FAQ Section & CTA Section
  const faq = page.locator('section').nth(3);
  await faq.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/enterprise_faq_fixed.png' });

  const cta = page.locator('section').nth(4);
  await cta.screenshot({ path: 'C:/Users/HEXALEARN23/.gemini/antigravity/brain/90f4541d-efad-4d0c-9ad9-8e36afc27b3d/enterprise_cta_fixed.png' });
});

