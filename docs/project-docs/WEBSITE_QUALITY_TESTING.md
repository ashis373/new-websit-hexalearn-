# HexaLearn Website Quality Testing & Control Dashboard Guide

This document explains the automated **Playwright Website Quality Gate** and the **HexaLearn Website Quality Control Dashboard**.

The objective of this framework is to answer:
> **“Does every page follow the HexaLearn website rules?”**
rather than attempting to replace human visual art direction or subjective design taste.

---

## 1. Architecture & Admin Dashboard Integration

**Website Quality Control is an integrated module of the HexaLearn Admin Dashboard.** It is not a separate application or detached layout.

### Access Paths:
- **Canonical Admin Tab:** `/admin?tab=quality-control`
- **Friendly Routes:** `/quality-control` and `/qa` (or `?qa=1`)
- **Admin Sidebar:** Located under the **Demand & Conversions** group in the Admin Control Center sidebar.

### Workflows:
- **Page-Specific Scan (Normal Development Workflow):** Search and select a single route (e.g., `/contact`, `/why-hexalearn`), select target quality categories, and run automated Playwright checks with immediate feedback.
- **Full Website Scan (Final Regression Workflow):** Runs all 62 public canonical routes. Only executed explicitly for release readiness checks. **Never started automatically on tab load or navigation.**

---

## 2. Quick Start

### Launch the Quality Control Dashboard
```bash
npm run qa:dashboard
# Automatically resolves to http://localhost:5173/admin?tab=quality-control
```

### Run Page Quality Checks (Single Page Mode)
```bash
# Scan a single page using Playwright directly (e.g. /why-hexalearn)
npx playwright test -g "/why-hexalearn"

# Or use the dashboard UI to select individual categories and review visual evidence
```

### Run Focused Sub-Suites Across All Routes
```bash
# Typography, font families, line heights, heading hierarchy
npm run test:typography

# Sentence case enforcement across headings, eyebrows, badges
npm run test:sentence-case

# Content discipline, Zero Em Dash (—) rule, placeholder/entity scan
npm run test:content

# Responsive layouts & horizontal overflow across 9 viewports (1440px -> 360px)
npm run test:responsive

# Button labels, accessible names, link destinations, focus rings
npm run test:buttons

# Design tokens & CSS variable binding verification
npm run test:design-tokens

# Automated WCAG 2.1 AA accessibility scans via Axe-core
npm run test:accessibility

# SEO metadata, title, description, canonical link, Open Graph, Twitter
npm run test:seo

# Internal links, route navigation, 200 HTTP status
npm run test:routes

# Unhandled JS exceptions & console error monitoring
npm run test:runtime
```

### Run the Complete 62-Page Website Quality Gate
```bash
npm run qa:full
# or
npm run test:website-quality
```

---

## 2. Website Quality Control Dashboard

The local interactive dashboard provides engineering and QA teams with immediate feedback on page compliance.

### Features
1. **Interactive Route Picker:** Instant search across all 62 canonical public routes defined in `pageRegistry.ts`.
2. **Category Selection Matrix:** Toggle any combination of 10 checks (Content, Typography, Sentence Case, Responsive, Buttons, A11y, SEO, Links, Design Tokens, Runtime).
3. **Real-Time Progress Tracking:** Live feedback while Playwright executes against the local dev server.
4. **Issue Inspection Modal:** View exact DOM elements, observed text/values, and expected rule criteria.
5. **QA Readiness Gate:** Automatic verdict (`READY FOR QA` vs `NOT READY`) based on critical and high-severity violations.
6. **Persistent Scan History:** Automatically stores historical records in `tests/config/scanHistory.json`.
7. **Diff & Comparison:** Compare two historical runs of the same page or different releases to see score deltas and resolved issues.

---

## 3. Central Source of Truth

All quality parameters are defined in a single location:
`tests/config/websiteQualityRules.ts`

- **Approved Fonts:** `Plus Jakarta Sans`, `Inter`, `Caveat`, `Playfair Display`.
- **Approved Brand Colors:** HexaLearn Green `#3E8F2A` / `#49A429`, Navy `#000c22` / `#001738`, Gold `#ffcd26`, Cyan `#00d2d4`.
- **Forbidden Characters:** Hard ban on the em dash (`—`, `\u2014`).
- **Sentence Case Whitelist:** Preserves legitimate acronyms, standards, and brand names (e.g., `HexaLearn`, `ISO 9001:2015`, `SCORM 1.2`, `HTML5`, `React`, `AWS`, `AI`, `LXD`, `VPAT 2.4`).

---

## 4. Adding New Routes

To register a new canonical route for automated quality gating, add an entry to:
`tests/config/pageRegistry.ts`

```typescript
{
  path: '/services/elearning/new-service',
  name: 'New Service Page',
  category: 'SERVICE',
  isIndexable: true
}
```

All 10 quality gates and the Quality Control Dashboard will automatically incorporate the new route into their audit loop.

---

## 5. Scoring Formula & QA Readiness Calculation

### Deterministic Quality Scoring:
$$\text{Category Score} = \left(\frac{\text{Passed Checks in Category}}{\text{Total Checks in Category}}\right) \times 100$$

$$\text{Overall Score} = \left(\frac{\text{Total Passed Checks across all Suites}}{\text{Total Executed Checks}}\right) \times 100$$

- **No Artificial Rounding or Invented Weighting:** A scan where 1 check executes and fails yields `0%`. A scan where 10 checks execute with 8 passes yields `80%`.
- **Zero Masking:** Stale results or previous passes never mask newly detected violations.

### QA Readiness Evaluation:
- **`NOT READY FOR QA`:** Triggered if **any Critical (P0)** or **High (P1)** severity violation is detected (such as `CONTENT-DASH-001`, `TYPO-H1-001`, `RESP-OVERFLOW-001`), or if overall score is $< 90\%$.
- **`READY FOR QA`:** Only awarded when zero blocking violations remain across all executed test suites.

---

## 6. Understanding Rule Identifiers & Failure Reports

Failures are formatted with actionable debugging information:

| Rule ID | Category | Severity | Description |
| :--- | :--- | :--- | :--- |
| `CONTENT-DASH-001` | Content | High (P1) | Visible text contains forbidden em dash character (`—`). |
| `CONTENT-PLACEHOLDER-001` | Content | High (P1) | Lorem Ipsum text detected. |
| `CONTENT-FRAGMENT-001` | Content | Critical (P0) | Raw JS serialization artifact (`undefined`, `null`, `[object Object]`). |
| `CASE-TITLE-001` | Sentence Case | Medium (P2) | Obvious Title Case pattern detected where sentence case is required. |
| `TYPO-FONT-001` | Typography | High (P1) | Rendered element computed font-family does not match approved tokens. |
| `TYPO-H1-001` | Typography | High (P1) | Missing H1 on page. |
| `TYPO-H1-002` | Typography | Medium (P2) | Duplicate H1 headings detected on page. |
| `RESP-OVERFLOW-001` | Responsive | High (P1) | Content extends beyond viewport causing horizontal scrollbar. |
| `BUTTON-A11Y-001` | Buttons | High (P1) | Button or CTA missing accessible name / text. |
| `SEO-CANONICAL-001` | SEO | High (P1) | Missing canonical link in head. |
| `RUNTIME-EXCEPTION-001` | Runtime | Critical (P0) | Unhandled JavaScript error during page rendering. |

---

## 7. Baseline Mechanism

When running in development or baseline tracking mode, existing known issues can be tracked without masking new regressions.

- **Baseline file:** `tests/config/baseline.json`
- **Update baseline:** Run with `UPDATE_BASELINE=1`
- **CI / Strict mode:** Run with `STRICT_MODE=1` to fail on any violation.
