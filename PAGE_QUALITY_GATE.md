# HexaLearn Permanent Page Quality Gate

This document defines the **permanent quality standard for every page in the HexaLearn website transformation project**.

It is not a one-time QA checklist.
It is not specific to the homepage.
It is not a replacement for Core Team design review.

It is the **baseline standard** that must be followed whenever you:
1. Create a new page
2. Redesign an existing page
3. Modify an existing page
4. Complete a page
5. Perform QA on a page
6. Are explicitly asked to “run the QA checklist” against a page

The objective is to ensure that the website develops as **one coherent enterprise website**, even though individual pages may have different layouts and visual treatments.

---

## 1. Core Principle

The website must have:

> **System consistency without visual monotony.**

Every page should feel like it belongs to HexaLearn. However, pages must NOT be forced into identical layouts, identical card structures, identical backgrounds, or identical visual compositions.

- **Consistency should come from:**
  - Typography system
  - Spacing system
  - Grid/container system
  - Brand color system
  - Interaction behavior
  - Accessibility standards
  - Content quality
  - Navigation patterns
  - CTA conventions
  - Responsive behavior
  - SEO/technical standards

- **Visual variety should come from:**
  - Narrative structure
  - Section composition
  - Graphics & Schematics
  - Information architecture
  - Content type
  - Proof presentation
  - Art direction
  - Layout rhythm

*Never confuse design consistency with visual sameness.*

---

## 2. Mandatory Behavior When Creating a Page

Whenever creating or substantially modifying a page, first inspect:
- Existing global design tokens (`src/styles/design-tokens.css`)
- Existing typography system (`src/styles/main.css`)
- Existing layout/container system (`.container`, `.container-wide`)
- Existing header and mega navigation (`Header.tsx`, `MegaMenu.tsx`)
- Existing footer architecture (`Footer.tsx`, `navigation.ts`)
- Existing CTA patterns
- Existing reusable components
- Related pages and parent category page
- Existing SEO configuration (`src/services/seo.ts`)
- Existing visual language & SVG graphics

Do not create isolated page-level design rules unless there is a genuine semantic reason. Reuse existing components where appropriate. Do not duplicate components simply because a visually similar component already exists. At the same time, do not force an existing component into a page if doing so weakens the page's narrative or visual quality.

---

## 3. Page Purpose Test

Every page must have **one clearly identifiable primary purpose**.

Before implementation, answer:
> **What is this page supposed to accomplish?**

### Enterprise Reference Answers:
- **Homepage:** Establish HexaLearn's enterprise positioning and drive qualified exploration/conversation.
- **Our Expertise:** Explain the breadth and convergence of HexaLearn's capabilities.
- **Services:** Help visitors understand what they can engage HexaLearn to deliver.
- **Individual Service:** Explain how HexaLearn solves a specific business problem.
- **Case Study:** Demonstrate measurable evidence and verified outcomes.
- **About:** Establish company credibility, identity, and leadership.
- **Contact:** Convert interest into a high-trust conversation.

*If the page cannot be summarized in one clear sentence, revisit its information architecture before adding more sections.*

---

## 4. Narrative Quality

Every section must have a clear job. For every section, ask:
> **Why does this section exist?**

A section should contribute at least one of:
- Understanding
- Differentiation
- Proof
- Trust
- Capability
- Narrative progression
- Conversion

Avoid sections that exist only because *“websites usually have this section.”* Do not add generic sections merely to increase page length.

---

## 5. Narrative Sequence

Where appropriate, use a progression such as:

$$\text{Context} \longrightarrow \text{Problem} \longrightarrow \text{Response} \longrightarrow \text{Capability} \longrightarrow \text{Evidence} \longrightarrow \text{Trust} \longrightarrow \text{Action}$$

*Note: This is NOT a mandatory template for every page. Different page types require different narrative sequences. Do not mechanically reproduce the same section structure across all pages.*

---

## 6. Typography System

This is a critical global rule. Except where a page intentionally defines a special display treatment such as the Hero, typography must remain system-consistent.

### Section Headings
All primary section headings must use the shared heading token:
- **Token:** `var(--heading-section-size, clamp(2rem, 3.5vw, 2.75rem))`
- **Weight:** `var(--heading-section-weight, 800)`
- **Line-Height:** `var(--heading-section-line-height, 1.18)`
- **Letter-Spacing:** `var(--heading-section-letter-spacing, -0.025em)`

Do NOT arbitrarily make Section A = `56px`, Section B = `48px`, and Section C = `42px` simply to create visual variety.

### Standard Hierarchy
Maintain consistent:
- Eyebrow size (`0.8rem`, `700` weight, uppercase tracking `0.06em`)
- Section heading size, weight, and line-height
- Supporting paragraph size (`clamp(1rem, 1.2vw, 1.125rem)`, line-height `1.65`, max-width `800px`)
- Metadata size
- Label size
- CTA typography

### Exceptions
- The **Hero** may have its own display typography.
- Large **numerical proof metrics** may have a specialized scale.
- **Navigation** and specialized UI controls may use their own established tokens.

*Visual differentiation must come from composition, not arbitrary typography changes.*

---

## 7. Content Clarity

Write for an enterprise decision maker, not only for a technical specialist.

Whenever technical content is required, prefer:
$$\text{Business problem} \longrightarrow \text{Business impact} \longrightarrow \text{HexaLearn response} \longrightarrow \text{Technical depth}$$

rather than:
$$\text{Technology} \longrightarrow \text{Technology} \longrightarrow \text{Technology} \longrightarrow \text{Explanation}$$

Technical depth is valuable; technical jargon should not become the primary narrative. Avoid unexplained terminology where a clearer business expression communicates the same idea.

---

## 8. Content Density

- Do not automatically reduce content because a page looks information-rich.
- Do not automatically add content because a page feels visually sparse.

Evaluate:
- *Is the information necessary?*
- *Is it understandable?*
- *Is it repeated elsewhere?*
- *Does it belong on this page?*
- *Does it help the visitor make a decision?*

**Goal:** High information value with low cognitive friction.

---

## 9. Repetition Audit

Every page must be checked for unnecessary repetition of:
- Claims
- Statistics
- Certifications
- Company history
- Capabilities
- CTA language
- Headline concepts
- Supporting statements
- Generic marketing phrases

Repetition is acceptable when it serves a different contextual purpose. Do not remove important proof merely because it appears elsewhere.

---

## 10. CTA Discipline

Every page must have a clear conversion path.
- Do NOT automatically add multiple consultation buttons.
- Do NOT place the same CTA after every section.
- Use: **One primary conversion action per meaningful context.**
- Secondary links are acceptable when they support exploration.
- CTA hierarchy must remain clear.

---

## 11. Visual Design Rules

- **Do not create every section as a card grid.** Cards are a component, not a page architecture.
- Before using cards, ask: *Does this content actually represent separate objects that should be grouped?*
- If not, consider:
  - Editorial layout
  - Timeline
  - Flow diagram
  - Line graphic
  - Architecture schematic
  - Convergence graphic
  - Data visualization
  - Structured list
  - Split composition
  - Open canvas
- Do not use stock imagery merely to fill visual space. Prefer meaningful graphics and content-driven visuals where appropriate.

---

## 12. Visual Diversity

Different sections may intentionally use:
- White background
- Light neutral background (`--bg-secondary: #f8fafc`)
- Dark authority section (`--brand-navy-950: #000c22`)
- Blueprint/technical canvas
- Line-based visualization
- Editorial composition
- Proof visualization
- Ecosystem diagram
- CTA composition

Do not make every section visually identical. Do not make every card identical. Do not make every section alternate mechanically between white and dark. Visual changes must have a narrative reason.

---

## 13. Color Discipline

Use the established HexaLearn design tokens:
- **`#3E8F2A` / `#49A429` (Brand Accent Green):** Primary brand accent.
- **`#000c22` / `#001738` (Brand Deep Navy):** Authority / background color.
- **`#ffcd26` (Gold):** Selective highlights and high-impact proof focus.
- **`#00d2d4` (Cyan):** Technology tier / technical signals.

Do not introduce arbitrary colors without a clear reason. Do not highlight multiple competing phrases in the same visual context. Use strong accent color for primary emphasis, active states, important signals, key metrics, and conversion moments.

---

## 14. Interaction Design

Every interactive element must clearly communicate its role:
- Do not style navigation as filters.
- Do not style filters as tabs.
- Do not use pills simply because they are visually convenient.
- Interaction must be predictable, accessible, responsive, keyboard usable, stable, and purposeful.
- Hover states must never cause text movement or layout shifts.

---

## 15. Animation and Motion

Animation must support comprehension or visual feedback:
- Do not add animation merely to create motion.
- Do not animate important content so aggressively that visitors must wait to understand it.
- Important information must be immediately accessible.
- Always respect `prefers-reduced-motion`.
- Avoid unnecessary looping or excessive movement.
- Provide user control (pause on hover/focus) where auto-progression exists.

---

## 16. Responsive Design

Every page must be intentionally reviewed across standard breakpoints:
- **1440px** (Desktop Ultra-Wide & Standard)
- **1024px** (Laptop & Small Desktop)
- **768px** (Tablet Portrait)
- **390px** (Modern Mobile)
- **375px** (Compact Mobile)

Do not treat mobile as a compressed desktop layout. Check navigation, typography, section spacing, grid behavior, card stacking, SVG behavior, graphics, tables, forms, CTAs, modals, overflow, and touch targets. **No horizontal overflow should exist unless explicitly intentional.**

---

## 17. Accessibility

Every page must meet the project's accessibility expectations:
- Semantic HTML5 structure
- Logical heading hierarchy (`h1` $\to$ `h2` $\to$ `h3`)
- Full keyboard navigation and visible focus rings
- Sufficient color contrast (minimum 4.5:1 for standard text, 3:1 for large text)
- Meaningful `alt` text on images
- Accessible form labels and field descriptions
- Accessible buttons and links with descriptive labels
- Modal dialogs: focus trap, `ESC` listener, background scroll lock, return focus on close
- Respect `prefers-reduced-motion`

---

## 18. Images and Media

All meaningful images must have appropriate:
- Explicit dimensions / aspect ratios to prevent Cumulative Layout Shift (CLS)
- Descriptive `alt` text
- Loading strategy: Normal/eager for above-the-fold hero assets; `loading="lazy"` for below-the-fold content

**Objective:** Stable rendering + high performance.

---

## 19. SEO

Every indexable page must be verified for:
- Unique, descriptive page title (`<title>`)
- Compelling meta description
- One single, clear `<h1>` per page
- Logical `<h2>`/`<h3>` hierarchy
- Canonical URL
- Open Graph & Twitter metadata
- Clean internal linking and routes
- Correct sitemap inclusion

---

## 20. Technical Quality

Before declaring a page complete:
- Run: `npx tsc --noEmit` $\to$ **Must pass with 0 errors**
- Verify zero runtime console errors
- Verify no broken imports, routes, or assets
- Verify no unnecessary dependencies
- Maintain code modularity and clean abstractions

---

## 21. Route and Navigation Integrity

Check:
- Page route validity
- Header navigation state
- Footer navigation link resolution
- Breadcrumbs (where applicable)
- Internal CTA navigation
- Back/forward browser history behavior

*All links must resolve to intended destinations with zero 404 or broken fragment links.*

---

## 22. Enterprise Credibility

Every enterprise-facing page must avoid:
- Generic agency language
- Empty superlatives
- Unsupported claims
- Invented statistics
- Fake client evidence
- Excessive buzzwords
- Generic stock imagery
- “We are the best” style claims

Prefer: **Specific capability + business relevance + verifiable evidence**.

---

## 23. Proof and Claims

Before using metrics, client counts, years of experience, or certifications:
- **Verified Metrics:** 15+ Years Experience, 120+ Global Clients, 7,290+ Delivered Projects, 14,306+ Learning Modules.
- **Certifications:** ISO 9001:2015 & ISO/IEC 27001:2022 Certified.

*Never invent a number to make a section stronger. Never change a verified metric merely for marketing impact.*

---

## 24. Page-Specific Differentiation

Do not force every page to follow the same visual structure:
- **Homepage:** Enterprise positioning, credibility, and ecosystem exploration.
- **Our Expertise:** Capability breadth and multidisciplinary convergence.
- **Services:** Service discovery and delivery capability catalog.
- **Individual Service:** Deep solution narrative, architecture, and technology stack.
- **Case Studies:** Measurable evidence, client constellation, and outcome storytelling.
- **About:** Company identity, culture, and leadership.
- **Why HexaLearn:** Strategic differentiation, client ROI, and trust.
- **How We Work:** 5-stage governed delivery lifecycle and engagement models.
- **Quality & Security:** Governance, ISO audits, and technical compliance.

---

## 25. QA Classification System

When reviewing a page, classify every issue into one of:

1. **DEFECT:** Something is objectively broken (broken link, overflow, incorrect route, missing required accessibility behavior, TypeScript error).
2. **SYSTEM ISSUE:** The page violates an established global design/technical system (e.g. arbitrary typography size inconsistent with global tokens).
3. **CONTENT ISSUE:** The content is incorrect, unclear, repetitive, or unsupported.
4. **ACCESSIBILITY ISSUE:** The interaction or content creates an accessibility barrier.
5. **PERFORMANCE ISSUE:** The implementation creates a measurable or credible performance problem.
6. **DESIGN CONSIDERATION:** A subjective design suggestion requiring judgment. *Do not automatically implement these.*
7. **INTENTIONAL DESIGN DECISION:** A deliberate visual or structural decision that should remain unless there is a strong reason to change it.

*This classification is mandatory. Do not turn subjective preferences into defects.*

---

## 26. QA Severity

Assign severity to every identified issue:
- **P0 — Critical:** Blocks page use or creates serious production risk.
- **P1 — High:** Significant usability, accessibility, functional, or credibility problem.
- **P2 — Medium:** Meaningful quality issue that should be corrected.
- **P3 — Low:** Minor refinement, typography polish, or visual alignment.

---

## 27. When Explicitly Asked to QA a Page

If asked to *“Run the QA checklist for this page”*, do not redesign the page automatically. Perform an audit and structure the report as:

1. **Overall Status:** PASS / PASS WITH ISSUES / FAIL
2. **Summary:** Concise high-level assessment.
3. **Findings:** ID, Category, Severity, Location, Problem, Why it matters, Recommended action.
4. **Intentional Design Decisions:** List areas that are deliberately distinct.
5. **Categorized Findings:** Content, Technical, Accessibility, Responsive, SEO.
6. **Final Recommendation:** READY / READY WITH MINOR FIXES / REQUIRES REVISION / NOT READY.

*Do not modify the page unless explicitly instructed to implement the findings.*

---

## 28. When Creating or Completing a Page

When building a page, use this document proactively. Before declaring a page complete, internally verify the relevant criteria. The report is produced only when requested or when a serious issue needs attention.

---

## 29. Important Rule About Core Team Feedback

When new Core Team feedback is received, determine:
- *Is this an objective defect?*
- *Is this a reusable system rule?*
- *Is this page-specific?*
- *Is this subjective design preference?*

Only reusable principles should be added to this document. Do not allow one page's preference to accidentally become a global website rule.

---

## 30. Homepage as Reference, Not Template

The Homepage serves as a reference for brand positioning, typography scale, interaction quality, and visual maturity. **It is NOT a layout template for every service page.** Use the design system; do not copy the layout.

---

## 31. Final Completion Gate Checklist

A page is considered complete only when:

- [ ] Page purpose is clear in one sentence
- [ ] Narrative is coherent and business-focused
- [ ] Content is accurate and verified
- [ ] Exactly one descriptive H1 exists
- [ ] Typography follows the shared design tokens
- [ ] Section headings follow `--heading-section-size`
- [ ] Supporting text follows `--description-section-size`
- [ ] Visual hierarchy is clear
- [ ] Sections have distinct, valuable purpose
- [ ] Visual treatment supports the narrative
- [ ] No unnecessary card-grid repetition
- [ ] CTA hierarchy is disciplined (1 primary action per context)
- [ ] Interactions are predictable and accessible
- [ ] Accessibility standards (keyboard, contrast, ARIA, focus) are met
- [ ] Responsive behavior is validated (1440px, 1024px, 768px, 390px, 375px)
- [ ] Images and graphics render stably without layout shifts
- [ ] SEO requirements (title, meta, canonical, structured data) are implemented
- [ ] All internal links and routes resolve correctly
- [ ] Zero runtime console errors
- [ ] `npx tsc --noEmit` passes with 0 errors
- [ ] No unsupported claims or invented numbers
- [ ] No unnecessary duplication
- [ ] Page feels consistent with HexaLearn
- [ ] Page does not feel like a mechanical copy of another page

---

## 33. Capitalization and Text Case Standard

> **Permanent Standard:** HexaLearn uses **sentence case** as its default content capitalization standard across the entire website. Official names, brands, technologies and acronyms retain their established capitalization. ALL CAPS is reserved for deliberate small visual treatments, preferably controlled through CSS. Title Case is not used as a general website convention.

### 1. The Core Rule: Sentence Case as Global Default
- Capitalize the **first word and proper nouns only**.
- Do not use Title Case simply because text is a heading, card title, CTA, button, or menu item.
- Visual prominence and hierarchy must come from typography tokens, font size, weight, spacing, and layout—never arbitrary capital letters.

### 2. Scope of Sentence Case Application
- **Page titles:** *About HexaLearn*, *Why HexaLearn*, *How we work*, *Quality and security*, *Careers and culture*
- **Section headings:** *Built around enterprise complexity*, *Where learning and technology converge*, *Experience the work*, *Engineering for real business systems*
- **Subheadings & Lead paragraphs:** *From strategy to production delivery*, *Enterprise learning engineered for business performance*
- **Card titles & feature boxes:** *Custom eLearning development*, *Enterprise application engineering*, *Learning technology development*
- **Primary & secondary navigation:** *Our expertise*, *Case studies*, *Resources*, *Contact us*, *Why HexaLearn*
- **Mega menu practice labels:** *eLearning*, *Software engineering*, *Multimedia and 3D*, *Growth*, *QA and testing*
- **Buttons and CTAs:** *Start a conversation*, *Explore our expertise*, *View case study*, *Explore all services*, *See the work*
- **Eyebrows & Badges:** Content source must remain sentence case (e.g. *Enterprise learning*, *Our approach*, *Featured work*). If uppercase is required for visual styling, use CSS `text-transform: uppercase`.
- **Form labels & placeholders:** *First name*, *Last name*, *Business email*, *Company name*, *Tell us about your project*
- **System & validation messages:** *Please enter a valid email address.*, *Your message has been sent.*
- **Footer headings & links:** *Our expertise*, *Resources*, *Company*, *Privacy policy*, *Terms of service*, *Disclaimer*
- **Legal page & compliance headings:** *Information we collect*, *How we use information*, *Intellectual property*, *Third party links*

### 3. Preserved Official Names & Acronyms
Do **not** force lowercase onto official product names, brands, technologies, standards, or recognized acronyms:
- **Brands & Platforms:** *HexaLearn*, *Hexa LMS*, *Hexa Studio*, *Amazon*, *IKEA*, *Pandora*, *Moodle*, *Storyline*, *Rise*, *dominKnow*, *WordPress*
- **Technologies & Languages:** *React*, *TypeScript*, *Node.js*, *PHP*, *JavaScript*, *AWS*
- **Standards & Acronyms:** *LMS*, *LXD*, *QA*, *SEO*, *API*, *APIs*, *SaaS*, *SCORM*, *xAPI*, *cmi5*, *LTI*, *WCAG*, *WCAG 2.1 AA*, *ISO*, *ISO 9001:2015*, *ISO/IEC 27001:2022*

### 4. Punctuation & Em Dash Governance
- **Em dash prohibition:** The visible website copy must not use the em dash character `—`. When an em dash appears in source content, rewrite the sentence naturally rather than mechanically removing or replacing the character. Meaning, emphasis, factual accuracy, and readability must be preserved.

---

## 34. Final Governing Principle

> **Does this page feel like a deliberate, high-quality part of the same HexaLearn enterprise website?**
>
> *Not: Does this page look exactly like every other page?*
>
> **One design system. One brand. One quality standard. Many intentionally art-directed pages.**

