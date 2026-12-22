# Phase 3AXG.4 — Signature Line Graphics & Section-Specific Motion Report

## 01. Objective & Architecture Overview

Phase 3AXG.4 introduces two distinct section-specific SVG line graphics to the HexaLearn Homepage (`/`), establishing four semantic visual metaphors across the master narrative journey:

```mermaid
graph LR
    A["01. Hero: Enterprise Signal<br/>(Flowing Bezier Trajectory)"] --> B["02. Capability Ecosystem: Connected Delivery Flow<br/>(Continuous 5-Node Journey Wave)"]
    B --> C["03. Proprietary IP: Engineering Architecture<br/>(Orthogonal Branching Trace & Bus Nodes)"]
    C --> D["04. Bottom Contact: Signal Convergence<br/>(Multi-Stream Convergence to Central Beacon)"]
```

---

## 02. Components Created & Modified

### 1. `[NEW]` [EngineeringDepthGraphic.tsx](file:///e:/xampp/htdocs/internal/website-transformation/src/components/ui/EngineeringDepthGraphic.tsx)
- **Visual Metaphor**: Engineering Architecture / System Trace.
- **Graphic Elements**:
  - Orthogonal system trace paths with step-down buses and platform interconnect lines.
  - 6 geometric system junction nodes (Core, AI/RAG, Data Pipeline, Cloud Infrastructure).
  - 2 calm traveling signal particles along primary and secondary traces (`9s` & `12s` durations).
- **Integration**: Integrated cleanly into [LayeredTechnologyArchitecture.tsx](file:///e:/xampp/htdocs/internal/website-transformation/src/components/sections/home/LayeredTechnologyArchitecture.tsx).

### 2. `[NEW]` [CTAConvergenceGraphic.tsx](file:///e:/xampp/htdocs/internal/website-transformation/src/components/ui/CTAConvergenceGraphic.tsx)
- **Visual Metaphor**: Signal Convergence / Focal Consultation Endpoint.
- **Graphic Elements**:
  - 5 distinct converging trajectory streams from peripheral origins toward a central beacon above the consultation form.
  - Central focal beacon with soft glowing cyan aura and pulse ring.
  - Inward-traveling signals (`11s` & `13s` durations) creating a visual sense of *"Multiple enterprise needs → One conversation → One starting point."*
- **Integration**: Integrated cleanly into [EnterpriseCTA.tsx](file:///e:/xampp/htdocs/internal/website-transformation/src/components/sections/home/EnterpriseCTA.tsx).

---

## 03. Metaphor Distinction & Protection Verification

| Section | Visual Graphic | Motion / Semantic Metaphor | Status |
| :--- | :--- | :--- | :--- |
| **Hero** | `hero-signal-tray` | Flowing Bézier cyan trajectory introducing the connected journey | `PROTECTED & UNCHANGED` |
| **Capability Ecosystem** | `CapabilityFlowGraphic` | Undulating continuous 5-step delivery wave & radial spokes | `PROTECTED & UNCHANGED` |
| **Proprietary IP & Tech** | `EngineeringDepthGraphic` | Orthogonal architecture schematic, system bus & junction nodes | `IMPLEMENTED & DISTINCT` |
| **Enterprise CTA** | `CTAConvergenceGraphic` | Multi-stream inward convergence onto central beacon | `IMPLEMENTED & DISTINCT` |

---

## 04. Responsive & Accessibility Validation

- **Desktop (1440px / 1280px / 1024px)**: Generous negative space, thin stroke weights (`0.8px – 1.2px`), zero layout shifts or horizontal overflow.
- **Tablet & Mobile (768px / 390px / 375px)**: Decorative graphics cleanly suppress (`display: none`) on mobile viewports (<992px) to preserve touch target usability, form focus, and reading comfort.
- **`prefers-reduced-motion: reduce`**: Explicitly turns off `<animateMotion>` elements for users requesting reduced motion.
- **Brand Palette Adherence**: Strictly limited to `#000c22`, `#004593`, `#00d2d4`, `#04d1d6`, and white.

---

## 05. Build & Protected Boundaries

- **Build Verification**:
  ```
  > tsc && vite build
  ✓ 1898 modules transformed.
  dist/assets/index-BEt-y76s.js   1,031.52 kB │ gzip: 238.73 kB
  ✓ built in 397ms
  ```
- **TypeScript Errors**: `0`
- **Compilation Errors**: `0`
- **Protected Routes**: `/why-hexalearn`, `/our-expertise`, `/services/*`, `/industries/*`, `/company/*`, and `/resources/*` strictly protected and untouched.

---

## 06. Final Status: **PASS / PRODUCTION READY**
