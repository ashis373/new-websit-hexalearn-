# HexaLearn Global Design System & Typography Master Guide

**Document:** `docs/GLOBAL_DESIGN_SYSTEM_AND_TYPOGRAPHY_GUIDE.md`  
**Status:** Mandatory Standard of Record  
**Applies to:** All pages, components, templates, content updates, and developers across the HexaLearn website.  
**Baseline References:** Home Page (`src/components/sections/home/`), Why HexaLearn (`src/pages/why-hexalearn/`), `src/styles/design-tokens.css`, `src/styles/main.css`, `AGENTS.md`.

---

## 1. Core Typography System

### 1.1 Font Families

| Role | Font Family | CSS Variable / Token | Usage |
| :--- | :--- | :--- | :--- |
| **Headings (H1–H6)** | `'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | `var(--font-heading)` | All page titles, hero headings, section titles, card titles, and modal headers. |
| **Body & UI Text** | `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif` | `var(--font-sans)` | Body copy, descriptions, buttons, forms, lists, tables, and navigational menus. |
| **Monospace / Code** | `'SFMono-Regular', Menlo, Monaco, Consolas, 'Liberation Mono', monospace` | `monospace` | Telemetry logs, terminal outputs, technical protocol labels, and system status tags. |
| **Accent / Script** | `'Caveat', cursive, sans-serif` | `var(--font-handwritten)` | Occasional hand-drawn annotations or editorial quotes. |
| **Editorial** | `'Playfair Display', Georgia, serif` | `var(--font-editorial)` | Reserved for specialized high-touch editorial pull-quotes. |
| **Metrics & Numerals** | `'Outfit', 'Plus Jakarta Sans', sans-serif` | `var(--font-display, 'Outfit')` | Large KPI stats, percentages, quantitative benchmarks, and metric counters. |

---

### 1.2 Hierarchy, Exact Font Sizes & Responsive Scales

HexaLearn uses calibrated fluid typography (`clamp()`) to ensure optical consistency from mobile viewports (360px) up to ultra-wide desktop displays (1920px+).

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│ H1 HERO HEADLINE: clamp(1.75rem, 2.75vw, 2.65rem) ➔ Desktop: 42.4px (800)       │
│ HERO PARAGRAPH:   clamp(0.95rem, 1.35vw, 1.2rem)  ➔ Desktop: 19.2px (400/500)   │
├─────────────────────────────────────────────────────────────────────────────────┤
│ H2 SECTION TITLE: clamp(2.00rem, 3.50vw, 2.75rem) ➔ Desktop: 44.0px (800)       │
│ SECTION INTRO P:  clamp(1.00rem, 1.20vw, 1.125rem)➔ Desktop: 18.0px (400)       │
├─────────────────────────────────────────────────────────────────────────────────┤
│ H3 CARD HEADLINE: clamp(1.25rem, 2.00vw, 1.50rem) ➔ Desktop: 20px - 24px (700)  │
│ CARD BODY TEXT:   0.89rem - 1.05rem               ➔ Desktop: 14.2px - 16.8px    │
├─────────────────────────────────────────────────────────────────────────────────┤
│ EYEBROW BADGE:    0.80rem (12.8px)                ➔ Uppercase, Bold 700/800     │
│ BUTTON TEXT:      15.2px                          ➔ Exact Pixel Standard (700)  │
│ MILESTONE CHIPS:  0.75rem - 0.78rem (12px - 13px) ➔ Sentence case (700)         │
└─────────────────────────────────────────────────────────────────────────────────┘
```

#### Detailed Element Specification Table

| Level / Element | Responsive CSS Clamp | Exact Desktop Size | Font Weight | Line Height | Letter Spacing | Color (Light / Dark) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `clamp(1.75rem, 2.75vw, 2.65rem)` | **42.4px** (`2.65rem`) | `800` (ExtraBold) | `1.15 – 1.2` | `-0.035em` | `#000c22` / `#ffffff` + Gradient Line 2 |
| **Hero Description (p)** | `clamp(0.95rem, 1.35vw, 1.2rem)` | **19.2px** (`1.2rem`) | `400` / `500` | `1.6 – 1.65` | `normal` | `var(--text-secondary, #334155)` / `var(--text-inverse-muted, #94a3b8)` |
| **Section H2** | `clamp(2rem, 3.5vw, 2.75rem)` | **44.0px** (`2.75rem`) | `800` (ExtraBold) | `1.18 – 1.2` | `-0.025em` | `var(--brand-navy-950)` / `#ffffff` |
| **Section Description (p)** | `clamp(1rem, 1.2vw, 1.125rem)` | **18.0px** (`1.125rem`)| `400` (Regular) | `1.65` | `normal` | `var(--text-secondary)` / `var(--text-inverse-muted)` |
| **Card H3 (Offering Title)** | `clamp(1.25rem, 2vw, 1.5rem)` | **20px – 24px** | `700` / `800` | `1.3` | `-0.01em` | `var(--brand-navy-950)` / `#ffffff` |
| **Card Body Paragraph (p)** | `0.89rem – 1.05rem` | **14.2px – 16.8px** | `400` / `500` | `1.6 – 1.7` | `normal` | `var(--text-secondary)` / `var(--text-inverse-muted)` |
| **Primary/Secondary Buttons** | *Fixed exact pixel token* | **15.2px** | `700` (Bold) | `1.0` | `0.01em` | `#ffffff` (Primary) / `#000c22` (Secondary) |
| **Eyebrow Badges (`.badge-pill`)**| `0.80rem` | **12.8px** | `700` / `800` | `1.2` | `0.06em` | Uppercase badge tint (`var(--brand-blue-600)`) |
| **Stage Pills (`STAGE 01`)** | `0.72rem` | **11.5px** | `800` | `1.0` | `0.06em` | Stage accent color (Uppercase) |
| **Deliverables Header** | `0.69rem` | **11.0px** | `800` | `1.0` | `0.08em` | `var(--text-muted)` (Uppercase) |
| **Deliverable Bullet Items** | `0.825rem` | **13.2px** | `600` | `1.4` | `normal` | `var(--brand-navy-950)` / `#e2e8f0` |
| **Milestone / Assurance Chips** | `0.76rem` | **12.2px** | `700` | `1.2` | `normal` | Theme phase accent (Sentence case) |

---

## 2. Text Casing Rules & Standards

To maintain an uncluttered, authoritative enterprise voice, casing must follow this strict hierarchy:

| Element Type | Required Case Format | Example (Correct) | Non-Compliant (Incorrect) |
| :--- | :--- | :--- | :--- |
| **Section Headings (H2)** | **Sentence case** | *Why enterprise teams choose HexaLearn* | *Why Enterprise Teams Choose HexaLearn* |
| **Section Subheadings & Descriptions** | **Sentence case** | *We bring learning, technology, creative, and quality expertise together.* | *We Bring Learning, Technology, Creative, And Quality Expertise Together.* |
| **Card Headings (H3)** | **Sentence case** | *Branching decisions* | *Branching Decisions* |
| **Card Deliverables** | **Sentence case** | *Branching logic maps*, *Decision path scripts* | *Branching Logic Maps*, *Decision Path Scripts* |
| **Milestone / Assurance Chips** | **Sentence case** | *✓ Instructional blueprint sign-off*<br>*✓ Responsive HTML5 & media sign-off*<br>*✓ SCORM/xAPI/WCAG sandbox verified* | *✓ Instructional Blueprint Sign-off*<br>*✓ Responsive HTML5 & Media Sign-off*<br>*✓ SCORM / xAPI / WCAG Sandbox Verified* |
| **Button Text** | **Sentence case** | *Consult with practice lead*, *Start a conversation*, *Explore capabilities* | *Consult With Practice Lead*, *Start A Conversation* |
| **Process Rail Steps** | **Sentence case** | *01. Discovery & blueprint*, *02. Interactive build* | *01. Discovery & Blueprint*, *02. Interactive Build* |
| **Eyebrow Badges & Stage Labels** | **ALL CAPS** | `FULL-LIFECYCLE DELIVERY`, `STAGE 01`, `CORE DELIVERABLES:` | `Full-Lifecycle Delivery`, `Stage 01` |
| **Company Brand Name** | **Strict CamelCase** | **`HexaLearn`** (Capital H & Capital L) | `Hexalearn`, `HEXAlearn`, `hexalearn` |
| **5 Core Practice Names** | **Standard Title Case** | 1. `eLearning & LXD`<br>2. `Software Engineering`<br>3. `Multimedia & Creative`<br>4. `Digital Marketing & Growth`<br>5. `QA & Quality Engineering` | `E-Learning`, `Software engineering`, `Q&A` |

---

## 3. Punctuation, Slashes, and `&` vs `and` Rules

### 3.1 Forward Slash (`/`) Standards
- **Technical Tokens, Certifications & Standards (Strictly NO SPACES):**
  - **Never place spaces before or after a forward slash** in technical acronyms, protocol standards, certifications, and file format tokens.
  - **Correct:** `SCORM/xAPI/WCAG`, `ISO/IEC 27001:2022`, `VPAT 2.4/ACR`, `SCORM 1.2/2004`, `HTML5/Canvas`.
  - **Incorrect:** `SCORM / xAPI / WCAG`, `ISO / IEC 27001 : 2022`, `VPAT 2.4 / ACR`, `SCORM 1.2 / 2004`.
- **Identity & System Phrase Combinations:**
  - When pairing identity phrases, use spaces or replace with `and`:
  - **Correct:** `HR systems / single sign-on` or `HR systems and SSO` (never `HRIS/SSO`).

### 3.2 When to use `&` (Ampersand) vs `and` (Word)

#### Use `&` (Ampersand):
1. **In Official Service Discipline Names:**
   - `eLearning & LXD`
   - `Multimedia & Creative`
   - `Digital Marketing & Growth`
   - `QA & Quality Engineering`
2. **In Technical Standard Pairings & Certifications:**
   - `ISO 9001:2015 & ISO/IEC 27001:2022`
   - `SCORM & xAPI`
   - `JAWS & NVDA`
3. **In Short Badge Eyebrows, Pipeline Stages, and Milestone Chips:**
   - `01. Discovery & blueprint`
   - `03. LMS packaging & QA`
   - `✓ Responsive HTML5 & media sign-off`
4. **In Architecture Diagram Nodes & Compact Tabs:**
   - `GROW & LEAD`
   - `Craftsmanship & output`

#### Use `and` (Spelled-out Word):
1. **In Body Text & Continuous Narrative Prose:**
   - Write out `and` in full sentences: *"HexaLearn brings together specialized expertise across learning experience design, software engineering, multimedia, digital growth, and quality assurance."*
2. **In the Global Accessibility Standard Requirement:**
   - **Mandatory Formula:** Strictly **`WCAG, ADA, and 508 compliance`** (with Oxford comma and lowercase `and`).
   - For audits/validations: **`WCAG, ADA, and 508 compliance validation`** or **`WCAG, ADA, and 508 compliance audits`**.
   - **Never** write `WCAG, ADA & 508` or standalone fragments like `WCAG 2.1 AA`.
3. **In HR Platform References:**
   - Strictly **`HR systems and LMS platforms`** or **`HR system synchronization`**.
   - **Never** use the acronym `HRIS`.

---

## 4. Section Spacing, Gaps & Container Architecture

### 4.1 Section Padding Standards

| Section Type | Top Padding | Bottom Padding | CSS Variable / Clamp |
| :--- | :--- | :--- | :--- |
| **Standard Section (`.section`)** | `clamp(3.5rem, 5.5vw, 5rem)` (~80px) | `clamp(3.5rem, 5.5vw, 5rem)` (~80px) | `padding-top: 5rem; padding-bottom: 5rem;` |
| **Hero Section (`#hero`)** | `calc(118px + clamp(1rem, 2vw, 1.75rem))` | `clamp(1rem, 2vw, 1.75rem)` | Accounts for floating fixed navbar height. |
| **Compact Utility Section** | `clamp(2.5rem, 4vw, 3.5rem)` | `clamp(2.5rem, 4vw, 3.5rem)` | Used for credibility strips and quick CTA bands. |
| **Section Header Spacing** | Margin bottom: `clamp(2rem, 3.5vw, 3.25rem)` | Max-width: `800px – 840px` | `.section-header { margin: 0 auto 3rem; }` |

### 4.2 Grid Layout Gaps

| Layout Pattern | Gap Setting | Behavior |
| :--- | :--- | :--- |
| **Hero 2-Column Split** | `gap: clamp(2rem, 4vw, 3.5rem)` | `gridTemplateColumns: '1.15fr 0.85fr'` |
| **Problem / Context Split** | `gap: 3.5rem` | Left narrative column (`1.1fr`), right terminal/card (`0.9fr`) |
| **3-Card / 4-Card Offering Grid**| `gap: 1.75rem` (`clamp(1.5rem, 2.5vw, 2rem)`)| `gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))'` |
| **Trending Bento Grid** | `gap: 1.5rem` | 12-column asymmetric layout with cards spanning 4, 6, or 8 cols |
| **Button Group Wrap** | `gap: 1rem` | Flex container with `flexWrap: 'wrap'` and `alignItems: 'center'` |

### 4.3 Container Max-Widths

- **Standard Container (`.container`):** `1280px` (`--container-max`)
- **Wide Container (`.container-wide`):** `1440px` (`--container-wide`)
- **Narrative Max-Measure:** `62ch – 65ch` (Optimal readability measure for long-form paragraphs)
- **Section Description Max-Width:** `800px` (`--description-section-max-width`)

---

## 5. Eyebrow Badge Pill Component Standard (`.badge-pill` & `.badge-pill.dark`)

Section eyebrow labels must **NEVER** be rendered as raw, un-styled text strings or plain `<div>` containers. Every section eyebrow on both light and dark backgrounds must strictly use the standardized `.badge-pill` component architecture with an accompanying left icon.

### 5.1 Visual Anatomy & Design Specifications

```
┌────────────────────────────────────────────────────────────────────────┐
│  (ICON)  EYEBROW TEXT IN UPPERCASE BOLD                                │
└────────────────────────────────────────────────────────────────────────┘
  ▲         ▲
  │         └─ Font: 0.80rem (12.8px), Weight: 700/800, Letter-Spacing: 0.06em - 0.08em
  └─────────── Left Icon: Lucide icon, size: 13px - 14px, flex-shrink: 0, gap: 0.45rem - 0.5rem
```

- **Container:** `display: inline-flex`, `align-items: center`, `justify-content: center`, `border-radius: var(--radius-full, 9999px)`.
- **Padding:** `0.35rem 0.85rem` (or `0.35rem 0.9rem`).
- **Margin:** `margin-bottom: 0.85rem` (inside `.section-header`).
- **Typography:** Exact `0.80rem` (12.8px), font-weight `800` (or `700`), `text-transform: uppercase`, `letter-spacing: 0.06em - 0.08em`, `white-space: nowrap`.
- **Left Icon:** Lucide icon at `size={13}` or `size={14}`, vertically centered.

### 5.2 Surface Variants Specification Table

| Surface Variant | Container Class | Background Color | Border Specification | Text & Icon Color | Common Icons | Use Cases |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Light Surface (Brand Green)** | `.badge-pill` | `rgba(0, 69, 147, 0.08)` or `rgba(73, 164, 41, 0.10)` | `1px solid rgba(0, 69, 147, 0.18)` or `rgba(73, 164, 41, 0.25)` | `var(--brand-primary, #3E8F2A)` or `var(--brand-blue-600, #004593)` | `<Workflow size={14} />`<br>`<Award size={13} />`<br>`<Layers size={13} />` | Light section headers, white cards, executive highlights (e.g., *THE CLIENT ADVANTAGE*). |
| **Light Surface (Brand Blue)** | `.badge-pill` | `rgba(0, 69, 147, 0.08)` | `1px solid rgba(0, 69, 147, 0.15)` | `var(--brand-blue-600, #004593)` | `<Layers size={14} />`<br>`<Server size={14} />`<br>`<Cpu size={14} />` | Enterprise capability sections, systems architecture headers. |
| **Dark Surface (Vibrant Green)** | `.badge-pill.dark` | `rgba(73, 164, 41, 0.12)` or `rgba(0, 210, 212, 0.10)` | `1px solid rgba(73, 164, 41, 0.35)` or `rgba(0, 210, 212, 0.25)` | `var(--brand-accent-vibrant, #67C84A)` | `<CheckCircle2 size={14} />`<br>`<ShieldCheck size={14} />`<br>`<Activity size={14} />` | Dark navy/slate sections, business outcome pods (e.g., *THE BUSINESS IMPACT*). |
| **Dark Surface (Cyan Accent)** | `.badge-pill.dark` | `rgba(0, 210, 212, 0.12)` | `1px solid rgba(0, 210, 212, 0.25)` | `var(--brand-cyan-300, #00d2d4)` | `<SlidersHorizontal size={14} />`<br>`<Terminal size={14} />` | Deep technical telemetry panels, problem/solution dark grids. |

### 5.3 Reference TSX Code Implementations

#### Pattern A: Light Surface Eyebrow (e.g., Client Advantage / Highlights)
```tsx
<div
  className="badge-pill"
  style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    fontSize: '0.80rem',
    fontWeight: 800,
    padding: '0.35rem 0.85rem',
    borderRadius: 'var(--radius-full, 9999px)',
    backgroundColor: 'rgba(0, 69, 147, 0.08)',
    color: 'var(--brand-primary, #3E8F2A)',
    border: '1px solid rgba(0, 69, 147, 0.18)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: '0.85rem'
  }}
>
  <Workflow size={14} color="var(--brand-primary, #3E8F2A)" />
  <span>THE CLIENT ADVANTAGE</span>
</div>
```

#### Pattern B: Dark Surface Eyebrow (e.g., Business Impact / Telemetry)
```tsx
<div
  className="badge-pill dark"
  style={{
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.45rem',
    fontSize: '0.80rem',
    fontWeight: 800,
    padding: '0.35rem 0.85rem',
    borderRadius: 'var(--radius-full, 9999px)',
    backgroundColor: 'rgba(73, 164, 41, 0.14)',
    color: 'var(--brand-accent-vibrant, #67C84A)',
    border: '1px solid rgba(73, 164, 41, 0.35)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    marginBottom: '0.85rem'
  }}
>
  <CheckCircle2 size={14} color="var(--brand-accent-vibrant, #67C84A)" />
  <span>THE BUSINESS IMPACT</span>
</div>
```

---

## 6. Hero Section Heading Gradient Standard

When rendering the two-line hero heading on service or landing pages:
- **Line 1 (Dark or Light Base):** Solid color (`var(--brand-navy-950, #000c22)` on light surfaces, or `#ffffff` on dark backgrounds).
- **Line 2 (Action Gradient):**
```css
background: linear-gradient(135deg, var(--brand-primary, #3E8F2A) 0%, var(--brand-accent, #49A429) 100%);
-webkit-background-clip: text;
-webkit-text-fill-color: transparent;
display: block;
margin-top: 0.25rem;
```

---

## 7. Pre-Flight Checklist for New or Modified Pages

Before publishing or marking any page as complete, verify this checklist:

- [ ] **Eyebrow Badges:** Strictly styled using `.badge-pill` / `.badge-pill.dark` container with an accompanying Lucide icon, `font-size: 0.80rem` (12.8px), `font-weight: 800`, `border-radius: 9999px`, and **UPPERCASE** text. Never left as raw text.
- [ ] **Hero H1:** Styled with `font-size: clamp(1.75rem, 2.75vw, 2.65rem)` (evaluates to **42.4px** on desktop), NO trailing period.
- [ ] **Hero Description (p):** Styled with `font-size: clamp(0.95rem, 1.35vw, 1.2rem)` (evaluates to **19.2px** on desktop).
- [ ] **Section Headings (H2):** Styled with `font-size: clamp(2rem, 3.5vw, 2.75rem)` (evaluates to **44.0px** on desktop) and formatted in **Sentence case**.
- [ ] **Section Descriptions (p):** Styled with `font-size: clamp(1rem, 1.2vw, 1.125rem)` (evaluates to **18.0px** on desktop).
- [ ] **Buttons:** Styled with exact `font-size: 15.2px`, `font-weight: 700`, `border-radius: 9999px`, and **Sentence case** copy.
- [ ] **Company Name:** Written exclusively as **`HexaLearn`** (Capital H and Capital L).
- [ ] **Accessibility Standard:** Written exclusively as **`WCAG, ADA, and 508 compliance`**.
- [ ] **HR Systems:** Written exclusively as **`HR systems`** or **`HR system`** (never `HRIS`).
- [ ] **ISO Certification:** Written exclusively as **`ISO/IEC 27001:2022`** (or `ISO 9001:2015 & ISO/IEC 27001:2022`).
- [ ] **Slashes:** Zero spaces around forward slashes in technical tokens (`SCORM/xAPI/WCAG`, `VPAT 2.4/ACR`).
- [ ] **Milestone Chips:** Formatted strictly in **Sentence case**.
