import { describe, it, expect } from 'vitest';
import { FALLBACK_BUSINESS_FACTS } from '../src/data/businessFactsFallback';
import { BUSINESS_FACTS_USAGE_REGISTRY, getFactUsage } from '../src/data/businessFactsUsage';

describe('Business Facts Architecture & Fallback System', () => {
  it('should have exactly 20 public canonical facts in FALLBACK_BUSINESS_FACTS', () => {
    const keys = Object.keys(FALLBACK_BUSINESS_FACTS);
    expect(keys.length).toBe(20);
    expect(FALLBACK_BUSINESS_FACTS['company.experience_years']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['company.enterprise_clients']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['company.projects_delivered']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['learning.modules_created']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['learning.modules_converted']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['software.widgets_built']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['creative.assets_produced']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['growth.translations_delivered']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['quality.satisfaction_score']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['compliance.iso_9001']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['compliance.iso_27001']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['brand.positioning_statement']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['legal.client_ip_ownership']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['business.client_retention_rate']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['delivery.on_time_sla']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['global.languages_supported']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['company.industry_sectors']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['proof.personnel_trained']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['quality.cloud_uptime_sla']).toBeDefined();
    expect(FALLBACK_BUSINESS_FACTS['company.global_regions']).toBeDefined();
  });

  it('should preserve semantic precision without string conflation', () => {
    expect(FALLBACK_BUSINESS_FACTS['software.widgets_built'].raw_numeric).toBe(1544);
    expect(FALLBACK_BUSINESS_FACTS['software.widgets_built'].display).toBe('1,544');
    expect(FALLBACK_BUSINESS_FACTS['proof.personnel_trained'].raw_numeric).toBe(10000);
    expect(FALLBACK_BUSINESS_FACTS['company.experience_years'].raw_numeric).toBe(15);
    expect(FALLBACK_BUSINESS_FACTS['company.experience_years'].suffix).toBe('+');
    expect(FALLBACK_BUSINESS_FACTS['global.languages_supported'].display).toBe('35+');
    expect(FALLBACK_BUSINESS_FACTS['delivery.on_time_sla'].display).toBe('99.8%');
  });

  it('should preserve approved legal copy strictly', () => {
    expect(FALLBACK_BUSINESS_FACTS['legal.client_ip_ownership'].display).toBe('100% Client IP Ownership');
  });

  it('should strictly exclude DRAFT/internal facts from public fallbacks', () => {
    expect(FALLBACK_BUSINESS_FACTS['quality.test_stability']).toBeUndefined();
  });
});

describe('Business Facts Where-Used & Usage Intelligence', () => {
  it('should track usage strictly by canonical key and identify live Pilot consumers', () => {
    const yearsUsage = getFactUsage('company.experience_years');
    expect(yearsUsage.totalUsages).toBeGreaterThanOrEqual(5);
    expect(yearsUsage.liveConsumersCount).toBeGreaterThanOrEqual(5);
    expect(yearsUsage.migrationStatus).toBe('LIVE_IN_PRODUCTION');

    const heroUsage = yearsUsage.usages.find(u => u.component.includes('Hero.tsx'));
    expect(heroUsage).toBeDefined();
    expect(heroUsage?.usageType).toBe('PROVIDER_HOOK');
    expect(heroUsage?.migrationState).toBe('MIGRATED_LIVE');

    const credUsage = yearsUsage.usages.find(u => u.component.includes('CredibilityStrip.tsx'));
    expect(credUsage).toBeDefined();
    expect(credUsage?.usageType).toBe('PROVIDER_HOOK');
    expect(credUsage?.migrationState).toBe('MIGRATED_LIVE');
  });

  it('should distinguish live Pilot consumers from Phase 3 candidate targets', () => {
    const widgetsUsage = getFactUsage('software.widgets_built');
    expect(widgetsUsage.liveConsumersCount).toBe(0);
    expect(widgetsUsage.candidateConsumersCount).toBe(2);
    expect(widgetsUsage.migrationStatus).toBe('CANDIDATE_TARGET');
  });

  it('should accurately identify unconsumed or internal-only facts', () => {
    const internalUsage = getFactUsage('quality.test_stability');
    expect(internalUsage.liveConsumersCount).toBe(0);
    expect(internalUsage.migrationStatus).toBe('NO_CONSUMER');

    const unknownUsage = getFactUsage('nonexistent.metric');
    expect(unknownUsage.totalUsages).toBe(0);
    expect(unknownUsage.migrationStatus).toBe('NO_CONSUMER');
  });

  it('should guarantee canonical keys are unique and follow domain hierarchy', () => {
    const keys = Object.keys(FALLBACK_BUSINESS_FACTS);
    const uniqueKeys = new Set(keys);
    expect(uniqueKeys.size).toBe(keys.length);

    for (const key of keys) {
      expect(key).toMatch(/^[a-z]+(\.[a-z0-9_]+)+$/);
    }
  });

  it('should verify all seven primary canonical facts have registered live consumers', () => {
    const canonicalKeys = [
      'company.experience_years',
      'company.enterprise_clients',
      'company.projects_delivered',
      'learning.modules_created',
      'legal.client_ip_ownership',
      'compliance.iso_9001',
      'compliance.iso_27001'
    ];

    for (const key of canonicalKeys) {
      const usage = getFactUsage(key);
      expect(usage.totalUsages).toBeGreaterThan(0);
      expect(usage.liveConsumersCount).toBeGreaterThan(0);
    }
  });

  it('should verify company.global_regions governance and live consumers', () => {
    const globalRegionsUsage = getFactUsage('company.global_regions');
    expect(globalRegionsUsage.totalUsages).toBeGreaterThanOrEqual(2);
    expect(globalRegionsUsage.liveConsumersCount).toBeGreaterThanOrEqual(2);
    expect(globalRegionsUsage.migrationStatus).toBe('PARTIALLY_MIGRATED');

    const homepageConsumers = globalRegionsUsage.usages.filter(u => u.component.includes('GlobalIntelligenceField.tsx'));
    expect(homepageConsumers.length).toBe(2);
    expect(homepageConsumers.every(u => u.usageType === 'PROVIDER_HOOK' && u.migrationState === 'MIGRATED_LIVE')).toBe(true);
  });
});
