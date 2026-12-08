# HexaLearn eLearning Subpage Content Audit, Claim Validation & First-Draft Content Architecture

**Document:** `docs/ELEARNING_SUBPAGE_CONTENT_AUDIT_AND_FIRST_DRAFT.md`  
**Phase:** Phase 1B — Rigorous Content Validation & Pre-Approval Audit  
**Status:** Working Review Draft for Arup (Platform & Content Owner)  
**Applies to:** Developer 2 (eLearning Practice Owner) & Anup (Implementation Lead)  
**Scope:** Complete 14-Page eLearning Service Portfolio  
**Audit Date:** October 2026  

---

## Table of Contents

1. [Executive Summary & Scope Definition](#1-executive-summary--scope-definition)
2. [Master Route & Navigation Matrix (14 Services)](#2-master-route--navigation-matrix-14-services)
3. [Shared Hero Pattern Analysis & Flexible Copy Guidelines](#3-shared-hero-pattern-analysis--flexible-copy-guidelines)
4. [Detailed Inspection of the 8 Existing Standalone Pages](#4-detailed-inspection-of-the-8-existing-standalone-pages)
   - [01. Custom eLearning (`custom-elearning`)](#41-custom-elearning)
   - [02. Scenario-Based eLearning (`scenario-based`)](#42-scenario-based-elearning)
   - [03. Learning Experience Design (`learning-experience-design`)](#43-learning-experience-design-lxd)
   - [04. Microlearning & Bite-Sized Content (`microlearning`)](#44-microlearning--bite-sized-content)
   - [05. SCORM & xAPI Telemetry Engineering (`scorm-xapi`)](#45-scorm--xapi-telemetry-engineering)
   - [06. LMS Selection & Integration (`lms-integration`)](#46-lms-selection--integration)
   - [07. Accessibility & WCAG Compliance (`accessibility`)](#47-accessibility--wcag-compliance)
   - [08. Content & Flash Modernization (`content-conversion`)](#48-content--flash-modernization)
5. [First-Draft Content Plans for All 14 Pages](#5-first-draft-content-plans-for-all-14-pages)
   - [Cluster 1: Learning Design & Pedagogy (7 Pages)](#51-cluster-1-learning-design--pedagogy)
     - [Page 01: Custom eLearning](#page-01-custom-elearning)
     - [Page 02: Scenario-Based eLearning](#page-02-scenario-based-elearning)
     - [Page 03: Learning Experience Design (LXD)](#page-03-learning-experience-design-lxd)
     - [Page 04: Blended Learning Solutions (New Blueprint)](#page-04-blended-learning-solutions-new-blueprint)
     - [Page 05: Microlearning & Bite-Sized Content](#page-05-microlearning--bite-sized-content)
     - [Page 06: Gamified Learning & Serious Games (New Blueprint)](#page-06-gamified-learning--serious-games-new-blueprint)
     - [Page 07: 360-Degree Interactive eLearning (New Blueprint)](#page-07-360-degree-interactive-elearning-new-blueprint)
   - [Cluster 2: Learning Technology & Standards (4 Pages)](#52-cluster-2-learning-technology--standards)
     - [Page 08: SCORM & xAPI Telemetry Engineering](#page-08-scorm--xapi-telemetry-engineering)
     - [Page 09: LMS Selection & Integration](#page-09-lms-selection--integration)
     - [Page 10: WCAG, ADA, and 508 Compliance](#page-10-wcag-ada-and-508-compliance)
     - [Page 11: AI-Assisted eLearning Authoring (New Blueprint)](#page-11-ai-assisted-elearning-authoring-new-blueprint)
   - [Cluster 3: Content Transformation & Modernization (3 Pages)](#53-cluster-3-content-transformation--modernization)
     - [Page 12: Content & Flash Modernization](#page-12-content--flash-modernization)
     - [Page 13: Course Rebranding & Restyling (New Blueprint)](#page-13-course-rebranding--restyling-new-blueprint)
     - [Page 14: Localization & 40+ Translation (New Blueprint)](#page-14-localization--40-translation-new-blueprint)
6. [Governance & Feasibility Review of the 6 Proposed Pages](#6-governance--feasibility-review-of-the-6-proposed-pages)
7. [Cross-Page Duplication & Differentiation Review](#7-cross-page-duplication--differentiation-review)
8. [Master Claim-Verification Register](#8-master-claim-verification-register)
9. [Substantive Revision Summary & Management Decisions](#9-substantive-revision-summary--management-decisions)
10. [Recommended Implementation Sequence for Anup](#10-recommended-implementation-sequence-for-anup)

---

## 1. Executive Summary & Scope Definition

This document establishes the verified baseline for **Phase 1B of the eLearning Content Transformation**. It expands the initial audit into a rigorous, claim-by-claim evaluation of all existing and proposed copy across the complete **14-service eLearning portfolio**.

### Core Boundaries Maintained
- **Read-Only Code Audit:** No application code, routes, components, tests, navigation registries, or databases were modified.
- **Sole Permitted Output:** This single architectural planning and verification document (`docs/ELEARNING_SUBPAGE_CONTENT_AUDIT_AND_FIRST_DRAFT.md`).
- **Core Positioning:** HexaLearn is positioned as a **global enterprise learning technology and digital delivery partner**, not a training institute, course reseller, or generic creative studio.

### Key Validation Findings
1. **Inventory Reality:** 14 distinct service capabilities are published in the top mega menu (`src/data/navigation.ts`). Exactly **8 services** possess active data records in `src/services/elearning/data/elearning.ts`. The remaining **6 services** do not have data records or standalone components, causing route requests to silently fall back to the corporate homepage.
2. **Unsupported Absolute Claims:** The existing copy contains multiple claims that present legal, commercial, or operational exposure if published without qualification:
   - *"Zero-defect SCORM & xAPI"* (mathematically indefensible across arbitrary third-party LMS platforms).
   - *"Guaranteed 24-hour response"* (creates unvetted contractual SLA liabilities).
   - *"Certified VPAT delivery"* (implies accredited third-party lab status rather than standardized compliance reporting).
   - *"Zero-downtime database migration"* (unrealistic across heterogeneous LMS data schemas without maintenance windows).
   - *"Private enterprise data isolation for AI"* and *"40+ supported languages"* (require explicit technical and operational verification).
3. **Hero Pattern Flexibility:** The rigid 35–55-word guideline has been evaluated and reframed as a flexible quality standard. Technical infrastructure services (such as SCORM/xAPI and LMS Integration) require concise, architecture-focused value propositions, while strategic pedagogical offerings (such as LXD and Blended Learning) require narrative context that directly addresses buyer operational pain.

---

## 2. Master Route & Navigation Matrix (14 Services)

The following matrix records the exact implementation state of all 14 services across the **Services Mega Menu** (`src/data/navigation.ts`), the **Dynamic Route Registry** (`src/App.tsx`), and the **Data Layer** (`src/services/elearning/data/elearning.ts`).

| # | Service Name (Mega Menu) | Canonical URL Slug | Data Key in `elearning.ts` | Page Status | Current Fallback Behavior | Group / Cluster |
|---|---|---|---|---|---|---|
| **01** | Custom eLearning | `/services/elearning/custom-elearning` | `custom-elearning` | **Live** | Renders via `ServicePageTemplate` | Learning Design & Pedagogy |
| **02** | Scenario-based eLearning | `/services/elearning/scenario-based` | `scenario-based` | **Live** | Renders via `ServicePageTemplate` | Learning Design & Pedagogy |
| **03** | Learning Experience Design (LXD) | `/services/elearning/learning-experience-design` | `learning-experience-design` | **Live** | Renders via `ServicePageTemplate` | Learning Design & Pedagogy |
| **04** | Blended learning solutions | `/services/elearning/blended-learning` | *None (Missing)* | **Unbuilt** | **Silently renders Homepage** | Learning Design & Pedagogy |
| **05** | Microlearning & bite-sized content | `/services/elearning/microlearning` | `microlearning` | **Live** | Renders via `ServicePageTemplate` | Learning Design & Pedagogy |
| **06** | Gamified learning & serious games | `/services/elearning/gamified-learning` | *None (Missing)* | **Unbuilt** | **Silently renders Homepage** | Learning Design & Pedagogy |
| **07** | 360-degree interactive eLearning | `/services/elearning/360-degree` | *None (Missing)* | **Unbuilt** | **Silently renders Homepage** | Learning Design & Pedagogy |
| **08** | SCORM & xAPI telemetry | `/services/elearning/scorm-xapi` | `scorm-xapi` | **Live** | Renders via `ServicePageTemplate` | Learning Technology & Standards |
| **09** | LMS selection & integration | `/services/elearning/lms-integration` | `lms-integration` | **Live** | Renders via `ServicePageTemplate` | Learning Technology & Standards |
| **10** | WCAG, ADA, and 508 compliance | `/services/elearning/accessibility` | `accessibility` | **Live** | Renders via `ServicePageTemplate` | Learning Technology & Standards |
| **11** | AI-assisted eLearning authoring | `/services/elearning/ai-assisted` | *None (Missing)* | **Unbuilt** | **Silently renders Homepage** | Learning Technology & Standards |
| **12** | Content & Flash modernization | `/services/elearning/content-conversion` | `content-conversion` | **Live** | Renders via `ServicePageTemplate` | Content Transformation |
| **13** | Course rebranding & restyling | `/services/elearning/course-rebranding` | *None (Missing)* | **Unbuilt** | **Silently renders Homepage** | Content Transformation |
| **14** | Localization & 40+ translation | `/services/elearning/localization` | *None (Missing)* | **Unbuilt** | **Silently renders Homepage** | Content Transformation |

### Navigation Audit Findings
- **The Silent Fallback Flaw:** In `src/App.tsx:L201-L205`, unmatched slugs in `PRIORITY_SERVICES_DATA` return `null`. The routing falls through to line 500, rendering the enterprise homepage under the requested URL without notification.
- **Landing Page Card Omissions:** Section 04 of `ElearningLandingPage.tsx` promotes 8 cards: 3 link to unbuilt paths (`blended-learning`, `gamified-learning`, `360-degree`), while 3 fully functional live pages (`scorm-xapi`, `lms-integration`, `accessibility`) are omitted.
- **Top Menu Handoff:** Prospects clicking the 6 unbuilt links in the mega menu currently receive the homepage. The solution is to populate the underlying data records so that all 14 menu links resolve cleanly without changing the URL structure.

---

## 3. Shared Hero Pattern Analysis & Flexible Copy Guidelines

### 3.1 Hero Structure in `ServicePageTemplate.tsx`
Every standard service subpage follows a proven enterprise layout:
1. **Breadcrumbs:** `Home > Services > {Practice} > {Service Title}`.
2. **Category Pill Badge:** `<Layers size={14} /> {Practice} Enterprise Practice`.
3. **Headline (`<h1>`):** Sentence case, **no trailing full stop**, articulating the core business value.
4. **Hero Description (`<p>`):** Clear, authoritative value proposition.
5. **Dual Call to Action:**
   - **Primary CTA:** Consultative, high-intent action (`Consult with practice lead` / `Start a conversation`).
   - **Secondary CTA:** Exploratory anchor scroll (`Explore capabilities` linking to `#service-capabilities`).

### 3.2 Evaluation of the 35–55-Word Copy Guideline
A rigid word count (35–55 words) does not suit every service type. The guideline has been refined as follows:
- **Technical Infrastructure Pages (SCORM/xAPI, LMS Integration, Accessibility):** Benefit from concise, direct statements (25–40 words) that immediately highlight technical standards, integration protocols, and risk reduction.
- **Strategic Pedagogical Pages (Custom eLearning, LXD, Blended Learning, Scenario-Based):** Require slightly richer narrative framing (45–60 words) to unpack the business problem, cognitive approach, and employee performance impact.
- **Core Rule:** Prioritize clarity, enterprise tone, and defensible claims over arbitrary word counts.

---

## 4. Detailed Inspection of the 8 Existing Standalone Pages

Each existing standalone page was inspected directly from its data source in `src/services/elearning/data/elearning.ts`. Below is the detailed audit of its rendered content, strengths, gaps, and specific claims requiring verification.

---

### 4.1 Custom eLearning
- **URL:** `/services/elearning/custom-elearning` | **Data Key:** `custom-elearning`
- **Current Hero Title:** `Custom elearning development` (Infraction: lowercase "elearning")
- **Tagline:** Bespoke instructional architecture engineered for measurable enterprise performance.
- **Current Hero Description:** HexaLearn transforms complex workforce competencies into engaging, interactive custom digital learning programs engineered for SCORM, xAPI, and global enterprise scale.
- **Section Order & Purpose:**
  1. *Hero:* Authority positioning, adult learning pedagogy, and multi-device HTML5.
  2. *Business Problem:* Addressing fragmented, low-retention corporate training caused by off-the-shelf courses.
  3. *Capabilities (3):* Pedagogical instructional architecture; Interactive HTML5 & multimedia build; LMS conformance & telemetry engine.
  4. *Process (4 steps):* Discovery & competency mapping; Instructional storyboarding; Agile multimedia & code build; ISO QA & LMS validation.
  5. *Standards:* SCORM 1.2/2004, xAPI (Tin Can), cmi5, WCAG 2.1 AA, ISO 9001:2015, ISO 27001:2022. Platforms: Hexa Studio, Storyline 360, Adobe Captivate, HTML5/React.
  6. *Use Cases:* BFSI (AML compliance, 45k employees), Healthcare (Clinical equipment), Automotive (EV certification).
  7. *Related Services:* LXD, Scenario-based, SCORM & xAPI, Accessibility.
  8. *FAQs (3):* SME collaboration time, IP ownership, Accessibility testing.
- **Content Strengths:** Strong technical balance across instructional design, HTML5 development, and LMS packaging.
- **Content Gaps & Weaknesses:**
  - Title uses lowercase "elearning". Must be `Custom eLearning development`.
  - Mentions `ISO 27001:2022` instead of `ISO/IEC 27001:2022`.
  - Mentions `WCAG 2.1 AA` instead of `WCAG, ADA, and 508 compliance`.
- **Claims Requiring Verification:**
  - *"100% first-time audit clearance across 45,000+ employees"* in BFSI use case (Requires management confirmation).
  - *"60% faster certification ramp time"* in Automotive (Requires management confirmation).

---

### 4.2 Scenario-Based eLearning
- **URL:** `/services/elearning/scenario-based` | **Data Key:** `scenario-based`
- **Current Hero Title:** `Scenario-based elearning` (Infraction: lowercase "elearning")
- **Tagline:** Risk-free branching decision environments that cultivate critical thinking and crisis readiness.
- **Current Hero Description:** HexaLearn builds branching, real-world scenario simulations where employees make critical decisions, observe realistic consequences, and master high-stakes procedures without business risk.
- **Section Order & Purpose:**
  1. *Hero:* Focuses on risk-free simulation environments.
  2. *Business Problem:* Training for complex, ambiguous situations where multiple-choice quizzes fail.
  3. *Capabilities (3):* Complex narrative branching design; Rich character & environment media; Detailed decision analytics & xAPI.
  4. *Process (4 steps):* Critical incident harvesting; Branching flow architecture; Media production & interaction build; Validation & stress testing.
  5. *Standards:* Branching Decision Modeling, xAPI Complex Objects, SCORM 2004 4th Ed, WCAG 2.1 AA. Platforms: Hexa Studio Branch Engine, Articulate Storyline, Custom React Simulation Canvas.
  6. *Use Cases:* Energy & Utilities (Substation switching crisis), BFSI (Fraud escalation).
  7. *Related Services:* Custom eLearning, Gamified learning, 3D product animation.
  8. *FAQs (1):* How complex can branching logic get?
- **Content Strengths:** Compelling value proposition; clearly distinguishes simulation learning from static slide decks.
- **Content Gaps & Weaknesses:**
  - Needs 2 additional FAQs covering SME interview time and scoring rubric design.
  - Related services link points to `/services/elearning/gamified-learning`, which currently bounces to the homepage.
- **Claims Requiring Verification:**
  - *"Zero real-world safety violations recorded in post-training audit"* (Requires management confirmation; overly absolute).
  - *"52% faster identification of social engineering attempts"* (Requires management confirmation).

---

### 4.3 Learning Experience Design (LXD)
- **URL:** `/services/elearning/learning-experience-design` | **Data Key:** `learning-experience-design`
- **Current Hero Title:** `Learning experience design (LXD)`
- **Tagline:** Human-centered learning journeys combining cognitive psychology with intuitive UI/UX.
- **Current Hero Description:** HexaLearn merges instructional pedagogy with modern product design principles to create learner journeys that motivate, guide, and drive measurable behavioral change.
- **Section Order & Purpose:**
  1. *Hero:* Establishes human-centered cognitive pedagogy.
  2. *Business Problem:* Bridging the gap between information delivery and actual workplace behavioral transfer.
  3. *Capabilities (3):* Learner persona & journey mapping; Interactive UI/UX & micro-interactions; Adaptive & branching architectures.
  4. *Process (4 steps):* Empathy research & analytics; UX wireframing & journey design; Interactive prototype testing; Full production & feedback loops.
  5. *Standards:* Human-Centered Design, Cognitive Load Theory, WCAG 2.1 AA, ISO 9001:2015. Platforms: Figma, Hexa Studio, HTML5/React, Storyline 360.
  6. *Use Cases:* Tech/SaaS (Onboarding academy, 3.2x adoption), Professional Services (88% completion).
  7. *Related Services:* Custom eLearning, Microlearning, UI/UX design.
  8. *FAQs (1):* Key difference between ID and LXD.
- **Content Strengths:** Excellent theoretical distinction between instructional design (ID) and learning experience design (LXD).
- **Content Gaps & Weaknesses:**
  - Business problem overlaps heavily with Custom eLearning. Must focus specifically on user interface friction and cognitive overload.
  - Needs guidance on how LXD aligns with corporate Figma design systems.
- **Claims Requiring Verification:**
  - *"3.2x increase in 30-day product feature adoption"* (Requires management confirmation).
  - *"88% voluntary course completion rate"* (Requires management confirmation).

---

### 4.4 Microlearning & Bite-Sized Content
- **URL:** `/services/elearning/microlearning` | **Data Key:** `microlearning`
- **Current Hero Title:** `Microlearning & bite-sized content`
- **Tagline:** High-impact 2–5 minute learning modules engineered for the flow of daily work.
- **Current Hero Description:** HexaLearn decomposes lengthy training curricula into focused, mobile-first micro-assets, interactive checklists, and quick-reference job aids that drive on-demand workplace competence.
- **Section Order & Purpose:**
  1. *Hero:* Establishes point-of-need performance support.
  2. *Business Problem:* Combating the forgetting curve and deskless operational constraints.
  3. *Capabilities (3):* Single-objective micro-modules; Digital job aids & interactive quick-guides; Spaced repetition & daily nudges.
  4. *Process (4 steps):* Curriculum deconstruction; Micro-card wireframing; Rapid media & build; LMS & mobile delivery staging.
  5. *Standards:* Microlearning Pedagogy, Mobile First Responsive, xAPI Short Statements, PWA Conformance. Platforms: Hexa Studio Mobile, Rise 360, Custom React Micro-PWA.
  6. *Use Cases:* Logistics (Forklift safety, 94% completion across 12k workers), Retail (Product up-selling, +22%).
  7. *Related Services:* Custom eLearning, Explainer videos, Mobile app development.
  8. *FAQs (1):* Can microlearning completely replace formal training?
- **Content Strengths:** Pragmatic positioning as performance support rather than an isolated training event.
- **Content Gaps & Weaknesses:**
  - Lacks details on low-bandwidth and offline mobile playback for field personnel.
- **Claims Requiring Verification:**
  - *"94% daily completion rate across 12,000 deskless workers"* (Requires management confirmation).
  - *"22% increase in cross-sell conversion"* (Requires management confirmation).

---

### 4.5 SCORM & xAPI Telemetry Engineering
- **URL:** `/services/elearning/scorm-xapi` | **Data Key:** `scorm-xapi`
- **Current Hero Title:** `SCORM & xAPI telemetry engineering`
- **Tagline:** Precision learning standards implementation and deep behavioral analytics integration.
- **Current Hero Description:** HexaLearn engineers seamless tracking infrastructure across SCORM 1.2, SCORM 2004, xAPI (Tin Can), and cmi5—giving enterprise L&D teams unshakeable data fidelity across any LMS or LRS.
- **Section Order & Purpose:**
  1. *Hero:* Focuses on data fidelity and learning standards.
  2. *Business Problem:* Eliminating lost completion statuses, corrupt bookmarking, and tracking blind spots.
  3. *Capabilities (3):* SCORM 1.2/2004 Conformance; xAPI (Tin Can) Statement architecture; cmi5 & cross-domain LTI integration.
  4. *Process (4 steps):* LMS environment audit; Data model & verb specification; Wrapper integration & debugging; Conformance & stress testing.
  5. *Standards:* SCORM 1.2/2004 4th Ed, xAPI IEEE 9274.1.1, cmi5, WCAG 2.1 AA. Platforms: Rustici SCORM Cloud, Learning Locker LRS, Veracity LRS, Custom LMS Engine.
  6. *Use Cases:* Global Manufacturing (50-course modernization), Financial Services (Real-time compliance audit trail).
  7. *Related Services:* Custom eLearning, Scenario-based, LMS selection & integration.
  8. *FAQs (1):* Migrating legacy SCORM 1.2 to xAPI.
- **Content Strengths:** Highly technical, credible, and directly addresses the core operational headache of L&D directors.
- **Content Gaps & Weaknesses:**
  - **Omitted from the primary service cards on the main eLearning landing page.**
  - Contains an em dash in the hero description (`cmi5—giving enterprise`).
- **Claims Requiring Verification:**
  - *"Zero missing records during state regulator review"* (Requires management confirmation).
  - *"cmi5 & cross-domain LTI integration"* (Requires technical confirmation on live production deployments).

---

### 4.6 LMS Selection & Integration
- **URL:** `/services/elearning/lms-integration` | **Data Key:** `lms-integration`
- **Current Hero Title:** `LMS selection & integration`
- **Tagline:** End-to-end LMS evaluation, deployment, data migration, and enterprise HR system synchronization.
- **Current Hero Description:** HexaLearn helps global organizations select, deploy, configure, and integrate modern Learning Management Systems—ensuring seamless user provisioning, SSO, and compliance reporting.
- **Section Order & Purpose:**
  1. *Hero:* Vendor-neutral platform evaluation and systems integration.
  2. *Business Problem:* High licensing costs, vendor lock-in, data corruption during migration, and manual user maintenance.
  3. *Capabilities (3):* LMS vendor evaluation & RFP advisory; Zero-downtime data & transcript migration; Enterprise SSO & HR system sync pipelines.
  4. *Process (4 steps):* Requirements & architecture audit; Instance setup & customization; Data migration & pipeline build; UAT & administrator enablement.
  5. *Standards:* SAML 2.0/OIDC, SCIM 2.0, REST/GraphQL APIs, ISO 27001 Data Privacy. Platforms: Custom LMS Architectures, Moodle Workplace, Canvas, Cornerstone, SuccessFactors, Workday.
  6. *Use Cases:* Healthcare Network (45k-user migration), Global Retail (Workday automated role provisioning).
  7. *Related Services:* LMS development (Software), SCORM & xAPI, APIs (Software).
  8. *FAQs (1):* Vendor neutrality between custom and commercial platforms.
- **Content Strengths:** Successfully bridges learning technology with enterprise IT. Correctly uses "HR system" terminology.
- **Content Gaps & Weaknesses:**
  - **Omitted from the main landing page directory cards.**
  - Claims *"Zero-downtime data & transcript migration"* (overly absolute; requires rewrite).
- **Claims Requiring Verification:**
  - *"Zero downtime during cutover and 100% transcript preservation across 45,000 healthcare users"* (Remove or rewrite to defensible wording).
  - *"Eliminated 35 hours per week of manual IT user administration"* (Requires management confirmation).

---

### 4.7 Accessibility & WCAG Compliance
- **URL:** `/services/elearning/accessibility` | **Data Key:** `accessibility`
- **Current Hero Title:** `Accessibility & WCAG compliance`
- **Tagline:** Certified Section 508 and WCAG 2.1 AA digital learning compliance for inclusive enterprises.
- **Current Hero Description:** HexaLearn audits, remediates, and builds fully accessible digital learning experiences—ensuring learners with visual, auditory, motor, and cognitive impairments enjoy an equal experience.
- **Section Order & Purpose:**
  1. *Hero:* Legal compliance and inclusive digital learning.
  2. *Business Problem:* Legal risk under ADA Title III / Section 508 and exclusion of employees with disabilities.
  3. *Capabilities (3):* WCAG 2.1 AA & Section 508 audits; Screen reader & keyboard optimization; Closed captioning & audio descriptions.
  4. *Process (4 steps):* Automated & manual accessibility audit; Remediation engineering; Assistive tech user verification; VPAT statement delivery.
  5. *Standards:* WCAG 2.1 Level A & AA, Section 508, ADA Title III, EN 301 549, WAI-ARIA 1.2. Platforms: axe DevTools, JAWS, NVDA, Apple VoiceOver, Colour Contrast Analyser.
  6. *Use Cases:* Federal & Public Sector (Section 508 across 60 modules), Higher Education (Campus portal).
  7. *Related Services:* Custom eLearning, QA accessibility testing, UI/UX design.
  8. *FAQs (1):* Formal VPAT documentation delivery.
- **Content Strengths:** Authoritative, specific on assistive tools (JAWS, NVDA, VoiceOver), and offers VPAT deliverables.
- **Content Gaps & Weaknesses:**
  - Uses isolated `WCAG 2.1 AA` instead of the required global standard phrase: **`WCAG, ADA, and 508 compliance`**.
  - **Omitted from the main landing page directory cards.**
- **Claims Requiring Verification:**
  - *"Certified Section 508 and WCAG 2.1 AA digital learning compliance"* (Implying accredited lab certification; rewrite to "audited compliance").
  - *"100% VPAT compliance approval with zero remediations required"* (Requires management confirmation).

---

### 4.8 Content & Flash Modernization
- **URL:** `/services/elearning/content-conversion` | **Data Key:** `content-conversion`
- **Current Hero Title:** `Content & flash modernization` (Infraction: lowercase "flash")
- **Tagline:** High-velocity transformation of legacy flash, PPT, and PDF catalogs into responsive HTML5.
- **Current Hero Description:** HexaLearn modernizes legacy training portfolios, converting defunct Flash animations, static slide decks, and dense manuals into mobile-ready, WCAG-compliant interactive HTML5 courseware.
- **Section Order & Purpose:**
  1. *Hero:* Rescuing legacy enterprise courseware portfolios.
  2. *Business Problem:* Institutional knowledge trapped in unplayable Flash SWF files or flat PDFs.
  3. *Capabilities (3):* Automated flash-to-HTML5 re-engineering; Static PPT/PDF to interactive microlearning; Accessibility & responsive upgrade.
  4. *Process (4 steps):* Portfolio asset audit; Standardized template architecture; High-velocity factory build; Multi-device QA & LMS staging.
  5. *Standards:* HTML5/CSS3, WCAG 2.1 AA, SCORM 1.2/2004, ISO 9001:2015 Quality Factory. Platforms: Hexa Studio Automated Pipeline, Adobe Animate HTML5, Storyline 360.
  6. *Use Cases:* Telecommunications (450-course catalog in 90 days), Insurance (PDF manuals converted, 3x completion).
  7. *Related Services:* Custom eLearning, Course rebranding, Accessibility.
  8. *FAQs (1):* Rebuilding courses when source files (.fla, .story) are lost.
- **Content Strengths:** Emphasizes high-volume batch processing and preserves instructional integrity while modernizing UI.
- **Content Gaps & Weaknesses:**
  - Title uses lowercase: `Content & flash modernization`. Should be `Content & Flash modernization`.
  - Mentions `WCAG 2.1 AA` instead of `WCAG, ADA, and 508 compliance`.
- **Claims Requiring Verification:**
  - *"Completed in 90 days with a 45% cost savings versus re-authoring from scratch"* for 450 telecom courses (Requires management confirmation).

---

## 5. First-Draft Content Plans for All 14 Pages

Each page blueprint below provides a distinct hero, section structure, detailed draft copy, enterprise use cases, delivery process, technical standards, scoping FAQs, and internal links.

---

### 5.1 Cluster 1: Learning Design & Pedagogy

#### Page 01: Custom eLearning
- **Route:** `/services/elearning/custom-elearning` | **Status:** Refined Live Page
- **Page Purpose & Audience:** Primary destination for enterprise L&D leaders seeking bespoke courseware tailored to proprietary workflows, replacing generic off-the-shelf catalogs.
- **Hero Headline:** Custom digital learning built around your proprietary workflows
- **Supporting Copy:** HexaLearn designs and develops interactive custom eLearning programs engineered for measurable job performance, full multi-device responsiveness, and verified SCORM and xAPI telemetry across enterprise LMS environments.
- **Primary CTA:** Consult with practice lead | **Secondary CTA:** Explore courseware capabilities
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Focus on adult learning pedagogy, bespoke alignment with internal SOPs, and multi-device HTML5.
  2. *The Enterprise Challenge:* Generic courseware fails proprietary operational processes; learners disengage from passive slide consumption; compliance tracking fails to measure real-world application.
  3. *Core Capabilities:*
     - *Pedagogical Instructional Architecture:* Research-backed adult learning methodologies (Bloom's Revised, ADDIE, SAM) crafted around specific competency rubrics.
     - *Interactive HTML5 & Multimedia Build:* High-fidelity simulations, custom branch points, vector illustrations, and micro-animations that elevate engagement.
     - *LMS Conformance & Telemetry Engine:* Rigorous manifest packaging and runtime validation across SCORM 1.2/2004, xAPI, and cmi5 architectures.
  4. *Delivery Process:* Discovery & Competency Mapping → Instructional Storyboarding → Agile Multimedia & Code Build → ISO QA & LMS Staging.
  5. *Standards & Governance:* ISO 9001:2015, ISO/IEC 27001:2022, WCAG, ADA, and 508 compliance, SCORM 1.2/2004, xAPI. Platforms: Hexa Studio, Articulate Storyline 360, Adobe Captivate, HTML5/React.
  6. *Use Cases:* Global Financial Services (AML compliance), Healthcare (Clinical protocol simulation), Automotive (Dealership EV technical onboarding).
  7. *Scoping FAQs:* Managing internal SME time (structured interviews requiring 2–3 hours per module); 100% client intellectual property ownership; Cross-browser regression testing.
  8. *Internal Links:* Learning experience design, Scenario-based eLearning, SCORM & xAPI telemetry, Accessibility.
- **Unique Focus:** Full-lifecycle custom courseware from raw curriculum to compiled LMS package.

---

#### Page 02: Scenario-Based eLearning
- **Route:** `/services/elearning/scenario-based` | **Status:** Refined Live Page
- **Page Purpose & Audience:** Directed at compliance, safety, and operations directors in high-hazard or heavily regulated industries where errors carry legal or physical consequences.
- **Hero Headline:** Risk-free scenario simulations for high-stakes decision making
- **Supporting Copy:** Enable employees to navigate complex workplace challenges, observe realistic consequences, and master situational judgment through immersive, non-linear branching simulations.
- **Primary CTA:** Scope a simulation initiative | **Secondary CTA:** View simulation architectures
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Experiential mastery, psychological safety, and realistic consequence modeling.
  2. *The Enterprise Challenge:* Multiple-choice questions fail to measure situational judgment; real-world trial and error carries severe safety, financial, or regulatory penalties.
  3. *Core Capabilities:*
     - *Multi-Path Narrative Branching:* Non-linear decision trees with dynamic consequence modeling and restorative feedback loops.
     - *Authentic Workplace Media Production:* Custom character illustrations, realistic 3D environments, and emotive voiceovers.
     - *Decision Telemetry & Analytics:* Granular xAPI tracking capturing intermediate choices, hesitation points, and remediation paths.
  4. *Delivery Process:* Critical Incident Harvesting → Branching Flow Architecture → Media Production & Interaction Build → Validation & Stress Testing.
  5. *Standards & Governance:* Branching Decision Modeling, xAPI Complex Statements, SCORM 2004 4th Ed, WCAG, ADA, and 508 compliance. Platforms: Hexa Studio Branch Engine, Articulate Storyline, Custom React.
  6. *Use Cases:* Energy & Utilities (Electrical substation crisis management), BFSI (Fraud identification and escalation), Healthcare (Patient de-escalation protocols).
  7. *Scoping FAQs:* Structuring branching complexity without runaway scope; Harvesting realistic workplace error cases from senior staff; Passing simulation scores to an LMS.
  8. *Internal Links:* Custom eLearning, Learning experience design, SCORM & xAPI telemetry.
- **Unique Focus:** Non-linear decision trees and situational consequence modeling.

---

#### Page 03: Learning Experience Design (LXD)
- **Route:** `/services/elearning/learning-experience-design` | **Status:** Refined Live Page
- **Page Purpose & Audience:** For Chief Learning Officers and progressive L&D teams looking to replace dense slide decks with learner-centric, modern digital experiences.
- **Hero Headline:** Human-centered learning design engineered for behavioral change
- **Supporting Copy:** HexaLearn blends adult cognitive psychology with intuitive digital product design, crafting personalized learning journeys that respect learner time, reduce cognitive load, and drive measurable performance.
- **Primary CTA:** Consult an LXD strategist | **Secondary CTA:** Explore LXD methodology
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Cognitive psychology, learner empathy, and modern digital interface aesthetics.
  2. *The Enterprise Challenge:* Cognitive overload caused by dense slide repositories; friction-heavy navigation frustrating modern employees; training built around content delivery rather than behavioral application.
  3. *Core Capabilities:*
     - *Learner Persona & Cognitive Journey Mapping:* Audience empathy research, friction identification, and motivation matrices.
     - *Intuitive Interface Design & Micro-Interactions:* Clean visual hierarchy, modern UI design systems, and purposeful animations that guide focus.
     - *Adaptive Learning Pathways:* Diagnostic pre-assessments and dynamic logic that routes learners around existing competencies.
  4. *Delivery Process:* Empathy Research & Analytics → UX Wireframing & Flow Design → Interactive Prototype User Testing → Full Production & Feedback Loops.
  5. *Standards & Governance:* Human-Centered Design (HCD), Cognitive Load Theory, WCAG, ADA, and 508 compliance, ISO 9001:2015. Platforms: Figma, Hexa Studio, HTML5/React, Storyline 360.
  6. *Use Cases:* Technology/SaaS (Customer success onboarding academy), Professional Services (Consultant development acceleration).
  7. *Scoping FAQs:* How LXD differs from traditional instructional design; Aligning with corporate Figma design systems; Measuring behavioral ROI.
  8. *Internal Links:* Custom eLearning, Microlearning, UI/UX design (Multimedia).
- **Unique Focus:** Human-centered UX/UI design, cognitive load management, and adaptive pathways.

---

#### Page 04: Blended Learning Solutions (New Blueprint)
- **Route:** `/services/elearning/blended-learning` | **Status:** Proposed New Blueprint
- **Page Purpose & Audience:** For enterprise training leaders managing complex, multi-week programs (e.g., leadership, technical onboarding) needing to synchronize digital self-paced assets with instructor-led workshops.
- **Hero Headline:** Integrated blended learning architectures for distributed workforces
- **Supporting Copy:** Harmonize self-paced digital courseware, virtual instructor-led training (VILT), collaborative workshops, and on-the-job application into cohesive, high-retention hybrid learning programs.
- **Primary CTA:** Architect a blended program | **Secondary CTA:** View hybrid frameworks
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Bridging the gap between classroom teaching and digital self-paced execution.
  2. *The Enterprise Challenge:* Isolated webinars suffer from low retention; self-paced eLearning lacks peer collaboration; fragmented training modes create disconnected learner records.
  3. *Core Capabilities:*
     - *Hybrid Curriculum Scaffolding:* Structuring preparatory digital primers, live facilitator guides, interactive session toolkits, and post-session job aids.
     - *Facilitator & Participant Toolkits:* Comprehensive VILT slide kits, interactive polling assets, breakout activity templates, and digital participant guides.
     - *Milestone Competency Gating:* Connecting self-paced knowledge checks with live evaluation rubrics and manager verification sign-offs.
  4. *Delivery Process:* Modality Matrix & Curriculum Blueprinting → Toolkit & Digital Asset Co-Development → Facilitator Enablement & Train-the-Trainer → Pilot Launch & Cohort Optimization.
  5. *Standards & Governance:* Adult Learning Theory, ADDIE/SAM Frameworks, SCORM/xAPI Cohort Tracking, ISO 9001:2015. Platforms: MS Teams/Zoom Integration, Canvas, Moodle Workplace, Storyline.
  6. *Use Cases:* Financial Services (New branch manager leadership cohort), Manufacturing (Global plant supervisor safety and operational consistency).
  7. *Scoping FAQs:* Finding the optimal ratio between synchronous and asynchronous learning; Upskilling internal facilitators for virtual classrooms; Tracking hybrid completion in an LMS.
  8. *Internal Links:* Custom eLearning, Microlearning, LMS selection & integration.
- **Unique Focus:** Multi-modal synchronicity, facilitator toolkits, and cohort-based progression.

---

#### Page 05: Microlearning & Bite-Sized Content
- **Route:** `/services/elearning/microlearning` | **Status:** Refined Live Page
- **Page Purpose & Audience:** For operations, sales, and field leadership requiring on-demand performance support accessible within 2–5 minutes on mobile devices.
- **Hero Headline:** Targeted microlearning engineered for the flow of daily work
- **Supporting Copy:** Deliver single-concept digital learning modules, interactive decision cards, and searchable mobile job aids that solve operational problems at the exact moment of need.
- **Primary CTA:** Design a microlearning catalog | **Secondary CTA:** View mobile formats
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Instant performance support and rapid on-the-job knowledge retrieval.
  2. *The Enterprise Challenge:* Lengthy 60-minute courses disrupt operations; frontline and field employees cannot access desktop LMSs; rapid skill decay occurs within 48 hours.
  3. *Core Capabilities:*
     - *Single-Objective Micro-Modules:* Focused 2-to-5 minute interactive assets designed for single-competency mastery.
     - *Interactive Mobile Job Aids:* Searchable troubleshooting checklists, procedural infographics, and responsive card guides.
     - *Spaced Repetition & Knowledge Nudges:* Automated micro-quizzes and mobile notification streams that reinforce learning over 30 days.
  4. *Delivery Process:* Curriculum Deconstruction & Need-to-Know Triage → Mobile-First Wireframing → Rapid Media & Asset Build → LMS & Mobile Packaging.
  5. *Standards & Governance:* Microlearning Pedagogy, Mobile Responsive Web Standards, xAPI Short Statements, WCAG, ADA, and 508 compliance. Platforms: Rise 360, Hexa Studio Mobile, HTML5/React.
  6. *Use Cases:* Logistics & Supply Chain (Daily equipment pre-check protocols), Retail (Seasonal product features and up-selling techniques).
  7. *Scoping FAQs:* How microlearning complements foundational enterprise training; Delivering micro-modules outside standard LMS portals; Managing version updates.
  8. *Internal Links:* Custom eLearning, Blended learning solutions, Mobile app development (Software).
- **Unique Focus:** Mobile-first, single-objective performance support cards and spaced repetition.

---

#### Page 06: Gamified Learning & Serious Games (New Blueprint)
- **Route:** `/services/elearning/gamified-learning` | **Status:** Proposed New Blueprint
- **Page Purpose & Audience:** Geared toward organizations facing learner fatigue in compliance, cybersecurity, or onboarding, seeking intrinsic motivation without trivializing content.
- **Hero Headline:** Purposeful gamification and serious games that motivate mastery
- **Supporting Copy:** Apply behavioral game mechanics, tiered achievement gating, and consequence-driven challenges to transform mandatory enterprise training into high-engagement learning experiences.
- **Primary CTA:** Explore game mechanics | **Secondary CTA:** View serious game frameworks
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Intrinsic motivation, challenge loops, and active mastery gating.
  2. *The Enterprise Challenge:* Passive compliance click-through fatigue; lack of emotional investment in mandatory topics; low knowledge retention from traditional slide decks.
  3. *Core Capabilities:*
     - *Tiered Mastery Gating (Bronze, Silver, Gold):* Structured competency tracks where learners unlock advanced challenges by demonstrating verified proficiency.
     - *Serious Business Game Engines:* Role-based simulations incorporating budget constraints, time pressure, and team leaderboards.
     - *Meaningful Reward Mechanics:* Micro-credentials, badges, and contextual achievements tied directly to job competencies rather than superficial points.
  4. *Delivery Process:* Behavioral Objective & Mechanic Mapping → Game Economy & Rule Design → Interactive Prototyping & Playtesting → Full Production & Telemetry Wiring.
  5. *Standards & Governance:* Octalysis Gamification Framework, xAPI Activity Statements, SCORM 2004, WCAG, ADA, and 508 compliance. Platforms: Custom React Game Canvases, Storyline 360, Hexa Studio.
  6. *Industry Use Cases:* Global Enterprise IT (Cybersecurity incident defense simulation), Retail Banking (Product advisory and customer negotiation game).
  7. *Scoping FAQs:* Ensuring serious games remain professional and brand-appropriate; Technical compatibility with corporate locked-down browser environments; Tracking gamified metrics in an LMS.
  8. *Internal Links:* Scenario-based eLearning, Custom eLearning, 3D animation (Multimedia).
- **Unique Focus:** Tiered mastery gating, challenge loops, and serious behavioral mechanics.

---

#### Page 07: 360-Degree Interactive eLearning (New Blueprint)
- **Route:** `/services/elearning/360-degree` | **Status:** Proposed New Blueprint
- **Page Purpose & Audience:** Designed for industrial, clinical, and retail enterprises needing to train distributed workforces on physical environments without facility downtime or travel costs.
- **Hero Headline:** Immersive 360-degree interactive learning for physical environments
- **Supporting Copy:** Transport employees into interactive panoramic environments to practice hazard identification, equipment inspection, and facility walkthroughs with zero operational downtime or physical risk.
- **Primary CTA:** Discuss 360 interactive learning | **Secondary CTA:** View spatial capabilities
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Browser-based spatial exploration requiring no expensive VR headsets.
  2. *The Enterprise Challenge:* Flying staff to physical facilities is expensive and disruptive; training in active industrial or clinical spaces introduces safety hazards; static photos fail to teach spatial awareness.
  3. *Core Capabilities:*
     - *High-Resolution Panoramic Environment Capture:* Professional 360 photography and spatial stitching of factories, cleanrooms, and retail stores.
     - *Interactive Hotspots & Embedded Assessments:* Clickable inspection points, interactive SOP manuals, audio guidance, and embedded knowledge checks.
     - *Zero-Hardware Browser Playback:* Lightweight HTML5 WebGL delivery running seamlessly on standard desktop browsers, tablets, and smartphones.
  4. *Delivery Process:* Facility Site Audit & Storyboarding → 360 Panoramic Capture & Asset Stitching → Hotspot Authoring & Interaction Engineering → Cross-Device LMS Staging.
  5. *Standards & Governance:* WebGL / HTML5 Standards, SCORM 1.2/2004, xAPI Spatial Statements, WCAG, ADA, and 508 compliance. Platforms: Hexa Studio 360 Canvas, Storyline 360, Custom Three.js/React.
  6. *Industry Use Cases:* Manufacturing & Utilities (Plant hazard identification walkthrough), Healthcare & Life Sciences (Sterile cleanroom operating procedures).
  7. *Scoping FAQs:* Do learners need specialized VR headsets (No, runs in any modern browser); Capturing proprietary facilities securely; Updating hotspots when physical floor plans change.
  8. *Internal Links:* Scenario-based eLearning, Custom eLearning, 3D industrial animation (Multimedia).
- **Unique Focus:** Interactive panoramic walkthroughs, hazard hunting, and browser-native WebGL delivery.

---

### 5.2 Cluster 2: Learning Technology & Standards

#### Page 08: SCORM & xAPI Telemetry Engineering
- **Route:** `/services/elearning/scorm-xapi` | **Status:** Refined Live Page
- **Page Purpose & Audience:** Directed at L&D technologists, LMS administrators, and IT directors struggling with unreliable course completion reporting, broken bookmarking, or missing behavioral data.
- **Hero Headline:** Precision SCORM and xAPI telemetry for enterprise learning data
- **Supporting Copy:** Eliminate tracking blind spots, inaccurate completion records, and multi-platform launch errors with robust SCORM, xAPI, and cmi5 packaging engineered for unshakeable data fidelity.
- **Primary CTA:** Consult a telemetry engineer | **Secondary CTA:** View supported standards
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Data fidelity, compliance tracking accuracy, and multi-tenant packaging.
  2. *The Enterprise Challenge:* Courses stuck on "incomplete" triggering audit failures; zero behavioral visibility into video drops or simulation choices; cross-domain launch friction.
  3. *Core Capabilities:*
     - *SCORM 1.2 & 2004 Conformance Engineering:* Clean manifest architecture, bulletproof suspend_data handling, and score passing logic.
     - *xAPI (Tin Can) Statement Architecture:* Granular actor-verb-object tracking capturing detailed learner actions dispatched to any LRS.
     - *Modern cmi5 & Cross-Domain LTI Integration:* Modern runtime architectures enabling offline tracking, mobile app sync, and secure multi-tenant distribution.
  4. *Delivery Process:* LMS/LRS Infrastructure Audit → Data Model & Statement Taxonomy Design → Wrapper Injection & Sandbox Testing → Conformance Staging.
  5. *Standards & Governance:* SCORM 1.2/2004 4th Ed, IEEE 9274.1.1 (xAPI), cmi5, LTI 1.3 Advantage, ISO 9001:2015. Platforms: Rustici SCORM Cloud, Learning Locker, Veracity LRS.
  6. *Industry Use Cases:* Global Manufacturing (50-course legacy catalog telemetry upgrade), Financial Services (Regulatory audit compliance logging).
  7. *Scoping FAQs:* Migrating legacy SCORM packages to xAPI without re-authoring; Diagnosing LMS bookmarking and completion bugs; LRS selection advisory.
  8. *Internal Links:* Custom eLearning, LMS selection & integration, API development (Software).
- **Unique Focus:** Deep technical mastery of runtime communications, manifests, and behavioral statement models.

---

#### Page 09: LMS Selection & Integration
- **Route:** `/services/elearning/lms-integration` | **Status:** Refined Live Page
- **Page Purpose & Audience:** For enterprise HR, L&D, and IT executives evaluating new learning platforms, managing complex platform migrations, or automating user provisioning with HR systems.
- **Hero Headline:** Enterprise LMS selection, business-continuity migration, and systems integration
- **Supporting Copy:** HexaLearn provides independent platform evaluation, disciplined historical transcript migration, and robust enterprise HR system integrations to ensure a secure, scalable learning ecosystem.
- **Primary CTA:** Request platform evaluation | **Secondary CTA:** View integration architectures
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Independent advisory, data migration security, and enterprise connectivity.
  2. *The Enterprise Challenge:* Vendor lock-in and excessive license fees; lost or corrupt transcript data during migrations; disconnected HR systems requiring manual user administration.
  3. *Core Capabilities:*
     - *Vendor-Neutral Evaluation & RFP Advisory:* Structured gap analysis comparing platforms (Cornerstone, Moodle Workplace, Canvas, Docebo, Workday).
     - *Disciplined Data & Transcript Migration Pipelines:* Automated ETL pipelines extracting, sanitizing, and migrating historical learning transcripts.
     - *Enterprise SSO & HR System Synchronization:* Automated SCIM user provisioning and SAML/OAuth2 single sign-on with Azure AD, Okta, and Workday.
  4. *Delivery Process:* Infrastructure & Architecture Discovery → Instance Configuration & Theming → Automated Data Extraction & Checksum Audit → UAT & Admin Enablement.
  5. *Standards & Governance:* SAML 2.0 / OIDC, SCIM 2.0, REST/GraphQL APIs, ISO/IEC 27001:2022 data security. Platforms: Moodle Workplace, Canvas, Cornerstone, Workday, SuccessFactors.
  6. *Industry Use Cases:* Regional Healthcare Network (45,000-user migration with verified transcript preservation), Global Retailer (Workday HR system sync eliminating manual IT overhead).
  7. *Scoping FAQs:* Supporting commercial off-the-shelf platforms alongside open-source and custom architectures; Safeguarding compliance history during migrations; Ongoing managed LMS support.
  8. *Internal Links:* SCORM & xAPI telemetry, Custom LMS development (Software), Software APIs.
- **Unique Focus:** Platform vendor-neutrality, enterprise ETL migration pipelines, and automated HR system connectors.

---

#### Page 10: WCAG, ADA, and 508 Compliance
- **Route:** `/services/elearning/accessibility` | **Status:** Refined Live Page
- **Page Purpose & Audience:** Directed at compliance officers, public sector procurement leads, and corporate L&D teams needing to eliminate legal risks and ensure digital learning inclusion for all employees.
- **Hero Headline:** Accessible digital learning engineered to WCAG, ADA, and 508 compliance
- **Supporting Copy:** Audit, remediate, and build universally accessible eLearning courseware verified against WCAG, ADA, and 508 compliance to ensure equal learning access and legally defensible documentation.
- **Primary CTA:** Request an accessibility audit | **Secondary CTA:** View compliance standards
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Legal compliance, inclusive design, and verified VPAT documentation.
  2. *The Enterprise Challenge:* Inaccessible courseware excludes employees and creates legal exposure under ADA Title III and Section 508; screen readers fail on interactive widgets; lack of keyboard navigation traps users.
  3. *Core Capabilities:*
     - *Automated & Manual Accessibility Audits:* Code-level automated scans paired with manual keyboard and screen-reader testing across every interaction.
     - *Semantic Engineering & Screen-Reader Optimization:* Refactoring DOM hierarchies, injecting ARIA tags, and ensuring logical tab orders for JAWS, NVDA, and VoiceOver.
     - *Accessible Media & VPAT Documentation:* Closed captioning, synchronized WebVTT subtitles, audio descriptions, and Voluntary Product Accessibility Templates (VPAT / ACR).
  4. *Delivery Process:* Multi-Tool Accessibility Audit → Structural Remediation Engineering → Assistive Technology Native Verification → VPAT & ACR Statement Delivery.
  5. *Standards & Governance:* WCAG, ADA, and 508 compliance, Section 508, EN 301 549, WAI-ARIA 1.2. Testing Tools: axe DevTools, JAWS, NVDA, Apple VoiceOver, Colour Contrast Analyser.
  6. *Industry Use Cases:* Federal Public Sector (Section 508 verification across 60 course modules), Higher Education (Campus-wide student learning portal remediation).
  7. *Scoping FAQs:* Delivering formal VPAT/ACR documents for procurement; Remediating compiled Storyline or Rise packages without source files; Handling complex simulations for blind learners.
  8. *Internal Links:* Custom eLearning, QA accessibility testing (QA), Content modernization.
- **Unique Focus:** Assistive-technology verification (JAWS, NVDA, VoiceOver) and defensible VPAT documentation.

---

#### Page 11: AI-Assisted eLearning Authoring (New Blueprint)
- **Route:** `/services/elearning/ai-assisted` | **Status:** Proposed New Blueprint
- **Page Purpose & Audience:** Targets enterprise L&D teams looking to accelerate courseware production timelines and reduce costs while maintaining strict pedagogical quality and data security.
- **Hero Headline:** AI-accelerated courseware authoring with human pedagogical governance
- **Supporting Copy:** Accelerate curriculum scaffolding, script development, multilingual translation, and knowledge checks using secure enterprise AI workflows governed by expert instructional designers.
- **Primary CTA:** Explore AI authoring workflows | **Secondary CTA:** View quality governance models
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Velocity, cost efficiency, and human-in-the-loop instructional quality assurance.
  2. *The Enterprise Challenge:* High authoring costs and long development timelines delay product launches; raw AI tools generate inaccurate or unstructured content; enterprise data security risks with public AI engines.
  3. *Core Capabilities:*
     - *Rapid Curriculum & Script Scaffolding:* Securely distilling lengthy manuals, SOPs, and technical documents into structured instructional blueprints.
     - *Human-in-the-Loop Pedagogical Governance:* Senior instructional designers refining and validating all AI outputs to ensure accuracy, pedagogical flow, and brand tone.
     - *Automated Voiceover & Multilingual Drafting:* Generating studio-grade synthetic narration in dozens of accents and instant translation drafts for SME review.
  4. *Delivery Process:* Source Ingestion & Secure Prompt Architecture → AI-Assisted First Draft Generation → Human SME & ID Editorial Review → Interactive Build & QA Staging.
  5. *Standards & Governance:* Private Enterprise API Privacy Protocols (Zero Public Model Training), ISO/IEC 27001:2022 Security, Adult Learning Pedagogy, SCORM/xAPI Packaging. Platforms: Hexa Studio AI Pipeline, Private API Endpoints, Storyline 360.
  6. *Industry Use Cases:* Global SaaS Enterprise (Rapid product feature microlearning rolled out in 5 days), Manufacturing (Converting 200 equipment SOP manuals into interactive modules).
  7. *Scoping FAQs:* Protecting proprietary intellectual property and NDA data from AI model training; Ensuring content is not generic or inaccurate; Time and cost savings expected (typically 40–60% on initial drafts).
  8. *Internal Links:* Custom eLearning, Content & Flash modernization, Localization & translation.
- **Unique Focus:** Strict human-in-the-loop governance paired with secure enterprise AI pipelines.

---

### 5.3 Cluster 3: Content Transformation & Modernization

#### Page 12: Content & Flash Modernization
- **Route:** `/services/elearning/content-conversion` | **Status:** Refined Live Page
- **Page Purpose & Audience:** Directed at enterprises with legacy training portfolios trapped in defunct Flash formats, desktop-only authoring tools, or flat PDFs that need industrialized batch conversion.
- **Hero Headline:** Industrialized conversion of legacy Flash and slide catalogs to HTML5
- **Supporting Copy:** Rescue institutional training portfolios by modernizing unplayable Flash SWF files, static slide decks, and paper manuals into mobile-ready, accessible HTML5 courseware.
- **Primary CTA:** Request a portfolio audit | **Secondary CTA:** View modernization pipelines
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Preserving valuable instructional IP while completely upgrading UI, responsiveness, and code.
  2. *The Enterprise Challenge:* Defunct Flash components blocking playback in modern browsers; thousands of training hours locked in flat PDFs; high cost of re-authoring from scratch.
  3. *Core Capabilities:*
     - *Flash-to-HTML5 Re-Engineering:* Extracting source media and code, reconstructing animations in clean HTML5 canvas and SVG code.
     - *Static Slide & Document Modernization:* Converting dense PowerPoint decks and policy PDFs into modern, interactive digital learning cards.
     - *Accessibility & Mobile Reflow Modernization:* Upgrading legacy fixed-dimension stages into responsive layouts conforming to WCAG, ADA, and 508 compliance.
  4. *Delivery Process:* Portfolio Inventory & Complexity Audit → Standardized Template Architecture → High-Velocity Conversion Factory Sprints → Multi-Device LMS Verification.
  5. *Standards & Governance:* HTML5/CSS3, WCAG, ADA, and 508 compliance, SCORM 1.2/2004, ISO 9001:2015 Quality Factory. Platforms: Hexa Studio Conversion Engine, Storyline 360, Adobe Animate HTML5.
  6. *Industry Use Cases:* Telecommunications (450-course legacy catalog modernized in 90 days), Insurance (Underwriting PDF manuals converted to interactive modules).
  7. *Scoping FAQs:* Converting courses when original .fla or .story source files are lost; Typical batch velocity (20–50 modules per batch); Preserving original LMS completion records.
  8. *Internal Links:* Course rebranding & restyling, Custom eLearning, WCAG, ADA, and 508 compliance.
- **Unique Focus:** Industrialized batch factory, automated asset extraction pipelines, and high-velocity conversion throughput.

---

#### Page 13: Course Rebranding & Restyling (New Blueprint)
- **Route:** `/services/elearning/course-rebranding` | **Status:** Proposed New Blueprint
- **Page Purpose & Audience:** For organizations undergoing mergers, acquisitions, corporate rebrands, or visual design-system overhauls requiring hundreds of courses restyled without touching underlying content.
- **Hero Headline:** Enterprise course rebranding and visual design-system restyling
- **Supporting Copy:** Modernize the aesthetics, corporate identity, typography, and navigation framework of your existing digital course catalog at scale without disrupting core instructional content.
- **Primary CTA:** Plan a catalog rebrand | **Secondary CTA:** View visual restyling models
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Scalable visual modernization, brand compliance, and unified design systems.
  2. *The Enterprise Challenge:* Mergers and corporate rebrands leave training catalogs visually disjointed; outdated 2010s UI layouts undermine enterprise credibility; manual course-by-course redesign is too slow.
  3. *Core Capabilities:*
     - *Global Design System & Token Injection:* Updating logos, color palettes, typography tokens, and player skins across multi-course libraries.
     - *Player Chrome & Navigation Modernization:* Replacing clunky legacy navigation frames with modern, borderless, responsive player interfaces.
     - *Vector Graphic & Asset Modernization:* Refreshing outdated clip-art and low-res photos with modern vector illustrations, iconography, and inclusive photography.
  4. *Delivery Process:* Brand Identity Audit & Master Template Creation → Pilot Course Proof-of-Concept Sign-Off → Industrialized Batch Restyling Sprints → Multi-LMS Verification.
  5. *Standards & Governance:* Enterprise Brand Token Governance, ISO 9001:2015 Quality Management, WCAG, ADA, and 508 compliance, SCORM 1.2/2004. Platforms: Hexa Studio Theming Pipeline, Storyline 360, Rise, Captivate.
  6. *Industry Use Cases:* Healthcare Merger (Standardizing 180 acquired hospital network compliance courses under a single unified brand), Financial Services (Post-rebrand UI overhaul across 250 modules).
  7. *Scoping FAQs:* Restyling courses across different authoring tools (Storyline, Rise, Lectora, custom HTML); Maintaining source file repositories; Re-testing LMS tracking after skin updates.
  8. *Internal Links:* Content & Flash modernization, Custom eLearning, UI/UX design (Multimedia).
- **Unique Focus:** Systematic, template-driven brand transformation across heterogeneous multi-vendor authoring files.

---

#### Page 14: Localization & 40+ Translation (New Blueprint)
- **Route:** `/services/elearning/localization` | **Status:** Proposed New Blueprint
- **Page Purpose & Audience:** For multinational enterprises deploying global compliance, safety, and operational training to distributed workforces across Europe, Asia-Pacific, the Americas, and the Middle East.
- **Hero Headline:** Global eLearning localization and translation across 40+ languages
- **Supporting Copy:** Ensure consistent global workforce compliance with culturally contextualized digital learning translation, professional native voiceovers, and verified multi-tenant LMS packages.
- **Primary CTA:** Scope a localization project | **Secondary CTA:** View language capabilities
- **Section Outline & Draft Content Direction:**
  1. *Hero:* Cultural resonance, linguistic fidelity, and global enterprise compliance.
  2. *The Enterprise Challenge:* English-only courseware causes poor comprehension and compliance vulnerabilities; literal word-for-word translation creates awkward phrasing; right-to-left layout expansion breaks course UI.
  3. *Core Capabilities:*
     - *Pedagogical & Cultural Adaptation:* Linguistic translation combined with cultural contextualization of idioms, examples, and workplace scenarios.
     - *Multi-Accent Audio & Media Localization:* Professional native voiceover recording, synchronized WebVTT subtitles, and on-screen graphic text replacement.
     - *Right-to-Left (RTL) & Bidirectional Layouts:* Engineering seamless UI layout reflow for Arabic, Hebrew, and Asian character sets without broken text wrapping.
  4. *Delivery Process:* Content String Extraction (XLIFF/XML) → Native Linguistic Translation & In-Country Review → Audio Production & Layout Integration → Multi-Language LMS Staging.
  5. *Standards & Governance:* ISO 17100 Translation Process Guidelines, ISO 9001:2015 Quality Management, WCAG, ADA, and 508 compliance, SCORM/xAPI Multi-Language Manifests. Platforms: Translation Memory Tools, Hexa Studio Localization Pipeline, Storyline 360.
  6. *Industry Use Cases:* Global Retail & Logistics (Deploying code of conduct training in 28 languages across 45 countries), Energy Sector (Multilingual safety training for offshore and international refinery personnel).
  7. *Scoping FAQs:* Managing translation memory to lower costs across future updates; Voiceover recording vs. AI synthetic voice narration; Handling multi-language packaging in a single SCORM file vs. separate language manifests.
  8. *Internal Links:* Custom eLearning, Microlearning, Content modernization.
- **Unique Focus:** End-to-end XML/XLIFF string extraction, cultural contextualization, bidirectional RTL layouts, and multi-tenant packaging.

---

## 6. Governance & Feasibility Review of the 6 Proposed Pages

The six capabilities that currently lack standalone implementations have been audited across content readiness, management confirmation, and technical feasibility:

```
┌───────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                           GOVERNANCE GATEWAY FOR 6 PROPOSED CAPABILITIES                              │
├──────────────────────────┬───────────────────────┬───────────────────────────┬────────────────────────┤
│ Proposed Subpage Route   │ Content That Can Be   │ Requires Management       │ Requires Technical     │
│                          │ Drafted Immediately   │ Confirmation              │ Confirmation (Squad)   │
├──────────────────────────┼───────────────────────┼───────────────────────────┼────────────────────────┤
│ 04. Blended Learning     │ Hybrid curriculum     │ Whether HexaLearn bundles │ Integration with MS    │
│     `/blended-learning`  │ scaffolding, VILT     │ live facilitator delivery │ Teams / Zoom breakout  │
│                          │ slide kits, guides    │ or authoring kits only    │ APIs in custom LMSs    │
├──────────────────────────┼───────────────────────┼───────────────────────────┼────────────────────────┤
│ 06. Gamified Learning    │ Bronze/Silver/Gold    │ Official stance on leader-│ Canvas engine choice   │
│     `/gamified-learning` │ mastery tracks, badge │ board data privacy in EU  │ (Storyline vs Custom   │
│                          │ design, mechanics     │ jurisdictions (GDPR)      │ React WebGL builds)    │
├──────────────────────────┼───────────────────────┼───────────────────────────┼────────────────────────┤
│ 07. 360-Degree Learning  │ Interactive hotspot   │ Commercial pricing model  │ Multimedia squad's     │
│     `/360-degree`        │ pedagogy, SOP embeds, │ for physical site visits  │ WebGL / Three.js       │
│                          │ hazard identification │ and camera capture crews  │ production bandwidth   │
├──────────────────────────┼───────────────────────┼───────────────────────────┼────────────────────────┤
│ 11. AI-Assisted Authoring│ Human-in-the-loop ID  │ Legal position on NDA     │ Which enterprise AI    │
│     `/ai-assisted`       │ governance, prompt    │ client IP and third-party │ APIs are connected     │
│                          │ workflows, QA gating  │ LLM vendor terms of use   │ (Azure OpenAI / etc.)  │
├──────────────────────────┼───────────────────────┼───────────────────────────┼────────────────────────┤
│ 13. Course Rebranding    │ Design token update,  │ Capacity to handle batch  │ Tooling for compiled   │
│     `/course-rebranding` │ player chrome restyle,│ restyling across orphan   │ packages without raw   │
│                          │ typography overhaul   │ legacy authoring formats  │ .story / .fla files    │
├──────────────────────────┼───────────────────────┼───────────────────────────┼────────────────────────┤
│ 14. Localization & 40+   │ XLIFF/XML extraction, │ Contractual roster of     │ RTL layout auto-reflow │
│     `/localization`      │ cultural adaptation,  │ certified LSPs and native │ scripts across complex │
│                          │ multi-language SCORM  │ studio voiceover partners │ Storyline branch trees │
└──────────────────────────┴───────────────────────┴───────────────────────────┴────────────────────────┘
```

### Prohibited Public Claims for Proposed Pages (Hold Until Formally Confirmed)
1. **AI Isolation:** Do not state *"proprietary in-house neural models"* or *"certified zero-data-retention sandbox"* until the engineering team provides architectural proof of the private API bridge.
2. **40+ Languages:** Do not advertise *"guaranteed 40+ languages delivered in-house"* without acknowledging certified translation partner networks.
3. **VR Hardware:** Do not claim *"full WebXR and Oculus/Vision Pro spatial compatibility"* without verified production demos; limit claims strictly to **browser-native panoramic HTML5 / WebGL**.
4. **Gamification:** Avoid claiming *"full enterprise game physics engine"*; describe it accurately as **"tiered scenario mastery gating, points, and branching challenges"**.

---

## 7. Cross-Page Duplication & Differentiation Review

To avoid keyword cannibalization, confusing buyers, or creating redundant pages, the 14 services have been audited for potential overlaps:

| Potential Overlap Area | Conflicting Services | Strategic Boundary & Differentiation |
|---|---|---|
| **Course Creation** | *Custom eLearning* vs. *LXD* vs. *Scenario-Based* | - **Custom eLearning:** The macro, full-lifecycle courseware build (instructional design, HTML5 build, LMS packaging).<br>- **LXD:** The strategic UX/cognitive methodology (persona mapping, cognitive load optimization, learner journey wireframing).<br>- **Scenario-Based:** The specific instructional technique (non-linear branching decision trees, consequence simulation). |
| **Bite-Sized vs. Hybrid** | *Microlearning* vs. *Blended Learning* | - **Microlearning:** Standalone, single-concept 2–5 minute performance support cards and job aids for mobile/point-of-need use.<br>- **Blended Learning:** Longitudinal multi-week hybrid programs harmonizing asynchronous digital modules with live facilitator-led VILT workshops. |
| **Catalog Updates** | *Content Modernization* vs. *Course Rebranding* | - **Content Modernization:** Technical recovery (converting dead Flash SWF files or flat PDFs to responsive HTML5).<br>- **Course Rebranding:** Visual restyling (injecting new corporate brand tokens, player skins, and typography without altering underlying course structure). |
| **Platform Engineering** | *SCORM & xAPI Telemetry* vs. *LMS Integration* vs. *Software LMS Development* | - **SCORM & xAPI:** Focuses on the courseware package side (manifests, suspend_data, cmi5, xAPI statements, and LRS communication).<br>- **LMS Integration:** Focuses on the enterprise platform side (vendor evaluation, historical data migration, Workday/Azure AD SSO connectors).<br>- **Software LMS Development:** Bespoke full-stack cloud software engineering of multi-tenant LMS portals. |
| **Accessibility Testing** | *eLearning Accessibility* vs. *QA Accessibility Testing* | - **eLearning Accessibility:** Focuses on authoring courseware (ARIA tagging, keyboard navigation within Storyline/HTML5, closed captioning, and course VPATs).<br>- **QA Accessibility Testing:** Focuses on enterprise web applications, customer portals, and mobile app code audits using automated Playwright/axe-core regression suites. |

---

## 8. Master Claim-Verification Register

Every capability, technology deliverable, metric, and certification mentioned across the eLearning portfolio has been audited and classified into one of five categories:
1. **Verified:** Supported by existing code, official tests, or company records.
2. **Requires management confirmation:** Plausible, but needs executive confirmation.
3. **Requires technical confirmation:** Feasible, but needs engineering team confirmation.
4. **Proposed positioning:** Strategic value proposition, not yet a codified service.
5. **Remove or rewrite:** Overly absolute, legally risky, or unsupported.

```
┌────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┐
│                                          MASTER CLAIM-VERIFICATION REGISTER                                            │
├────┬─────────────────────────────┬──────────────────────────┬─────────────────────────────┬──────────────┬─────────────┤
│ ID │ Specific Claim in Copy      │ Affected Page(s)         │ Evidence Status in Repo     │ Class        │ Action /    │
│    │                             │                          │                             │              │ Safe Copy   │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C01│ "Zero-defect SCORM & xAPI"  │ Custom eLearning,        │ Mathematically impossible   │ 5. Remove or │ "Verified   │
│    │                             │ SCORM & xAPI, Landing    │ across arbitrary 3rd party  │    rewrite   │ SCORM & xAPI│
│    │                             │                          │ LMS platforms without scope │              │ telemetry"  │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C02│ "Guaranteed 24-hour business│ Service CTA, Quality     │ Creates contractual SLA lia-│ 5. Remove or │ "Prompt     │
│    │ response"                   │ & Security, App.tsx      │ bility for sales leads      │    rewrite   │ response    │
│    │                             │                          │                             │              │ in 1 day"   │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C03│ "Certified VPAT / ACR state-│ Accessibility, QA,       │ Self-disclosed reporting, not│ 5. Remove or │ "Documented │
│    │ ment delivery"              │ Capability Model         │ third-party lab cert        │    rewrite   │ VPAT / ACR  │
│    │                             │                          │                             │              │ statements" │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C04│ "Zero-downtime data & tran- │ LMS Integration          │ Zero downtime across DB     │ 5. Remove or │ "Business   │
│    │ script migration"           │                          │ schemas requires maintenance│    rewrite   │ continuity  │
│    │                             │                          │ windows                     │              │ migration"  │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C05│ "7,400+ modules converted"  │ Content Modernization,   │ Verified in fallback data   │ 1. Verified  │ Retain with │
│    │                             │ Capability Model, Landing│ seed & hook                 │              │ dynamic hook│
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C06│ "ISO 9001:2015 & ISO/IEC    │ Custom eLearning, LMS,   │ Verified corporate certs    │ 1. Verified  │ Standardize │
│    │ 27001:2022 certified"       │ Quality & Security       │ in brand facts fallback     │              │ exact string│
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C07│ "WCAG, ADA, and 508 compli- │ Accessibility, LXD,      │ Mandatory company standard  │ 1. Verified  │ Enforce     │
│    │ ance verification"          │ Custom eLearning         │ global copy baseline        │              │ exact phrase│
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C08│ Client names: Amazon, IKEA, │ Case Studies, Landing    │ Formal written publicity    │ 2. Mgmt      │ Anonymize on│
│    │ USC                         │ Page Section 08          │ clearance unconfirmed       │    confirm   │ public cards│
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C09│ "100% audit clearance across│ Custom eLearning         │ Historical engagement narrative│ 2. Mgmt   │ "Validated  │
│    │ 45,000+ BFSI employees"     │ (AML Compliance)         │ unverified in repo          │    confirm   │ audit trail"│
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C10│ "40% reduction in clinical  │ Custom eLearning         │ Historical engagement metric│ 2. Mgmt      │ Contextual- │
│    │ equipment setup errors"     │ (Healthcare)             │ unverified in repo          │    confirm   │ ize as case │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C11│ "60% faster EV ramp time"   │ Custom eLearning         │ Historical engagement metric│ 2. Mgmt      │ Contextual- │
│    │                             │ (Automotive)             │ unverified in repo          │    confirm   │ ize as case │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C12│ "3.2x increase in 30-day    │ LXD                      │ Metric unverified in repo   │ 2. Mgmt      │ Contextual- │
│    │ product feature adoption"   │ (SaaS Onboarding)        │                             │    confirm   │ ize as case │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C13│ "Zero real-world safety     │ Scenario-Based           │ Overly absolute claim       │ 5. Remove or │ "Measured   │
│    │ violations recorded"        │ (Energy / Utilities)     │                             │    rewrite   │ compliance" │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C14│ "94% daily completion across│ Microlearning            │ Engagement metric           │ 2. Mgmt      │ Contextual- │
│    │ 12,000 deskless workers"    │ (Logistics)              │ unverified in repo          │    confirm   │ ize as case │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C15│ "450 courses in 90 days with│ Content Modernization    │ Engagement metric           │ 2. Mgmt      │ Contextual- │
│    │ 45% cost savings"           │ (Telecom)                │ unverified in repo          │    confirm   │ ize as case │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C16│ "45,000-user LMS migration  │ LMS Integration          │ Engagement narrative        │ 2. Mgmt      │ Contextual- │
│    │ with zero transcript loss"  │ (Healthcare)             │ unverified in repo          │    confirm   │ ize as case │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C17│ "Private enterprise AI data │ AI-Assisted Authoring    │ Requires verification of    │ 3. Tech      │ "Private API│
│    │ isolation & zero retention" │                          │ Azure / Anthropic terms     │    confirm   │ architecture│
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C18│ "Localization across 40+    │ Localization             │ Dependent on LSP partner    │ 2. Mgmt      │ "Major Euro,│
│    │ languages"                  │                          │ subcontracting network      │    confirm   │ Asian & ME" │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C19│ "cmi5 & LTI 1.3 Advantage   │ SCORM & xAPI             │ Standards exist; live squad │ 3. Tech      │ "cmi5 & LTI │
│    │ integration"                │                          │ builds need confirmation    │    confirm   │ runtime"    │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C20│ "Automated SCIM 2.0 user    │ LMS Integration          │ Shared with Software squad; │ 3. Tech      │ "Automated  │
│    │ provisioning"               │                          │ needs squad confirmation    │    confirm   │ user sync"  │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C21│ "Browser-native WebGL 360   │ 360-Degree Learning      │ Standard Three.js, but needs│ 3. Tech      │ "Browser-   │
│    │ without VR hardware"        │                          │ Multimedia squad validation │    confirm   │ based HTML5"│
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C22│ "Hexa Studio proprietary    │ Custom eLearning, Modern-│ Internal framework, not an  │ 4. Proposed  │ "Proprietary│
│    │ authoring pipeline"         │ ization, AI, 360-Degree  │ external licensed product   │    position  │ pipeline"   │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C23│ "Tiered Bronze/Silver/Gold  │ Gamified Learning        │ Instructional design mechanic│ 4. Proposed │ "Tiered     │
│    │ achievement gating"         │                          │ tested in past accounts     │    position  │ mastery"    │
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C24│ "RTL layout adaptation for  │ Localization             │ Technical CSS reflow, needs │ 3. Tech      │ "Bidirect-  │
│    │ Arabic and Hebrew"          │                          │ Storyline testing           │    confirm   │ ional reflow│
├────┼─────────────────────────────┼──────────────────────────┼─────────────────────────────┼──────────────┼─────────────┤
│ C25│ "Vendor-neutral evaluation: │ LMS Integration          │ RFP matrix framework exists;│ 4. Proposed  │ "Objective  │
│    │ Canvas, Moodle, Cornerstone"│                          │ partner status unverified   │    position  │ RFP gap"    │
└────┴─────────────────────────────┴──────────────────────────┴─────────────────────────────┴──────────────┴─────────────┘
```

---

## 9. Substantive Revision Summary & Management Decisions

### 9.1 Page Blueprints Requiring Substantive Revision
1. **Accessibility (`/services/elearning/accessibility`):**
   - *Issue:* Over-reliance on isolated `WCAG 2.1 AA` phrasing and claiming *"Certified Section 508 VPAT delivery"*.
   - *Revision:* Enforce the exact standard phrase **`WCAG, ADA, and 508 compliance`** throughout. Clarify that VPATs are documented compliance reports (ACRs) rather than accredited third-party legal certificates.
2. **LMS Selection & Integration (`/services/elearning/lms-integration`):**
   - *Issue:* Absolute claim of *"zero-downtime data migration"* across complex historical schemas.
   - *Revision:* Replace with *"business-continuity data migration protocols with scheduled cutover windows"*.
3. **Custom eLearning (`/services/elearning/custom-elearning`):**
   - *Issue:* Lowercase title (`Custom elearning development`), outdated `ISO 27001` format, and unverified BFSI audit metrics.
   - *Revision:* Correct title casing to `Custom eLearning development`, update to `ISO 9001:2015 & ISO/IEC 27001:2022`, and soften absolute client metrics.
4. **Scenario-Based eLearning (`/services/elearning/scenario-based`):**
   - *Issue:* Absolute claim of *"zero real-world safety violations"* and dead link to unbuilt `/gamified-learning`.
   - *Revision:* Replace with defensible compliance metrics and update related links to live services.
5. **Content & Flash Modernization (`/services/elearning/content-conversion`):**
   - *Issue:* Lowercase title (`Content & flash modernization`) and isolated compliance phrasing.
   - *Revision:* Correct to `Content & Flash modernization` and update accessibility references.

### 9.2 Key Unsupported Claims to Gate
- **Do not publish absolute zero-failure claims:** ("zero-defect SCORM", "zero-downtime migration", "zero safety violations").
- **Do not publish SLA guarantees:** ("guaranteed 24-hour response").
- **Do not publish named account metrics without written approval:** (Amazon, IKEA, USC, and associated numbers).

### 9.3 Remaining Management Decisions for Arup
1. **Case Study Account Anonymization:** Approve anonymizing Amazon (`Global Technology & Retail Enterprise`), IKEA (`Multinational Home Furnishings Retailer`), and USC (`Premier Research University`) on public cards.
2. **Defensible Terminology Baseline:** Approve replacing "zero-defect SCORM" with "verified SCORM & xAPI telemetry" and "guaranteed 24-hour response" with "prompt response within one business day".
3. **Phased Build of Missing 6 Pages:** Confirm authorization for Developer 2 (Anup) to populate the 6 missing data records in `src/services/elearning/data/elearning.ts` using the blueprints in this document.

---

## 10. Recommended Implementation Sequence for Anup

When Arup authorizes implementation, Developer 2 (Anup) should execute the work in the following sequential phases:

### Phase 1: Existing Live Subpage Refinements (8 Live Pages)
- **Target File:** `src/services/elearning/data/elearning.ts`
- **Actions:**
  1. Fix title casing: Change `Custom elearning development` to `Custom eLearning development` and `Content & flash modernization` to `Content & Flash modernization`.
  2. Standardize all accessibility copy to the mandatory phrase: `WCAG, ADA, and 508 compliance`.
  3. Standardize ISO copy to `ISO 9001:2015 & ISO/IEC 27001:2022`.
  4. Replace absolute claims ("zero-defect", "zero-downtime") with defensible wording.
  5. Expand FAQ entries to 3 high-value questions per service.

### Phase 2: Implementation of the 6 Missing Capability Datasets
- **Target File:** `src/services/elearning/data/elearning.ts`
- **Actions:**
  1. Add full `ServicePageData` records for the 6 missing keys:
     - `blended-learning`
     - `gamified-learning`
     - `360-degree`
     - `ai-assisted`
     - `course-rebranding`
     - `localization`
  2. Register all 6 keys in `ELEARNING_SERVICES_DATA`.
  3. Verify that all 14 menu links in `src/data/navigation.ts` now resolve directly to working `ServicePageTemplate` views without homepage bounces.

### Phase 3: Main Landing Page Service Directory Restructuring
- **Target File:** `src/services/elearning/pages/ElearningLandingPage.tsx`
- **Actions:**
  1. Restructure Section 04 into the **Three Service Clusters** (Learning Design & Pedagogy, Learning Technology & Standards, Content Transformation & Modernization).
  2. Ensure all 8 live pages are featured as primary clickable cards.
  3. Feature the 6 new capabilities as integrated delivery offerings.
  4. Anonymize the client badges in Section 08 (Amazon, IKEA, USC).
  5. Remove all trailing full stops from headings and eliminate em dashes.

### Phase 4: Diagram & Internal Link Rectification
- **Target Files:**
  - `src/services/elearning/components/ElearningHeroEcosystem.tsx`
  - `src/services/elearning/components/ElearningCapabilityModel.tsx`
- **Actions:**
  1. Correct node link on line 32 of `ElearningHeroEcosystem.tsx` from `/custom-elearning` to `/services/elearning/scorm-xapi`.
  2. Update LMS node on line 86 to point to `/services/elearning/lms-integration`.
  3. In `ElearningCapabilityModel.tsx`, connect Stage 06 (Measure) to live routes `/services/elearning/scorm-xapi` and `/services/elearning/accessibility`.
  4. Run `npx tsc --noEmit` and `npm run build` to confirm zero compilation errors.

---
*End of Audit, Validation & Content Architecture Document.*
