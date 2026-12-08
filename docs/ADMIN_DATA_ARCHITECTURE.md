# HexaLearn Admin Data Architecture & Managed Business Facts Specification

**Document:** `docs/ADMIN_DATA_ARCHITECTURE.md`  
**Status:** Architectural Blueprint & Proposal  
**Owner:** HexaLearn Enterprise Systems Architecture / Arup  
**Target:** Digital Experience OS, Central Business Data Layer, and Hybrid Delivery Architecture  

---

## 1. Executive Summary & Core Principle

This document establishes the architecture for HexaLearn's central **managed business data layer** within the **Digital Experience OS / Admin**.

### The Governing Architectural Principle
> **"Developers maintain the application; authorized business users maintain business data."**

When business values change (e.g., `15+ years` becomes `16+ years`, client count grows from `120+` to `150+`, or a new ISO standard is certified), an authorized non-developer user must be able to update the value through the Admin interface with full auditability, approval workflows, and instant cache propagation—without modifying TypeScript source files, committing code, or triggering developer builds.

---

## 2. Problems with the Current Model

1. **Scattered Truths:** The same statistical fact (e.g., `120+ enterprise clients`) is hardcoded across more than a dozen frontend files (`content.ts`, `homepageContent.ts`, `WhyHexaLearn.tsx`, `AboutHexaLearn.tsx`, `GlobalPresence.tsx`, `CredibilityStrip.tsx`, etc.).
2. **High Maintenance Friction:** Routine business milestones require engineering intervention, git commits, code review, and full bundle deployments.
3. **Cannibalization Risk:** Different service developers may guess or invent slightly different numbers (e.g., `7,400+` vs `7,496` vs `7,290+`), eroding enterprise credibility.
4. **Lack of Governance & Traceability:** No immutable record exists showing who changed a public claim, when it was changed, what evidence substantiated it, or who authorized it.

---

## 3. Recommended Hybrid Architecture

The target architecture combines the **performance, security, and developer isolation of a modern React SPA** with the **flexibility, governance, and auditability of a database-backed Digital Experience OS**.

```text
┌──────────────────────────────────────────────────────────────────────────────────┐
│                            DIGITAL EXPERIENCE OS ADMIN                          │
│                                                                                  │
│   Super Admin │ Executive Admin │ Content Manager │ QA & Release │ Auditor       │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │ HTTPS / Bearer Token / Role RBAC
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             PHP / PDO REST API LAYER                             │
│                                                                                  │
│  /backend/api/business_facts.php  •  /backend/api/content.php  •  /backend/api/  │
│  Validation │ Draft Snapshots │ Review Pipeline │ Audit Logging │ Cache Invalidation│
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │ Prepared Statements (PDO)
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                               MySQL DATABASE LAYER                               │
│                                                                                  │
│  • business_facts          • content_items         • admin_users                 │
│  • business_fact_versions  • content_versions      • audit_events                │
│  • approval_queue          • release_candidates    • leads & opportunities       │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │ High-Speed Invalidation & Delivery
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                             CACHED PUBLIC FACTS API                              │
│                                                                                  │
│  GET /backend/api/public_facts.php  ───► ETag / Cache-Control (3600s)            │
│  (Batched payload: Single sub-15ms response delivering all approved facts)        │
└────────────────────────────────────────┬─────────────────────────────────────────┘
                                         │ Fast JSON Fetch on Mount
                                         ▼
┌──────────────────────────────────────────────────────────────────────────────────┐
│                           PUBLIC REACT APPLICATION (SPA)                         │
│                                                                                  │
│  React Context Provider (`BusinessFactsProvider`)                                │
│  ├── In-Memory Dynamic Hydration                                                 │
│  ├── Instant Zero-Latency Initial Render via TypeScript Fallback Seeds           │
│  └── Reusable Hook: `useBusinessFact('YEARS_EXPERIENCE')`                       │
└──────────────────────────────────────────────────────────────────────────────────┘
```

---

## 4. Architectural Responsibilities by Layer

| Layer | Primary Responsibility | What It NEVER Does |
| :--- | :--- | :--- |
| **Database (MySQL)** | Source of truth, version snapshots, immutable audit trails, relational integrity, transactions. | Never accessed directly by React or public clients. |
| **API Layer (PHP/PDO)** | Authentication, RBAC validation, input sanitization, transaction management, cache generation, audit dispatch. | Never stores unversioned mutations; never serves raw unapproved drafts to public routes. |
| **Public React Website** | UI presentation, layout structure, interaction models, responsive rendering, high Core Web Vitals performance. | Never executes direct DB queries; never breaks if backend is temporarily offline (uses fallback seed). |
| **Admin UI (React)** | Business fact editing, diff comparison, approval queues, release gates, security telemetry, user management. | Never bypasses server-side RBAC or audit logging. |

---

## 5. Central Business Facts / Metrics Model

Instead of dozens of bespoke tables, a polymorphic, scalable, and strongly typed schema governs all business facts:

### 5.1 Table: `business_facts` (Master State)
```sql
CREATE TABLE IF NOT EXISTS `business_facts` (
  `id` VARCHAR(64) PRIMARY KEY,
  `key` VARCHAR(64) NOT NULL UNIQUE,
  `label` VARCHAR(128) NOT NULL,
  `category` ENUM('SCALE_GROWTH', 'QUALITY_COMPLIANCE', 'OPERATIONS_REACH', 'BRAND_POSITIONING', 'DOMAIN_METRICS') NOT NULL,
  `value_type` ENUM('NUMERIC_FORMATTED', 'INTEGER', 'PERCENTAGE', 'STRING', 'DATE', 'STANDARD_CODE') NOT NULL,
  
  -- Flexible Value Storage
  `raw_numeric` DECIMAL(12,2) NULL,
  `prefix` VARCHAR(16) NULL DEFAULT '',
  `suffix` VARCHAR(16) NULL DEFAULT '',
  `unit` VARCHAR(32) NULL DEFAULT '',
  `display_value` VARCHAR(128) NOT NULL,
  `context_description` TEXT NOT NULL,
  
  -- Governance & Ownership
  `owner_role` VARCHAR(64) NOT NULL,
  `risk_level` ENUM('LOW', 'MEDIUM', 'HIGH', 'CRITICAL') NOT NULL DEFAULT 'MEDIUM',
  `verification_source` VARCHAR(255) NOT NULL,
  `last_verified_at` DATE NOT NULL,
  `next_review_due` DATE NOT NULL,
  
  -- Lifecycle & Versioning
  `status` ENUM('DRAFT', 'IN_REVIEW', 'APPROVED', 'PUBLISHED', 'ARCHIVED') NOT NULL DEFAULT 'PUBLISHED',
  `current_version` INT UNSIGNED NOT NULL DEFAULT 1,
  `published_version` INT UNSIGNED NOT NULL DEFAULT 1,
  
  -- Metadata
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `created_by` VARCHAR(64) NOT NULL,
  `updated_by` VARCHAR(64) NOT NULL,
  
  INDEX idx_category (`category`),
  INDEX idx_status (`status`),
  INDEX idx_key (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### 5.2 Table: `business_fact_versions` (Historical Snapshots & Audit)
```sql
CREATE TABLE IF NOT EXISTS `business_fact_versions` (
  `id` BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `fact_id` VARCHAR(64) NOT NULL,
  `version_number` INT UNSIGNED NOT NULL,
  `display_value_snapshot` VARCHAR(128) NOT NULL,
  `raw_numeric_snapshot` DECIMAL(12,2) NULL,
  `change_reason` VARCHAR(255) NOT NULL,
  `evidence_reference` VARCHAR(255) NULL,
  `approval_status` ENUM('PENDING', 'APPROVED', 'REJECTED', 'SUPERSEDED') NOT NULL DEFAULT 'PENDING',
  `submitted_by` VARCHAR(64) NOT NULL,
  `approved_by` VARCHAR(64) NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  
  FOREIGN KEY (`fact_id`) REFERENCES `business_facts`(`id`) ON DELETE CASCADE,
  UNIQUE KEY uk_fact_version (`fact_id`, `version_number`),
  INDEX idx_fact_approval (`fact_id`, `approval_status`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

### 5.3 Table: `business_fact_usages` (Blast-Radius & Dependency Tracking)
Tracks everywhere a fact is rendered across the site:
```sql
CREATE TABLE IF NOT EXISTS `business_fact_usages` (
  `id` INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  `fact_id` VARCHAR(64) NOT NULL,
  `page_title` VARCHAR(128) NOT NULL,
  `route` VARCHAR(128) NOT NULL,
  `section_name` VARCHAR(128) NOT NULL,
  
  FOREIGN KEY (`fact_id`) REFERENCES `business_facts`(`id`) ON DELETE CASCADE,
  INDEX idx_fact_route (`route`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

---

## 6. Granular RBAC Matrix for Business Data

The data layer integrates seamlessly with the existing 8 Admin Roles (`src/data/identityAccess.ts`):

| Admin Role | View Facts | Edit / Create Draft | Approve Changes | Publish to Production | Manage Users & Permissions |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Super Admin** | ✅ | ✅ | ✅ | ✅ | ✅ |
| **Executive Admin** | ✅ | ✅ | ✅ | ✅ | ❌ |
| **Content Manager** | ✅ | ✅ | ❌ (Submit for review) | ❌ | ❌ |
| **Brand Manager** | ✅ | ✅ (Brand category only) | ❌ | ❌ | ❌ |
| **SEO Manager** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **QA & Release Manager**| ✅ | ❌ | ✅ (Release gate check) | ✅ (During deployment) | ❌ |
| **Developer** | ✅ | ❌ (Code only) | ❌ | ❌ | ❌ |
| **Auditor / Viewer** | ✅ | ❌ (Read only) | ❌ | ❌ | ❌ |

---

## 7. Approval & Audit Workflow

Every business fact mutation follows an automated, traceable 6-step lifecycle:

```text
1. EDIT DRAFT
   Content Manager updates fact (e.g. 120+ → 130+) with change reason & evidence source.
      ↓
2. SNAPSHOT CREATION
   New record inserted into `business_fact_versions` with status 'PENDING'.
      ↓
3. APPROVAL QUEUE DISPATCH
   Item appears in Admin 'Approvals' tab with calculated blast radius (e.g., "Impacts 4 pages").
      ↓
4. EXECUTIVE REVIEW
   Executive Admin or Super Admin reviews before/after diff and approves.
      ↓
5. QA & RELEASE VALIDATION
   QA & Release Manager validates against release candidate criteria.
      ↓
6. PUBLISH & CACHE INVALIDATION
   `business_facts.display_value` updated; audit log entry recorded in `audit_events`; public API cache refreshed.
```

---

## 8. Public Performance Architecture & Fallback Strategy

### 8.1 Performance Targets & Architectural Constraints
The public website's Core Web Vitals and Time to Interactive (TTI) must not degrade when database-managed facts are introduced:

1. **Zero Render-Blocking Requests:** Public React components render synchronously upon page load using typed local fallback seeds.
2. **Single Batched Endpoint:** The frontend makes at most **one single batched HTTP request** for all active business facts: `GET /backend/api/public_facts.php`.
3. **Realistic Query & Response Targets:**
   - **Query Execution:** Single indexed `SELECT` query (`WHERE status = 'PUBLISHED'`) executed with PDO prepared statements against indexed fields (`INDEX idx_status`).
   - **Payload Budget:** < 2.5 KB uncompressed JSON (< 900 bytes gzip) for all global business facts.
   - **HTTP Caching:** Server delivers `Cache-Control: public, max-age=3600, stale-while-revalidate=86400` and `ETag` headers. Unchanged client requests return lightweight `304 Not Modified`.
   - **Cache Invalidation:** When an administrator publishes an approved metric change, the server updates the `ETag` hash and cache timestamp.

**Sample Batched JSON Payload:**
```json
{
  "success": true,
  "timestamp": "2026-09-08T12:00:00Z",
  "etag": "facts_v20260908_01",
  "facts": {
    "YEARS_EXPERIENCE": { "display": "15+", "numeric": 15, "prefix": "", "suffix": "+" },
    "CLIENT_COUNT": { "display": "120+", "numeric": 120, "prefix": "", "suffix": "+" },
    "PROJECTS_DELIVERED": { "display": "7,290+", "numeric": 7290, "prefix": "", "suffix": "+" },
    "ELEARNING_MODULES_COUNT": { "display": "14,306+", "numeric": 14306, "prefix": "", "suffix": "+" },
    "MODULES_MODERNIZED": { "display": "7,400+", "numeric": 7400, "prefix": "", "suffix": "+" },
    "ISO_9001_CERTIFICATION": { "display": "ISO 9001:2015", "numeric": null, "prefix": "", "suffix": "" },
    "ISO_27001_CERTIFICATION": { "display": "ISO 27001:2022", "numeric": null, "prefix": "", "suffix": "" }
  }
}
```

### 8.2 Client-Side Provider & Hook (`useBusinessFact`)
```tsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { FALLBACK_BUSINESS_FACTS, BusinessFactMap } from '../data/businessFactsFallback';

const BusinessFactsContext = createContext<BusinessFactMap>(FALLBACK_BUSINESS_FACTS);

export const BusinessFactsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [facts, setFacts] = useState<BusinessFactMap>(FALLBACK_BUSINESS_FACTS);

  useEffect(() => {
    // Non-blocking background hydration via single batched request
    fetch('/backend/api/public_facts.php')
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && data.success && data.facts) {
          setFacts(prev => ({ ...prev, ...data.facts }));
        }
      })
      .catch(() => {
        // Transparent fallback to local static seed without UI disruption or console errors
      });
  }, []);

  return (
    <BusinessFactsContext.Provider value={facts}>
      {children}
    </BusinessFactsContext.Provider>
  );
};

export const useBusinessFact = (key: string, fallbackDefault?: string): string => {
  const facts = useContext(BusinessFactsContext);
  return facts[key]?.display || fallbackDefault || FALLBACK_BUSINESS_FACTS[key]?.display || '';
};
```

### 8.3 Rigorous Fallback & Staleness Governance
1. **Initial Hydration:** Renders immediately using compile-time verified `FALLBACK_BUSINESS_FACTS`. No layout shift (CLS = 0).
2. **Offline & Staging Development:** Local domain developers work without requiring a running local MySQL instance.
3. **Staleness Prevention:** Fallback TypeScript constants are checked and synced during release validation gates before production builds.
4. **Failure Telemetry:** If `/backend/api/public_facts.php` returns consecutive non-200 responses in production, client-side telemetry logs a background health alert to the Admin Executive Alert Stream without disrupting public visitor experience.

---

## 9. Entity Relationship Model Overview

```text
┌─────────────────────────┐        1:N        ┌───────────────────────────────┐
│     business_facts      ├──────────────────►│    business_fact_versions     │
├─────────────────────────┤                   ├───────────────────────────────┤
│ id (PK)                 │                   │ id (PK)                       │
│ key (UNIQUE)            │                   │ fact_id (FK)                  │
│ label                   │                   │ version_number                │
│ display_value           │                   │ display_value_snapshot        │
│ raw_numeric             │                   │ change_reason                 │
│ category                │                   │ approval_status               │
│ status                  │                   │ submitted_by / approved_by    │
│ current_version         │                   └───────────────────────────────┘
└───────────┬─────────────┘
            │
            │ 1:N
            ▼
┌─────────────────────────┐                   ┌───────────────────────────────┐
│   business_fact_usages  │                   │         audit_events          │
├─────────────────────────┤                   ├───────────────────────────────┤
│ id (PK)                 │                   │ id (PK)                       │
│ fact_id (FK)            │                   │ timestamp                     │
│ page_title              │                   │ actor_name / role             │
│ route                   │                   │ action                        │
│ section_name            │                   │ target_entity / before_after  │
└─────────────────────────┘                   └───────────────────────────────┘
```

---

## 10. Developer Boundaries & Safe Service Page Development

1. **Domain Isolation:** The 5 domain developers (Software, eLearning, Multimedia, Marketing, QA) continue developing within their isolated `src/services/<domain>/**` folders.
2. **Standard Reference Pattern:** When domain developers write service page templates and cards, they reference `useBusinessFact('FACT_KEY')` instead of hardcoding raw literals.
3. **Protected Architecture:** Shared layout (`App.tsx`, `MegaMenu.tsx`, `Footer.tsx`), design tokens, and routing remain untouched.

---

## 11. Phased Implementation Roadmap

```text
Phase 1: Architecture Signoff (Current Step)
├── Review docs/DATA_ARCHITECTURE_AUDIT.md
└── Review docs/ADMIN_DATA_ARCHITECTURE.md (This proposal)

Phase 2: Database & Backend Engine (Arup / Common Foundation)
├── Execute MySQL migration script for `business_facts`, `business_fact_versions`, `business_fact_usages`
├── Implement `/backend/api/public_facts.php` (High-speed cached endpoint)
└── Implement `/backend/api/business_facts.php` (Admin CRUD + Versioning + Audit)

Phase 3: Frontend Provider & Fallback Seed (Arup / Common Foundation)
├── Create `src/data/businessFactsFallback.ts`
└── Create `src/context/BusinessFactsContext.tsx` & `useBusinessFact` hook

Phase 4: Admin UI Integration (Admin Domain)
├── Connect Admin 'Content Registry' and 'Company Facts' tabs to live `business_facts.php` API
└── Enable before/after diff inspection and approval workflows

Phase 5: Domain Adoption (Domain Developers 1-5)
└── Update domain service pages to consume `useBusinessFact()` for global statistics.
```
