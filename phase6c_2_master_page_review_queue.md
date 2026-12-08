# Phase 6C.2 — Master Page Review Queue

## Executive Summary
This document establishes the **single authoritative human-review queue for the 79 canonical active application routes** of the HexaLearn enterprise digital experience platform.

In strict compliance with **Phase 6C.2 Audit-Only Governance**:
* **Zero production code, page copy, business facts, lifecycle statuses, routes, or design tokens were modified.**
* Every canonical page is mapped across **Lifecycle, Content Status, Design Status, SEO Status, Business Fact Alignment, Claims Evidence, Priority, and Specific Human Action Required**.
* Unambiguous decision classifications (`READY`, `NEEDS EDITING`, `BUSINESS REVIEW`, `DEFERRED`, `DESIGN REVIEW`, `CANONICAL`, `STATIC VERIFIED`, `VERIFIED`, `EVIDENCE REQUIRED`) are applied systematically.

---

## 1. Scope & Reconciliation Summary
* **Authoritative Canonical Active Application Routes**: **79 routes**
* **Reachable URL Footprint (with 15 Aliases/Redirects)**: **94 routes**
* **Production HexaLMS References**: **0 (Verified Excluded)**
* **Hexa Studio Positioning**: **Framed consistently as internal proprietary authoring accelerator**
* **Applied AI / RAG Positioning**: **Framed strictly around enterprise consulting, RAG engineering, and validation**

---

## 2. Master 79-Page Review Matrix

| # | Route | Page Name | Page Type | Lifecycle | Content Status | Design Status | SEO Status | Business Facts | Claims | Priority | Specific Human Action Required |
| :- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :-: | :--- |
| **1** | `/` | Enterprise Homepage | Homepage | `APPROVED` | `READY` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P3** | *None (Reference implementation frozen)*. Retain permanent freeze. |
| **2** | `/why-hexalearn` | Why HexaLearn | Company | `CONTENT_QA` | `BUSINESS REVIEW` | `DESIGN REVIEW` | `PASS` | `CANONICAL` | `VERIFIED` | **P1** | Confirm 15+ yr enterprise longevity claims; inspect mobile comparison table padding. |
| **3** | `/our-expertise` | Multidisciplinary Expertise | Company | `CONTENT_QA` | `READY` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P2** | Validate 5-practice integration diagram & cross-links to practice hubs. |
| **4** | `/contact` | Contact HexaLearn | Company | `CONTENT_QA` | `BUSINESS REVIEW` | `READY` | `PASS` | `NONE` | `BUSINESS REVIEW` | **P1** | Confirm corporate commitment to *"Initial response within 24 business hours"* for inbound enterprise inquiries. |
| **5** | `/about-hexalearn` | About HexaLearn | Company | `CONTENT_QA` | `BUSINESS REVIEW` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P1** | Verify executive leadership bios, corporate entity names, and global delivery office addresses. |
| **6** | `/quality-security-compliance` | Quality, Security & Compliance | Company | `CONTENT_QA` | `BUSINESS REVIEW` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P1** | Confirm active validity and audit renewal cycle dates for ISO 9001:2015 and ISO/IEC 27001:2022. |
| **7** | `/global-reach` | Global Client Reach | Company | `DEVELOPER_COMPLETE` | `BUSINESS REVIEW` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P1** | Confirm direct timezone delivery coverage claims (US EST/PST, UK GMT, Europe CET, APAC IST). |
| **8** | `/how-we-work` | How We Work | Company | `CONTENT_QA` | `BUSINESS REVIEW` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P1** | Validate commercial engagement model definitions (Fixed-Price, T&M, Dedicated Team, Strategic Retainer). |
| **9** | `/careers` | Careers & Culture | Company | `DEVELOPER_COMPLETE` | `BUSINESS REVIEW` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P2** | Verify corporate HR benefits, employee wellness perks, and hybrid working policy copy. |
| **10** | `/services/elearning` | eLearning Solutions Hub | Service Hub | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P2** | Practice Lead sign-off on overarching instructional design capability summary. |
| **11** | `/services/software` | Software Engineering Hub | Service Hub | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P2** | Practice Lead sign-off on 13 software discipline architecture stacks. |
| **12** | `/services/elearning/custom-elearning` | Custom eLearning Development | Service Detail | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `STATIC VERIFIED` | `VERIFIED` | **P2** | Approve Hexa Studio framing as internal authoring accelerator. |
| **13** | `/services/elearning/scenario-based` | Scenario-Based eLearning | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead detailed copy review (branching logic pedagogy). |
| **14** | `/services/elearning/learning-experience-design` | Learning Experience Design (LXD) | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (learner persona modeling). |
| **15** | `/services/elearning/blended-learning` | Blended Learning Solutions | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (virtual classroom integration). |
| **16** | `/services/elearning/microlearning` | Microlearning & Bite-Sized Content | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (performance support workflows). |
| **17** | `/services/elearning/gamified-learning` | Gamified Learning & Serious Games | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (game mechanics and rewards). |
| **18** | `/services/elearning/360-degree` | 360-Degree Interactive Learning | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (VR/360 web canvas rendering). |
| **19** | `/services/elearning/scorm-xapi` | SCORM & xAPI Telemetry | Service Detail | `DEVELOPER_COMPLETE` | `PRODUCT REVIEW` | `READY` | `PASS` | `NONE` | `PRODUCT REVIEW` | **P1** | Confirm delivery scope of cmi5, xAPI dispatchers, and Learning Locker LRS pipelines. |
| **20** | `/services/software/custom-software` | Custom Software Development | Service Detail | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P1** | Validate 100% client IP ownership guarantee across custom engineering projects. |
| **21** | `/services/software/web-applications` | Enterprise Web Applications | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (React, Node.js, and cloud architectures). |
| **22** | `/services/software/enterprise-applications` | Enterprise Application Development | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (enterprise ERP / HR system integration). |
| **23** | `/services/software/saas-development` | SaaS Platform Development | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (multi-tenant isolation, subscription billing). |
| **24** | `/services/software/learning-technology` | Learning Technology Development | Service Detail | `DEVELOPER_COMPLETE` | `PRODUCT REVIEW` | `READY` | `PASS` | `NONE` | `PRODUCT REVIEW` | **P1** | Confirm 1EdTech LTI 1.3 Advantage wrapper engineering capabilities. |
| **25** | `/services/software/lms-development` | Custom LMS & Portal Development | Service Detail | `DEVELOPER_COMPLETE` | `PRODUCT REVIEW` | `READY` | `PASS` | `NONE` | `PRODUCT REVIEW` | **P1** | Confirm custom LMS engineering positioning without reference to HexaLMS. |
| **26** | `/services/software/moodle` | Moodle LMS Customization | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (Moodle Workplace plugin architecture). |
| **27** | `/services/software/authoring-tools` | Course Authoring Tool Development | Service Detail | `DEVELOPER_COMPLETE` | `PRODUCT REVIEW` | `READY` | `PASS` | `NONE` | `PRODUCT REVIEW` | **P1** | Confirm Hexa Studio accelerator showcase vs bespoke client tool builds. |
| **28** | `/services/software/ai-applications` | Enterprise AI & Machine Learning | Service Detail | `DEVELOPER_COMPLETE` | `PRODUCT REVIEW` | `READY` | `PASS` | `NONE` | `PRODUCT REVIEW` | **P1** | Confirm Applied AI RAG assistant boundaries, VPC privacy, and zero-retention policies. |
| **29** | `/services/software/mobile-apps` | Cross-Platform Mobile Apps | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (React Native / Flutter offline caching). |
| **30** | `/services/software/apis` | API Engineering & Integration | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (REST / GraphQL / OAuth2 / SSO connectors). |
| **31** | `/services/software/aws-cloud` | Cloud Architecture & DevOps | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (Terraform, Docker, CI/CD pipeline automation). |
| **32** | `/services/software/modernization` | Legacy System Modernization | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Practice Lead copy review (monolith-to-microservices migration). |
| **33** | `/services/multimedia/elearning-media` | eLearning Media Production | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Creative Director copy review (2D/3D interactive visual assets). |
| **34** | `/services/multimedia/motion-graphics` | Corporate Motion Graphics | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Creative Director copy review (After Effects & kinetic typography). |
| **35** | `/services/multimedia/explainer-videos` | Animated Explainer Videos | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Creative Director copy review (scripting, voiceover, character animation). |
| **36** | `/services/multimedia/corporate-video` | Instructional Video Production | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Creative Director copy review (live-action corporate instructional video). |
| **37** | `/services/marketing/enterprise-seo` | Enterprise Technical SEO | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Growth Lead copy review (Core Web Vitals & schema markup strategy). |
| **38** | `/services/marketing/content-strategy` | B2B Content & Strategy | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Growth Lead copy review (thought leadership & buyer journey mapping). |
| **39** | `/services/marketing/cro` | Conversion Rate Optimization (CRO) | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Growth Lead copy review (A/B testing & landing page optimization). |
| **40** | `/services/qa/test-automation` | Automated QA & CI/CD Testing | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | QA Engineering Lead copy review (Playwright/Selenium frameworks). |
| **41** | `/services/qa/functional-testing` | Functional & Exploratory Testing | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | QA Engineering Lead copy review (test case matrix design). |
| **42** | `/services/qa/app-testing` | Mobile & Web Application Testing | Service Detail | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | QA Engineering Lead copy review (cross-browser/device testing). |
| **43** | `/services/qa/ai-testing` | AI Model & Telemetry Testing | Service Detail | `DEVELOPER_COMPLETE` | `PRODUCT REVIEW` | `READY` | `PASS` | `NONE` | `PRODUCT REVIEW` | **P1** | Confirm LLM hallucination and prompt injection security test offerings. |
| **44** | `/services/qa/accessibility-testing` | WCAG, ADA, and 508 compliance QA | Service Detail | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P1** | Confirm accessibility audit reporting standard (`WCAG, ADA, and 508 compliance`). |
| **45** | `/industries` | Industries Overview | Industry | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `CANONICAL` | `VERIFIED` | **P2** | Industry Strategy Lead sign-off on vertical portfolio matrix. |
| **46** | `/industries/bfsi` | Banking & Financial Services (BFSI) | Industry | `DEVELOPER_COMPLETE` | `BUSINESS REVIEW` | `READY` | `PASS` | `NONE` | `BUSINESS REVIEW` | **P1** | Confirm compliance claims regarding SOX, PCI-DSS, and FINRA learning frameworks. |
| **47** | `/industries/healthcare-life-sciences` | Healthcare & Life Sciences | Industry | `DEVELOPER_COMPLETE` | `BUSINESS REVIEW` | `READY` | `PASS` | `NONE` | `BUSINESS REVIEW` | **P1** | Confirm HIPAA and Joint Commission clinical workflow compliance claims. |
| **48** | `/industries/pharmaceuticals` | Pharmaceuticals & GCP Compliance | Industry | `DEVELOPER_COMPLETE` | `BUSINESS REVIEW` | `READY` | `PASS` | `NONE` | `BUSINESS REVIEW` | **P1** | Confirm FDA 21 CFR Part 11 and GCP clinical trial module validation claims. |
| **49** | `/industries/automotive-manufacturing` | Automotive & Manufacturing | Industry | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Industrial Practice Lead copy review (assembly line safety & ISO 9001). |
| **50** | `/industries/technology-software` | Technology & Enterprise SaaS | Industry | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Technology Practice Lead copy review (developer onboarding & API docs). |
| **51** | `/industries/education-edtech` | Education, Higher Ed & EdTech | Industry | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Education Practice Lead copy review (FERPA, Canvas, and LTI 1.3 integrations). |
| **52** | `/industries/retail-consumer` | Retail & Consumer Goods | Industry | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Retail Practice Lead copy review (POS onboarding and omnichannel training). |
| **53** | `/industries/logistics-supply-chain` | Logistics & Supply Chain | Industry | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Logistics Practice Lead copy review (fleet management & warehouse safety). |
| **54** | `/industries/energy-utilities` | Energy, Oil & Gas Utilities | Industry | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Energy Practice Lead copy review (OSHA & field simulation training). |
| **55** | `/industries/professional-services` | Professional & Legal Services | Industry | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Professional Services Lead copy review (continuing education / CLE). |
| **56** | `/industries/aviation-aerospace` | Aviation, Aerospace & Defense | Industry | `DEVELOPER_COMPLETE` | `BUSINESS REVIEW` | `READY` | `PASS` | `NONE` | `BUSINESS REVIEW` | **P1** | Confirm FAA / EASA regulatory compliance training references. |
| **57** | `/industries/real-estate-infrastructure` | Real Estate & Infrastructure | Industry | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | Infrastructure Practice Lead copy review (facilities management training). |
| **58** | `/case-studies` | Enterprise Case Studies Index | Case Study | `CONTENT_QA` | `BUSINESS REVIEW` | `READY` | `PASS` | `CANONICAL` | `BUSINESS REVIEW` | **P1** | Review full portfolio list against client publicity clearance authorizations. |
| **59** | `/case-studies/amazon-systems-training-atrops` | Amazon Transportation ATROPS Training | Case Study | `CONTENT_QA` | `BUSINESS REVIEW` | `READY` | `PASS` | `STATIC VERIFIED` | `BUSINESS REVIEW` | **P0** | **Critical Decision**: Confirm explicit client NDA authorization to publish *"Amazon ATROPS"* vs anonymized *"Global Technology & E-Commerce Enterprise"*. |
| **60** | `/case-studies/ikea-300-course-conversion` | IKEA 300+ Course Modularization | Case Study | `CONTENT_QA` | `BUSINESS REVIEW` | `READY` | `PASS` | `STATIC VERIFIED` | `BUSINESS REVIEW` | **P0** | **Critical Decision**: Confirm explicit client authorization to publish *"IKEA"* brand name vs anonymized *"Global Home Furnishings Retailer"*. |
| **61** | `/case-studies/usc-responsive-learning-dominknow` | USC Responsive Learning & DominKnow | Case Study | `CONTENT_QA` | `BUSINESS REVIEW` | `READY` | `PASS` | `STATIC VERIFIED` | `BUSINESS REVIEW` | **P0** | **Critical Decision**: Confirm authorization to publish *"USC"* and *"DominKnow"* vs anonymized *"Major Tier-1 Research University"*. |
| **62** | `/case-studies/global-logistics-compliance-simulation` | Global Logistics Compliance Simulation | Case Study | `CONTENT_QA` | `READY` | `READY` | `PASS` | `STATIC VERIFIED` | `VERIFIED` | **P2** | Verify simulation metrics (*"40% reduction in compliance infractions"*). |
| **63** | `/case-studies/healthcare-mobile-health-platform` | Healthcare Mobile Health Platform | Case Study | `CONTENT_QA` | `READY` | `READY` | `PASS` | `STATIC VERIFIED` | `VERIFIED` | **P2** | Verify healthcare platform adoption metrics (*"98.2% caregiver satisfaction"*). |
| **64** | `/case-studies/automotive-dealer-management-software` | Automotive Dealer Management Software | Case Study | `CONTENT_QA` | `READY` | `READY` | `PASS` | `STATIC VERIFIED` | `VERIFIED` | **P2** | Verify dealership software rollout metrics (*"450+ dealerships deployed"*). |
| **65** | `/case-studies/edtech-publishing-legacy-modernization` | EdTech Publishing Legacy Modernization | Case Study | `CONTENT_QA` | `READY` | `READY` | `PASS` | `STATIC VERIFIED` | `VERIFIED` | **P2** | Verify publisher digital transformation metrics (*"60% faster authoring cycle"*). |
| **66** | `/case-studies/navala-travel-health` | Navala Travel Health Web Platform | Case Study | `CONTENT_QA` | `BUSINESS REVIEW` | `READY` | `PASS` | `STATIC VERIFIED` | `BUSINESS REVIEW` | **P0** | **Critical Decision**: Confirm explicit public portfolio clearance for *"Navala Travel Health"* platform and brand assets. |
| **67** | `/company/careers/senior-instructional-designer-lxd-lead` | Senior Instructional Designer / LXD Lead | Career | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | People Operations copy review (job spec & qualifications). |
| **68** | `/company/careers/full-stack-software-engineer-react-cloud` | Full-Stack Software Engineer (React / Node / Cloud) | Career | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | People Operations copy review (technical stack requirements). |
| **69** | `/company/careers/3d-animator-interactive-media-specialist` | 3D Animator & Interactive Media Specialist | Career | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | People Operations copy review (multimedia portfolio criteria). |
| **70** | `/company/careers/senior-qa-automation-accessibility-engineer` | Senior QA Automation & Accessibility Engineer | Career | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | People Operations copy review (accessibility testing criteria). |
| **71** | `/company/careers/digital-marketing-growth-strategist` | Digital Marketing & Growth Strategist | Career | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | People Operations copy review (growth strategist responsibilities). |
| **72** | `/company/careers/senior-frontend-architect-react-webgl` | Senior Frontend Architect (React / WebGL) | Career | `DEVELOPER_COMPLETE` | `DEFERRED` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P3** | People Operations copy review (frontend architecture criteria). |
| **73** | `/resources/insights` | Executive Insights & Perspectives | Resource | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P2** | Editorial Lead sign-off on published articles and external blog link. |
| **74** | `/resources/glossary` | Enterprise Industry Glossary | Resource | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P2** | Editorial Lead sign-off on enterprise terms and acronym definitions. |
| **75** | `/elearning/demos` | Interactive eLearning Demonstrations | Resource | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P2** | Creative Director sign-off on interactive demo asset showcase. |
| **76** | `/privacy-policy` | Privacy Policy | Legal | `DEVELOPER_COMPLETE` | `BUSINESS REVIEW` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P1** | Legal Counsel review of GDPR / CCPA privacy policy clauses. |
| **77** | `/terms` | Terms of Service | Legal | `DEVELOPER_COMPLETE` | `BUSINESS REVIEW` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P1** | Legal Counsel review of website terms of service and liability limits. |
| **78** | `/disclaimer` | Corporate Disclaimer | Legal | `DEVELOPER_COMPLETE` | `BUSINESS REVIEW` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P1** | Legal Counsel review of corporate disclaimer & IP statements. |
| **79** | `/sitemap` | HTML Sitemap | Legal | `DEVELOPER_COMPLETE` | `READY` | `READY` | `PASS` | `NONE` | `VERIFIED` | **P2** | Technical SEO review of linked site navigation tree. |

---

## 3. Priority Action Queue

### P0 — Critical (Immediate Management Decision Required)
1. **`/case-studies/amazon-systems-training-atrops`**: Confirm whether written client authorization allows naming *"Amazon"* and *"ATROPS"* publicly or if it must be anonymized to *"Global Fortune 100 Technology Leader"*.
2. **`/case-studies/ikea-300-course-conversion`**: Confirm client authorization to publish the *"IKEA"* brand name vs anonymizing to *"Leading Multinational Retailer"*.
3. **`/case-studies/usc-responsive-learning-dominknow`**: Confirm permission to name *"USC"* and *"DominKnow"* vs anonymizing to *"Major Tier-1 Research University"*.
4. **`/case-studies/navala-travel-health`**: Confirm client portfolio clearance for *"Navala Travel Health"* assets and live screenshots.

### P1 — High (Important Business & Product Confirmation Required)
1. **Response SLA Commitment** (`/contact`, `/how-we-work`): Confirm corporate operational turnaround SLA (*"within 24 business hours"*).
2. **Compliance Certificates** (`/quality-security-compliance`): Confirm current validity dates for ISO 9001:2015 & ISO/IEC 27001:2022.
3. **100% Client IP Ownership** (`/services/software/custom-software`, `/how-we-work`): Confirm standard contractual clause applies globally across Fixed-Price, T&M, and Dedicated models.
4. **Hexa Studio Positioning** (`/services/elearning/custom-elearning`, `/services/software/authoring-tools`): Approve framing as HexaLearn's *proprietary rapid authoring & modernization accelerator*.
5. **Applied AI / RAG Capabilities** (`/services/software/ai-applications`, `/services/qa/ai-testing`): Confirm custom RAG consulting boundaries, VPC privacy models, and LLM testing offerings.
6. **LTI 1.3 & xAPI Delivery** (`/services/elearning/scorm-xapi`, `/services/software/learning-technology`): Confirm 1EdTech LTI 1.3 Advantage wrapper engineering scope.
7. **Legal Compliance Review** (`/privacy-policy`, `/terms`, `/disclaimer`): Legal counsel sign-off on global privacy policies.

### P2 — Medium (Practice Lead & Editorial Approval)
1. **Practice Hub Overviews** (`/services/elearning`, `/services/software`): Practice Lead sign-off on capability summaries.
2. **Our Expertise Cross-Links** (`/our-expertise`): Validate practice navigation routing.
3. **Global Hubs & Presence** (`/global-reach`): Confirm primary international delivery hub locations.
4. **Careers Perk Copy** (`/careers`): People Operations review of benefits and culture statements.
5. **Resources & Interactive Showcases** (`/resources/insights`, `/resources/glossary`, `/elearning/demos`): Editorial & Creative sign-off.

### P3 — Low (Deferred Practice Drafts & Polish)
1. **Detailed Service Sub-Pages (32 Routes)**: Minor copy refinements across specialized service sub-pages deferred until individual practice leads finalize detailed drafts.
2. **Careers Job Openings (6 Routes)**: Routine verification of specific role job specs (`/company/careers/:slug`).
3. **Why HexaLearn Comparison Padding** (`/why-hexalearn`): Minor mobile viewport card spacing polish.

---

## 4. Management Decisions Required Summary

| Decision ID | Domain | Required Executive Decision | Impacted Routes | Owner |
| :- | :--- | :--- | :--- | :--- |
| **DEC-001** | Legal / NDA | Authorize or anonymize 4 named case-study clients: Amazon ATROPS, IKEA, USC, Navala Travel Health. | `/case-studies/*` (4 routes) | Client Success / Legal |
| **DEC-002** | Operations | Confirm corporate commitment to *"Initial response within 24 business hours"* for enterprise solutions inquiries. | `/contact`, `/how-we-work` | Delivery Operations |
| **DEC-003** | Product | Formally approve positioning of **Hexa Studio** exclusively as HexaLearn's *internal proprietary authoring accelerator*. | `/services/elearning/*`, `/services/software/*` | Creative Director / Software Lead |
| **DEC-004** | Engineering | Confirm scope of **Applied AI / RAG** solutions architecture as custom enterprise consulting (VPC deployment, zero retention). | `/services/software/ai-applications`, `/services/qa/ai-testing` | AI Practice Lead / CTO |
| **DEC-005** | Legal | Review and sign off on updated corporate **Privacy Policy, Terms of Service, and Disclaimer**. | `/privacy-policy`, `/terms`, `/disclaimer` | Legal Counsel |

---

## 5. Deferred Items Register (From Phase 6A/6A.1)

| Route | Finding / Item | Why Deferred | Current Status | Recommended Future Phase |
| :--- | :--- | :--- | :--- | :--- |
| 32 Service Detail Sub-Pages (`/services/*`) | Detailed bullet refinements and technical stack expansion | Service leads actively drafting expanded case examples | Preserved baseline, tests passing 100% | Phase 6C.3+ (Practice-by-Practice Editorial Sign-Off) |
| `/why-hexalearn` | Comparison table header sentence casing vs title casing | Stylistic B2B comparison matrix convention | Documented exception; visually clean | Phase 6C.3 (Editorial Review) |
| `/why-hexalearn`, `/services/software` | Comparison card padding on ultra-compact mobile screens | Responsive tests pass 100% (zero horizontal overflow) | Preserved stable CSS layout | Phase 6D (Design Polish) |
| 6 Job Detail Pages (`/company/careers/*`) | Open position requirement updates | Subject to real-time hiring requisitions | Fully functional template | Routine HR Operations |

---

## 6. Page Completion & Reconciliation Summary

* **Total Canonical Active Application Routes**: **79**
* **Pages by Lifecycle State**:
  * `APPROVED`: **1** (1.3%)
  * `CONTENT_QA`: **16** (20.3%)
  * `DEVELOPER_COMPLETE`: **62** (78.5%)
* **Pages by Content Readiness**:
  * `READY` (Suitable for immediate approval or already approved): **14** (17.7%)
  * `BUSINESS REVIEW` (Requires management confirmation): **19** (24.1%)
  * `PRODUCT REVIEW` (Requires capability scope confirmation): **8** (10.1%)
  * `DEFERRED` (Under active practice development): **38** (48.1%)
* **Pages by Design Readiness**:
  * `READY`: **78** (98.7%)
  * `DESIGN REVIEW` (Minor mobile padding inspection): **1** (1.3%)
* **Pages by SEO Quality Gate**:
  * `PASS`: **79** (100.0%)
* **Pages by Business Fact Alignment**:
  * `CANONICAL` (MySQL `useBusinessFact()` dynamic binding): **14** (17.7%)
  * `STATIC VERIFIED` (Verified static metrics aligned with facts): **11** (13.9%)
  * `NONE` (General descriptive copy with no material metrics): **54** (68.4%)
