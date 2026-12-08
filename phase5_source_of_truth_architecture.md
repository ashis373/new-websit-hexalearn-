# Phase 5 — Source-of-Truth Alignment & QA Coverage Reconciliation

## Executive Summary

Phase 5 establishes a **reliable, aligned, and trustworthy source-of-truth architecture** across the HexaLearn web platform before expanding page-by-page Content QA.

During Phase 4.5, an architecture inventory revealed divergence across the application routing, the QA page registry (`pageRegistry.ts`), service data files, industry slugs, duplicate type definitions, and admin tabs. Phase 5 resolves these discrepancies with zero breaking changes, preserving all canonical URLs, aliases, redirects, database-backed business facts, and admin prototype tabs.

---

## 1. Canonical Page Count & URL Footprint

* **Canonical Active Application Routes**: **79 routes**
  * **Core & Institutional**: 4 (`/`, `/why-hexalearn`, `/our-expertise`, `/contact`)
  * **Company & Trust**: 5 (`/about-hexalearn`, `/quality-security-compliance`, `/global-reach`, `/how-we-work`, `/careers`)
  * **Service Hubs & Detail Pages**: 35 (2 Hubs + 8 eLearning + 13 Software + 4 Multimedia + 3 Marketing + 5 QA)
  * **Industry Verticals**: 13 (1 Overview Hub + 12 Industry Domain Pages)
  * **Case Studies**: 9 (1 Index + 8 Detailed Case Studies)
  * **Careers Job Postings**: 6 Active Job Detail Pages (`/company/careers/:slug`)
  * **Resources & Demos**: 3 (`/resources/insights`, `/resources/glossary`, `/elearning/demos`)
  * **Legal & Compliance**: 4 (`/legal/privacy`, `/legal/terms`, `/legal/cookies`, `/legal/security`)
* **Canonical Redirect / Alias Pathways**: **15 paths**
  * `/company/about` $\to$ `/about-hexalearn`
  * `/company/quality-security` $\to$ `/quality-security-compliance`
  * `/company/global-presence` $\to$ `/global-reach`
  * `/company/contact` $\to$ `/contact`
  * `/case-studies` $\to$ `/resources/case-studies`
  * `/blog` $\to$ `/resources/insights`
  * `/glossary` $\to$ `/resources/glossary`
  * `/demos` $\to$ `/elearning/demos`
  * `/software` $\to$ `/services/software`
  * `/elearning` $\to$ `/services/elearning`
  * `/terms` $\to$ `/legal/terms`
  * `/privacy` $\to$ `/legal/privacy`
  * `/cookies` $\to$ `/legal/cookies`
  * `/security` $\to$ `/legal/security`
  * `/why-us` $\to$ `/why-hexalearn`
* **Total Reachable URL Footprint**: **94 unique URL pathways**

---

## 2. Source-of-Truth Architectural Ownership Matrix

| Functional Domain | Authoritative Source of Truth | Secondary / Derived Consumers | Responsibility & Scope |
| :--- | :--- | :--- | :--- |
| **Application Routing & Paths** | `src/App.tsx` | Browser, Header/Footer navigation, Test runners | Primary reference for route mounting, dynamic parameter parsing, and redirect logic. |
| **QA Lifecycle & Coverage** | `tests/config/pageRegistry.ts` | Quality Control Center, Vitest, Playwright | Tracks all 79 active canonical routes, lifecycle states (`DEVELOPER_COMPLETE`, `CONTENT_QA`, `DESIGN_QA`, `APPROVED`), and test suites. |
| **Canonical Business Facts** | MySQL (`content_items`) $\to$ `public_facts.php` | `BusinessFactsProvider`, `useBusinessFact()`, `useBusinessFacts()` | Governs enterprise numbers, headcount, experience years, SLAs, certifications, and compliance standards. |
| **Service Domain Metadata & Offerings** | `src/services/*/data/*.ts` & `priorityServices.ts` | Service templates, mega menu, search | Contains capability lists, service deliverables, architecture layers, and domain-specific case references. |
| **Industry Verticals & Taxonomy** | `src/data/industries.ts` | `/industries/:slug` template, mega menu | Defines industry metadata, slugs, compliance standards, challenges, and enterprise client impact metrics. |
| **Case Studies & Proof Points** | `src/data/caseStudies.ts` | `/resources/case-studies/:id` template, cards | Contains customer transformation stories, client quotes, metrics, and domain classifications. |
| **Career Postings & Job Specs** | `src/data/careersData.ts` | `/company/careers/:slug` template, career form | Manages open job postings, requirements, locations, departments, and applicant ingestion. |
| **SEO & Meta Tags** | `src/data/seoRegistry.ts` | `useSEO()`, `<Helmet>` / DOM head | Governs meta titles, descriptions, canonical URLs, OG tags, and structured schemas. |
| **Navigation & Menus** | `src/data/navigation.ts` | `Header.tsx`, `Footer.tsx`, Mobile drawer | Curates user-facing discoverability hierarchy without forcing non-menu routes. |
| **Quality Control Type Definitions** | `src/data/qualityControlTypes.ts` | `tests/utils/qualityControlTypes.ts`, Admin UI | Pure TypeScript types shared seamlessly across frontend UI and Vite test plugins. |

---

## 3. QA Page Registry Reconciliation

| Metric / Aspect | Phase 4 State | Phase 5 Reconciled State | Delta & Resolution |
| :--- | :--- | :--- | :--- |
| **Total Registered Routes** | 62 | **79** | +17 genuine application routes added (5 software services, 6 careers, resource/industry alignment). |
| **Core Routes** | 4 | **4** | Preserved (`/`, `/why-hexalearn`, `/our-expertise`, `/contact`). |
| **Company Routes** | 5 | **5** | Preserved (`/about-hexalearn`, `/quality-security-compliance`, `/global-reach`, `/how-we-work`, `/careers`). |
| **Service Routes** | 30 | **35** | Added 5 software routes: `/services/software/web-applications`, `/services/software/mobile-solutions`, `/services/software/cloud-engineering`, `/services/software/enterprise-integration`, `/services/software/maintenance-evolution`. |
| **Industry Routes** | 9 | **13** | Corrected industry slugs to match `src/data/industries.ts` and added missing verticals (`pharmaceuticals`, `aviation-aerospace`, `real-estate-infrastructure`, `overview`). |
| **Case Study Routes** | 6 | **9** | Reconciled all 8 active case studies + index from `src/data/caseStudies.ts`. |
| **Career Job Routes** | 0 | **6** | Added all 6 active job detail pages (`/company/careers/lead-instructional-designer`, `/company/careers/senior-full-stack-developer`, etc.). |
| **Resource Routes** | 4 | **3** | Reconciled active routes (`/resources/insights`, `/resources/glossary`, `/elearning/demos`). |
| **Legal Routes** | 4 | **4** | Preserved (`/legal/privacy`, `/legal/terms`, `/legal/cookies`, `/legal/security`). |

---

## 4. Service Categories Reconciliation (All 5 Categories)

| Service Domain | Data Source File | Records in Data File | Actual Routed Pages in `App.tsx` | QA Registry Entries | Status / Reconciliation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **eLearning & LXD** | `src/services/elearning/data/elearning.ts` | 8 | 8 + Hub = 9 | 9 | Fully Reconciled |
| **Software Services** | `src/services/software/data/software.ts` | 13 | 13 + Hub = 14 | 14 | Fully Reconciled (5 previously missing routes added) |
| **Multimedia** | `src/services/multimedia/data/multimedia.ts` | 4 | 4 | 4 | Fully Reconciled |
| **Digital Marketing** | `src/services/digital-marketing/data/digitalMarketing.ts` | 3 | 3 | 3 | Fully Reconciled |
| **Quality Assurance** | `src/services/qa/data/qa.ts` | 5 | 5 | 5 | Fully Reconciled |
| **TOTAL** | | **33** | **35** | **35** | **100% Coverage** |

---

## 5. Industry Slug Reconciliation

| Industry Name | Application Slug (`industries.ts`) | Legacy Registry Slug | Canonical Route | Reconciled Status |
| :--- | :--- | :--- | :--- | :--- |
| **Banking & Financial Services** | `bfsi` | `financial-services` | `/industries/bfsi` | ALIGNED |
| **Healthcare & Life Sciences** | `healthcare-life-sciences` | `healthcare-pharma` | `/industries/healthcare-life-sciences` | ALIGNED |
| **Pharmaceuticals & Biotech** | `pharmaceuticals` | *(missing)* | `/industries/pharmaceuticals` | ALIGNED |
| **Automotive & Manufacturing** | `automotive-manufacturing` | `manufacturing-automotive` | `/industries/automotive-manufacturing` | ALIGNED |
| **Technology & Software Platforms** | `technology-software` | `technology-media` | `/industries/technology-software` | ALIGNED |
| **Education & EdTech** | `education-edtech` | `education` | `/industries/education-edtech` | ALIGNED |
| **Retail & Consumer Goods** | `retail-consumer` | `retail-ecommerce` | `/industries/retail-consumer` | ALIGNED |
| **Logistics & Supply Chain** | `logistics-supply-chain` | *(missing)* | `/industries/logistics-supply-chain` | ALIGNED |
| **Energy & Utilities** | `energy-utilities` | `energy` | `/industries/energy-utilities` | ALIGNED |
| **Professional Services** | `professional-services` | `professional-services` | `/industries/professional-services` | ALIGNED |
| **Aviation & Aerospace** | `aviation-aerospace` | *(missing)* | `/industries/aviation-aerospace` | ALIGNED |
| **Real Estate & Infrastructure** | `real-estate-infrastructure` | *(missing)* | `/industries/real-estate-infrastructure` | ALIGNED |
| **Industries Overview Hub** | `overview` | *(missing)* | `/industries` | ALIGNED |

---

## 6. Duplicate Quality Control Types Consolidation

* **Canonical Interface Definition**: Consolidated in [`src/data/qualityControlTypes.ts`](file:///e:/xampp/htdocs/internal/website-transformation/src/data/qualityControlTypes.ts) as a pure TypeScript module without Node.js dependencies (`fs`, `path`, `process`).
* **Test Utility Re-export**: [`tests/utils/qualityControlTypes.ts`](file:///e:/xampp/htdocs/internal/website-transformation/tests/utils/qualityControlTypes.ts) re-exports all canonical types and encapsulates server-side file persistence (`loadScanHistory`, `saveScanRecord`).
* **Zero Compilation or Runtime Collisions**: Resolves both Vite browser bundling and Node.js test-runner execution cleanly.

---

## 7. Business Facts vs Content Registry Demarcation

* **Live MySQL Business Facts**:
  * Managed via `BusinessFactsView.tsx` $\to$ MySQL table `content_items` $\to$ PHP endpoint `backend/api/public_facts.php` $\to$ React `BusinessFactsProvider`.
  * Status: **Authoritative Live Enterprise System**.
* **Content Registry**:
  * Located at `src/data/contentRegistry.ts` and displayed in `ContentRegistryView.tsx`.
  * Status: **Static Reference & Prototype Draft**.
  * Clarification Applied: Added prominent badge: `STATIC DRAFT / PROTOTYPE REGISTRY` with explicit helper text directing administrators to the authoritative Business Facts Registry.

---

## 8. Admin Architecture Inventory & Classification (24 Tabs)

| Tab ID | Tab Name | Category | Classification | Backend / DB | Purpose |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `overview` | Executive Dashboard | Overview | `PROTOTYPE` | Mock / Local | High-level operations overview, mock alerts. |
| `business-facts` | Business Facts Registry | System & Governance | `LIVE` | MySQL / PHP API | Authoritative enterprise fact management, versioning, audit trail, public sync. |
| `content-registry` | Content Registry | Content Management | `STATIC_REFERENCE` | Static TS Data | Prototype multi-page blast radius and metadata tracking. |
| `page-governance` | Page Lifecycle Governance | System & Governance | `LIVE_READ_ONLY` | In-Memory / Config | Tracks 79-page lifecycle stages (`DEVELOPER_COMPLETE`, `CONTENT_QA`, `DESIGN_QA`, `APPROVED`). |
| `quality-control` | Quality Control Center | QA & Quality | `LIVE` | Vite Test Runner | Interactive quality scanner executing Playwright test suites. |
| `navigation-menu` | Menu Structure | Content Management | `STATIC_REFERENCE` | Static TS Data | Visualizer for navigation hierarchy. |
| `seo-metadata` | SEO & Metadata | Content Management | `STATIC_REFERENCE` | Static TS Data | Visualizer for page titles and descriptions. |
| `brand-voice` | Brand Voice & Style | QA & Quality | `STATIC_REFERENCE` | Static Rules | HexaLearn brand guidelines and typography rules. |
| `claims-evidence` | Claims & Evidence | QA & Quality | `STATIC_REFERENCE` | Static Rules | Verifiable claims vs unverified superlative rules. |
| `redirect-manager` | Redirects & Aliases | System & Governance | `STATIC_REFERENCE` | Static TS Data | Visualizer for 15 URL alias pathways. |
| `case-studies` | Case Studies | Content Management | `STATIC_REFERENCE` | Static TS Data | Case studies management view. |
| `service-catalog` | Service Catalog | Content Management | `STATIC_REFERENCE` | Static TS Data | Overview of 35 service offerings. |
| `industry-solutions`| Industry Solutions | Content Management | `STATIC_REFERENCE` | Static TS Data | Overview of 12 industry verticals. |
| `job-postings` | Job Postings | Content Management | `STATIC_REFERENCE` | Static TS Data | Career postings visualizer. |
| `team-leads` | Leadership & Team | Content Management | `STATIC_REFERENCE` | Static TS Data | Team profiles visualizer. |
| `testimonials` | Testimonials & Quotes | Content Management | `STATIC_REFERENCE` | Static TS Data | Client quotes visualizer. |
| `analytics` | Performance & Analytics| Operations | `PROTOTYPE` | Mock Data | Web analytics graphs and CTR metrics. |
| `form-submissions` | Inquiries & Submissions| Operations | `PROTOTYPE` | Local State | Contact form lead inbox prototype. |
| `audit-logs` | System Audit Logs | System & Governance | `LIVE` | MySQL / PHP API | Audit trail for administrative mutations. |
| `asset-library` | Media & Assets | Content Management | `PROTOTYPE` | Mock Data | Image asset catalog. |
| `compliance-docs` | Compliance & Policies | Content Management | `STATIC_REFERENCE` | Static TS Data | Legal policies visualizer. |
| `glossary-terms` | Glossary Management | Content Management | `STATIC_REFERENCE` | Static TS Data | Domain term glossary visualizer. |
| `insights-articles` | Insights & Articles | Content Management | `STATIC_REFERENCE` | Static TS Data | Blog and thought leadership visualizer. |
| `system-settings` | System Settings | System & Governance | `PROTOTYPE` | Local State | Security toggles and cache controls. |

---

## 9. Page Lifecycle Integrity

* **Home Page (`/`)**: `APPROVED` (Reference implementation)
* **Why HexaLearn (`/why-hexalearn`)**: `CONTENT_QA` (Under review)
* **All Remaining 77 Pages**: `DEVELOPER_COMPLETE` (Awaiting systematic Phase 6+ Content QA)
* **Owner Roles Assigned**: Strictly assigned across `EDITORIAL_BOARD`, `ENTERPRISE_ARCHITECT`, `CREATIVE_DIRECTOR`, `COMPLIANCE_LEAD`, and `PRACTICE_LEADER`.

---

## 10. Architectural Diagram

```text
=============================================================================================
                              HEXALEARN PLATFORM ARCHITECTURE
=============================================================================================

                      +---------------------------------------------+
                      |         Application Routing (App.tsx)       |
                      | 79 Canonical Active Routes + 15 Aliases     |
                      +---------------------------------------------+
                                     |
         +---------------------------+----------------------------+
         |                           |                            |
         v                           v                            v
+------------------+       +-------------------+        +-------------------+
| QA Page Registry |       | Industry / Service|        | React Frontend    |
| (pageRegistry.ts)|       | Data Registries   |        | UI Components     |
| 79 QA Routes     |       | (industries.ts,   |        +-------------------+
| Lifecycle States |       | software.ts, etc.)|                  ^
+------------------+       +-------------------+                  |
         |                                                        |
         v                                                        |
+------------------+                                    +-------------------+
| Quality Control  |                                    | BusinessFacts-    |
| Runner & Suites  |                                    | Provider          |
+------------------+                                    | (useBusinessFact) |
                                                        +-------------------+
                                                                  ^
                                                                  | JSON Payload
                                                        +-------------------+
                                                        | public_facts.php  |
                                                        | ETag / HTTP Cache |
                                                        +-------------------+
                                                                  ^
                                                                  | SQL Queries
                                                        +-------------------+
                                                        | MySQL Database    |
                                                        | content_items     |
                                                        | content_versions  |
                                                        | audit_events      |
                                                        +-------------------+
                                                                  ^
                                                                  | Mutations
                                                        +-------------------+
                                                        | Admin Control Ctr |
                                                        | (BusinessFactsView|
                                                        +-------------------+
=============================================================================================
```

---

## 11. Validation Results

| Test Suite / Gate | Command | Result | Notes |
| :--- | :--- | :--- | :--- |
| **TypeScript Type Check** | `npx tsc --noEmit` | **PASS (0 errors)** | Full project compilation clean. |
| **Production Bundle Build** | `npm run build` | **PASS (0 errors)** | 1,730 modules built in 5.44s. |
| **Content Governance Tests** | `npx vitest run tests/contentGovernance.test.ts` | **PASS (13/13)** | Verified 79 routes, brand standards, and punctuation rules. |
| **Business Facts Tests** | `npx vitest run tests/businessFacts.test.ts` | **PASS (7/7)** | Verified fallback hooks and data formats. |
| **Backend MySQL/PHP API Gate** | `php backend/test_phase1.php` | **PASS (25/25)** | Verified schema, ETag 304, version snapshots, and audit trail. |
| **E2E Admin Mutation Flow** | `php backend/test_e2e_admin_flow.php` | **PASS (6/6)** | Verified mutation propagation from Admin $\to$ DB $\to$ Public API. |
| **Playwright Route Integrity** | `npx playwright test tests/specs/09_routes_links.spec.ts` | **PASS (15/15)** | Verified HTTP 200, header, footer, and zero broken links. |

---

## 12. Recommended Phase 6: Systematic Content QA Execution

With the source-of-truth architecture fully reconciled and verified:
1. **Begin Page-by-Page Content QA**: Starting with high-priority service pages (`/services/elearning`, `/services/software`, `/services/software/custom-software-development`, `/services/software/web-applications`) and Company pages.
2. **Execute Automated Quality Scans**: Utilize the Quality Control Center to scan each page for brand compliance (`HexaLearn`), accessibility (`WCAG, ADA, and 508 compliance`), HR terminology (`HR system`), and Oxford commas.
3. **Advance Lifecycle Statuses**: Elevate pages from `DEVELOPER_COMPLETE` to `CONTENT_QA` $\to$ `DESIGN_QA` $\to$ `APPROVED` upon sign-off.
