# HexaLearn Developer Ownership Boundaries & Safety Rules

*Target Audience: All contributing engineers (Software, eLearning, Multimedia, Marketing, QA, Core Integrator)*  
*Purpose: Prevent merge conflicts, CSS leaks, visual regressions, and routing breakages across 90+ pages.*

---

## 1. System Architecture & Ownership Principles

The repository follows a decoupled architecture where **Arup (Integration Lead)** maintains the shared foundation, global design system, and top-level route dispatcher, while dedicated service developers work strictly inside their assigned domain folders.

---

## 2. Service Developer Boundaries

### 👨‍💻 Developer 1: Software Engineering
*Domain: Custom Software, Cloud DevOps, LMS Development, Enterprise Apps, APIs, AI Applications*

**CAN MODIFY:**
- `src/pages/services/SoftwareLandingPage.tsx`
- `src/components/ui/Software*.tsx` (e.g. `SoftwareHeroArchitecture.tsx`, `SoftwareHeroEcosystem.tsx`, `SoftwareLifecycleMatrix.tsx`, `SoftwareLiveWorkbench.tsx`, `SoftwarePipelineVisualizer.tsx`, `SoftwareArchitectureDiagram.tsx`)
- `src/data/services/software.ts` (All 8 software priority services)
- `public/images/software/*` (Software-specific assets)

**MUST NOT MODIFY:**
- Global navigation & shell (`Header.tsx`, `Footer.tsx`, `MegaMenu.tsx`)
- Top-level dispatcher (`src/App.tsx`)
- Global CSS (`src/styles/main.css`, `src/styles/design-tokens.css`, `src/styles/animations.css`)
- Reusable templates (`src/components/templates/ServicePageTemplate.tsx`, `IndustryPageTemplate.tsx`)
- Global registries (`src/data/navigation.ts`, `src/data/seoRegistry.ts`)
- Other service domain data (`src/data/services/elearning.ts`, `qa.ts`, etc.)

---

### 👨‍💻 Developer 2: eLearning & LXD
*Domain: Custom eLearning, LXD, Scenario-based, Microlearning, Telemetry, Content Modernization, Accessibility*

**CAN MODIFY:**
- `src/pages/services/ElearningLandingPage.tsx`
- `src/pages/elearning/ElearningDemosPage.tsx`
- `src/components/ui/Elearning*.tsx`, `LearningDemoCard.tsx`, `LxdPhilosophyDiagram.tsx`, `LearningTechnologyModernizationGraphic.tsx`
- `src/data/services/elearning.ts` (All 8 eLearning priority services)
- `src/data/elearningDemos.ts`
- `public/images/elearning/*` (eLearning course previews and assets)

**MUST NOT MODIFY:**
- Global navigation & shell (`Header.tsx`, `Footer.tsx`, `MegaMenu.tsx`)
- Top-level dispatcher (`src/App.tsx`)
- Global CSS (`src/styles/main.css`, `src/styles/design-tokens.css`, `src/styles/animations.css`)
- Reusable templates (`src/components/templates/ServicePageTemplate.tsx`)
- Global registries (`src/data/navigation.ts`, `src/data/seoRegistry.ts`)
- Other service domain data (`src/data/services/software.ts`, `qa.ts`, etc.)

---

### 👨‍💻 Developer 3: Multimedia & Creative
*Domain: 2D/3D Animation, Video Production, Explainer Videos, Visual Design, Motion Graphics*

**CAN MODIFY:**
- `src/data/services/multimedia.ts` (All 4 multimedia priority services)
- Multimedia-specific SVG / Canvas visual components in `src/components/ui/`
- Multimedia video embeds / static assets in `public/`

**MUST NOT MODIFY:**
- Global navigation & shell (`Header.tsx`, `Footer.tsx`, `MegaMenu.tsx`)
- Top-level dispatcher (`src/App.tsx`)
- Global CSS files
- Reusable templates (`ServicePageTemplate.tsx`)
- Global registries (`src/data/navigation.ts`, `src/data/seoRegistry.ts`)
- Other service domain data

---

### 👨‍💻 Developer 4: Digital Marketing & Growth
*Domain: Enterprise SEO, Content Strategy & Thought Leadership, CRO*

**CAN MODIFY:**
- `src/data/services/digitalMarketing.ts` (All 3 digital marketing priority services)
- Marketing-specific graphic components in `src/components/ui/`

**MUST NOT MODIFY:**
- Global navigation & shell (`Header.tsx`, `Footer.tsx`, `MegaMenu.tsx`)
- Top-level dispatcher (`src/App.tsx`)
- Global CSS files
- Reusable templates (`ServicePageTemplate.tsx`)
- Global registries (`src/data/navigation.ts`, `src/data/seoRegistry.ts`)
- Other service domain data

---

### 👨‍💻 Developer 5: QA & Testing
*Domain: Test Automation, Functional Testing, Real-Device QA, AI Output Testing, Accessibility QA*

**CAN MODIFY:**
- `src/data/services/qa.ts` (All 5 QA priority services)
- `src/pages/company/QualitySecurity.tsx`
- QA-specific diagrams in `src/components/ui/`

**MUST NOT MODIFY:**
- Global navigation & shell (`Header.tsx`, `Footer.tsx`, `MegaMenu.tsx`)
- Top-level dispatcher (`src/App.tsx`)
- Global CSS files
- Reusable templates (`ServicePageTemplate.tsx`)
- Global registries (`src/data/navigation.ts`, `src/data/seoRegistry.ts`)
- Other service domain data

---

### 🛡️ Arup (Common Foundation & Integration Lead)
*Sole owner of the core architecture and protected files:*
- `src/App.tsx`
- `src/styles/design-tokens.css`
- `src/styles/main.css`
- `src/styles/animations.css`
- `src/components/layout/Header.tsx`
- `src/components/layout/MegaMenu.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/templates/ServicePageTemplate.tsx`
- `src/components/templates/IndustryPageTemplate.tsx`
- `src/components/templates/CaseStudyPageTemplate.tsx`
- `src/components/templates/LegalPageTemplate.tsx`
- `src/data/navigation.ts`
- `src/data/seoRegistry.ts`
- `src/components/forms/EnterpriseConversionForm.tsx`
- Final PR review, integration conflict resolution, and deployment validation (`npm run build`).

---

## 3. CSS Safety & Scoping Rules

> [!CAUTION]
> **"Do not modify global CSS to solve a service-specific problem."**

1. **No External Frameworks**: Do NOT install Tailwind, CSS Modules, styled-components, or external UI component libraries.
2. **Never Edit Global CSS**: `src/styles/main.css` and `src/styles/design-tokens.css` are strictly read-only for service developers.
3. **Use Scoped Class Names**: When adding styles inside TSX component `<style>` blocks, prefix every class name with the domain identifier:
   - ✅ `.software-hero-grid`
   - ✅ `.elearning-demo-pill`
   - ✅ `.multimedia-showcase-item`
   - ✅ `.marketing-growth-card`
   - ✅ `.qa-testing-matrix-row`
4. **Never Use Generic Class Names**: Do not define un-scoped classes like:
   - ❌ `.card`
   - ❌ `.title`
   - ❌ `.hero`
   - ❌ `.section`
   - ❌ `.container`
   - ❌ `.button`
5. **Use Existing CSS Variables**: Use `--brand-primary`, `--brand-navy-950`, `--text-primary`, `--border-accent`, etc., defined in `design-tokens.css`.
