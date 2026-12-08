# HexaLearn Data Source of Truth & Governance Matrix

**Document:** `docs/DATA_SOURCE_OF_TRUTH_MATRIX.md`  
**Status:** Canonical Architectural Matrix  
**Governing Standard:** Digital Experience OS & Central Business Data Layer  
**Auditor / Architect:** HexaLearn Enterprise Systems Architecture / Arup  

---

## 1. Architectural Principle

> **"Developers maintain the application. Authorized business users maintain business data. The Digital Experience OS provides the governance layer between the two."**

This matrix defines the single source of truth for every type of data across the HexaLearn ecosystem. It establishes who can modify data, how mutations are governed, how the public React website consumes values without performance penalty, and where database persistence is strictly required.

---

## 2. Master Data Source of Truth Matrix

| Data Classification / Entity Type | Authoritative Source | Who Can Change It? | Approval Workflow? | Public Website Consumption | Database Persistence Required? | Backend API Required? | Caching Required? | Immutable Audit Trail? |
| :--- | :--- | :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| **Static Application Layout & Routing** | Source Code (`App.tsx`, `main.tsx`) | Arup (Core Foundation Lead) | Git PR / Code Review | Direct Bundle Compilation | ❌ No | ❌ No | Asset Cache / CDN | Git Log |
| **Design Tokens & Theme Tokens** | CSS / Source (`design-tokens.css`, `adminTheme.css`) | Arup | Code Review | Direct CSS Custom Properties | ❌ No | ❌ No | HTTP Cache | Git Log |
| **Interactive Canvas & Visualizers** | Code (`SoftwarePipelineVisualizer.tsx`, etc.) | Domain Developer (1-5) | Domain Git Branch Review | Component Logic | ❌ No | ❌ No | In-memory React state | Git Log |
| **Domain Service Narratives & Problems** | Domain Data (`src/services/<domain>/data/*`) | Domain Developer (1-5) | Domain Git Branch Review | Direct TypeScript Import | ❌ Initial (TS) / Future (CMS) | ❌ Initial | In-memory TS | Git Log |
| **Frequently Changing Business Facts** (`15+`, `120+`, `7,290+`, `14,306+`, etc.) | **Database** (`business_facts`, `business_fact_versions`) | Content Manager / Executive Admin | **Yes (Full 6-Step Governance Pipeline)** | **Cached Batched API (`GET /backend/api/public_facts.php`) + TS Fallback Seed** | **✅ YES** | **✅ YES** | **✅ YES (ETag / HTTP 3600s)** | **✅ YES (`audit_events`)** |
| **Compliance & ISO Certifications** (`ISO 9001`, `ISO 27001`) | **Database** (`business_facts`, category: `QUALITY_COMPLIANCE`) | QA & Release Manager / CISO | **Yes (Executive Signoff)** | Cached Batched API + TS Fallback | **✅ YES** | **✅ YES** | **✅ YES** | **✅ YES (`audit_events`)** |
| **Client Brand Roster & Logo Registry** | **Database** (`client_organizations`) + Filesystem Assets | Brand Manager / Content Manager | **Yes (Marketing Signoff)** | Batched Public API / TS Fallback | **✅ YES** | **✅ YES** | **✅ YES** | **✅ YES** |
| **Careers & Job Openings** | **Database** (`job_openings`) | HR / Content Manager | **Yes (Talent Lead Review)** | REST API (`/backend/api/careers.php`) | **✅ YES** | **✅ YES** | **✅ YES (5m TTL)** | **✅ YES** |
| **Insights & Perspective Articles** | **Database** (`insight_articles`) | Content Manager / Practice Leads | **Yes (Editorial Review)** | REST API (`/backend/api/insights.php`) | **✅ YES** | **✅ YES** | **✅ YES (15m TTL)** | **✅ YES** |
| **Inbound Leads & Inquiries** | **Database** (`enterprise_leads`, `lead_journey_events`) | Public Visitor Ingestion / Sales Lead | ❌ System Workflow | Private Admin Consumption Only | **✅ YES** | **✅ YES (`leads.php`)** | ❌ No (Realtime) | **✅ YES (`audit_events`)** |
| **Opportunities Pipeline** | **Database** (`enterprise_opportunities`) | Executive Admin / Sales Owner | ❌ Internal State Transitions | Private Admin Consumption Only | **✅ YES** | **✅ YES** | ❌ No (Realtime) | **✅ YES (`audit_events`)** |
| **Identity, Users & RBAC Roles** | **Database** (`admin_users`, `admin_roles`) | Super Admin | **Yes (Dual-Admin / CISO for Role Changes)** | Private Admin Authentication Only | **✅ YES** | **✅ YES** | ❌ No (Session Auth) | **✅ YES (`audit_events`)** |
| **Release Validation & Deployment Gates** | **Database** (`release_candidates`, `validation_gates`) | QA & Release Manager | **Yes (Gate Checks Passed)** | Admin Release Center | **✅ YES** | **✅ YES** | ❌ No (Realtime) | **✅ YES (`audit_events`)** |
| **SEO Metadata & OpenGraph Tags** | **Database** (`seo_metadata`) | SEO Manager / Content Manager | **Yes (SEO Audit Gate)** | REST API (`/backend/api/seo.php?route=...`) + TS Fallback | **✅ YES** | **✅ YES (`seo.php`)** | **✅ YES (3600s)** | **✅ YES (`audit_events`)** |
| **First-Party Telemetry & Attribution** | **Database** (`analytics_events`, `analytics_sessions`) | System Telemetry Ingestion Client | ❌ Automated System Ingestion | Aggregated Executive Reporting | **✅ YES** | **✅ YES (`telemetry.php`)** | **✅ Aggregated Cache** | ❌ System Append-Only |
| **Asset Library Metadata** | **Database** (`asset_registry`) | Content / Brand Manager | **Yes (Asset Verification)** | Public CDN / Image Folders | **✅ YES** | **✅ YES** | **✅ Static CDN** | **✅ YES** |
| **Database Credentials & Environment Secrets** | Server `.env` / Server Environment | DevOps / Systems Engineering | Infrastructure Governance | Never Reaches Browser | ❌ Server Config | ❌ Server Config | ❌ No | Server Auth Logs |

---

## 3. RBAC Governance & Permissions Matrix

Governance permissions mapped strictly to existing roles in `src/data/identityAccess.ts`:

```text
┌────────────────────────┬──────────────┬──────────────┬──────────────┬──────────────┬──────────────┬──────────────┐
│ Admin Role             │ View Data    │ Create Draft │ Submit Review│ Approve Draft│ Publish Live │ Manage Users │
├────────────────────────┼──────────────┼──────────────┼──────────────┼──────────────┼──────────────┼──────────────┤
│ SUPER_ADMIN            │      ✅      │      ✅      │      ✅      │      ✅      │      ✅      │      ✅      │
│ EXECUTIVE_ADMIN        │      ✅      │      ✅      │      ✅      │      ✅      │      ✅      │      ❌      │
│ CONTENT_MANAGER        │      ✅      │      ✅      │      ✅      │      ❌      │      ❌      │      ❌      │
│ BRAND_MANAGER          │      ✅      │   ✅ (Brand) │   ✅ (Brand) │      ❌      │      ❌      │      ❌      │
│ SEO_MANAGER            │      ✅      │   ✅ (SEO)   │   ✅ (SEO)   │      ❌      │      ❌      │      ❌      │
│ QA_RELEASE_MANAGER     │      ✅      │      ❌      │      ❌      │   ✅ (Gates) │ ✅ (Releases)│      ❌      │
│ DEVELOPER              │   ✅ (Read)  │      ❌      │      ❌      │      ❌      │      ❌      │      ❌      │
│ AUDITOR_VIEWER         │   ✅ (Read)  │      ❌      │      ❌      │      ❌      │      ❌      │      ❌      │
└────────────────────────┴──────────────┴──────────────┴──────────────┴──────────────┴──────────────┴──────────────┘
```

---

## 4. Controlled Lifecycle Pipeline for Business Data

Every mutation of a governed business metric or piece of admin content must follow this pipeline:

```text
[1. DRAFT] ───► [2. SUBMITTED] ───► [3. REVIEWED] ───► [4. APPROVED] ───► [5. RELEASE GATE] ───► [6. PUBLISHED]
     ▲                                                         │                  │                     │
     │                                                         ▼                  ▼                     ▼
     └──────────────────────── REJECT / REVISE ────────────────┴──────────────────┴──────────────► [AUDIT LOGGED]
```

1. **Draft Creation:** Content Manager edits an existing value (e.g., `120+` → `130+`) or registers a new certification. Record created in `business_fact_versions` with status `PENDING`.
2. **Impact Calculation:** System computes the blast-radius across all consuming routes (e.g., Homepage, Why HexaLearn, Case Studies).
3. **Approval Queue:** Appears in Admin `approvals` tab. Executive Admin reviews justification and source verification document.
4. **Approval Authorization:** Executive Admin signs off; status transitions to `APPROVED`.
5. **Release Validation:** QA & Release Manager confirms against active deployment checklist in `release_candidates`.
6. **Publication & Cache Flush:** Master value updated in `business_facts`; audit record written to `audit_events`; public API cache (`/backend/api/public_facts.php`) invalidated.
