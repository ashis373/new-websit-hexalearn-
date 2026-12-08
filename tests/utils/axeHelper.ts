import AxeBuilder from '@axe-core/playwright';
import { Page } from '@playwright/test';

export async function checkA11y(page: Page, options?: { includedImpacts?: ('minor' | 'moderate' | 'serious' | 'critical')[] }) {
  const impacts = options?.includedImpacts || ['critical', 'serious', 'moderate'];
  
  const builder = new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .exclude('.experimental-preview-panel'); // exclude non-production tooling if present

  const results = await builder.analyze();
  const filteredViolations = results.violations.filter((v) => 
    v.impact && impacts.includes(v.impact as any)
  );

  return {
    violations: filteredViolations,
    passes: results.passes.length,
    incomplete: results.incomplete.length
  };
}
