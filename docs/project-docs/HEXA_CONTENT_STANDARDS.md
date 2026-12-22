# HexaLearn Global Content Governance & Copy Standards
**Document ID:** `HEXA-GOV-CONTENT-2026-V1`  
**Status:** Authoritative Global Standard  
**Baseline Anchor:** Finalized Enterprise Home Page (`src/data/homepageContent.ts`, `/`)  
**Scope:** All 90+ Canonical Pages, Admin CMS, Playwright Quality Gate, & CI/CD Pipelines  

---

## 1. Executive Content Architecture & Purpose

HexaLearn operates as a high-precision enterprise learning technology partner combining eLearning, software engineering, multimedia design, digital marketing & growth, and quality assurance.

To ensure pristine brand authority, enterprise credibility, and effortless scale across 90+ pages, all content creation, developer implementations, and QA validations must strictly follow this single source of truth.

```
+---------------------------------------------------------------------------------------------------+
|                                  HEXALEARN CONTENT GOVERNANCE STACK                               |
+---------------------------------------------------------------------------------------------------+
|  1. CENTRAL STANDARD           | HEXA_CONTENT_STANDARDS.md (This authoritative document)          |
|  2. MACHINE DICTIONARY         | tests/config/contentTerminology.ts (Taxonomy, whitelists, rules) |
|  3. AUTOMATED QUALITY GATE     | tests/specs/03_content_rules.spec.ts & 02_sentence_case.spec.ts   |
|  4. ADMIN QA CONTROL CENTER    | WebsiteQualityDashboardView.tsx (/admin?tab=quality-control)     |
|  5. DEVELOPER COMPLIANCE HOOK  | Antigravity Pre-Flight Check: npm run test:content               |
+---------------------------------------------------------------------------------------------------+
```

---

## 2. Core Rule 1: Capitalization & Title Casing (Home Page Standard)

### Approved Standard:
* **Headings, Section Titles, Card Titles, Tab Labels, and Eyebrows** MUST use **Sentence case** with exact preserve-capitalization for approved brand names, registered acronyms, and official multi-word industry domains.
* **Badges & Eyebrows**: Sentence case or Title Case only for approved phrases (e.g., `Unified delivery ecosystem`, `Selected industry experience`, `15+ Years of Experience`).
* **CTAs / Action Buttons**: Sentence case (e.g., `Start a conversation`, `Explore our expertise`, `Schedule a consultation`).

### What is PROHIBITED:
* Random capitalization across words in a sentence (e.g., `Enterprise Learning Technology And Solutions` ❌ -> `Enterprise learning technology and solutions` ✅).
* Lowercasing approved acronyms (e.g., `scorm` ❌ -> `SCORM` ✅).
* Lowercasing or improper CamelCase of brand names (e.g., `Hexalearn` ❌, `hexalearn` ❌ -> `HexaLearn` ✅).

---

## 3. Core Rule 2: Controlled Terminology Taxonomy

Terminology is globally standardized. Concepts must not be casually substituted with synonyms across pages.

```
+----------------------------------------------------------------------------------------------------+
|                                    HEXALEARN TERMINOLOGY TAXONOMY                                   |
+--------------------------+------------------------------------+------------------------------------+
| CATEGORY                 | APPROVED / REQUIRED FORM           | PROHIBITED / DISALLOWED FORM       |
+--------------------------+------------------------------------+------------------------------------+
| Brand Name               | HexaLearn                          | Hexalearn, HEXAlearn, Hexa learn   |
| Learning Industry        | eLearning                          | Elearning, E-learning, e-Learning  |
| Security & ISMS Standard | ISO/IEC 27001:2022                 | ISO 27001 (unqualified), ISO 27002|
| Quality Management       | ISO 9001:2015                      | ISO 9001 (unqualified)            |
| Accessibility Standard   | WCAG 2.1 AA (or WCAG 2.2 AA)       | Section 508 only (unqualified)    |
| Learning Standards       | SCORM & xAPI                       | TinCan, AICC-only                  |
| Experience Architecture  | Learning Experience Design (LXD)   | Instructional graphic work         |
| Software Discipline      | Software engineering               | Tech dev, programming chores       |
| Assurance & Validation   | Quality assurance/testing          | Bug finding, generic sanity checks |
| Client Relationship      | Enterprise client / Partner        | Customer, buyer, account, vendor   |
| Experience Metric        | 15+ Years of Experience            | >10 years, two decades (invented)  |
| Client Reach Metric      | 120+ Enterprise Clients            | 1000s of clients, endless clients  |
+--------------------------+------------------------------------+------------------------------------+
```

### Controlled Terminology Categories:

#### A. REQUIRED / APPROVED TERMS
* **`HexaLearn`**: Always capital H and capital L.
* **`eLearning`**: Small 'e', capital 'L'.
* **`SCORM 1.2 / SCORM 2004 / xAPI`**: Official learning interoperability specifications.
* **`ISO/IEC 27001:2022`** & **`ISO 9001:2015`**: Official security and quality certifications.
* **`WCAG 2.1 AA`**: Digital accessibility benchmark.
* **`Microlearning`**: Single word, capital M in sentence start.
* **`Full IP ownership`**: Explicit enterprise client rights guarantee.

#### B. PREFERRED TERMS (Consistency Baseline)
* **`Software engineering`** (Preferred over *"Software coding"* or *"IT development"*).
* **`Digital learning experiences`** (Preferred over *"E-learning courses"*).
* **`Multi-device courseware`** (Preferred over *"Responsive screens"*).
* **`Enterprise SaaS`** (Preferred over *"Cloud software application"*).
* **`Automated QA & CI/CD Testing`** (Preferred over *"Auto testing"*).

#### C. CONTEXT-DEPENDENT TERMS
* **`Testing` vs. `Quality Assurance` vs. `Quality Engineering`**:
  * Use **`Quality assurance/testing`** when discussing broad service capability.
  * Use **`Automated QA & CI/CD Testing`** when describing engineering pipeline validation.
  * Use **`Courseware QA`** or **`Cross-LMS Course QA`** specifically for digital learning verification.
  * *Do not casually mix these terms within the same section.*

#### D. PROHIBITED TERMS & PHRASES
* **`Hexalearn`** / **`hexalearn`** (violates global brand rule).
* **`E-learning`** / **`Elearning`** / **`e-Learning`** (violates learning standard).
* **`Best in the world`** / **`Unrivaled #1 market leader`** (unverifiable exaggeration).
* **`Cheap outsourcing`** / **`Offshore body shop`** (contradicts enterprise consultative posture).
* **`Lorem Ipsum`** / **`TODO`** / **`TBD`** / **`Sample text`** (unrendered developer artifacts).

---

## 4. Core Rule 3: Punctuation & Typography Standards

### 1. Hard Ban on Em Dash (`—` \u2014)
* **Rule:** The em dash character (`—`) is **strictly forbidden** in all public website copy, headings, metadata, and JSON data sources.
* **Approved Replacement:** Use clear sentence structure, semicolons, parentheses, or spaced en dashes (` – `) where grammatical separation is required.

### 2. Serial Comma (Oxford Comma) Standard
* **Rule:** When a series contains **three or more items**, an Oxford comma **MUST** precede the coordinating conjunction (*and* / *or*).
* **Example:** `eLearning, software engineering, multimedia, digital growth, and quality assurance` ✅
* **Example (Prohibited):** `eLearning, software engineering, multimedia, digital growth and quality assurance` ❌

### 3. Typography Tokens & Hierarchy
* **H1**: Exactly **1** per page. Must use `--font-heading` (`Plus Jakarta Sans`), font weight `700`.
* **H2 / H3 / H4**: Hierarchy must descend logically without skipping levels.
* **Heading Font**: `Plus Jakarta Sans`, `Inter`, `sans-serif`.
* **Body Font**: `Inter`, `sans-serif` (`--font-sans`).
* **Handwritten Accent**: `Caveat` (`--font-handwritten`).
* **Editorial Accent**: `Playfair Display` (`--font-editorial`).

---

## 5. Core Rule 4: Color System Governance

All components, pages, and interactive sections MUST strictly use the centralized CSS tokens defined in `src/styles/design-tokens.css`:

```
+---------------------------------------------------------------------------------------------------+
| TOKEN NAME                 | HEX VALUE    | SEMANTIC ROLE                                         |
+----------------------------+--------------+-------------------------------------------------------+
| --brand-primary            | #3E8F2A      | Calibrated Digital Green (Primary Action)             |
| --brand-accent             | #49A429      | Vibrant Brand Green (Highlights & Eyebrows)           |
| --brand-accent-vibrant     | #67C84A      | Vivid Green Accent                                    |
| --brand-secondary          | #123D20      | Deep Forest Green (Supportive Tint)                   |
| --brand-navy-950 / 900     | #000c22 / 38 | Core Dark Navy Surfaces & Backgrounds                 |
| --brand-navy-800 / 700     | #00224f / 81 | Container Cards & Structural Framing                  |
| --brand-gold-500 / 400     | #e5b315 / 26 | Warm Amber / Enterprise Trust Accents                 |
| --bg-primary / secondary   | #ffffff / fc | Light Theme Primary & Neutral Surfaces                |
| --text-primary             | #001738      | High-Contrast Navy Typography                         |
| --text-secondary           | #334155      | Secondary Body Slate Typography                       |
+----------------------------+--------------+-------------------------------------------------------+
```

* **Prohibited:** Introducing uncalibrated neon cyan, arbitrary purple, random unapproved hex codes, or overriding global tokens with inline ad-hoc styles.

---

## 6. Core Rule 5: Enterprise Tone & Claim Governance

### 1. Tone of Voice
* **Business-Outcome Focused**: Focus on speed-to-competence, compliance safety, scalable architecture, and operational efficiency.
* **Technically Credible & Precise**: Explain real engineering standards (e.g., `SCORM 2004 4th Edition`, `xAPI Statement forwarding`, `OAuth 2.0 / SAML 2.0 SSO`).
* **No Fluff / No AI Tropes**: Avoid generic marketing buzzwords like *"delve into," "unlocking synergy," "paradigm shift," "supercharge."*

### 2. Claim Verification Standards
Every statistic or trust claim displayed on the website must map directly to the governed business registry (`src/data/contentRegistry.ts`):
* **Years of Continuous Operation**: `15+` (Key: `YEARS_EXPERIENCE`)
* **Enterprise Client Engagements**: `120+` (Key: `ENTERPRISE_CLIENTS`)
* **Interactive Demos & Courseware Modules**: `30+` (Key: `INTERACTIVE_DEMOS`)
* **Security Standards**: `ISO/IEC 27001:2022`, `ISO 9001:2015`
* **Accessibility Guarantee**: `WCAG 2.1 AA`, `Section 508`, `VPAT 2.4`

*Do NOT invent client names, unverified case study metrics, non-existent geographic offices, or speculative awards.*

---

## 7. Quality Gate Enforcement & Verification Architecture

Compliance is enforced through automated Playwright quality specs and Admin UI controls:

```
+----------------------------------------------------------------------------------------------------+
| CHECK LEVEL               | AUTOMATED ENFORCEMENT ENGINE             | ACTION ON VIOLATION         |
+---------------------------+------------------------------------------+-----------------------------+
| 1. Em Dash Hard Ban       | tests/specs/03_content_rules.spec.ts     | FAILS test (P1 Blocker)     |
| 2. Oxford Comma (3+ list) | tests/specs/03_content_rules.spec.ts     | FAILS test (P2 Warning/Gate)|
| 3. Sentence Casing        | tests/specs/02_sentence_case.spec.ts     | FAILS test (P2 Warning/Gate)|
| 4. Brand Name HexaLearn   | tests/specs/03_content_rules.spec.ts     | FAILS test (P1 Blocker)     |
| 5. Prohibited Terms       | tests/specs/03_content_rules.spec.ts     | FAILS test (P1 Blocker)     |
| 6. H1 Count & Typography  | tests/specs/01_typography.spec.ts        | FAILS test (P1 Blocker)     |
| 7. Design Tokens & Colors | tests/specs/06_design_tokens.spec.ts     | FAILS test (P1 Blocker)     |
| 8. Global Cross-Page QA   | Admin WebsiteQualityDashboardView.tsx    | Marks Page NOT_READY        |
+---------------------------+------------------------------------------+-----------------------------+
```

---

## 8. Developer Step-by-Step Pre-Flight Protocol

Before marking ANY of the 90+ pages as complete or ready for QA:

1. **Develop / Update Page Content & Layout**:
   * Align all text with `HEXA_CONTENT_STANDARDS.md`.
2. **Execute Local Quality Spec**:
   ```powershell
   npm run test:content
   npm run test:sentence-case
   npm run test:typography
   ```
3. **Inspect Output & Address Deterministic Failures**:
   * Fix any flagged Title Case words, missing Oxford commas, or prohibited terms.
4. **Run Page-Specific Playwright Verification**:
   ```powershell
   npx playwright test tests/specs/03_content_rules.spec.ts -g "/your-page-route"
   ```
5. **Verify in Admin Quality Dashboard**:
   * Navigate to `http://localhost:5173/admin?tab=quality-control`.
   * Run scan on the target route. Confirm `QA Readiness: READY` and `100% PASS`.
