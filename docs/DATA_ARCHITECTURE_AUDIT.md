# HexaLearn Data Architecture Audit: Current State vs. Managed Business Facts

**Document:** `docs/DATA_ARCHITECTURE_AUDIT.md`  
**Status:** Architectural Audit Report & Classification  
**Target:** Digital Experience OS & Central Business Data Layer  
**Auditor:** HexaLearn Enterprise Systems Architecture  

---

## 1. Executive Summary

This architecture audit evaluates the data storage, content governance, and business metrics distribution across the HexaLearn enterprise platform. 

The public website currently operates primarily as a high-performance React SPA where content, navigation, and statistical claims are stored across localized TypeScript data files (`src/data/**`, `src/services/**/data/**`) and UI components. An initial backend PHP / MySQL layer exists (`backend/api/**`, `backend/db.php`) alongside an internal Digital Experience OS / Admin interface (`src/components/admin/**`), which prototypes lead management, SEO control, RBAC, and governed content management.

To support HexaLearn's vision of a **Digital Experience OS**, this document establishes a comprehensive audit and classification of all project data into 10 explicit architectural tiers, inventorying hardcoded business facts and identifying the boundary between static application code, domain content, and database-managed business facts.

---

## 2. Comprehensive 10-Tier Data Classification

Every data point and content structure in the HexaLearn codebase belongs to one of the following 10 architectural categories:

| Tier | Category | Current Location | Nature & Mutability | Target Storage Tier | Admin Managed? |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Static Application Configuration** | `src/App.tsx`, `vite.config.ts`, `src/styles/*`, `src/components/layout/*` | Fixed application shell, layout trees, CSS variables, tokens, route scaffolding | Application Source Code | No (Developer only) |
| **2** | **Domain Content** | `src/services/<domain>/data/*` (software, elearning, multimedia, digital-marketing, qa) | Domain methodologies, service problem/solution pairs, workflows, architecture diagrams | Isolated TypeScript Data / Service Schemas | Partial (via structured CMS in future) |
| **3** | **Admin Managed Content** | `src/data/contentRegistry.ts`, `src/data/legalContent.ts`, `src/data/insightsData.ts` | Governed positioning statements, legal policies, insights, articles, careers | MySQL Database (`content_items`, `content_versions`) | **Yes (Full Admin)** |
| **4** | **Frequently Changing Business Facts** | `src/data/content.ts` (`VERIFIED_METRICS`, `SCALE_METRICS`), `src/data/homepageContent.ts`, hardcoded in pages | Company age (`15+`), client count (`120+`), projects (`7,290+`), modules (`14,306+`), certifications | Central Managed Business Data Layer (Database) | **Yes (Governed Approval)** |
| **5** | **Transactional Data** | `src/data/leadDemand.ts`, `backend/api/leads.php`, `backend/api/forms.php` | Inquiries, leads, conversions, opportunity pipelines, contact submissions | MySQL Database (`leads`, `lead_timeline`, `opportunities`) | **Yes (Read/Write Workflow)** |
| **6** | **Analytics / Telemetry Data** | `src/services/telemetry.ts`, `backend/api/telemetry.php` | Page views, scroll depth, session attribution, conversion triggers, event streams | MySQL Database (`telemetry_events`, `visitor_sessions`) | Read-only reporting |
| **7** | **Security & Governance Data** | `src/data/identityAccess.ts`, `src/data/releaseValidation.ts`, `src/data/reviewSchedule.ts` | Admin users, RBAC permissions, audit events, release gates, review schedules | MySQL Database (`admin_users`, `audit_events`, `review_schedules`) | **Yes (Security / Super Admin)** |
| **8** | **SEO Data** | `src/data/seoRegistry.ts`, `backend/api/seo.php`, `src/services/seo.ts` | Meta titles, meta descriptions, OpenGraph tags, canonicals, schema markup | MySQL Database (`seo_metadata`) with TS fallback | **Yes (SEO Manager / Admin)** |
| **9** | **Assets & Media** | `src/data/assetRegistry.ts`, `public/images/**`, `src/data/clientOrganizations.ts` | Client logos, architecture SVGs, diagrams, downloadable briefs, media metadata | Filesystem / CDN + DB metadata (`asset_registry`) | **Yes (Media Asset Library)** |
| **10** | **System Configuration** | `backend/db.php`, `.env`, `package.json` | DB DSN, SMTP configs, API tokens, environment flags | Environment Variables / Protected System Config | No (Ops / DevOps) |

---

## 3. Inventory of Hardcoded Business Facts & Claims

Below is the semantic audit of all numerical, statistical, certification, and business claim values currently distributed across public pages, components, and data files:

| Current Value | File Location(s) | Semantic Meaning & Context | Change Frequency | Recommended Storage | Admin Editable? | Governance / Risk Level |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`15+`** Years | `content.ts`, `contentRegistry.ts`, `WhyHexaLearn.tsx`, `AboutHexaLearn.tsx`, `CredibilityStrip.tsx`, `homepageContent.ts`, `Footer.tsx` | Years of continuous enterprise operating heritage | Annual (Increments yearly) | Central `business_facts` DB table (Key: `YEARS_EXPERIENCE`) | **Yes** | High (Requires Board/Legal approval) |
| **`120+`** Clients | `content.ts`, `contentRegistry.ts`, `WhyHexaLearn.tsx`, `GlobalPresence.tsx`, `CredibilityStrip.tsx`, `homepageContent.ts`, `CaseStudies.tsx` | Total verified enterprise organizations served globally | Quarterly / Bi-annual | Central `business_facts` DB table (Key: `CLIENT_COUNT`) | **Yes** | High (Verified against MSA registry) |
| **`7,290+`** Projects | `content.ts`, `WhyHexaLearn.tsx`, `CredibilityStrip.tsx`, `GlobalPresence.tsx` | Completed project deliverables across all 5 practices | Monthly / Quarterly | Central `business_facts` DB table (Key: `PROJECTS_DELIVERED`) | **Yes** | Medium (Delivery management signoff) |
| **`14,306+`** Modules | `content.ts`, `WhyHexaLearn.tsx`, `Expertise.tsx`, `CredibilityStrip.tsx`, `homepageContent.ts` | Interactive digital learning modules authored & deployed | Monthly / Quarterly | Central `business_facts` DB table (Key: `ELEARNING_MODULES_COUNT`) | **Yes** | Medium (Practice lead signoff) |
| **`7,496`** / **`7,400+`** | `content.ts`, `ElearningLandingPage.tsx`, `SoftwareLandingPage.tsx`, `adminControlCenter.ts` | Flash & legacy courseware modules modernized to HTML5 | Quarterly | Central `business_facts` DB table (Key: `MODULES_MODERNIZED`) | **Yes** | Medium |
| **`1,544`** Widgets | `content.ts` (SCALE_METRICS) | Custom interactive simulation engines / HTML5 widgets | Bi-annual | Central `business_facts` DB table (Key: `HTML5_WIDGETS_COUNT`) | **Yes** | Low |
| **`8,590`** Visuals | `content.ts` (SCALE_METRICS) | 2D & 3D high-precision visual & animation digital assets | Bi-annual | Central `business_facts` DB table (Key: `ANIMATIONS_VISUALS_COUNT`) | **Yes** | Low |
| **`9,923`** Translations | `content.ts` (SCALE_METRICS) | Multilingual localizations & voiceover deliverables | Bi-annual | Central `business_facts` DB table (Key: `GLOBAL_TRANSLATIONS_COUNT`) | **Yes** | Low |
| **`98%`** Quality | `content.ts`, `TestimonialsLedgerProof.tsx` | Client satisfaction & quality score metric | Bi-annual / Annual | Central `business_facts` DB table (Key: `CLIENT_SATISFACTION_SCORE`) | **Yes** | High |
| **`99.98%`** Uptime | `SoftwareLiveWorkbench.tsx`, `SoftwareHeroEcosystem.tsx` | High-availability cloud platform SLA claim | Bi-annual | Central `business_facts` DB table (Key: `SLA_UPTIME_PERCENT`) | **Yes** | Critical |
| **`ISO 9001:2015`** | `contentRegistry.ts`, `QualitySecurity.tsx`, `software.ts`, `CredibilityStrip.tsx`, `adminControlCenter.ts` | Quality Management System certification standard | Triennial recertification / Annual surveillance | Central `business_facts` / `certifications` DB table | **Yes** | Critical (ISO Auditor verified) |
| **`ISO 27001:2022`** | `contentRegistry.ts`, `QualitySecurity.tsx`, `software.ts`, `WhyHexaLearn.tsx`, `adminControlCenter.ts` | Information Security Management System certification standard | Triennial recertification / Annual surveillance | Central `business_facts` / `certifications` DB table | **Yes** | Critical (CISO verified) |
| **`93+`** Client Logos | `clientOrganizations.ts`, `APPROVED_CLIENT_ORGANIZATIONS` | Master enterprise logo registry & categorization | Monthly / As clients approve logo rights | Database table (`client_organizations`) + file paths | **Yes** | High (Client Legal/PR consent) |
| **`5`** Delivery Hubs / Markets | `GlobalPresence.tsx`, `GlobalReach.tsx`, `adminControlCenter.ts` | Bhubaneswar, Noida, US, UK, UAE regional delivery reach | Infrequent | Central `business_facts` (Key: `GLOBAL_DELIVERY_REACH`) | **Yes** | Medium |
| **`100%`** IP Ownership | `software.ts`, `SoftwareLandingPage.tsx`, `legalContent.ts` | Commercial IP statement: full client source code ownership | Permanent Policy | Central `business_facts` (Key: `CLIENT_IP_OWNERSHIP_STATEMENT`) | **Yes** | Critical (General Counsel review) |

---

## 4. Current State Architecture & Architectural Gaps

### 4.1 Frontend Data Fragmentation
1. **Duplicate Truths:** A single metric like `15+` or `120+` is independently typed across 10+ `.tsx` and `.ts` files (`content.ts`, `contentRegistry.ts`, `adminControlCenter.ts`, `homepageContent.ts`, `AboutHexaLearn.tsx`, `WhyHexaLearn.tsx`, etc.).
2. **Developer Overhead for Business Updates:** When HexaLearn completes another 500 modules or adds 10 enterprise clients, a frontend developer must locate every string in source code, commit changes, run builds, and deploy the entire application bundle.
3. **Inconsistent Representation:** In some files, `14,306` is formatted as `"14,306+"`, in others as `"14,306"`, and in others as `14306` (number).

### 4.2 Backend & Admin Foundation (Phase 3 Prototype)
1. The repository already features a PHP / PDO backend under `backend/api/` with `db.php` connecting to MySQL.
2. A working prototype API exists in `backend/api/content.php` supporting transactions, versioning (`content_versions`), and audit logging (`audit_events`).
3. The Admin interface (`src/components/admin/AdminControlCenter.tsx`) has full tab interfaces for RBAC, Security, Quality Control, Leads, Content Registry, and Release Validation, but currently switches between seed state and live DB fetch via `AdminApiClient` (`src/services/adminApi.ts`).

---

## 5. Separation Principle: Business Facts vs. Page Copy vs. Technical Structure

To prevent over-engineering, the audit establishes strict criteria for what belongs in the database:

```text
┌─────────────────────────────────────────────────────────────────────────────────┐
│                           WHAT BELONGS IN THE DATABASE?                         │
├──────────────────────────────────────┬──────────────────────────────────────────┤
│           DATABASE-MANAGED           │         CODE & TYPESCRIPT DATA           │
├──────────────────────────────────────┼──────────────────────────────────────────┤
│ • Measurable statistics (15+, 120+)  │ • Architectural diagrams & canvas logic  │
│ • Certification standards (ISO, etc.)│ • Core page layouts & visual rhythm      │
│ • Client brand rosters & logo links  │ • Methodological step counts (e.g. 5)    │
│ • Legal terms, privacy, compliance   │ • Form layout schemas & field validation │
│ • Career job postings & vacancies    │ • Design tokens (colors, fonts, radius)  │
│ • SEO metadata (titles, descriptions)│ • Telemetry event trigger definitions    │
│ • Inquiries, leads & opportunities   │ • Service domain technical narratives    │
└──────────────────────────────────────┴──────────────────────────────────────────┘
```

---

## 6. Audit Conclusion & Recommendations

1. **Establish Single Source of Truth:** Deploy a unified `business_facts` MySQL schema that serves both the Admin management layer and the public React frontend.
2. **Build Non-Blocking Fast Public Consumption:** The public website must never make waterfall network calls to the DB. A high-speed cached JSON endpoint with built-in TypeScript fallbacks guarantees sub-50ms render times.
3. **Preserve Developer Boundaries:** Domain developers creating the 27 missing service pages must reference managed fact keys rather than hardcoding arbitrary business metrics.
