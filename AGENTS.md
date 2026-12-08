# HexaLearn Global Brand & Typography Rules

## Company Name Standard
The company name must always be formatted with exact CamelCase as:
**`HexaLearn`** (Capital **H** and Capital **L**).

### Rules for All Pages & Code:
1. **Brand Mention**:
   - Always write **`HexaLearn`** in user-facing text, page content, meta tags, titles, headings, badges, case studies, and testimonials.
   - Never write `Hexalearn`, `HEXAlearn`, `hexalearn` (unless it's part of a technical internal CSS class name / URL / email address / variable name like `hexalearn.com`, `contact-us@hexalearn.com`, or `.hexalearn-app-root`).
   - When displayed in uppercase stylistic elements, prefer `HEXALEARN` or `HexaLearn` (never lowercase `l`).

2. **Taglines & Descriptions**:
   - Maintain professional, consistent references: *"At HexaLearn..."*, *"HexaLearn delivers..."*, *"Why HexaLearn"*, *"About HexaLearn"*.

3. **Accessibility Standards Reference Standard**:
   - The company standard for accessibility compliance copy must strictly follow the Home page baseline:
     **`WCAG, ADA, and 508 compliance`** (with Oxford comma and lowercase `and`).
   - For validation or testing contexts, use: **`WCAG, ADA, and 508 compliance validation`** or **`WCAG, ADA, and 508 compliance audits`**.
   - Do not use standalone or isolated fragments like `WCAG 2.1 AA`, `WCAG 2.1 Level AA`, `WCAG 2.1 AA Compliance` in capability lists, architecture stacks, or inspection gates. Standardize all across the site to `WCAG, ADA, and 508 compliance`.

4. **HR System Terminology Standard**:
   - Always refer to human resources software and integration platforms as **`HR system`** or **`HR systems`** (e.g., *"HR system connectors"*, *"HR systems and LMS platforms"*, *"HR system synchronization"*).
   - Never use the acronym **`HRIS`** in user-facing copy, feature matrices, architecture layers, blueprints, or metadata across any page.
   - For identity / single sign-on combinations, write **`HR systems / single sign-on`** or **`HR systems and SSO`** (never `HRIS/SSO`).

5. **ISO Information Security Certification Standard**:
   - The information security management certification must strictly be formatted as:
     **`ISO/IEC 27001:2022`** (or **`ISO 9001:2015 & ISO/IEC 27001:2022`** when paired).
   - Never write shortened or outdated forms like `ISO 27001` in user-facing metrics, capability cards, governance badges, architecture stacks, or headings across any page.

6. **Core Enterprise Services Practice Names & Matrix Standard**:
   - The company's 5 core service practice disciplines must strictly and consistently be named as:
     1. **`eLearning & LXD`**
     2. **`Software Engineering`**
     3. **`Multimedia & Creative`**
     4. **`Digital Marketing & Growth`**
     5. **`QA & Quality Engineering`**
   - In the **INTEGRATED SQUAD DELIVERY** cross-practice capability matrix across all industry-specific pages, the **PRACTICE AREA** column cell values must strictly use these constant 5 service discipline names in order, mapped directly to their corresponding service routes and brand colors.

7. **Global Typography & Font Scale Baseline Standards**:
   - Master Reference Guide: [`docs/GLOBAL_DESIGN_SYSTEM_AND_TYPOGRAPHY_GUIDE.md`](file:///c:/xampp/htdocs/NEW%20WEBSITE%20REDESGIN/docs/GLOBAL_DESIGN_SYSTEM_AND_TYPOGRAPHY_GUIDE.md).
   - **Hero Section**:
     - Headline (H1): `clamp(1.75rem, 2.75vw, 2.65rem)` (evaluates to **42.4px** desktop standard), weight `800`, line-height `1.15 - 1.2`.
     - Description (p): `clamp(0.95rem, 1.35vw, 1.2rem)` (evaluates to **19.2px** desktop standard), weight `400/500`, line-height `1.6 - 1.65`, max-width `62ch - 65ch`.
   - **Other Sections**:
     - Heading (H2): `clamp(2rem, 3.5vw, 2.75rem)` (evaluates to **44.0px** desktop standard), weight `800`, line-height `1.18 - 1.2`.
     - Subheading / Description (p): `clamp(1rem, 1.2vw, 1.125rem)` (evaluates to **18.0px** desktop standard), weight `400`, line-height `1.65`, max-width `800px`.
   - **Cards & Offerings**:
     - Title (H3): `clamp(1.25rem, 2vw, 1.5rem)` (20px - 24px), weight `700/800`.
     - Body: `0.89rem - 1.05rem` (14.2px - 16.8px), line-height `1.6 - 1.7`.
   - **Buttons (`.btn`)**:
     - Strict pixel standard: **`15.2px`**, weight `700`, radius `9999px` (`--radius-full`).
   - **Section Vertical Padding**:
     - Standard: `clamp(3.5rem, 5.5vw, 5rem)` (top and bottom ~80px).
     - Margin below header: `clamp(2rem, 3.5vw, 3.25rem)`.

8. **Text Casing & Hierarchy Rules**:
   - **Sentence case**:
     - All section headings (H2), section descriptions, card titles (H3), card deliverables, milestone chips, process steps, and button copy must be in **Sentence case** format.
   - **UPPERCASE**:
     - Eyebrow badges (`.badge-pill`), stage labels (`STAGE 01`), deliverable section titles (`CORE DELIVERABLES:`), and technical acronyms (`SCORM`, `xAPI`, `WCAG`, `HTML5`, `LMS`, `ISO`, `VPAT`).

9. **Punctuation, Slashes & Ampersands (`&` vs `and`)**:
   - **Slash Marks (`/`)**: Strictly **NO SPACES** before or after forward slashes in technical tokens and standards:
     - Always write: `SCORM/xAPI/WCAG`, `ISO/IEC 27001:2022`, `VPAT 2.4/ACR`, `SCORM 1.2/2004`.
     - Never write: `SCORM / xAPI / WCAG`.
   - **`&` (Ampersand)**: Use in official service names (`eLearning & LXD`, `Multimedia & Creative`, etc.), paired standards (`ISO 9001:2015 & ISO/IEC 27001:2022`), short UI chips, and pipeline stages (`01. Discovery & blueprint`).
   - **`and` (Word)**: Use in full body prose, sentences, and the mandatory accessibility rule (`WCAG, ADA, and 508 compliance`).
