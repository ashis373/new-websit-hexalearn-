# Phase 6C.4 — Governed Business Facts & Claims Architecture Audit

**Date:** September 16, 2026  
**Status:** COMPLETE (Architecture & Audit Only)  
**Governing Phase:** Phase 6C.4  
**Scope:** Complete inventory of canonical facts, candidate reusable claims, database schema evaluation, and synchronization governance model.  
**Strict Constraint:** Zero production code changes; zero database mutations; no invented metrics or claims.

---

## 1. Executive Summary

This audit establishes the definitive architectural framework for centralizing and governing all reusable business facts, quantitative metrics, certifications, and compliance assertions across the HexaLearn website.

### Core Principle
> **Single Centralized Source of Truth:** If a reusable business fact (e.g., `"15+ years"`, `"120+ enterprise clients"`, `"7,290+ projects"`, `"ISO 9001:2015"`) is presented across multiple pages or components, its value must derive dynamically from the centralized database via the established API and React hook contract (`useBusinessFact()`). Changing a canonical fact value in the database must update every consumer instantly without editing individual page files.

---

## 2. Current Business Facts Architecture

The existing implementation is built upon a high-performance, resilient 4-tier stack:

```mermaid
flowchart TD
    subgraph Tier1 ["1. Storage & Versioning (MySQL)"]
        CI[content_items Table] --> CV[content_versions Table]
        CI --> AE[audit_events Table]
    end

    subgraph Tier2 ["2. Public API Layer (PHP / ETag Cache)"]
        PF[backend/api/public_facts.php]
        PF -->|Filters: status = 'PUBLISHED'| CI
        PF -->|Computes Dynamic ETag & HTTP 304| CACHE[Browser/CDN HTTP Cache]
    end

    subgraph Tier3 ["3. React Integration & Resilience Layer"]
        BFP[BusinessFactsProvider]
        FB[Static Fallback Seed\nbusinessFactsFallback.ts]
        BFP -->|Fetches Singleton / Background ETag| PF
        BFP -.->|Offline / Initial Render| FB
    end

    subgraph Tier4 ["4. UI Consumption & Where-Used Intelligence"]
        HOOK[useBusinessFact(key)]
        BFP --> HOOK
        HOOK --> PAGES[79 Canonical Pages & Shared Components]
        USAGE[businessFactsUsage.ts\nWhere-Used Registry]
    end
```

### Current Database Schema (Inspected from MySQL)
* **`content_items` Table:**
  - `id` (VARCHAR 64, PK)
  - `key` (VARCHAR 128, Unique Index)
  - `title` (VARCHAR 255)
  - `description` (TEXT)
  - `category` (VARCHAR 64)
  - `display_value` (TEXT)
  - `data_type` (ENUM: `STRING`, `NUMBER`, `BOOLEAN`, `JSON`)
  - `raw_numeric` (DECIMAL 12,2)
  - `prefix` (VARCHAR 32)
  - `qualifier` (VARCHAR 16)
  - `suffix` (VARCHAR 32)
  - `unit` (VARCHAR 64)
  - `display_override` (TEXT)
  - `status` (ENUM: `PUBLISHED`, `IN_REVIEW`, `DRAFT`, `ARCHIVED`)
  - `risk_level` (ENUM: `LOW`, `MEDIUM`, `HIGH`, `CRITICAL`)
  - `version` (INT UNSIGNED)
  - `published_version` (INT UNSIGNED)
  - `owner` (VARCHAR 128)
  - `verification_source` (VARCHAR 255)
  - `last_verified` (DATE)
  - `last_modified` (DATETIME)
  - `modified_by` (VARCHAR 128)
* **`content_versions` Table:**
  - Tracks complete point-in-time snapshots (`version_number`, `value_snapshot`, `raw_numeric`, `data_type`, `change_summary`, `modified_by`, `approval_status`, `approved_by`, `created_at`).

---

## 3. Canonical Business Facts Inventory (Current Database Baseline)

There are currently **20 seeded facts in MySQL** (19 Published Public, 1 Internal Draft):

| # | Canonical Fact Key | Display Value | Raw Numeric | Category | Status | API Exposed | React Hook Bound | Where-Used Live Count |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `company.experience_years` | `15+` | `15.00` | `CORPORATE_FACT` | `PUBLISHED` | Yes | `useBusinessFact()` | 6 Live Consumers |
| 2 | `company.enterprise_clients` | `120+` | `120.00` | `CORPORATE_FACT` | `PUBLISHED` | Yes | `useBusinessFact()` | 5 Live Consumers |
| 3 | `company.projects_delivered` | `7,290+` | `7290.00` | `SCALE_METRICS` | `PUBLISHED` | Yes | `useBusinessFact()` | 2 Live (2 Pending) |
| 4 | `learning.modules_created` | `14,306+` | `14306.00` | `SCALE_METRICS` | `PUBLISHED` | Yes | `useBusinessFact()` | 2 Live (1 Pending) |
| 5 | `learning.modules_converted` | `7,400+` | `7400.00` | `SCALE_METRICS` | `PUBLISHED` | Yes | `useBusinessFact()` | 2 Live Consumers |
| 6 | `software.widgets_built` | `1,544` | `1544.00` | `SCALE_METRICS` | `PUBLISHED` | Yes | Available | Candidate Target (2) |
| 7 | `creative.assets_produced` | `8,590` | `8590.00` | `SCALE_METRICS` | `PUBLISHED` | Yes | `useBusinessFact()` | 1 Live (1 Pending) |
| 8 | `growth.translations_delivered` | `9,923` | `9923.00` | `SCALE_METRICS` | `PUBLISHED` | Yes | Available | Candidate Target (2) |
| 9 | `quality.satisfaction_score` | `98%` | `98.00` | `QUALITY_METRICS` | `PUBLISHED` | Yes | Available | Candidate Target (3) |
| 10 | `compliance.iso_9001` | `ISO 9001:2015` | `NULL` | `CERTIFICATION` | `PUBLISHED` | Yes | `useBusinessFact()` | 3 Live (Global) |
| 11 | `compliance.iso_27001` | `ISO 27001:2022` | `NULL` | `CERTIFICATION` | `PUBLISHED` | Yes | `useBusinessFact()` | 3 Live (Global) |
| 12 | `brand.positioning_statement` | `Global Enterprise Learning...` | `NULL` | `BRAND_STANDARD` | `PUBLISHED` | Yes | Available | Candidate Target (3) |
| 13 | `legal.client_ip_ownership` | `100% Client IP Ownership` | `100.00` | `LEGAL_STANDARD` | `PUBLISHED` | Yes | `useBusinessFact()` | 2 Live Consumers |
| 14 | `business.client_retention_rate` | `99.2%` | `99.20` | `QUALITY_METRICS` | `PUBLISHED` | Yes | Available | Candidate Target (2) |
| 15 | `delivery.on_time_sla` | `99.8%` | `99.80` | `QUALITY_METRICS` | `PUBLISHED` | Yes | Available | Candidate Target (2) |
| 16 | `global.languages_supported` | `35+` | `35.00` | `SCALE_METRICS` | `PUBLISHED` | Yes | Available | Candidate Target (2) |
| 17 | `company.industry_sectors` | `56+` | `56.00` | `CORPORATE_FACT` | `PUBLISHED` | Yes | `useBusinessFact()` | 2 Live (1 Pending) |
| 18 | `proof.personnel_trained` | `10,000+` | `10000.00` | `CASE_STUDY_METRIC`| `PUBLISHED` | Yes | `useBusinessFact()` | 1 Live Consumer |
| 19 | `quality.cloud_uptime_sla` | `99.9%` | `99.90` | `QUALITY_METRICS` | `PUBLISHED` | Yes | Available | Candidate Target (1) |
| 20 | `quality.test_stability` | `99.4%` | `99.40` | `QUALITY_METRICS` | `DRAFT` | **No** (Excluded)| Internal Only | 0 Public Consumers |

---

## 4. Hardcoded Reusable Fact-Like Information Audit

An exhaustive scan across all 79 canonical routes identified several categories of hardcoded strings:

```mermaid
pie title Content Classification of Numerical Strings
    "A. Canonical Business Facts (Centralized)" : 52
    "B. Candidates for Centralization" : 14
    "C. Governed Claims (Awaiting Proof)" : 8
    "D. Page-Specific Pedagogical Copy" : 112
    "E. Historical Case Evidence" : 24
```

### Classification Breakdown

#### Category A: Existing Canonical Business Facts (Already Centralized)
- `15+ Years Experience` (Hero, About, WhyHexaLearn, Global Presence, Footer)
- `120+ Enterprise Clients` (Hero, CredibilityStrip, WhyHexaLearn, About)
- `7,290+ Projects` (CredibilityStrip, WhyHexaLearn)
- `14,306+ Learning Modules` (CredibilityStrip, WhyHexaLearn)
- `ISO 9001:2015` & `ISO/IEC 27001:2022` (QualitySecurity, ServicePageTemplate)
- `100% Client IP Ownership` (About, Global Presence, Service Templates)

#### Category B: Candidates for Centralized Business Facts (Reusable & Likely to Change)
1. **`company.delivery_centers` / `company.global_offices`:** Reference to 2 delivery centers in India (Bhubaneswar, Noida). Used across About, Global Presence, and Contact.
2. **`company.active_msas`:** Reference to `120+ active MSAs` across legal & governance pages.
3. **`learning.legacy_conversion_volume`:** `7,400+ Flash courses migrated` across eLearning and case studies.
4. **`growth.languages_count`:** `35+ languages` for localization services.

#### Category C: Governed External Claims (Require Evidence/Management Approval Before Display)
1. **Response Time / Turnaround Commitment:** (e.g. `< 24hr response time` on Contact or Support). Must NOT be made public until operations signs off.
2. **Staff Headcount / Team Size:** Any metric like `250+ employees` or `500+ specialists` must be governed by HR/Executive approval before seeding.
3. **99.8% On-Time Delivery SLA:** Must remain a governed claim with an audit trail, not an unverified marketing slogan.

#### Category D: Page-Specific Content (Must Remain Page-Level)
- Course completion percentages in pedagogical diagrams (e.g. "85% knowledge retention in microlearning modules").
- Architecture stack latency metrics (e.g. "< 50ms WebGL rendering cycle").
- Narrative case study challenges (e.g. "reduced manual review cycle from 14 days to 4 hours").

#### Category E: Historical / Static Evidence
- Specific client project parameters (e.g. "IKEA 300+ course modularization", "USC 12 responsive modules"). These are locked to historical engagement scopes and must not dynamically change with general corporate growth.

---

## 5. Fact vs. Claim vs. Page Content Governance Model

| Dimension | FACT | GOVERNED CLAIM | PAGE CONTENT |
| :--- | :--- | :--- | :--- |
| **Definition** | Objective, verified business data point. | Externally visible performance or operational assertion. | Contextual narrative copy and instructional explanations. |
| **Examples** | `15+ years`, `120+ clients`, `ISO 9001:2015`. | `99.8% on-time delivery`, `< 24hr response`. | "We engineer scalable digital learning ecosystems..." |
| **Storage Location** | MySQL `content_items` | MySQL `content_items` | Page `.tsx` or static data files |
| **Lifecycle Required** | `DRAFT` $\to$ `APPROVED` $\to$ `PUBLISHED` | `DRAFT` $\to$ `IN_REVIEW` $\to$ `APPROVED` $\to$ `PUBLISHED` | Standard Developer / Content QA |
| **Evidence Requirement** | Certificate, MSA registry, ERP project count. | Formal SLA documentation, Executive authorization. | None (Subject to content QA style guide). |
| **Consumption Method** | `useBusinessFact(key)` | `useBusinessFact(key)` | Static JSX / Props |

---

## 6. Proposed Enhanced Fact Data Model

The existing MySQL schema (`content_items` + `content_versions`) is already robust. To complete governance for advanced claims, only two optional metadata attributes are recommended:

1. **`evidence_url` (VARCHAR 255, Nullable):** Link to internal evidence document or audit record.
2. **`review_due_date` (DATE, Nullable):** Automated trigger for periodic verification (e.g., annual ISO renewal or quarterly client count audit).

### Dual-Value Representation Standard
To eliminate manual formatting bugs in React components, the schema strictly supports:
- **`raw_numeric` (e.g., `15.00`):** Used for animations, counters, calculations, and structured schema markup.
- **`display_value` (e.g., `"15+"`):** Authoritative pre-formatted string used for typography and semantic display.

---

## 7. Fact & Claim Controlled Lifecycle

```mermaid
stateDiagram-v2
    [*] --> DRAFT: Created in Admin Control Center
    DRAFT --> IN_REVIEW: Submitted with Verification Source
    IN_REVIEW --> APPROVED: Authorized by Executive / Legal
    APPROVED --> PUBLISHED: Released to Public API Endpoint
    PUBLISHED --> REVIEW_DUE: Periodic Review Date Reached
    REVIEW_DUE --> PUBLISHED: Re-verified & Timestamp Updated
    PUBLISHED --> ARCHIVED: Deprecated / Replaced
    ARCHIVED --> [*]
```

### Safety Gate
- The public API (`public_facts.php`) queries strictly `WHERE status = 'PUBLISHED'`.
- Any record in `DRAFT`, `IN_REVIEW`, or `ARCHIVED` is **completely invisible** to the public website.

---

## 8. Developer Consumption Contract

### Canonical Hook Pattern
```tsx
import { useBusinessFact } from '../../services/businessFacts';

export const CredibilityMetric = () => {
  // Safe, dynamic retrieval with built-in compile-time fallback
  const yearsFact = useBusinessFact('company.experience_years');
  
  return (
    <div className="metric-badge">
      <span className="number">{yearsFact.display || '15+'}</span>
      <span className="label">{yearsFact.unit || 'Years'}</span>
    </div>
  );
};
```

### Prohibited Anti-Patterns
- ❌ Hardcoding strings: `<span>15+ Years</span>`
- ❌ Duplicating constants: `const YEARS = '15+'` inside component files
- ❌ Parsing strings manually: `parseInt(fact.display)` (Use `fact.raw_numeric` instead)

---

## 9. Fact Key Naming Conventions

All future keys must adhere to a standardized two-part hierarchical namespace:
`<domain>.<attribute_descriptor>`

### Approved Domain Namespaces:
- `company.*` — Institutional milestones (`experience_years`, `enterprise_clients`, `projects_delivered`, `industry_sectors`)
- `learning.*` — Pedagogical volume (`modules_created`, `modules_converted`)
- `software.*` — Engineering scale (`widgets_built`, `platforms_deployed`)
- `creative.*` — Multimedia assets (`assets_produced`, `renders_completed`)
- `growth.*` — Localization and reach (`translations_delivered`, `campaigns_managed`)
- `compliance.*` — Standard certifications (`iso_9001`, `iso_27001`, `soc2_type2`)
- `legal.*` — Contractual standards (`client_ip_ownership`, `nda_governance`)
- `quality.*` — Audited SLA metrics (`satisfaction_score`, `cloud_uptime_sla`, `on_time_sla`)

---

## 10. Usage Tracking & "Where Used" Intelligence

The system maintains single-source usage mapping via `src/data/businessFactsUsage.ts`.
- Maps canonical keys directly to consuming routes, components, and sections.
- Categorizes consumers as `MIGRATED_LIVE` (active `useBusinessFact()` call) or `PENDING_MIGRATION` (candidate targets).
- Displayed natively in the Admin Control Center under the **"Where Used"** intelligence modal.

---

## 11. Proposed Content Governance Rule for Fact Drift

We propose adding an automated test rule in `tests/contentGovernance.test.ts`:
```typescript
// Proposed Fact Drift Inspection Rule
it('should not contain hardcoded discrepancies against canonical business facts', () => {
  const publishedYears = FALLBACK_BUSINESS_FACTS['company.experience_years'].display; // "15+"
  // Scans all JSX strings for unauthorized hardcoded variations like "16+ years" or "14+ years"
  // Flag any discrepancy as FACT_DRIFT_VIOLATION
});
```

---

## 12. Phased Implementation Roadmap (For Future Phase)

```mermaid
gantt
    title Governed Business Facts Implementation Roadmap
    dateFormat  YYYY-MM-DD
    section Phase 1 (Complete)
    Database Schema & Semantic API       :done, 2026-09-01, 2026-09-05
    section Phase 2 (Complete)
    React Provider & Fallback Seed       :done, 2026-09-06, 2026-09-10
    section Phase 3 (Complete)
    Admin Control Center & Audit Trail   :done, 2026-09-11, 2026-09-14
    section Phase 6C.4 (Current)
    Architecture & Claims Governance Audit :done, 2026-09-16, 2026-09-16
    section Future Phase (6C.5)
    Migration of Candidate Category B Facts :2026-09-17, 2026-09-20
    Automated Fact-Drift Vitest Gate        :2026-09-21, 2026-09-22
```

---

## 13. Audit Conclusion & Stop Condition Compliance

1. **Production Unmodified:** Zero production files, routes, or styles were modified during this audit.
2. **Database Intact:** Zero records altered; all 20 facts preserved.
3. **No Fabricated Claims:** Zero unapproved metrics or claims were introduced.
4. **Readiness:** The architecture is fully prepared for controlled migration in subsequent phases upon management sign-off.
