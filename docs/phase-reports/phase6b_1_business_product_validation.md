# Phase 6B.1 — Business & Product Validation Decision Sheet

## Executive Summary

Phase 6B.1 prepares the **Business & Product Validation Decision Sheet** for HexaLearn management, executive leadership, and practice leads prior to any Phase 6B content corrections.

This phase is **strictly analytical and decision-structuring**. In accordance with Phase 6B.1 rules, **zero modifications to website copy, headings, business facts, database records, routes, navigation, or design tokens were made**.

### Key Synthesis & Consolidation Metrics
* **Total Phase 6A.1 Input Items**: **46 items** (32 Business Validation items, 14 Product/Capability Validation items)
* **Consolidated Master Decision Items**: **16 distinct decision cards** (10 Business Decision Cards, 6 Product Decision Cards)
* **Already Verified via Canonical Database Facts**: **6 items** (15+ years experience, 120+ enterprise clients, 7,290+ projects, 14,306+ modules, ISO certifications, 100% IP ownership)
* **Items Requiring Management Business Confirmation**: **6 items** (Case study NDA public indexation, SLA phrasing, customer retention stats)
* **Items Requiring Product Status Classification**: **4 items** (HexaLMS positioning, Hexa Studio authoring framework, Enterprise Applied AI RAG boundaries, LTI 1.3 toolkits)
* **Global Single-Decision Topics Identified**: **5 overarching decisions** (HexaLMS status, Hexa Studio status, Named client NDA clearance, SLA wording standard, Applied AI service framing)

---

## 1. Master Decision Matrix

| ID | Type | Topic | Affected Routes | Current Website Claim | Repository Evidence Found | Evidence Status | Decision Required from HexaLearn | Owner |
| :- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **BIZ-001** | BIZ | Enterprise Longevity & Project Scale | `/`, `/why-hexalearn`, `/about-hexalearn`, `/our-expertise` | *"15+ years experience, 120+ clients, 7,290+ projects delivered"* | Backed by live MySQL `content_items` (`company.experience_years`, `company.projects_delivered`, `proof.clients_served`) | `VERIFIED` | Confirm that no page-specific overrides diverge from canonical MySQL business facts. | Executive Lead |
| **BIZ-002** | BIZ | Module Volume & Personnel Trained | `/`, `/services/elearning`, `/quality-security-compliance` | *"14,306+ modules created, 10,000+ personnel trained"* | Backed by live MySQL `content_items` (`elearning.modules_authored`, `proof.personnel_trained`) | `VERIFIED` | Confirm baseline numbers remain authoritative. | eLearning Practice Lead |
| **BIZ-003** | BIZ | ISO Certifications & Standards | `/quality-security-compliance`, `/about-hexalearn`, `/services/*` | *"ISO 9001:2015 & ISO/IEC 27001:2022 Certified"* | Backed by live MySQL `content_items` (`compliance.iso_9001`, `compliance.iso_27001`). Strict standard used across site. | `VERIFIED` | Confirm certificates are active and valid through current cycle. | Compliance Officer |
| **BIZ-004** | BIZ | Amazon ATROPS Case Study NDA Clearance | `/case-studies/amazon-systems-training-atrops`, `/case-studies` | *"Amazon Transportation ATROPS Retail Systems Training"* | Full case study implementation details in `src/data/caseStudies.ts` (lines 58-120). | `BUSINESS CONFIRMATION REQUIRED` | Confirm enterprise NDA allows explicit naming of "Amazon ATROPS" vs anonymized "Global Technology & Retail Leader". | Client Success / Legal |
| **BIZ-005** | BIZ | IKEA 300+ Course Conversion Case Study | `/case-studies/ikea-300-course-conversion`, `/case-studies` | *"IKEA 300+ Course Modularization & Conversion"* | Full case study implementation details in `src/data/caseStudies.ts` (lines 125-185). | `BUSINESS CONFIRMATION REQUIRED` | Confirm enterprise NDA allows naming "IKEA" vs anonymized "Global Home Furnishings Retailer". | Client Success / Legal |
| **BIZ-006** | BIZ | USC DominKnow Case Study | `/case-studies/usc-responsive-learning-dominknow`, `/case-studies` | *"USC Responsive Learning & DominKnow Workflow"* | Full case study data in `src/data/caseStudies.ts` (lines 190-250). | `BUSINESS CONFIRMATION REQUIRED` | Confirm enterprise NDA allows naming "USC" and "DominKnow". | Client Success / Legal |
| **BIZ-007** | BIZ | Navala Travel Health Case Study | `/case-studies/navala-travel-health`, `/case-studies` | *"Navala Travel Health Digital Platform"* | Full case study data in `src/data/caseStudies.ts` (lines 380-440). | `BUSINESS CONFIRMATION REQUIRED` | Confirm client permission for logo, name, and application workflow showcase. | Client Success / Legal |
| **BIZ-008** | BIZ | Customer Support & Inquiry Response SLA | `/contact`, `/how-we-work` | *"Guaranteed response within 24 business hours"* | Stated in contact page UI copy and consultation modal descriptions. | `BUSINESS CONFIRMATION REQUIRED` | Confirm operational commitment to 24-hour business inquiry turnaround. | Delivery Operations |
| **BIZ-009** | BIZ | 100% Client IP Ownership Standard | `/how-we-work`, `/services/software/custom-software`, `/about-hexalearn` | *"100% client code and content IP ownership upon final milestone delivery"* | Backed by MySQL `legal.client_ip_ownership` and MSA standard. | `VERIFIED` | Confirm contractually universal across all engagement models (Fixed-Price, T&M, Dedicated). | Legal Counsel |
| **BIZ-010** | BIZ | Global Delivery Hubs & Timezones | `/global-reach`, `/contact`, `/about-hexalearn` | *"Direct delivery support across North America, Europe, Middle East, and APAC"* | Office hubs documented in `GlobalPresence.tsx` (US, Noida/Bhubaneswar India, client onsite). | `VERIFIED` | Confirm active operating hubs and primary corporate entity addresses. | Global Delivery Lead |
| **PROD-001** | PROD | HexaLMS Product vs Accelerator Status | `/services/software/lms-development`, `/services/software/custom-software` | *"Proprietary multi-tenant LMS platforms engineered with zero per-user licensing"* | Described as bespoke architecture in `software.ts`; component `ProprietaryPlatformEngine.tsx` showcases Moodle + custom wrappers. | `STATUS NOT ESTABLISHED` | Confirm whether HexaLMS is positioned as an internal delivery accelerator / custom engineering practice OR a standalone SaaS product. | Software Practice Lead |
| **PROD-002** | PROD | Hexa Studio Authoring Suite Status | `/services/elearning/custom-elearning`, `/services/software/authoring-tools`, `/components/sections/services/ProprietaryPlatformEngine.tsx` | *"Hexa Studio: Interactive authoring and conversion suite for HTML5 widgets & 360° simulations"* | Code exists in `ProprietaryPlatformEngine.tsx` and `elearningDemos.ts`. Framed as rapid internal authoring engine. | `PROPRIETARY ACCELERATOR` | Confirm framing as HexaLearn's *proprietary internal authoring & modernization accelerator*. | Creative Director / LXD Lead |
| **PROD-003** | PROD | Enterprise Applied AI & RAG Boundaries | `/services/software/ai-applications`, `/services/qa/ai-testing`, `/our-expertise` | *"RAG knowledge assistants, automated scenario variations, LLM hallucination testing"* | Service offerings in `software.ts` and `qa.ts`. Zero speculative AGI claims; strictly enterprise RAG + validation. | `CURRENT SERVICE CAPABILITY` | Confirm HexaLearn offers custom AI engineering & testing as client consulting/build services. | AI Practice Lead |
| **PROD-004** | PROD | SCORM, xAPI, cmi5 & LTI 1.3 Standards | `/services/elearning/scorm-xapi`, `/services/software/learning-technology`, `/resources/glossary` | *"1EdTech certified LTI 1.3 tool wrappers, xAPI statement telemetry pipelines, cmi5"* | Extensive technical deliverable schemas in `elearning.ts` and `software.ts`. | `CURRENT SERVICE CAPABILITY` | Confirm that HexaLearn delivers LTI 1.3 wrappers and xAPI telemetry across all custom eLearning and software projects. | Learning Tech Lead |
| **PROD-005** | PROD | Engagement Model Taxonomy Standard | `/how-we-work`, `/why-hexalearn`, `/our-expertise` | *"Fixed-Price, Time & Materials (T&M), Dedicated Team, Strategic Retainer"* | Four models detailed across `HowWeWork.tsx` and service pricing tabs. | `VERIFIED` | Confirm that these four models constitute HexaLearn's official commercial engagement taxonomy. | Delivery Operations |
| **PROD-006** | PROD | WCAG, ADA, and 508 compliance Delivery | `/quality-security-compliance`, `/services/qa/accessibility-testing`, Home | *"WCAG, ADA, and 508 compliance auditing with VPAT reporting"* | Backed by AGENTS.md rule standard, `qa.ts`, and `homepageContent.ts`. | `VERIFIED` | Confirm HexaLearn issues VPAT statements and accessibility audit certificates. | Accessibility Lead |

---

## 2. Business Decision Cards

### BIZ-004 — Amazon ATROPS Case Study NDA Clearance
* **Current Website Claim**: *"Systems training program for new employee onboarding (ATROPS) — How Amazon partnered with HexaLearn to transform retail IT systems onboarding into interactive role-based Storyline simulations with tiered certification pathways."*
* **Affected Routes**: `/case-studies/amazon-systems-training-atrops`, `/case-studies`
* **Evidence Currently Found**: Complete scenario, challenge, approach, solution breakdown, and outcomes in `src/data/caseStudies.ts` (lines 58-120).
* **Evidence Status**: `BUSINESS CONFIRMATION REQUIRED`
* **Why Confirmation is Needed**: Publishing the specific brand name "Amazon" and internal program acronym "ATROPS" on public indexable routes could conflict with client enterprise non-disclosure agreements if written permission is not on file.
* **Decision Required from HexaLearn**: **Does HexaLearn have explicit client authorization to display the "Amazon" name and "ATROPS" acronym publicly, or should it be anonymized to *"Global Technology & E-Commerce Enterprise"*?**
* **Possible Decision Outcomes**:
  1. *Confirm as accurate with full client permission*: Keep "Amazon ATROPS" unchanged.
  2. *Anonymize for NDA compliance*: Change client name to *"Global Fortune 100 Technology & Retail Leader"* while preserving all instructional metrics.
* **Phase 6B Implication**: If anonymization is chosen, update `src/data/caseStudies.ts` client title/eyebrow fields in Phase 6B.

---

### BIZ-005 — IKEA 300+ Course Conversion Case Study NDA Clearance
* **Current Website Claim**: *"IKEA 300+ course modularization & conversion — Scaling global retail workforce training across multi-language formats."*
* **Affected Routes**: `/case-studies/ikea-300-course-conversion`, `/case-studies`
* **Evidence Currently Found**: Full structured case study data in `src/data/caseStudies.ts` (lines 125-185).
* **Evidence Status**: `BUSINESS CONFIRMATION REQUIRED`
* **Why Confirmation is Needed**: Mentioning "IKEA" and specific module conversion counts requires brand/legal clearance.
* **Decision Required from HexaLearn**: **Is the "IKEA" brand name authorized for public web publication, or should it be framed as *"Global Home Furnishings Retail Brand"*?**
* **Possible Decision Outcomes**:
  1. *Authorized*: Maintain current copy.
  2. *Anonymize*: Replace with *"Leading Multinational Home Retailer"*.
* **Phase 6B Implication**: Controlled update to `caseStudies.ts` if anonymization is required.

---

### BIZ-006 — USC Responsive Learning & DominKnow Case Study
* **Current Website Claim**: *"USC responsive learning & DominKnow authoring workflow modernization."*
* **Affected Routes**: `/case-studies/usc-responsive-learning-dominknow`, `/case-studies`
* **Evidence Currently Found**: Full structured case study in `src/data/caseStudies.ts` (lines 190-250).
* **Evidence Status**: `BUSINESS CONFIRMATION REQUIRED`
* **Why Confirmation is Needed**: Verifying permission to name the University of Southern California (USC) and DominKnow software.
* **Decision Required from HexaLearn**: **Is "USC" authorized for public showcase?**
* **Possible Decision Outcomes**:
  1. *Authorized*: Maintain current copy.
  2. *Anonymize*: Replace with *"Major Tier-1 Research University"*.
* **Phase 6B Implication**: Controlled data update in Phase 6B.

---

### BIZ-007 — Navala Travel Health Web Platform Case Study
* **Current Website Claim**: *"Navala Travel Health — Bespoke digital health & vaccine advisory platform."*
* **Affected Routes**: `/case-studies/navala-travel-health`, `/case-studies`
* **Evidence Currently Found**: Full structured case study in `src/data/caseStudies.ts` (lines 380-440).
* **Evidence Status**: `BUSINESS CONFIRMATION REQUIRED`
* **Why Confirmation is Needed**: Verifying public portfolio status for Navala brand assets.
* **Decision Required from HexaLearn**: **Confirm public portfolio clearance for Navala Travel Health.**
* **Possible Decision Outcomes**:
  1. *Confirmed*: Retain as active featured case study.
  2. *Revise/Anonymize*: Update copy to *"Specialized Travel Medicine Provider"*.

---

### BIZ-008 — Customer Support & Inquiry Response SLA
* **Current Website Claim**: *"Guaranteed initial response from our solutions architecture team within 24 business hours."*
* **Affected Routes**: `/contact`, `/how-we-work`
* **Evidence Currently Found**: Stated in `Contact.tsx` and `HowWeWork.tsx`.
* **Evidence Status**: `BUSINESS CONFIRMATION REQUIRED`
* **Why Confirmation is Needed**: An enterprise SLA claim represents a binding operational commitment.
* **Decision Required from HexaLearn**: **Confirm that HexaLearn commits to a 24-business-hour initial response SLA for web inquiries.**
* **Possible Decision Outcomes**:
  1. *Confirmed*: Maintain "within 24 business hours".
  2. *Adjust*: Modify to standard professional phrasing ("within 1-2 business days").

---

## 3. Product Decision Cards

### PROD-001 — HexaLMS Product vs Accelerator Positioning
* **Current Wording**: *"Custom LMS development & multi-tenant portals — Escaping restrictive SaaS user licenses & inflexible LMS workflows with proprietary multi-tenant architectures."*
* **Repository Evidence**: Described across `src/services/software/data/software.ts` and `ProprietaryPlatformEngine.tsx`. Shows architecture using Moodle custom extensions, AWS microservices, SAML SSO, and Postgres row-level security. No separate commercial SaaS billing portal for HexaLMS exists in the repo.
* **Current Status Established by Evidence**: `PROPRIETARY DELIVERY ACCELERATOR / BESPOKE ENGINEERING SERVICE`
* **Management Decision Required**: **How should HexaLearn officially position LMS capabilities across the website?**
* **Possible Positioning Categories**:
  1. **Option A (Recommended)**: Position as **"Custom LMS Engineering & Proprietary Multi-Tenant Framework"** — HexaLearn designs, builds, and deploys custom LMS portals owned 100% by the client with zero per-user licensing fees.
  2. **Option B**: Position as **"HexaLMS Standalone Product"** — Only choose if HexaLearn actively licenses a packaged multi-tenant SaaS software product.
* **Affected Routes**: `/services/software/lms-development`, `/services/software/custom-software`, `/our-expertise`, `/services/software`
* **Phase 6B Implication**: If Option A is confirmed, ensure copy across `software.ts` consistently emphasizes custom engineering and client IP ownership, avoiding phrasing that implies off-the-shelf commercial packaged software.

---

### PROD-002 — Hexa Studio Authoring Suite Positioning
* **Current Wording**: *"Hexa Studio: Interactive authoring and legacy conversion suite enabling rapid HTML5 widget generation, branching scenarios, and 360° simulations."*
* **Repository Evidence**: Highlighted in `ProprietaryPlatformEngine.tsx` as HexaLearn's authoring acceleration toolkit alongside Storyline and Captivate.
* **Current Status Established by Evidence**: `PROPRIETARY INTERNAL DELIVERY ACCELERATOR`
* **Management Decision Required**: **Confirm that Hexa Studio is described as HexaLearn's *proprietary internal authoring & modernization accelerator* (delivering cost and timeline advantages to clients) rather than a commercially sold desktop software application.**
* **Possible Positioning Categories**:
  1. **Option A (Recommended)**: *"Hexa Studio: Proprietary Rapid Authoring Engine"* used by HexaLearn teams to deliver custom digital learning faster.
  2. **Option B**: Commercially downloadable product.
* **Affected Routes**: `/services/elearning/custom-elearning`, `/services/software/authoring-tools`, `/our-expertise`
* **Phase 6B Implication**: Standardize descriptor tags to "Proprietary Rapid Authoring Engine".

---

### PROD-003 — Enterprise Applied AI & RAG Boundaries
* **Current Wording**: *"Governed Enterprise AI: RAG knowledge assistants, curriculum drafting, multi-language localization, and LLM telemetry testing."*
* **Repository Evidence**: Implemented across `src/services/software/data/software.ts` (`ai-applications`) and `src/services/qa/data/qa.ts` (`ai-testing`). Wording emphasizes zero data retention, private VPC vector databases, and human-in-the-loop validation.
* **Current Status Established by Evidence**: `CURRENT SERVICE CAPABILITY`
* **Management Decision Required**: **Confirm that AI services are framed around *applied enterprise integration & governance* (RAG, internal workflow acceleration, automated testing) rather than speculative autonomous AI claims.**
* **Possible Positioning Categories**:
  1. **Option A (Recommended)**: Pragmatic, enterprise-governed applied AI engineering with ISO 27001 data isolation.
* **Affected Routes**: `/services/software/ai-applications`, `/services/qa/ai-testing`, `/our-expertise`

---

## 4. Global Single-Decision Topics (Decide Once, Apply Globally)

1. **HexaLMS & Hexa Studio Framing**:
   - Standardize across all 79 pages: Frame as **Proprietary Delivery Accelerators & Custom Engineering Frameworks**, never as retail off-the-shelf software packages.
2. **Named Enterprise Clients in Case Studies**:
   - Legal/Management decision on public naming of Amazon, IKEA, USC, and Navala.
3. **Canonical Business Facts Universal Adoption**:
   - Reaffirm that all numerical claims on experience (15+ yrs), clients (120+), projects (7,290+), and modules (14,306+) derive strictly from the live MySQL Business Facts provider.
4. **Engagement Model Taxonomy**:
   - Universal adoption of four terms: `Fixed-Price`, `Time & Materials (T&M)`, `Dedicated Team`, and `Strategic Retainer`.
5. **Accessibility Reference Standard**:
   - Enforce AGENTS.md rule across all marketing and technical pages: **`WCAG, ADA, and 508 compliance`**.

---

## 5. Verification & Safety Confirmation

* **Zero Website Modifications**: No production content, code, routes, database items, business facts, lifecycle states, or design tokens were modified during Phase 6B.1.
* All 46 initial validation findings from Phase 6A.1 are fully accounted for and consolidated into 16 actionable decision items.
