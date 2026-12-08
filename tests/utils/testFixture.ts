import { test as base } from '@playwright/test';
import { globalQualityReporter } from './qualityReporter';
import { globalBaselineManager } from './baselineManager';

export const test = base.extend({
  autoSaveBaseline: [async ({}, use) => {
    await use();
    if (process.env.UPDATE_BASELINE === '1' || process.env.UPDATE_BASELINE === 'true') {
      globalBaselineManager.saveBaseline(globalQualityReporter.getViolations());
    }
  }, { auto: true }]
});

export { expect } from '@playwright/test';
