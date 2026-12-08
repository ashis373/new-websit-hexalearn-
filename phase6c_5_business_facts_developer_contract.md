# Phase 6C.5 — Business Facts Inventory & Developer Contract Audit

**Date:** September 16, 2026  
**Status:** COMPLETE (Audit & Contract Documentation Only)  
**Governing Phase:** Phase 6C.5  
**Baseline Artifacts:** `phase6c_4_governed_content_facts_architecture.md`, `phase6c_3_priority_page_implementation_report.md`  
**Production Modification Constraint:** Exactly ZERO production file changes; zero schema alterations; zero database record mutations.

---

## 1. Complete Inventory of All 20 Database Business Facts

The following table documents the exact state of all 20 records currently residing in the MySQL `content_items` semantic table:

| DB ID | Canonical Key | Stored Display | Raw Numeric | Type | Category | Status | Visibility | Owner | Verification Source | Last Verified | Versions | Known Usages |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `fact-001` | `company.experience_years` | `15+` | `15.00` | `NUMBER` | `CORPORATE_FACT` | `PUBLISHED` | Public | Executive Leadership Board | Certificate of Incorporation (2011) | 2026-08-01 | v4 | 6 Live |
| `fact-002` | `company.enterprise_clients` | `120+` | `120.00` | `NUMBER` | `CORPORATE_FACT` | `PUBLISHED` | Public | Global Business Development Lead | Active Master Services Agreements | 2026-08-01 | v4 | 5 Live |
| `fact-003` | `company.projects_delivered` | `7,290+` | `7290.00` | `NUMBER` | `SCALE_METRICS` | `PUBLISHED` | Public | VP Global Delivery | Enterprise Delivery ERP Ledger | 2026-08-01 | v3 | 2 Live / 2 Pending |
| `fact-004` | `learning.modules_created` | `14,306+` | `14306.00` | `NUMBER` | `SCALE_METRICS` | `PUBLISHED` | Public | Head of Learning Engineering | Instructional Production System Logs | 2026-08-01 | v3 | 2 Live / 1 Pending |
| `fact-005` | `learning.modules_converted` | `7,400+` | `7400.00` | `NUMBER` | `SCALE_METRICS` | `PUBLISHED` | Public | Head of Learning Engineering | Modernization Project Audits | 2026-08-01 | v2 | 2 Live |
| `fact-006` | `software.widgets_built` | `1,544` | `1544.00` | `NUMBER` | `SCALE_METRICS` | `PUBLISHED` | Public | Software Engineering Lead | Component Architecture Repository | 2026-08-01 | v2 | 2 Candidate |
| `fact-007` | `creative.assets_produced` | `8,590` | `8590.00` | `NUMBER` | `SCALE_METRICS` | `PUBLISHED` | Public | Creative Production Lead | Digital Asset Management Ledger | 2026-08-01 | v2 | 1 Live / 1 Pending |
| `fact-008` | `growth.translations_delivered` | `9,923` | `9923.00` | `NUMBER` | `SCALE_METRICS` | `PUBLISHED` | Public | Localization Lead | TMS Completed Deliverables Log | 2026-08-01 | v2 | 2 Candidate |
| `fact-009` | `quality.satisfaction_score` | `98%` | `98.00` | `NUMBER` | `QUALITY_METRICS` | `PUBLISHED` | Public | Director of QA & Compliance | Annual Enterprise CSAT Audits | 2026-08-01 | v2 | 3 Candidate |
| `fact-010` | `compliance.iso_9001` | `ISO 9001:2015` | `NULL` | `STRING` | `CERTIFICATION` | `PUBLISHED` | Public | Director of QA & Compliance | Quality Management System Audit Certificate | 2026-08-01 | v2 | 3 Live (Global) |
| `fact-011` | `compliance.iso_27001` | `ISO 27001:2022` | `NULL` | `STRING` | `CERTIFICATION` | `PUBLISHED` | Public | Chief Information Security Officer | ISMS Certificate ISO/IEC 27001:2022 | 2026-08-01 | v2 | 3 Live (Global) |
| `fact-012` | `brand.positioning_statement` | `Global Enterprise Learning...` | `NULL` | `STRING` | `BRAND_STANDARD` | `PUBLISHED` | Public | VP Marketing & Brand | Executive Brand Governance Standard | 2026-08-01 | v5 | 3 Candidate |
| `fact-013` | `legal.client_ip_ownership` | `100% Client IP Ownership` | `100.00` | `STRING` | `LEGAL_STANDARD` | `PUBLISHED` | Public | General Counsel | Standard Commercial MSA Clause 8.1 | 2026-08-01 | v1 | 2 Live |
| `fact-014` | `business.client_retention_rate` | `99.2%` | `99.20` | `NUMBER` | `QUALITY_METRICS` | `PUBLISHED` | Public | VP Client Success | Annual Account Renewal Ledger | 2026-08-01 | v1 | 2 Candidate |
| `fact-015` | `delivery.on_time_sla` | `99.8%` | `99.80` | `NUMBER` | `QUALITY_METRICS` | `PUBLISHED` | Public | VP Global Delivery | Project Management Office SLA Audit | 2026-08-01 | v1 | 2 Candidate |
| `fact-016` | `global.languages_supported` | `35+` | `35.00` | `NUMBER` | `SCALE_METRICS` | `PUBLISHED` | Public | Localization Lead | Active Translation Vendor Matrix | 2026-08-01 | v1 | 2 Candidate |
| `fact-017` | `company.industry_sectors` | `56+` | `56.00` | `NUMBER` | `CORPORATE_FACT` | `PUBLISHED` | Public | Executive Operations | Completed Industry Classification Audit | 2026-08-01 | v1 | 2 Live / 1 Pending |
| `fact-018` | `proof.personnel_trained` | `10,000+` | `10000.00` | `NUMBER` | `CASE_STUDY_METRIC`| `PUBLISHED` | Public | Practice Lead - Learning Engineering | Global Logistics Simulation Project Ledger | 2026-08-01 | v1 | 1 Live |
| `fact-019` | `quality.cloud_uptime_sla` | `99.9%` | `99.90` | `NUMBER` | `QUALITY_METRICS` | `PUBLISHED` | Public | Cloud Operations Lead | AWS/Azure Managed Hosting Telemetry | 2026-08-01 | v1 | 1 Candidate |
| `fact-020` | `quality.test_stability` | `99.4%` | `99.40` | `NUMBER` | `QUALITY_METRICS` | `DRAFT` | **Private** | Lead QA Architect | Internal CI/CD Test Pipeline Execution | 2026-08-01 | v1 | 0 (Internal Only) |

---

## 2. Governance Classification of the 20 Records

```mermaid
pie title Governance Classification of Existing 20 Facts
    "Class A: Canonical Public Business Facts (11)" : 11
    "Class B: Internal Non-Public Facts (1)" : 1
    "Class C: Governed Claims (6)" : 6
    "Class D: Case-Study Derived Metrics (2)" : 2
```

### Class A: Canonical Public Business Facts (11 Records)
Objective, company-wide institutional milestones:
- `company.experience_years` (15+)
- `company.enterprise_clients` (120+)
- `company.projects_delivered` (7,290+)
- `company.industry_sectors` (56+)
- `learning.modules_created` (14,306+)
- `learning.modules_converted` (7,400+)
- `software.widgets_built` (1,544)
- `creative.assets_produced` (8,590)
- `compliance.iso_9001` (ISO 9001:2015)
- `compliance.iso_27001` (ISO 27001:2022)
- `legal.client_ip_ownership` (100% Client IP Ownership)

### Class B: Internal / Non-Public Facts (1 Record)
Operational metrics strictly sequestered from public visibility:
- `quality.test_stability` (99.4% — Internal CI/CD metric, `DRAFT` status).

### Class C: Governed Claims (6 Records)
External performance promises or audited quality standards requiring periodic review:
- `quality.satisfaction_score` (98%)
- `business.client_retention_rate` (99.2%)
- `delivery.on_time_sla` (99.8%)
- `quality.cloud_uptime_sla` (99.9%)
- `global.languages_supported` (35+)
- `growth.translations_delivered` (9,923)

### Class D: Case Study / Program-Derived Records (2 Records)
Metrics originating from specific client programs that serve as proof points:
- `proof.personnel_trained` (10,000+ logistics personnel)
- `brand.positioning_statement` (Master Brand Statement)

---

## 3. The 19 Published vs. 1 Draft Records

### Published Records (19)
All 19 records with `status = 'PUBLISHED'` are queried by `public_facts.php`, cached with dynamic ETags, and provided to React components through `BusinessFactsProvider`.

### The 1 Draft Record: `quality.test_stability`
- **What it represents:** Internal automated test suite passing stability (99.4%) in the CI/CD pipeline.
- **Why it is DRAFT:** It is an engineering telemetry metric intended for the Admin Control Center QA tab, not a public commercial promise.
- **Safety Assessment:** Must **remain DRAFT**. The public API endpoint explicitly filters out this row, and `useBusinessFact()` has an explicit guard returning empty values if requested.

---

## 4. Reconciliation of the Seven Known Canonical Facts

| Canonical Fact Key | Database Value | Public API Output | React Fallback Value | React Hook Status | Conflicting Hardcoded Findings |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `company.experience_years` | `15+` | `15+` | `15+` | Live Hook on 6 pages | None on core pages |
| `company.enterprise_clients` | `120+` | `120+` | `120+` | Live Hook on 5 pages | None on core pages |
| `company.projects_delivered` | `7,290+` | `7,290+` | `7,290+` | Live Hook on 2 pages | 2 candidate targets slated |
| `learning.modules_created` | `14,306+` | `14,306+` | `14,306+` | Live Hook on 2 pages | 1 candidate target slated |
| `legal.client_ip_ownership` | `100% Client IP Ownership` | `100% Client IP Ownership` | `100% Client IP Ownership` | Live Hook on 2 pages | None |
| `compliance.iso_9001` | `ISO 9001:2015` | `ISO 9001:2015` | `ISO 9001:2015` | Live Hook on 3 pages (Global) | None |
| `compliance.iso_27001` | `ISO 27001:2022` | `ISO 27001:2022` | `ISO 27001:2022` | Live Hook on 3 pages (Global) | None |

---

## 5. Reconciliation with `businessFactsUsage.ts`

| Fact Key | DB Record | Usage Registry Status | Live Consumers | Pending Consumers | Alignment Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `company.experience_years` | `fact-001` | `LIVE_IN_PRODUCTION` | 6 | 0 | **Perfect Alignment** |
| `company.enterprise_clients` | `fact-002` | `LIVE_IN_PRODUCTION` | 5 | 0 | **Perfect Alignment** |
| `company.projects_delivered` | `fact-003` | `PARTIALLY_MIGRATED` | 2 | 2 | **Aligned (Candidates identified)** |
| `learning.modules_created` | `fact-004` | `PARTIALLY_MIGRATED` | 2 | 1 | **Aligned (Candidate identified)** |
| `learning.modules_converted` | `fact-005` | `LIVE_IN_PRODUCTION` | 2 | 0 | **Perfect Alignment** |
| `software.widgets_built` | `fact-006` | `CANDIDATE_TARGET` | 0 | 2 | **Aligned (Ready for hook adoption)** |
| `creative.assets_produced` | `fact-007` | `PARTIALLY_MIGRATED` | 1 | 1 | **Aligned (1 Live, 1 Candidate)** |
| `growth.translations_delivered` | `fact-008` | `CANDIDATE_TARGET` | 0 | 2 | **Aligned (Ready for hook adoption)** |
| `quality.satisfaction_score` | `fact-009` | `CANDIDATE_TARGET` | 0 | 3 | **Aligned (Ready for hook adoption)** |
| `compliance.iso_9001` | `fact-010` | `LIVE_IN_PRODUCTION` | 3 | 0 | **Perfect Alignment** |
| `compliance.iso_27001` | `fact-011` | `LIVE_IN_PRODUCTION` | 3 | 0 | **Perfect Alignment** |
| `brand.positioning_statement` | `fact-012` | `CANDIDATE_TARGET` | 0 | 3 | **Aligned (Ready for hook adoption)** |
| `legal.client_ip_ownership` | `fact-013` | `LIVE_IN_PRODUCTION` | 2 | 0 | **Perfect Alignment** |
| `business.client_retention_rate` | `fact-014` | `CANDIDATE_TARGET` | 0 | 2 | **Aligned (Ready for hook adoption)** |
| `delivery.on_time_sla` | `fact-015` | `CANDIDATE_TARGET` | 0 | 2 | **Aligned (Ready for hook adoption)** |
| `global.languages_supported` | `fact-016` | `CANDIDATE_TARGET` | 0 | 2 | **Aligned (Ready for hook adoption)** |
| `company.industry_sectors` | `fact-017` | `PARTIALLY_MIGRATED` | 2 | 1 | **Aligned (2 Live, 1 Candidate)** |
| `proof.personnel_trained` | `fact-018` | `LIVE_IN_PRODUCTION` | 1 | 0 | **Perfect Alignment** |
| `quality.cloud_uptime_sla` | `fact-019` | `CANDIDATE_TARGET` | 0 | 1 | **Aligned (Ready for hook adoption)** |
| `quality.test_stability` | `fact-020` | `NO_CONSUMER` | 0 | 0 | **Perfect Alignment (Internal Only)** |

---

## 6. Reconciliation of the 14 Candidate Facts (Phase 6C.4 Finding)

| # | Candidate Value / Text | Location | Likely to Change? | Reusable Fact? | Future Canonical Key Recommendation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `2 Development Centers (Bhubaneswar & Noida)` | About / Global Presence | Yes (facility growth) | Yes | `company.delivery_centers` |
| 2 | `14+ Specialized Industry Verticals` | Homepage / Industries | Yes | Yes | `company.verticals_count` |
| 3 | `120+ Active MSAs` | Legal / Trust pages | Yes | Yes | `company.active_msas` |
| 4 | `100+ Enterprise Courseware Assets` | eLearning Landing | Yes | No (Pedagogical) | Keep as page copy |
| 5 | `150,000+ Concurrent User Scalability` | Architecture blueprints | No (Tech benchmark)| No (Technical) | Keep in architecture specs |
| 6 | `300+ Modular Micro-Units Delivered` | Case Studies index | No (Historical scope)| No (Case Evidence)| Keep attached to IKEA case |
| 7 | `99.9% Uptime Guarantee on Cloud LMS` | Cloud LMS page | Yes | Yes | Adopt `quality.cloud_uptime_sla` |
| 8 | `35+ Languages for Worldwide Localization`| Localization page | Yes | Yes | Adopt `global.languages_supported` |
| 9 | `1,544 Interactive HTML5 Widgets` | Custom Software | Yes | Yes | Adopt `software.widgets_built` |
| 10 | `98% Client CSAT Score` | Quality & Security | Yes | Yes | Adopt `quality.satisfaction_score` |
| 11 | `99.2% Client Retention Rate` | Why HexaLearn | Yes | Yes | Adopt `business.client_retention_rate` |
| 12 | `9,923 Multi-Language Modules` | Localization | Yes | Yes | Adopt `growth.translations_delivered` |
| 13 | `8,590 2D/3D Assets Produced` | Multimedia page | Yes | Yes | Adopt `creative.assets_produced` |
| 14 | `Zero Per-Seat SaaS Toll Fees` | Architecture blueprints | No (Licensing model)| No (Policy copy) | Keep as narrative copy |

---

## 7. Official Developer Contract

### The Golden Rule of Fact Consumption
> **Whenever a piece of factual information, quantitative metric, or corporate credential exists as a canonical Business Fact in the registry, developers MUST bind the component dynamically using `useBusinessFact()` rather than hardcoding static numbers in JSX.**

### Canonical Implementation Pattern
```tsx
import React from 'react';
import { useBusinessFact } from '../../services/businessFacts';

export const CompanyCredentialStrip: React.FC = () => {
  // 1. Single-fact consumption
  const yearsFact = useBusinessFact('company.experience_years');
  const clientsFact = useBusinessFact('company.enterprise_clients');
  const ipFact = useBusinessFact('legal.client_ip_ownership');

  return (
    <div className="credential-strip">
      <div className="metric">
        <span className="value">{yearsFact.display || '15+'}</span>
        <span className="unit">{yearsFact.unit || 'Years'}</span>
      </div>
      <div className="metric">
        <span className="value">{clientsFact.display || '120+'}</span>
        <span className="unit">{clientsFact.unit || 'Clients'}</span>
      </div>
      <div className="badge">
        <span>{ipFact.display || '100% Client IP Ownership'}</span>
      </div>
    </div>
  );
};
```

---

## 8.1 Corporate Geographic Reach Governance Rule (Phase 6C.7)

> **Corporate geographic reach is a governed business fact. Developers must not hardcode reusable corporate region lists when an approved `company.global_regions` fact exists. Page-specific geographic context and physical location information remain separate and should not be forced through this fact.**

### Specific Constraints & Architecture Rules:
1. **Key:** `company.global_regions` (e.g. `'India, North America, EMEA, and APAC'`).
2. **Consumption:** When rendering global reach continuum pills or corporate delivery narratives, consume `useBusinessFact('company.global_regions')`.
3. **New Region Rule:** A new client location does not automatically become a public corporate region. New regions require management verification and executive approval before publication.
4. **Context Distinction:**
   - **TYPE A (Corporate Reach):** Consume `company.global_regions`.
   - **TYPE B (Page-specific contextual geography):** Keep static in page copy.
   - **TYPE C (Physical offices/locations):** Keep under contact/office data structures (`GLOBAL_OFFICES`).
   - **TYPE D (Case study historical client locations):** Keep static within case study deliverables.

---

## 9. Conclusion & Stop Condition Compliance

- **Authoritative Baseline Established:** The developer contract and 21-fact registry audit provide unambiguous guidance for all subsequent development phases.
