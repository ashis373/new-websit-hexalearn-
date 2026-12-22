# Phase 6C.1 — Admin Control Center Source-of-Truth Matrix

## Executive Summary
This document establishes the comprehensive, audit-verified source-of-truth matrix for all **24 admin modules** in the HexaLearn Digital Experience Control Center.
In strict alignment with the Phase 5 architecture rules and the central governance mandate of Phase 6C.1:
> **"The Admin Control Center must never present static, mock, sample, prototype, or disconnected data as live operational data."**

Every module is cataloged with its actual underlying data source, database connectivity, mutation capability, prototype nature, and required explicit UI status indicator.

---

## Unified Status Vocabulary
To eliminate ambiguity without creating disparate terminologies, the Admin Control Center adopts the following 5 strict status classifications:

| Status Badge | Semantic Meaning | Visual Token / Badge Style |
| :--- | :--- | :--- |
| `LIVE` | Backed by active database/API (MySQL backend or active Playwright runner). Supports live reads/mutations. | Green badge (`var(--admin-status-success-bg)` / `var(--admin-status-success-text)`) |
| `LIVE — READ ONLY` | Backed by runtime code/registry architecture without persistent backend mutation. | Cyan/Blue badge (`var(--admin-status-info-bg)` / `var(--admin-status-info-text)`) |
| `STATIC REFERENCE` | Authoritative static reference catalog, configuration, guidelines, or taxonomy. | Purple/Indigo subtle badge (`rgba(130, 80, 220, 0.15)` / `#a78bfa`) |
| `PROTOTYPE` | Functional UI demonstrating prospective workflows, simulator logic, or architecture without connected backend. | Amber/Gold badge (`var(--admin-status-warning-bg)` / `var(--admin-status-warning-text)`) |
| `PROTOTYPE — SAMPLE DATA` | Prototype views displaying synthetic mock records/metrics for demonstration only. | Amber badge + Prominent Sample Data Banner |
| `NOT CONNECTED` | Operational domains (CRM, analytics, external SIEM) with no production pipeline integration. | Neutral Gray/Orange banner (`rgba(249, 115, 22, 0.15)`) |

---

## Comprehensive Admin Module Inventory

| # | Admin Module | Route / Tab Key | Actual Component | Data Source | DB/API Connected? | Live Mutation Supported? | Read-Only? | Static Reference? | Prototype? | Contains Sample/Mock Data? | Currently Presented as Live? | Required UI Status | Recommended Phase 6C.1 Action |
| :- | :--- | :--- | :--- | :--- | :-: | :-: | :-: | :-: | :-: | :-: | :-: | :--- | :--- |
| **1** | **Business Facts Registry** | `business-facts` | `BusinessFactsView.tsx` | MySQL `content_items` via `public_facts.php` + `AdminApiClient` | **Yes** | **Yes** | No | No | No | No (Live verified facts) | Yes (Accurate) | `LIVE` | Retain verified `LIVE` status. Display live sync indicator. |
| **2** | **Website Quality Control** | `quality-control` | `WebsiteQualityDashboardView.tsx` | Vite plugin `/api/quality/*` + Playwright runner | **Yes** | **Yes** (Runs live scans) | No | No | No | No (Live test runner) | Yes (Accurate) | `LIVE` | Retain verified `LIVE` status. Display live scan runner telemetry. |
| **3** | **Forensic Audit Trail** | `audit-log` | Admin Control Center embedded view | `INITIAL_AUDIT_LOGS` / MySQL audit endpoint | Partial (Mock array in UI) | No | Yes | No | Yes | **Yes** (Mock logs) | **Misleading** | `PROTOTYPE — SAMPLE DATA` | Relabel as prototype sample audit log; add explicit banner. |
| **4** | **Page Health Matrix** | `page-health` | Admin Control Center embedded view | `INITIAL_PAGE_HEALTH` + `pageRegistry.ts` | No | No | Yes | No | Yes | **Yes** (Static mock scores) | **Misleading** | `LIVE — READ ONLY` / `PROTOTYPE` | Relabel as in-memory governance matrix with prototype scores banner. |
| **5** | **Content Operations Center** | `content-operations` | Admin Control Center embedded view | Embedded navigation cards | No | No | Yes | Yes | No | No | No | `STATIC REFERENCE` | Add `STATIC REFERENCE` badge to header. |
| **6** | **Content Registry** | `content-registry` | `ContentRegistryView.tsx` | `contentRegistry.ts` local state | No | UI state only | No | Yes | Yes | Yes (Draft entries) | Clearly labeled in Phase 5 | `STATIC REFERENCE` | Ensure consistent `STATIC REFERENCE / DRAFT` badge styling. |
| **7** | **Asset Library** | `asset-library` | Admin Control Center embedded view | `assetRegistry.ts` | No | No | Yes | Yes | Yes | Yes (Sample assets) | **Misleading** | `PROTOTYPE — SAMPLE DATA` | Add prototype indicator and sample assets notice. |
| **8** | **Brand & Visual Standards** | `brand-center` | Admin Control Center embedded view | `INITIAL_BRAND_SECTIONS` | No | No | Yes | Yes | No | No | Neutral | `STATIC REFERENCE` | Add `STATIC REFERENCE` badge. |
| **9** | **Verification Calendar** | `review-calendar` | Admin Control Center embedded view | `reviewSchedule.ts` | No | No | Yes | Yes | No | Yes (Mock schedule) | Neutral | `STATIC REFERENCE` | Add `STATIC REFERENCE` indicator. |
| **10** | **Approval Queue & Diff Viewer** | `approvals` | Admin Control Center embedded view + `ChangeDiffViewer` | `INITIAL_APPROVALS` local state | No | In-memory only | No | No | Yes | Yes (Sample diffs) | **Misleading** | `PROTOTYPE` | Add `PROTOTYPE WORKFLOW` badge and simulation banner. |
| **11** | **Demand Command** | `demand-command` | `DemandCommandView.tsx` | `leadDemand.ts` + Hardcoded totals (14.8k, $325k) | **No** | No | Yes | No | Yes | **YES (Misleading 14.8k traffic, $325k pipeline)** | **MISLEADING** | `PROTOTYPE — SAMPLE DATA` | **High Priority:** Add prominent warning banner; state "Not connected to live CRM / Analytics"; label metrics as synthetic sample data. |
| **12** | **Leads Registry** | `leads-registry` | `LeadsRegistryView.tsx` | `leadDemand.ts` (`INITIAL_LEADS`) | **No** | No | Yes | No | Yes | **YES (Fake leads: Dr. Sarah Jenkins, Marcus Vance)** | **MISLEADING** | `PROTOTYPE — SAMPLE DATA` | **High Priority:** Add prominent prototype banner; clarify records are sample mock submissions for UI demonstration. |
| **13** | **Opportunities Pipeline** | `opportunities-pipeline` | Admin Control Center embedded view | `leadDemand.ts` (`INITIAL_OPPORTUNITIES`) | **No** | No | Yes | No | Yes | **YES (Fake deals: $185k Global LifeSciences, $140k Apex)** | **MISLEADING** | `PROTOTYPE — SAMPLE DATA` | **High Priority:** Add prototype banner stating no CRM integration connected. |
| **14** | **SEO Management Studio** | `seo-studio` | `SeoManagementView.tsx` | `seoRegistry.ts` + `localStorage` override | No | Client storage only | No | Yes | No | No (Valid SEO metadata) | Accurate | `STATIC REFERENCE` | Add `STATIC REFERENCE / LOCAL CONFIG` badge. |
| **15** | **Form Taxonomy** | `form-taxonomy` | `FormTaxonomyView.tsx` | `formTypes.ts` (`FORM_REGISTRY`) | No | No | Yes | Yes | No | No (Static configuration) | Accurate | `STATIC REFERENCE` | Add `STATIC REFERENCE` badge. |
| **16** | **Release Validation (6-Gates)** | `release-validation` | `ReleaseValidationView.tsx` | `releaseValidation.ts` + client-side simulation | No | Client simulation | No | Yes | Yes | Yes (Simulated checks) | Neutral | `PROTOTYPE — VALIDATION GATES` | Add prototype gate simulator badge. |
| **17** | **Identity & RBAC** | `users-rbac` | `UsersRBACView.tsx` | `identityAccess.ts` (`INITIAL_ADMIN_USERS`) | **No** | Client state only | No | No | Yes | **YES (Mock users & simulated roles)** | **Misleading** | `PROTOTYPE — ROLE SIMULATOR` | Add prototype disclaimer: Client-side role simulator; not connected to enterprise IdP / SSO. |
| **18** | **Security Events Center** | `security-center` | `SecurityCenterView.tsx` | `identityAccess.ts` (`INITIAL_SECURITY_EVENTS`) | **No** | No | Yes | No | Yes | **YES (Mock SIEM audit entries)** | **Misleading** | `PROTOTYPE — SAMPLE DATA` | Add disclaimer: Not connected to live SIEM or production auth logs. |
| **19** | **Executive Intelligence** | `executive-intelligence` | Admin Control Center embedded view | `executiveIntelligence.ts` | **No** | No | Yes | No | Yes | **YES (Mock KPI metrics)** | **Misleading** | `PROTOTYPE — NOT CONNECTED` | Add prototype disclaimer. |
| **20** | **Journey Intelligence** | `journey-intelligence` | Admin Control Center embedded view | `executiveIntelligence.ts` | **No** | No | Yes | No | Yes | **YES (Mock journey stats)** | **Misleading** | `PROTOTYPE — NOT CONNECTED` | Add prototype disclaimer. |
| **21** | **Industry Intelligence** | `industry-intelligence` | Admin Control Center embedded view | `executiveIntelligence.ts` | No | No | Yes | Yes | No | No | Neutral | `STATIC REFERENCE` | Add static reference indicator. |
| **22** | **Search Intelligence** | `search-intelligence` | Admin Control Center embedded view | `executiveIntelligence.ts` | **No** | No | Yes | No | Yes | **YES (Mock query stats)** | **Misleading** | `PROTOTYPE — NOT CONNECTED` | Add prototype disclaimer. |
| **23** | **Recommendations** | `recommendations` | Admin Control Center embedded view | `executiveIntelligence.ts` | **No** | No | Yes | No | Yes | **YES (Mock recommendations)** | **Misleading** | `PROTOTYPE` | Add prototype disclaimer. |
| **24** | **Development Brief** | `development-brief` | Admin Control Center embedded view | Static brief text | No | No | Yes | Yes | No | No | Accurate | `STATIC REFERENCE` | Add static reference indicator. |

---

## Key Actions Planned for Phase 6C.1

1. **Sidebar Navigation Indicators (`AdminShell.tsx`)**:
   - Add unobtrusive, accessible status tags/badges in the sidebar or section headers so the nature of each tab is evident before clicking.
   - Clarify the active role switcher as an **"RBAC Role Simulator (Prototype)"**.

2. **Demand Command (`DemandCommandView.tsx`)**:
   - Insert an explicit, high-contrast banner: `PROTOTYPE VIEW — NOT CONNECTED TO PRODUCTION CRM / ANALYTICS`.
   - Explicitly label metrics (14,820 visitors, 3,240 intent, $325,000 pipeline) as `SAMPLE DEMO DATA`.

3. **Leads Registry (`LeadsRegistryView.tsx`)**:
   - Insert an explicit banner: `PROTOTYPE LEADS REGISTRY — SAMPLE DEMONSTRATION DATA`.
   - Clarify that records ("Dr. Sarah Jenkins", "Marcus Vance") are synthetic mockup records designed to illustrate lead schema attribution.

4. **Opportunities Pipeline (`AdminControlCenter.tsx`)**:
   - Add banner: `PROTOTYPE PIPELINE — NOT CONNECTED TO CRM / ERP`.

5. **Users & RBAC (`UsersRBACView.tsx`)**:
   - Add banner: `PROTOTYPE ROLE SIMULATOR — NOT CONNECTED TO ENTERPRISE IDP / SSO`.

6. **Security Center (`SecurityCenterView.tsx`)**:
   - Add banner: `PROTOTYPE SECURITY LOGS — SYNTHETIC DEMONSTRATION EVENTS`.

7. **Audit Trail (`AdminControlCenter.tsx`)**:
   - Add banner: `PROTOTYPE FORENSIC AUDIT TRAIL — MOCK EVENT LOG`.
   - Direct users to the **Business Facts Registry** for actual MySQL mutation logs.
