# Phase 6C.7A — Live Database Migration Reconciliation Audit Matrix

**Audit Date:** September 17, 2026  
**Audit Mode:** READ-ONLY (Zero Database Mutations Executed)  
**Database Connection Inspected:** `website-transformation` on `127.0.0.1:3306` (Local Environment) / Configured for Shared Dev Sync (`u413479707_webtransform`)  
**MySQL Server Engine:** MariaDB 10.4.24 / MySQL 8.1+ Compatibility  
**Primary Finding:** No authoritative migration execution ledger (e.g. `migrations`, `schema_migrations`) exists in the live database. Live state is reconciled via physical schema signatures, table definitions, column structures, constraints, and seeded row signatures.

---

## 1. Master Migration Reconciliation Matrix

| ID | Repository File | Expected Schema / Data Operations | Migration Ledger Evidence | Live Schema & Object Evidence | Reconciliation Status | Rerun Risk | Recommended Action |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **001** | `database/schema.sql` | `admin_roles`, `admin_permissions`, `admin_role_permissions`, `admin_users`, `content_items`, `content_versions`, `content_dependencies`, `enterprise_leads`, `lead_journey_events`, `audit_events`<br>Seeds 5 `admin_roles` & 2 `content_items` | No ledger | All 10 tables exist. All columns, constraints, foreign keys present. 5 `admin_roles` present. Baseline facts evolved to v4. | **DEFINITELY APPLIED** | **HIGH** (Contains un-aliased INSERTs for baseline facts, will trigger unique key errors or reset values if re-run without idempotency) | **SKIP** (Baseline is fully live) |
| **002** | `database/migrations/002_full_domain_expansion.sql` | `assets`, `asset_dependencies`, `review_schedules`, `enterprise_opportunities`, `release_candidates`, `release_gate_results` | No ledger | All 6 tables exist with exact column signatures, foreign keys, and indexes (`idx_action_status`, etc.). 0 rows populated. | **DEFINITELY APPLIED** | **LOW** (All statements use `CREATE TABLE IF NOT EXISTS`; 0 seed data) | **SKIP** (Schema objects fully present) |
| **003** | `database/migrations/003_telemetry_pipeline.sql` | `analytics_sessions`, `analytics_events` | No ledger | Both tables exist with exact column signatures, data types, and indexes (`idx_visitor`, `idx_started`, `idx_converted`, `idx_session_events`, `idx_event_name`). 0 rows populated. | **DEFINITELY APPLIED** | **LOW** (All statements use `CREATE TABLE IF NOT EXISTS`; 0 seed data) | **SKIP** (Schema objects fully present) |
| **004** | `database/migrations/004_executive_actions.sql` | `executive_action_decisions`<br>Seeds `act-001` (Healthcare recommendation) | No ledger | Table exists with exact column signatures, enums, and indexes (`idx_action_status`, `idx_action_industry`). Seed row `act-001` exists with exact text and `decision_status = 'ACCEPTED'`. | **DEFINITELY APPLIED** | **MEDIUM** (Contains `ON DUPLICATE KEY UPDATE`, idempotent but unnecessary) | **SKIP** (Schema & seed row fully present) |
| **005** | `database/migrations/005_content_management.sql` | `seo_metadata` (initial definition), `page_content_bindings`<br>Seeds `seo-hc-01` (`/industries/healthcare-life-sciences`) | No ledger | `page_content_bindings` exists. `seo_metadata` exists (later expanded in 007). `seo-hc-01` exists with version 4. | **DEFINITELY APPLIED** | **MEDIUM** (Precursor to 007; contains `ON DUPLICATE KEY UPDATE`) | **SKIP** (Superceded and reinforced by Migration 007) |
| **006** | `database/migrations/006_form_intelligence_taxonomy.sql` | `form_definitions`<br>Seeds 8 form definitions (`form-01` to `form-08`)<br>Alters `enterprise_leads` to add `form_key`, `source_route`, `source_section`, `case_study_id`, `lead_type`, `session_id`, `anonymous_visitor_id` | No ledger | `form_definitions` exists with all 8 canonical rows (`GENERAL_INQUIRY`, `STRATEGIC_CONSULTATION`, etc.). `enterprise_leads` contains all 7 smart-context columns. | **DEFINITELY APPLIED** | **HIGH** (Contains unconditional `ALTER TABLE enterprise_leads ADD COLUMN...`; re-running will throw fatal MariaDB error: `Duplicate column name 'form_key'`) | **SKIP** (Schema and form seeds are 100% active) |
| **007** | `database/migrations/007_enterprise_seo_architecture.sql` | `seo_metadata` full route inventory<br>Seeds 9 canonical routes (`seo-home`, `seo-about`, `seo-why`, `seo-qs`, `seo-hww`, `seo-gp`, `seo-careers`, `seo-cs-hub`, `seo-hc-01`) with v8 publishing metadata | No ledger | `seo_metadata` contains all 9 seeded routes with exact meta titles, OG URLs, and `version = 8`. | **DEFINITELY APPLIED** | **MEDIUM** (Idempotent table creation; re-inserting may overwrite custom SEO overrides if any exist) | **SKIP** (All 9 SEO records fully present) |
| **008** | `database/migrations/008_business_facts_foundation.sql` | `content_items` (extended), `content_versions` (extended), `content_dependencies`<br>Seeds 13 foundational business facts (`fact-001` to `fact-013`) | No ledger | All 13 foundational facts exist with exact display values and ownership records. `content_versions` contains initial baseline snapshots. | **DEFINITELY APPLIED** | **HIGH** (Superceded by Migration 010 semantic registry; re-running would execute duplicate snapshot logic) | **SKIP** (Superceded and enriched by Migration 010) |
| **009** | `database/migrations/009_testimonials_foundation.sql` | `testimonials`, `testimonial_service_mappings`, `testimonial_industry_mappings`<br>Seeds 6 canonical testimonials + 11 service mappings + 6 industry mappings | No ledger | All 3 tables exist with exact foreign keys and unique constraints. Exactly 6 testimonials (`test-01-partner` to `test-06-operations-head`), 11 service mappings, and 6 industry mappings exist in database. | **DEFINITELY APPLIED** | **MEDIUM** (Idempotent via `ON DUPLICATE KEY UPDATE` and `INSERT IGNORE`, but unnecessary) | **SKIP** (All 6 testimonials and 17 mappings are 100% active) |
| **010** | `database/migrations/010_business_facts_semantic_registry.sql` | Extends `content_items` & `content_versions` with semantic columns (`raw_numeric`, `qualifier`, `display_override`, `unit`, `prefix`, `suffix`, `data_type`).<br>Seeds full 20 canonical semantic facts (`fact-001` to `fact-020`) including new facts 14-20.<br>Creates 20 version snapshots in `content_versions`. | No ledger | `content_items` has all 20 facts (`fact-001` to `fact-020`) with semantic columns populated. `content_versions` has exactly 20 initial version snapshots matching migration change summary: *"Initial verified enterprise migration baseline"* (facts 1-13) and *"Canonical semantic baseline initialization"* (facts 14-20). | **DEFINITELY APPLIED** | **LOW** (Idempotent upsert and version snapshot guard `WHERE NOT EXISTS`) | **SKIP** (Fully active and reconciled) |
| **011** | `database/migrations/011_global_regions_fact.sql` | Seeds `fact-021`, `company.global_regions` into `content_items` and creates v1 snapshot in `content_versions` | No ledger | `content_items` currently contains exactly 20 facts (`fact-001` to `fact-020`). Key `company.global_regions` (`fact-021`) is **NOT** present in live database. | **DEFINITELY NOT APPLIED** | **LOW** (Fully idempotent with `ON DUPLICATE KEY UPDATE` and `WHERE NOT EXISTS` version guard) | **PENDING** (Prepared during Phase 6C.7; awaiting management review before execution) |

---

## 2. Table-by-Table Live Inventory & Schema Status

| Table Name | Live Row Count | Primary Key | Foreign Keys / Constraints | Origin Migration | Live State Assessment |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `admin_permissions` | 0 | `id` | - | `001` | Present, clean |
| `admin_role_permissions`| 0 | `(role_id, permission_id)` | FK to `admin_roles`, `admin_permissions` | `001` | Present, clean |
| `admin_roles` | 5 | `id` | - | `001` | Seeded (5 roles) |
| `admin_users` | 0 | `id` | FK to `admin_roles` | `001` | Present, clean |
| `analytics_events` | 0 | `id` (Auto Inc) | - | `003` | Present, clean |
| `analytics_sessions` | 0 | `session_id` | - | `003` | Present, clean |
| `asset_dependencies` | 0 | `id` (Auto Inc) | FK to `assets` | `002` | Present, clean |
| `assets` | 0 | `id` | - | `002` | Present, clean |
| `audit_events` | 0 | `id` | - | `001` | Present, clean |
| `content_dependencies` | 0 | `id` (Auto Inc) | FK to `content_items` | `001`, `008` | Present, clean |
| `content_items` | 20 | `id` | UNIQUE `key`, INDEX `status`, `category` | `001`, `008`, `010` | 20 canonical facts active |
| `content_versions` | 20 | `id` (Auto Inc) | FK to `content_items`, INDEX `(content_item_id, version_number)` | `001`, `008`, `010` | 20 snapshots active |
| `enterprise_leads` | 0 | `id` | - | `001`, `006` | Contains 7 context columns |
| `enterprise_opportunities`| 0 | `id` | - | `002` | Present, clean |
| `executive_action_decisions`| 1 | `id` | - | `004` | Seeded (`act-001`) |
| `form_definitions` | 8 | `id` | UNIQUE `form_key` | `006` | Seeded (8 form types) |
| `lead_journey_events` | 0 | `id` (Auto Inc) | FK to `enterprise_leads` | `001` | Present, clean |
| `page_content_bindings`| 0 | `id` (Auto Inc) | FK to `content_items` | `005` | Present, clean |
| `release_candidates` | 0 | `id` | - | `002` | Present, clean |
| `release_gate_results` | 0 | `id` (Auto Inc) | FK to `release_candidates` | `002` | Present, clean |
| `review_schedules` | 0 | `id` | - | `002` | Present, clean |
| `seo_metadata` | 9 | `id` | UNIQUE `page_route` | `005`, `007` | Seeded (9 core routes) |
| `testimonial_industry_mappings`| 6 | `id` (Auto Inc) | FK to `testimonials`, UNIQUE `(testimonial_id, industry_id)` | `009` | Seeded (6 mappings) |
| `testimonial_service_mappings` | 11 | `id` (Auto Inc) | FK to `testimonials`, UNIQUE `(testimonial_id, service_id)` | `009` | Seeded (11 mappings) |
| `testimonials` | 6 | `id` | INDEX `status`, `display_order` | `009` | Seeded (6 testimonials) |

---

## 3. High-Risk Migration File Warnings

The audit detected specific migration files that are **dangerous to re-run directly via raw SQL import**:

1. **`006_form_intelligence_taxonomy.sql` (DESTRUCTIVE / FATAL ON RERUN):**
   - Contains raw `ALTER TABLE enterprise_leads ADD COLUMN...` statements without column existence checks.
   - Re-running against the live database will cause a fatal SQL error (`Duplicate column name 'form_key'`) and abort any batch migration process.
2. **`001` / `schema.sql` (HIGH RERUN RISK):**
   - Contains un-aliased `INSERT INTO content_items` for baseline `fact-001` and `fact-002` without full semantic columns, which would collide or revert evolved version counters.
3. **`008_business_facts_foundation.sql` (HIGH RERUN RISK):**
   - Superceded by Migration 010. Re-running would attempt to insert deprecated column formats and duplicate baseline snapshot records.

---

## 4. Application vs. Live Schema Compatibility Assessment

| Application Component | Expected DB Objects | Live DB Status | Compatibility Assessment |
| :--- | :--- | :--- | :--- |
| `backend/api/public_facts.php` | `content_items` (`status='PUBLISHED'`, `key`, `display_value`, `raw_numeric`, `prefix`, `qualifier`, `suffix`, `unit`, `display_override`, `last_modified`) | All 20 items present; all semantic columns exist. | **100% MATCH (Clean Sync)** |
| `backend/api/content.php` | `content_items`, `content_versions`, `audit_events` | Tables exist. `content_items` and `content_versions` populated. `audit_events` ready for inserts. | **100% MATCH (Clean Sync)** |
| `src/services/businessFacts.tsx` | Consumes API payload from `public_facts.php`, backed by `FALLBACK_BUSINESS_FACTS` | Resilient offline fallback matches live facts 1-20. | **100% MATCH** |
| `src/components/admin/views/BusinessFactsView.tsx` | Interacts with `content.php` for viewing, editing, snapshot history | Live tables have matching column schemas and snapshot structures. | **100% MATCH** |
