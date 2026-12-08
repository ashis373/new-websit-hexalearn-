# Phase 6C.7A — Live Database Migration Reconciliation Audit Report

**Audit Date:** September 17, 2026  
**Status:** COMPLETE (Strict Read-Only Audit — Zero Database Mutations Executed)  
**Governing Phase:** Phase 6C.7A  
**Master Matrix Reference:** [`phase6c_7a_live_migration_reconciliation.md`](file:///e:/xampp/htdocs/internal/website-transformation/phase6c_7a_live_migration_reconciliation.md)

---

## 1. Environment & Database Identification

| Attribute | Inspected Value / Verification |
| :--- | :--- |
| **Active Environment Tier** | `local` (Localhost / 127.0.0.1 XAMPP MySQL) |
| **Connected Database Name** | `website-transformation` |
| **Configured Shared Dev DB** | `u413479707_webtransform` (Configured in `.env.dev` for server deployment) |
| **Database Server Engine** | MariaDB 10.4.24 / MySQL 8.1+ Compatibility |
| **Connection Mechanism** | `Database::getConnection()` via `backend/db.php` |
| **Connection Safety** | Verified zero secrets / credentials exposed in reports. |

---

## 2. Executive Summary of Migration States

The audit reconciled all SQL migration files in the repository against the live database objects, schemas, foreign keys, indexes, and row contents.

```mermaid
pie title Live Database Migration Reconciliation
    "Definitely Applied (10)" : 10
    "Definitely Not Applied (1)" : 1
    "Partially Applied (0)" : 0
    "Ambiguous (0)" : 0
```

- **Total Migration Files Discovered:** **11** (1 core baseline schema + 10 sequential migrations)
- **Definitely Applied:** **10** (`001/schema.sql`, `002`, `003`, `004`, `005`, `006`, `007`, `008`, `009`, `010`)
- **Definitely Not Applied:** **1** (`011_global_regions_fact.sql`)
- **Partially Applied:** **0**
- **Ambiguous:** **0**
- **Out-of-Band Schema Changes:** **0** (All 25 tables in the live database map directly to repository migration definitions)
- **High-Risk Re-Run Migrations:** **3** (`006`, `001/schema.sql`, `008`)
- **Database Mutations Executed:** **0**
- **Production Code Changes:** **0**

---

## 3. Migration Inventory & Classification

### A. Definitely Applied Migrations (10 Files)

1. **`database/schema.sql` (Phase 3R Baseline):**
   - Tables created: `admin_roles`, `admin_permissions`, `admin_role_permissions`, `admin_users`, `content_items`, `content_versions`, `content_dependencies`, `enterprise_leads`, `lead_journey_events`, `audit_events`.
   - Seed data verified: 5 admin roles present.
2. **`database/migrations/002_full_domain_expansion.sql` (Phase 3U):**
   - Tables created: `assets`, `asset_dependencies`, `review_schedules`, `enterprise_opportunities`, `release_candidates`, `release_gate_results`.
   - Evidence: All 6 tables exist with exact foreign keys and indexes.
3. **`database/migrations/003_telemetry_pipeline.sql` (Phase 3V):**
   - Tables created: `analytics_sessions`, `analytics_events`.
   - Evidence: Both tables exist with exact column signatures and 5 indexes.
4. **`database/migrations/004_executive_actions.sql` (Phase 3Z):**
   - Tables created: `executive_action_decisions`.
   - Seed data verified: Canonical Healthcare action `act-001` present with `decision_status = 'ACCEPTED'`.
5. **`database/migrations/005_content_management.sql` (Phase 3AA):**
   - Tables created: `seo_metadata` (baseline), `page_content_bindings`.
   - Seed data verified: Healthcare SEO record `seo-hc-01` present.
6. **`database/migrations/006_form_intelligence_taxonomy.sql` (Phase 3AN):**
   - Tables created: `form_definitions`.
   - Seed data verified: All 8 form definitions (`form-01` to `form-08`) present.
   - Column alterations verified: `enterprise_leads` contains all 7 smart-context columns (`form_key`, `source_route`, `source_section`, `case_study_id`, `lead_type`, `session_id`, `anonymous_visitor_id`).
7. **`database/migrations/007_enterprise_seo_architecture.sql` (Phase 3AY):**
   - Seed data verified: All 9 canonical SEO routes (`/`, `/about-hexalearn`, `/why-hexalearn`, `/company/quality-security`, `/company/how-we-work`, `/global-presence`, `/company/careers`, `/case-studies`, `/industries/healthcare-life-sciences`) present at `version = 8`.
8. **`database/migrations/008_business_facts_foundation.sql` (Phase 2):**
   - Seed data verified: 13 foundational business facts (`fact-001` to `fact-013`) present.
9. **`database/migrations/009_testimonials_foundation.sql` (Stage 1):**
   - Tables created: `testimonials`, `testimonial_service_mappings`, `testimonial_industry_mappings`.
   - Seed data verified: Exactly 6 testimonials, 11 service mappings, and 6 industry mappings present.
10. **`database/migrations/010_business_facts_semantic_registry.sql` (Phase 1):**
    - Columns verified: `content_items` and `content_versions` contain all semantic columns (`raw_numeric`, `qualifier`, `display_override`, `unit`, `prefix`, `suffix`, `data_type`).
    - Seed data verified: Full 20 business facts (`fact-001` to `fact-020`) present, including 19 published facts and 1 draft/internal fact (`quality.test_stability`).
    - Version snapshots verified: Exactly 20 snapshots present in `content_versions`.

---

### B. Definitely Not Applied Migration (1 File)

1. **`database/migrations/011_global_regions_fact.sql` (Phase 6C.7):**
   - **Target:** Seed `fact-021` (`company.global_regions`) into `content_items` with a v1 snapshot in `content_versions`.
   - **Live Evidence:** `content_items` currently contains exactly 20 facts (`fact-001` to `fact-020`). Key `company.global_regions` does **not** exist in the database.
   - **Status:** **DEFINITELY NOT APPLIED** (Pending controlled migration plan).

---

## 4. Current Business Facts Schema & Data Summary

The live database contains the following 20 business facts in `content_items`:

| ID | Canonical Key | Stored Display | Raw Numeric | Qualifier | Type | Status | Version |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `fact-001` | `company.experience_years` | `15+` | `15.00` | `''` | `NUMBER` | `PUBLISHED` | v4 |
| `fact-002` | `company.enterprise_clients` | `120+` | `120.00` | `''` | `NUMBER` | `PUBLISHED` | v4 |
| `fact-003` | `company.projects_delivered` | `7,290+` | `7290.00` | `''` | `NUMBER` | `PUBLISHED` | v3 |
| `fact-004` | `learning.modules_created` | `14,306+` | `14306.00` | `''` | `NUMBER` | `PUBLISHED` | v3 |
| `fact-005` | `learning.modules_converted` | `7,400+` | `7400.00` | `''` | `NUMBER` | `PUBLISHED` | v2 |
| `fact-006` | `software.widgets_built` | `1,544` | `1544.00` | `''` | `NUMBER` | `PUBLISHED` | v2 |
| `fact-007` | `creative.assets_produced` | `8,590` | `8590.00` | `''` | `NUMBER` | `PUBLISHED` | v2 |
| `fact-008` | `growth.translations_delivered` | `9,923` | `9923.00` | `''` | `NUMBER` | `PUBLISHED` | v2 |
| `fact-009` | `quality.satisfaction_score` | `98%` | `98.00` | `''` | `NUMBER` | `PUBLISHED` | v2 |
| `fact-010` | `compliance.iso_9001` | `ISO 9001:2015` | `NULL` | `''` | `STRING` | `PUBLISHED` | v2 |
| `fact-011` | `compliance.iso_27001` | `ISO 27001:2022` | `NULL` | `''` | `STRING` | `PUBLISHED` | v2 |
| `fact-012` | `brand.positioning_statement` | `Global Enterprise Learning...` | `NULL` | `''` | `STRING` | `PUBLISHED` | v5 |
| `fact-013` | `legal.client_ip_ownership` | `100% Client IP Ownership` | `100.00` | `''` | `STRING` | `PUBLISHED` | v1 |
| `fact-014` | `business.client_retention_rate` | `99.2%` | `99.20` | `''` | `NUMBER` | `PUBLISHED` | v1 |
| `fact-015` | `delivery.on_time_sla` | `99.8%` | `99.80` | `''` | `NUMBER` | `PUBLISHED` | v1 |
| `fact-016` | `global.languages_supported` | `35+` | `35.00` | `''` | `NUMBER` | `PUBLISHED` | v1 |
| `fact-017` | `company.industry_sectors` | `56+` | `56.00` | `''` | `NUMBER` | `PUBLISHED` | v1 |
| `fact-018` | `proof.personnel_trained` | `10,000+` | `10000.00` | `''` | `NUMBER` | `PUBLISHED` | v1 |
| `fact-019` | `quality.cloud_uptime_sla` | `99.9%` | `99.90` | `''` | `NUMBER` | `PUBLISHED` | v1 |
| `fact-020` | `quality.test_stability` | `99.4%` | `99.40` | `''` | `NUMBER` | `DRAFT` | v1 |

---

## 5. Application Compatibility Assessment

- `backend/api/public_facts.php`: Queries `status = 'PUBLISHED'` and correctly delivers the 19 public facts with ETags.
- `backend/api/content.php`: Ready for full Admin CRUD and version snapshots.
- `src/services/businessFacts.tsx` & `src/data/businessFactsFallback.ts`: 100% synchronized with compile-time fallbacks.
- **Mismatches Found:** **Zero.** Live database schema is completely healthy and aligned with application code.

---

## 6. Recommended Next Step

**Recommendation: Controlled Migration Planning.**

1. **Do NOT run batch migration scripts (like `run_migrations.php`) blindly**, as Migration `006` contains raw `ALTER TABLE` statements that will crash on rerun.
2. Migrations `001` through `010` are already **100% applied and active**. They must be **SKIPPED**.
3. Migration `011_global_regions_fact.sql` is the **only pending migration**. When approved by management, it can be executed in isolation as a safe, single-statement idempotent operation.
