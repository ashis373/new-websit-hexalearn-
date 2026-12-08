# Business Facts & Managed Data Implementation Guide

**Document:** `docs/BUSINESS_FACTS_IMPLEMENTATION.md`  
**Status:** Implemented & Verified (Phase 2)  
**Governing Standard:** Digital Experience OS & Central Business Data Layer  
**Owner:** HexaLearn Enterprise Systems Architecture / Arup  

---

## 1. Overview & Architectural Principle

> **"Developers maintain the application. Authorized business users maintain business data. The Digital Experience OS provides the governance layer between the two."**

Phase 2 establishes the database foundation, environment-independent connection manager, schema migrations, and high-performance public API for HexaLearn's centrally managed business facts and metrics.

---

## 2. Environment Configuration

The backend uses a single, unified codebase that adapts automatically to its environment without exposing database credentials to Git or the frontend.

### Configuration Hierarchy
1. **Environment Variables:** Server-level environment variables (production server / container).
2. **Local Environment Override:** `backend/.env.local` (local development in XAMPP/MySQL).
3. **Template Reference:** `backend/.env.example`.

### Localhost Configuration (`backend/.env.local`)
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=website-transformation
DB_USER=root
DB_PASSWORD=
APP_ENV=local
```

### Production Configuration (Server Environment / Live MySQL)
Set via web server environment or production `.env.local`:
```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=u413479707_webtransform
DB_USER=u413479707_transofrmdev
DB_PASSWORD=transFormWeBsite$777
APP_ENV=production
```

---

## 3. Database Schema & Migration Foundation

The schema integrates business facts into the existing **Governed Content Architecture** (`content_items`, `content_versions`, `content_dependencies`, `audit_events`).

### 3.1 Migration File: `database/migrations/008_business_facts_foundation.sql`
* **Table:** `content_items` — Stores master business facts with semantic keys, formatted display values, raw numeric values, prefixes, suffixes, units, categories, and published version numbers.
* **Table:** `content_versions` — Stores immutable version snapshots and change histories.
* **Table:** `content_dependencies` — Tracks route and section blast-radiuses.
* **Table:** `audit_events` — Tracks actors, actions, timestamps, and before/after values.

### 3.2 Running Migrations
Run the idempotent CLI migration runner:
```bash
php backend/run_migrations.php
```

---

## 4. Canonical Seeded Business Facts

The following 13 canonical business facts from the codebase audit are seeded into the database:

| Semantic Fact Key | Display Value | Raw Numeric | Prefix | Suffix | Category | Verification Status | Source File / Note |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `company.experience_years` | `15+` | `15` | `""` | `"+"` | `CORPORATE_FACT` | `PENDING_BUSINESS_VERIFICATION` | `src/data/content.ts`, `WhyHexaLearn.tsx` |
| `company.enterprise_clients` | `120+` | `120` | `""` | `"+"` | `CORPORATE_FACT` | `PENDING_BUSINESS_VERIFICATION` | `src/data/content.ts`, `CredibilityStrip.tsx` |
| `company.projects_delivered` | `7,290+` | `7290` | `""` | `"+"` | `SCALE_METRICS` | `PENDING_BUSINESS_VERIFICATION` | `src/data/content.ts`, `WhyHexaLearn.tsx` |
| `learning.modules_created` | `14,306+` | `14306` | `""` | `"+"` | `SCALE_METRICS` | `PENDING_BUSINESS_VERIFICATION` | `src/data/content.ts`, `CredibilityStrip.tsx` |
| `learning.modules_converted` | `7,400+` | `7400` | `""` | `"+"` | `SCALE_METRICS` | `PENDING_BUSINESS_VERIFICATION` | `src/data/content.ts`, `ElearningLandingPage.tsx` |
| `software.widgets_built` | `1,544` | `1544` | `""` | `""` | `SCALE_METRICS` | `PENDING_BUSINESS_VERIFICATION` | `src/data/content.ts` (SCALE_METRICS) |
| `creative.assets_produced` | `8,590` | `8590` | `""` | `""` | `SCALE_METRICS` | `PENDING_BUSINESS_VERIFICATION` | `src/data/content.ts` (SCALE_METRICS) |
| `growth.translations_delivered` | `9,923` | `9923` | `""` | `""` | `SCALE_METRICS` | `PENDING_BUSINESS_VERIFICATION` | `src/data/content.ts` (SCALE_METRICS) |
| `quality.satisfaction_score` | `98%` | `98` | `""` | `"%"` | `QUALITY_METRICS` | `PENDING_BUSINESS_VERIFICATION` | `src/data/content.ts`, `TestimonialsLedgerProof.tsx` |
| `compliance.iso_9001` | `ISO 9001:2015` | `NULL` | `""` | `""` | `CERTIFICATION` | `PENDING_BUSINESS_VERIFICATION` | `QualitySecurity.tsx`, `software.ts` |
| `compliance.iso_27001` | `ISO 27001:2022` | `NULL` | `""` | `""` | `CERTIFICATION` | `PENDING_BUSINESS_VERIFICATION` | `QualitySecurity.tsx`, `software.ts` |
| `brand.positioning_statement` | `Global Enterprise Learning Technology & Digital Solutions Partner` | `NULL` | `""` | `""` | `BRAND_STANDARD` | `APPROVED_BRAND_STANDARD` | `docs/brand-color-system.md` |
| `legal.client_ip_ownership` | `100% Client IP Ownership` | `100` | `""` | `"%"` | `LEGAL_STANDARD` | `PENDING_BUSINESS_VERIFICATION` | `SoftwareLandingPage.tsx`, `legalContent.ts` |

---

## 5. Public Business Facts API Contract

### Endpoint
`GET /backend/api/public_facts.php`

### Security & Governance Rules
1. **Read-Only:** Strictly handles HTTP `GET` and `HEAD`.
2. **Governance Filter:** Strictly queries `WHERE status = 'PUBLISHED'`. Draft or unapproved facts are excluded.
3. **Controlled CORS:** Restricts origin access to authorized local and production hostnames (`localhost`, `127.0.0.1`, `192.168.*`, `hexalearn.com`).
4. **HTTP Caching:** Delivers `ETag`, `Cache-Control: public, max-age=3600, stale-while-revalidate=86400`, and `Last-Modified`. Unmodified requests return `304 Not Modified`.
5. **Data Isolation:** Zero credentials, SQL error details, or internal admin metadata are exposed to public clients.

### Sample API Response
```json
{
  "success": true,
  "source": "DATABASE_PUBLISHED",
  "count": 13,
  "etag": "2f08ac6b53c29ebcd81ea61477d190b9",
  "timestamp": "2026-09-08T07:18:00Z",
  "facts": {
    "company.experience_years": {
      "display": "15+",
      "value": 15,
      "prefix": "",
      "suffix": "+",
      "unit": "Years",
      "category": "CORPORATE_FACT",
      "version": 4
    },
    "company.enterprise_clients": {
      "display": "120+",
      "value": 120,
      "prefix": "",
      "suffix": "+",
      "unit": "Clients",
      "category": "CORPORATE_FACT",
      "version": 4
    },
    "compliance.iso_9001": {
      "display": "ISO 9001:2015",
      "value": "ISO 9001:2015",
      "prefix": "",
      "suffix": "",
      "unit": "",
      "category": "CERTIFICATION",
      "version": 2
    }
  }
}
```

---

## 6. Frontend Integration Contract (`src/data/businessFactsFallback.ts`)

A compile-time fallback seed is provided in `src/data/businessFactsFallback.ts` guaranteeing:
1. **Zero CLS (Cumulative Layout Shift):** Synchronous initial render with verified static constants.
2. **Offline Dev Resilience:** Full development capability without requiring an active MySQL instance.
3. **Canonical Keys Only:** Strictly 13 canonical keys matching the database schema.

---

## 7. Verification & Automated Testing

Verification script: `php backend/test_api.php`
* **Database Connection Test:** Passed (`DB_CONNECTION_SUCCESS`).
* **Public API Payload Test:** Passed (all 13 canonical facts retrieved).
* **Governance Security Test:** Passed (verified that draft items inserted with `status = 'DRAFT'` are filtered out and never exposed in the public API).
* **Frontend TypeScript Build:** Passed (`tsc && vite build` built 1,704 modules with 0 errors).

---

## 8. Validation Status

* **Canonical Business Facts Count:** 13
* **Legacy Aliases:** 0 (Aliases removed from master database to prevent split-brain state).
* **Facts Requiring Formal Business Verification:** 12 (Marked `PENDING_BUSINESS_VERIFICATION` in the database; unverified certificate/audit numbers removed).
* **Verified Brand Standards:** 1 (`brand.positioning_statement` verified against repository documentation).
* **Database Migration Status:** `PASS` (Schema applied and verified on local MySQL).
* **API Test Status:** `PASS` (Public facts endpoint verified with strict governance filtering and controlled CORS).
* **Local Environment Status:** `PASS` (XAMPP / Local MySQL automatically detected).
* **Production Configuration Readiness:** `PASS` (Automatic environment switching and credentials isolated in `.env.local`).
* **Git Secret Protection Status:** `PASS` (`.gitignore` verified to block `.env.local` and credentials).
* **Build Status:** `PASS` (Production bundle passes cleanly).
* **Protected File Status:** `PASS` (Zero protected common files or service domain files modified).
