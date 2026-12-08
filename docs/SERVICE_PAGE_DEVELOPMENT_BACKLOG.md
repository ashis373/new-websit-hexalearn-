# Master Service Page Development Backlog

**Document:** `docs/SERVICE_PAGE_DEVELOPMENT_BACKLOG.md`  
**Status:** Approved Source of Truth for Page Development  
**Owner:** Arup (Platform & Common Architecture Owner)  
**Applies to:** Domain Developers 1–5  
**Scope:** 27 Confirmed Missing Service Pages across HexaLearn Public Website  

---

# 1. Purpose

This document establishes the single master development backlog and developer ownership matrix for implementing the **27 missing service pages** identified in the confirmed HexaLearn Information Architecture inventory.

### Principles of Ownership & Architecture:
- **Navigation defines which service pages are required:** Menu hierarchy and canonical URLs in `src/data/navigation.ts` are the governing specifications.
- **Domain data defines page content:** Service propositions, pain points, offerings, processes, and tech stacks live inside isolated domain data layers.
- **Domain folders define developer ownership:** Each developer works only within their designated `src/services/<domain>/**` boundary.
- **Common infrastructure remains protected:** Central routing, navigation, templates, global styles, tokens, and telemetry remain strictly controlled and read-only.

---

# 2. Development Rules

### Rule 1: Domain isolation
Each developer works exclusively inside their assigned domain folder:
- Developer 1: `src/services/software/**`
- Developer 2: `src/services/elearning/**`
- Developer 3: `src/services/multimedia/**`
- Developer 4: `src/services/digital-marketing/**`
- Developer 5: `src/services/qa/**`

### Rule 2: Common infrastructure is protected
Developers must NOT modify:
- `src/App.tsx`
- `src/main.tsx`
- `src/styles/**`
- `src/components/layout/**`
- `src/components/templates/**`
- `src/data/navigation.ts`
- `src/data/seoRegistry.ts`
- `src/data/priorityServices.ts`
- `src/services/seo.ts`
- `src/services/telemetry.ts`
- Shared forms (`src/components/forms/**`)
- Shared components (`src/components/ui/**`)
- Shared global UI / layouts

### Rule 3: Stop if a protected change is required
If a page cannot be implemented without modifying a protected/common file:
**STOP.** Do not work around the restriction or create duplicate copies. Report the required change to Arup for review and integration.

### Rule 4: No cross-domain changes
A developer must never create, modify, or delete files belonging to another domain.

### Rule 5: No visual redesign of common infrastructure
Do not modify Header, Footer, navigation, global CSS, design tokens, animations, templates, or other shared infrastructure.

### Rule 6: Existing URLs must remain unchanged
Do not rename, remove, redirect, or restructure existing canonical URLs defined in the navigation.

### Rule 7: Strict sentence case
All page content must follow the website's sentence case rule across all headings (H1, H2, H3), tabs, card titles, labels, buttons, list bullets, paragraph headings, and metadata.

### Rule 8: No fabricated claims
Never invent client names, client logos, statistics, certifications, awards, project outcomes, performance metrics, or AI capabilities. If verified evidence is unavailable, communicate technical and delivery capability cleanly without making unsupported claims.

---

# 3. Page Development Model

The 27 backlog items fall into two implementation categories:

1. **Standard Service Pages (24 pages):**
   - Built primarily by defining dedicated service records in `src/services/<domain>/data/<domain>.ts` consumed by the shared `ServicePageTemplate.tsx`.
   - Domain-specific diagrams or bespoke visual widgets may be developed in `src/services/<domain>/components/` and integrated cleanly.
   - **Do not force every page into an identical visual structure:** Use varied content rhythms, interactive models, and domain-appropriate technical diagrams.

2. **Practice Hub Pages (3 pages):**
   - `Multimedia & Creative Practice Hub` (`/services/multimedia-creative`)
   - `Digital Growth Practice Hub` (`/services/digital-marketing`)
   - `QA Quality Engineering Practice Hub` (`/services/qa-quality-engineering`)
   - Built as dedicated domain page components in `src/services/<domain>/pages/` with interactive capability visualizers, practice ecosystems, and domain-specific entry points.

---

# 4. Page Requirements

Every new service page implementation must provide:

### Content
- **Business problem:** Recognizable enterprise operational or pedagogical friction.
- **Business context:** Why current off-the-shelf or fragmented approaches fail.
- **Service proposition:** Clear, authoritative statement of what HexaLearn delivers.
- **Capabilities & deliverables:** Concrete technical outputs and architectural deliverables.
- **Approach & methodology:** Structured, transparent delivery stages.
- **Technical/delivery depth:** Explicit frameworks, standards, platforms, and compliance protocols.
- **Expected business value:** Measurable operational, compliance, or learning outcomes.
- **Relevant proof:** Verified use cases or structured scenarios (no fabricated statistics).
- **Related capabilities:** 2–3 contextual cross-practice links.
- **Enterprise CTA:** Canonical action (`Start a conversation`).

### UX & Accessibility
- Clear hierarchy with exactly one semantic H1.
- Logical narrative progression from problem to proof.
- Responsive reflow across desktop, tablet, and mobile (no horizontal overflow, no forced `<br />` hacks).
- WCAG 2.1 AA compliance (keyboard accessibility, focus indicators, contrast, descriptive alt text).

### Visual Direction
- Every page must have an intentional, domain-specific visual concept.
- Avoid repetitive card grids, wall-of-text sections, and generic stock illustrations.

### SEO
- Integrated through the existing centralized SEO architecture. Domain developers supply route-aware metadata to Arup for registry synchronization.

---

# 5. Domain Visual Language

### Software
- **Focus:** Architecture blueprints, cloud systems, integration pipelines, API topologies, data flow, engineering depth, microservices scalability, and ISO 27001 data isolation.
- **Avoid:** Generic software code snippets or unsorted technology logo walls.

### eLearning
- **Focus:** Learner journeys, cognitive pedagogy, branching scenario flows, interactive engagement models, SCORM/xAPI telemetry, and WCAG 2.1 AA accessibility.
- **Avoid:** Generic course catalog cards or static textbook layout.

### Multimedia
- **Focus:** Creative production pipelines, storyboard sequences, 3D mechanical breakdown, visual motion systems, and digital asset transformations.
- **Avoid:** Repetitive decorative stock photography.

### Digital Marketing
- **Focus:** Enterprise search visibility, Generative Engine Optimization (GEO), technical site crawl architectures, topical authority clusters, and B2B conversion pathways.
- **Avoid:** Generic agency dashboards without narrative purpose.

### QA & Testing
- **Focus:** Shift-left test automation, CI/CD quality gates, real-device test matrices, compliance governance, test coverage models, and AI model verification.
- **Avoid:** Monolithic checklist tables without context.

---

# 6. Individual Page Backlog (27 Pages)

---

## 6.1 Developer 1: Software Engineering (5 Pages)

### Page 01: Web Application Development
- **Owner:** Developer 1 (Software)
- **URL:** `/services/software/web-applications`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `software.ts`.
- **Implementation Target:** `src/services/software/data/software.ts` (`web-applications` key)
- **Data Requirement:** Add complete `ServicePageData` record to `SOFTWARE_SERVICES_DATA`.
- **Visual Direction:**
  - Modern full-stack architecture diagram (SPA/SSR frontend + containerized microservices).
  - High-throughput API data flow visualization.
  - Interactive scalability and performance benchmark card.
- **Narrative Direction:**
  - Legacy web app scalability limits → cloud-native React/Node enterprise architectures → iterative agile sprint delivery → high-concurrency reliability and ISO security → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 02: SaaS Architecture Development
- **Owner:** Developer 1 (Software)
- **URL:** `/services/software/saas-development`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `software.ts`.
- **Implementation Target:** `src/services/software/data/software.ts` (`saas-development` key)
- **Data Requirement:** Add complete `ServicePageData` record to `SOFTWARE_SERVICES_DATA`.
- **Visual Direction:**
  - Multi-tenant data isolation diagram (Shared compute vs isolated database models).
  - Subscription billing and automated tenant provisioning lifecycle flow.
  - Cloud elasticity and auto-scaling topology.
- **Narrative Direction:**
  - Challenges of single-tenant codebase sprawl → scalable multi-tenant SaaS engineering → role-based access control and tenant metering → enterprise SLA assurance → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 03: Learning Technology Development
- **Owner:** Developer 1 (Software)
- **URL:** `/services/software/learning-technology`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `software.ts`.
- **Implementation Target:** `src/services/software/data/software.ts` (`learning-technology` key)
- **Data Requirement:** Add complete `ServicePageData` record to `SOFTWARE_SERVICES_DATA`.
- **Visual Direction:**
  - EdTech ecosystem integration diagram (LMS, LRS, LTI 1.3 tools, HRIS).
  - High-concurrency learner assessment engine architecture.
  - Telemetry pipeline from interactive courseware to central analytics.
- **Narrative Direction:**
  - Standard LMS platforms unable to support bespoke pedagogical workflows → custom EdTech engine engineering → LTI standard compliance and real-time grading pipelines → scalable institutional deployment → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 04: Moodle LMS Customization & Plugins
- **Owner:** Developer 1 (Software)
- **URL:** `/services/software/moodle`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `software.ts`.
- **Implementation Target:** `src/services/software/data/software.ts` (`moodle` key)
- **Data Requirement:** Add complete `ServicePageData` record to `SOFTWARE_SERVICES_DATA`.
- **Visual Direction:**
  - Moodle custom theme UI/UX transformation preview.
  - Bespoke plugin architecture stack (Activity modules, custom authentication, local plugins).
  - High-availability cloud Moodle cluster topology.
- **Narrative Direction:**
  - Outdated default Moodle UI and missing enterprise workflow hooks → deep PHP/database plugin customization and modern front-end theming → seamless SSO/HRIS sync → zero-downtime upgrades → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 05: Legacy Software Modernization
- **Owner:** Developer 1 (Software)
- **URL:** `/services/software/modernization`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `software.ts`.
- **Implementation Target:** `src/services/software/data/software.ts` (`modernization` key)
- **Data Requirement:** Add complete `ServicePageData` record to `SOFTWARE_SERVICES_DATA`.
- **Visual Direction:**
  - Monolith-to-microservices strangler fig migration sequence.
  - Legacy technical debt risk matrix.
  - Automated data migration and schema refactoring pipeline.
- **Narrative Direction:**
  - Legacy codebases causing security risks, sluggish performance, and soaring maintenance costs → risk-mitigated phased re-architecting → cloud-native refactoring without business downtime → long-term agility → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

## 6.2 Developer 2: eLearning & Learning Experience Design (6 Pages)

### Page 06: Blended Learning Solutions
- **Owner:** Developer 2 (eLearning)
- **URL:** `/services/elearning/blended-learning`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `elearning.ts`.
- **Implementation Target:** `src/services/elearning/data/elearning.ts` (`blended-learning` key)
- **Data Requirement:** Add complete `ServicePageData` record to `ELEARNING_SERVICES_DATA`.
- **Visual Direction:**
  - Synchronous vs asynchronous learning pathway sequence.
  - Virtual Instructor-Led Training (VILT) + digital self-paced asset integration model.
  - Practical job aid and reinforcement timeline.
- **Narrative Direction:**
  - Disconnect between classroom instruction and on-the-job application → integrated multi-modal learning architecture → blended digital checkpoints and cohort collaboration → measurable workplace behavior change → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 07: Gamified Learning and Serious Games
- **Owner:** Developer 2 (eLearning)
- **URL:** `/services/elearning/gamified-learning`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `elearning.ts`.
- **Implementation Target:** `src/services/elearning/data/elearning.ts` (`gamified-learning` key)
- **Data Requirement:** Add complete `ServicePageData` record to `ELEARNING_SERVICES_DATA`.
- **Visual Direction:**
  - Serious game mechanics breakdown (Badges, leaderboards, narrative branching, resource constraints).
  - Intrinsic vs extrinsic motivation pedagogy framework.
  - Interactive scenario challenge progression matrix.
- **Narrative Direction:**
  - Compliance boredom and passive click-through fatigue → goal-oriented serious games and cognitive challenge loops → experiential mastery through consequence-driven play → high-retention enterprise training → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 08: 360-Degree Interactive eLearning
- **Owner:** Developer 2 (eLearning)
- **URL:** `/services/elearning/360-degree`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `elearning.ts`.
- **Implementation Target:** `src/services/elearning/data/elearning.ts` (`360-degree` key)
- **Data Requirement:** Add complete `ServicePageData` record to `ELEARNING_SERVICES_DATA`.
- **Visual Direction:**
  - Spatial hotspot exploration interface mockup.
  - Immersive hazard identification workflow.
  - Browser-based WebGL/HTML5 360 viewer compatibility matrix (No bulky VR hardware needed).
- **Narrative Direction:**
  - High expense and safety hazards of physical facility walkthroughs → photorealistic 360-degree interactive environment simulations → exploratory branching hotspots → cost-effective situational readiness → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 09: AI-Assisted eLearning Authoring
- **Owner:** Developer 2 (eLearning)
- **URL:** `/services/elearning/ai-assisted`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `elearning.ts`.
- **Implementation Target:** `src/services/elearning/data/elearning.ts` (`ai-assisted` key)
- **Data Requirement:** Add complete `ServicePageData` record to `ELEARNING_SERVICES_DATA`.
- **Visual Direction:**
  - AI-accelerated instructional design workflow (Prompt → Curriculum Draft → SME Review → SCORM Package).
  - Human-in-the-loop pedagogical governance model.
  - Dynamic translation and assessment generation pipeline.
- **Narrative Direction:**
  - Long authoring timelines and rising content development costs → AI-augmented rapid curriculum scaffolding paired with expert human instructional design → accelerated time-to-market without compromising pedagogical rigor → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 10: Course Rebranding and Restyling
- **Owner:** Developer 2 (eLearning)
- **URL:** `/services/elearning/course-rebranding`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `elearning.ts`.
- **Implementation Target:** `src/services/elearning/data/elearning.ts` (`course-rebranding` key)
- **Data Requirement:** Add complete `ServicePageData` record to `ELEARNING_SERVICES_DATA`.
- **Visual Direction:**
  - Before/after course visual overhaul comparison showcase.
  - Global brand design token injection pipeline across multi-course libraries.
  - Responsive mobile modernization grid.
- **Narrative Direction:**
  - Outdated corporate branding and inconsistent typography across legacy training libraries → rapid programmatic rebranding and UI redesign → brand compliance and modern multi-device aesthetics → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 11: Localization & 40+ Translation
- **Owner:** Developer 2 (eLearning)
- **URL:** `/services/elearning/localization`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `elearning.ts`.
- **Implementation Target:** `src/services/elearning/data/elearning.ts` (`localization` key)
- **Data Requirement:** Add complete `ServicePageData` record to `ELEARNING_SERVICES_DATA`.
- **Visual Direction:**
  - Multi-language XML/XLIFF translation extraction and repackaging flow.
  - Right-to-left (RTL) layout adaptation and cultural visual validation.
  - Multi-accent studio voiceover localization matrix.
- **Narrative Direction:**
  - Fragmented global workforces receiving generic English courseware → culturally adapted, linguistically verified multi-language learning packages → global compliance alignment and high local engagement → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

## 6.3 Developer 3: Multimedia & Creative (7 Pages)

### Page 12: Multimedia & Creative Practice Hub
- **Owner:** Developer 3 (Multimedia)
- **URL:** `/services/multimedia-creative`
- **Status:** Missing — development required
- **Page Type:** Practice Hub
- **Current State:** Menu item exists; dedicated landing page component missing.
- **Implementation Target:** `src/services/multimedia/pages/MultimediaLandingPage.tsx`
- **Data Requirement:** Dedicated practice domain overview data in `src/services/multimedia/data/multimedia.ts`.
- **Visual Direction:**
  - High-impact visual craft showcase (2D character art, 3D industrial render, UI design tokens, video studio).
  - Interactive production discipline selector (Animation, Video, Design System, Audio).
  - Creative studio workflow pipeline from concept storyboard to final delivery.
- **Narrative Direction:**
  - Generic stock visual fatigue → dedicated enterprise creative production studio → translating technical complexity into engaging visual storytelling → verified delivery across corporate communications and digital learning → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 13: Graphic Design & Visual Identity
- **Owner:** Developer 3 (Multimedia)
- **URL:** `/services/multimedia/graphic-design`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `multimedia.ts`.
- **Implementation Target:** `src/services/multimedia/data/multimedia.ts` (`graphic-design` key)
- **Data Requirement:** Add complete `ServicePageData` record to `MULTIMEDIA_SERVICES_DATA`.
- **Visual Direction:**
  - Enterprise graphic design asset hierarchy (Infographics, whitepapers, executive presentations).
  - Color harmony, typography pairing, and vector grid systems.
  - Multi-channel asset export specifications.
- **Narrative Direction:**
  - Inconsistent graphic materials diluting enterprise brand authority → structured corporate graphic design systems → high-impact infographics and publication-grade collateral → professional brand recognition → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 14: Brand Creative & Digital Assets
- **Owner:** Developer 3 (Multimedia)
- **URL:** `/services/multimedia/brand-identity`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `multimedia.ts`.
- **Implementation Target:** `src/services/multimedia/data/multimedia.ts` (`brand-identity` key)
- **Data Requirement:** Add complete `ServicePageData` record to `MULTIMEDIA_SERVICES_DATA`.
- **Visual Direction:**
  - Comprehensive brand style guide component kit (Logomark guidelines, icon sets, digital token specs).
  - Enterprise digital asset management taxonomy.
  - Omni-channel brand consistency matrix.
- **Narrative Direction:**
  - Brand fragmentation across global subsidiaries and marketing channels → unified digital brand systems and creative guidelines → seamless asset governance across digital touchpoints → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 15: Motion Graphics & Visual FX
- **Owner:** Developer 3 (Multimedia)
- **URL:** `/services/multimedia/motion-graphics`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `multimedia.ts`.
- **Implementation Target:** `src/services/multimedia/data/multimedia.ts` (`motion-graphics` key)
- **Data Requirement:** Add complete `ServicePageData` record to `MULTIMEDIA_SERVICES_DATA`.
- **Visual Direction:**
  - Keyframe and kinetic typography motion breakdown.
  - Layered composite FX visualizer.
  - Lottie and high-DPI lightweight web animation benchmarks.
- **Narrative Direction:**
  - Static diagrams failing to explain complex dynamic workflows → fluid, high-retention motion graphics and kinetic explanations → enhanced viewer comprehension and engagement → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 16: 2D Character Animation
- **Owner:** Developer 3 (Multimedia)
- **URL:** `/services/multimedia/2d-animation`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `multimedia.ts`.
- **Implementation Target:** `src/services/multimedia/data/multimedia.ts` (`2d-animation` key)
- **Data Requirement:** Add complete `ServicePageData` record to `MULTIMEDIA_SERVICES_DATA`.
- **Visual Direction:**
  - Character rig and expression sheet visualization.
  - Frame-by-frame narrative storyboard flow.
  - Scenario-based enterprise workplace character animation samples.
- **Narrative Direction:**
  - Impersonal corporate messaging leading to low viewer empathy → relatable 2D animated characters and workplace scenarios → humanized corporate communication and compliance storytelling → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 17: AI-Powered Video Production
- **Owner:** Developer 3 (Multimedia)
- **URL:** `/services/multimedia/ai-video`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `multimedia.ts`.
- **Implementation Target:** `src/services/multimedia/data/multimedia.ts` (`ai-video` key)
- **Data Requirement:** Add complete `ServicePageData` record to `MULTIMEDIA_SERVICES_DATA`.
- **Visual Direction:**
  - AI video rendering pipeline (Script input → Synthetic voice/avatar generation → Human creative editing → 4K export).
  - Multi-language synthetic avatar localization grid.
  - Cost and timeline comparison visualizer (Traditional studio shoot vs AI-accelerated production).
- **Narrative Direction:**
  - Prohibitive costs and logistics of on-location studio video shoots for routine updates → rapid AI-assisted video generation with professional human post-production → rapid, budget-friendly global video scaling → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 18: Audio/Video Post-Production
- **Owner:** Developer 3 (Multimedia)
- **URL:** `/services/multimedia/post-production`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `multimedia.ts`.
- **Implementation Target:** `src/services/multimedia/data/multimedia.ts` (`post-production` key)
- **Data Requirement:** Add complete `ServicePageData` record to `MULTIMEDIA_SERVICES_DATA`.
- **Visual Direction:**
  - Audio waveform mastering and noise reduction visualizer (EBU R128 loudness standards).
  - Color grading and color correction LUT comparison.
  - Multi-track timeline and subtitle synchronization workflow.
- **Narrative Direction:**
  - Raw corporate footage with poor audio quality and inconsistent lighting damaging brand perception → professional color grading, studio audio restoration, and precision editing → broadcast-ready enterprise assets → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

## 6.4 Developer 4: Digital Marketing & Growth (5 Pages)

### Page 19: Digital Growth Practice Hub
- **Owner:** Developer 4 (Digital Marketing)
- **URL:** `/services/digital-marketing`
- **Status:** Missing — development required
- **Page Type:** Practice Hub
- **Current State:** Menu item exists; dedicated landing page component missing.
- **Implementation Target:** `src/services/digital-marketing/pages/DigitalMarketingLandingPage.tsx`
- **Data Requirement:** Dedicated practice domain overview data in `src/services/digital-marketing/data/digitalMarketing.ts`.
- **Visual Direction:**
  - Enterprise growth engine diagram (Search & GEO, Paid Channels, Content Authority, Conversion Architecture).
  - Interactive B2B customer lifecycle funnel (Discovery → Evaluation → Conversion → Retention).
  - Multi-channel analytics and revenue attribution model.
- **Narrative Direction:**
  - Disconnected digital marketing tactics that fail to drive qualified pipeline → integrated B2B digital growth architecture combining technical search, thought leadership, and conversion optimization → scalable enterprise lead acquisition → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 20: AI Search & GEO Optimization
- **Owner:** Developer 4 (Digital Marketing)
- **URL:** `/services/marketing/ai-search-geo`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `digitalMarketing.ts`.
- **Implementation Target:** `src/services/digital-marketing/data/digitalMarketing.ts` (`ai-search-geo` key)
- **Data Requirement:** Add complete `ServicePageData` record to `DIGITAL_MARKETING_SERVICES_DATA`.
- **Visual Direction:**
  - Generative Engine Optimization (GEO) architecture (LLM entity citation graph).
  - Traditional search vs AI answer engine visibility comparison (ChatGPT, Perplexity, Google AI Overviews).
  - Structured data entity mapping (JSON-LD, Schema.org).
- **Narrative Direction:**
  - Buyer discovery shifting from 10 blue links to generative AI summaries → structuring brand entities, authoritative data sources, and semantic relationships → guaranteed visibility in generative answer engines → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 21: Paid Search & B2B Performance
- **Owner:** Developer 4 (Digital Marketing)
- **URL:** `/services/marketing/paid-search`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `digitalMarketing.ts`.
- **Implementation Target:** `src/services/digital-marketing/data/digitalMarketing.ts` (`paid-search` key)
- **Data Requirement:** Add complete `ServicePageData` record to `DIGITAL_MARKETING_SERVICES_DATA`.
- **Visual Direction:**
  - B2B account-based paid search architecture (Google Ads, LinkedIn Ads, Retargeting).
  - High-intent commercial keyword tiering matrix.
  - Real-time conversion tracking and negative keyword gating flow.
- **Narrative Direction:**
  - Wasted ad spend on low-intent, generic search clicks → disciplined enterprise B2B paid campaign management targeting decision-makers → optimized cost per qualified opportunity → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 22: Social & Digital Engagement
- **Owner:** Developer 4 (Digital Marketing)
- **URL:** `/services/marketing/social-marketing`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `digitalMarketing.ts`.
- **Implementation Target:** `src/services/digital-marketing/data/digitalMarketing.ts` (`social-marketing` key)
- **Data Requirement:** Add complete `ServicePageData` record to `DIGITAL_MARKETING_SERVICES_DATA`.
- **Visual Direction:**
  - B2B executive social engagement and employee advocacy framework.
  - Multi-platform content distribution matrix (LinkedIn, YouTube, X).
  - Community building and engagement metric dashboard concept.
- **Narrative Direction:**
  - Superficial social vanity metrics without executive engagement → strategic B2B social authority programs and thought leadership distribution → sustained enterprise trust and brand mindshare → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 23: Lifecycle & Marketing Automation
- **Owner:** Developer 4 (Digital Marketing)
- **URL:** `/services/marketing/automation`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `digitalMarketing.ts`.
- **Implementation Target:** `src/services/digital-marketing/data/digitalMarketing.ts` (`automation` key)
- **Data Requirement:** Add complete `ServicePageData` record to `DIGITAL_MARKETING_SERVICES_DATA`.
- **Visual Direction:**
  - Multi-branch lead scoring and nurturing automation workflow.
  - CRM and marketing platform integration topology (HubSpot, Salesforce, Marketo).
  - Trigger-based behavioral email sequence timeline.
- **Narrative Direction:**
  - Inquiries falling through the cracks due to manual follow-ups → automated behavioral lead qualification and nurturing workflows → increased sales pipeline velocity and conversion → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

## 6.5 Developer 5: QA & Quality Engineering (4 Pages)

### Page 24: QA Quality Engineering Practice Hub
- **Owner:** Developer 5 (QA)
- **URL:** `/services/qa-quality-engineering`
- **Status:** Missing — development required
- **Page Type:** Practice Hub
- **Current State:** Menu item exists; dedicated service practice hub missing.
- **Implementation Target:** `src/services/qa/pages/QaLandingPage.tsx`
- **Data Requirement:** Dedicated practice domain overview data in `src/services/qa/data/qa.ts`.
- **Visual Direction:**
  - Enterprise quality engineering ecosystem (Shift-Left, Automated CI/CD Gates, Device Matrix, Security & Compliance).
  - ISO 9001:2015 & ISO 27001:2022 dual-certified governance framework.
  - Interactive testing disciplines selector (Automation, Manual, AI, Performance, Accessibility).
- **Narrative Direction:**
  - Late-stage bug discovery and security compliance failures → enterprise-grade quality engineering embedded throughout the SDLC → zero-defect delivery confidence and audit-ready governance → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 25: Performance & High-Load Testing
- **Owner:** Developer 5 (QA)
- **URL:** `/services/qa/performance-testing`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `qa.ts`.
- **Implementation Target:** `src/services/qa/data/qa.ts` (`performance-testing` key)
- **Data Requirement:** Add complete `ServicePageData` record to `QA_SERVICES_DATA`.
- **Visual Direction:**
  - Virtual user load ramp-up vs latency graph.
  - Stress, spike, endurance, and bottleneck analysis topology (k6, JMeter).
  - Infrastructure resource utilization telemetry breakdown.
- **Narrative Direction:**
  - Applications crashing or throttling during critical high-traffic enterprise events → rigorous distributed load and stress testing simulations → identified and eliminated database bottlenecks → guaranteed high-concurrency uptime → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 26: UI/UX Usability & Pixel Audits
- **Owner:** Developer 5 (QA)
- **URL:** `/services/qa/ui-ux-testing`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `qa.ts`.
- **Implementation Target:** `src/services/qa/data/qa.ts` (`ui-ux-testing` key)
- **Data Requirement:** Add complete `ServicePageData` record to `QA_SERVICES_DATA`.
- **Visual Direction:**
  - Visual regression pixel-diff comparison showcase.
  - Cross-browser rendering consistency matrix across viewport sizes.
  - Usability friction and cognitive walkthrough heuristic scorecard.
- **Narrative Direction:**
  - Subtle front-end visual regressions and user experience friction degrading brand perception → automated visual snapshot testing and expert heuristic usability audits → pixel-perfect design system compliance → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

### Page 27: UAT & ISO Release Governance
- **Owner:** Developer 5 (QA)
- **URL:** `/services/qa/uat-governance`
- **Status:** Missing — development required
- **Page Type:** Service Page
- **Current State:** Menu item exists; dedicated dataset missing in `qa.ts`.
- **Implementation Target:** `src/services/qa/data/qa.ts` (`uat-governance` key)
- **Data Requirement:** Add complete `ServicePageData` record to `QA_SERVICES_DATA`.
- **Visual Direction:**
  - Stage-gate release governance flow with automated quality sign-offs.
  - ISO 9001:2015 traceability matrix from user stories to validation tests.
  - Executive release readiness dashboard concept.
- **Narrative Direction:**
  - Chaotic user acceptance testing and undocumented release sign-offs risking compliance violations → structured UAT facilitation, defect triage governance, and formal ISO audit trails → seamless stakeholder sign-off → CTA.
- **Acceptance Criteria:**
  - Full adherence to `WEBSITE_PAGE_STYLE_GUIDE.md` and sentence case.
  - Passes local build with zero TypeScript/lint errors.

---

# 7. Developer Summary & Ownership Matrix

| Developer | Domain | Existing Pages* | Missing Pages (Backlog) | Total Target Pages |
|---|---|---:|---:|---:|
| **Developer 1** | Software Engineering | 9 | **5** | 14 |
| **Developer 2** | eLearning & LXD | 10 | **6** | 16 |
| **Developer 3** | Multimedia & Creative | 5 | **7** | 12 |
| **Developer 4** | Digital Marketing & Growth | 3 | **5** | 8 |
| **Developer 5** | QA & Quality Engineering | 6 | **4** | 10 |
| **Total** | **All 5 Domains** | **33** | **27** | **60** |

*\*Note: The "Existing Pages" column is informational only (representing currently working live routes). This backlog defines tasks exclusively for the 27 Missing Pages.*

---

# 8. Development Sequence & Workflow

To maintain code quality and prevent merge conflicts, each developer must execute their assigned backlog items following this exact 14-step workflow:

```text
1. Backlog Verification: Review assigned page URLs and requirements in this document.
2. Boundaries Check: Review docs/DEVELOPER_BOUNDARIES.md to confirm domain scope.
3. Style Guide Check: Review docs/WEBSITE_PAGE_STYLE_GUIDE.md for design rules and sentence case.
4. Existing Code Inspection: Review existing datasets in src/services/<domain>/data/.
5. Data Architecture: Construct the typed ServicePageData records for each assigned service.
6. Component/Page Build: Create any domain-specific visuals in src/services/<domain>/components/.
7. Responsive Validation: Test layouts across Desktop, Tablet (768px), and Mobile (375px).
8. Accessibility Audit: Validate heading hierarchy, keyboard focus, and contrast.
9. Route Verification: Ensure the service URL resolves cleanly with correct content.
10. Local Build Check: Run `npm run build` locally to verify 0 TypeScript errors.
11. Clean Branch Commit: Commit changes to your domain branch (e.g., `feat/software-pages`).
12. Pull Request: Open PR detailing pages created and verification results.
13. Arup Review & Common Sync: Arup inspects PR and syncs any central SEO registry items.
14. Production Merge: Merge into main only after explicit review and approval.
```

---

# 9. Definition of Done (DoD)

A service page is considered complete and approved for production only when all criteria are satisfied:

- [ ] **Required Menu Page Exists:** The canonical route defined in `src/data/navigation.ts` loads successfully.
- [ ] **Canonical URL Intact:** Exactly matches the approved URL with no redirects or alias hacks.
- [ ] **Isolated Domain Implementation:** All code, data, and components reside in `src/services/<domain>/**`.
- [ ] **Style Guide Compliance:** Conforms 100% to `docs/WEBSITE_PAGE_STYLE_GUIDE.md`.
- [ ] **Strict Sentence Case:** Checked and verified across every heading, label, tab, button, and body text.
- [ ] **Distinct Visual Concept:** Uses purposeful diagrams and layout rhythms appropriate to the topic.
- [ ] **Fully Responsive:** Flawless reflow on Desktop, Tablet, and Mobile without horizontal scroll.
- [ ] **Accessible:** Semantic HTML, single H1, keyboard navigable, and WCAG 2.1 AA contrast.
- [ ] **No Fabricated Claims:** 100% credible enterprise positioning without fabricated statistics or logos.
- [ ] **Interactive Elements Work:** Tabs, modals, and internal links function correctly.
- [ ] **Enterprise CTA Active:** Directs to canonical consultation flow (`Start a conversation`).
- [ ] **Zero Protected Violations:** Zero modifications to `App.tsx`, `MegaMenu.tsx`, global CSS, or shared forms.
- [ ] **Zero Cross-Domain Changes:** No files modified outside the developer's assigned domain.
- [ ] **Zero TypeScript Errors:** Verified via `tsc && vite build`.
- [ ] **Zero Console Errors:** Clean browser runtime execution without warnings or broken imports.
- [ ] **PR Submitted & Approved:** Reviewed and merged by Arup.
