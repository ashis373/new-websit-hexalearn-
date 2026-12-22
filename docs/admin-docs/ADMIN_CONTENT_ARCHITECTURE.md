# HexaLearn Enterprise Governed Content & SEO Architecture (Phase 3AA)

## 1. Core Architectural Principle

> **"CONTENT SHOULD BE EDITABLE. EXPERIENCE SHOULD BE ENGINEERED."**

The HexaLearn platform strictly separates business narrative management from engineered component execution:

```text
                     HEXALEARN DIGITAL PLATFORM
                                 │
                 ┌───────────────┴───────────────┐
                 │                               │
       GOVERNED CONTENT LAYER          ENGINEERED EXPERIENCE LAYER
                 │                               │
       • Corporate Facts               • React Component Hierarchy
       • Page SEO & Social Meta        • Visualizer & Animations
       • Case Study Narratives         • Sine-Wave Graphic Canvas
       • Industry Sector Copy          • Global Navigation Layout
       • Certifications & Trust        • Responsive CSS Breakpoints
```

---

## 2. Field Classification Model

Every element on the HexaLearn website is categorized under one of three strict governance rules:

1. **`EDITABLE_CONTENT`**: Non-technical content managed via Admin Control Center (Page Titles, Meta Descriptions, Case Study Challenges, Outcome metrics, CTA labels).
2. **`CONTROLLED_CONFIGURATION`**: High-risk business settings requiring executive approval (Canonical URLs, Featured Service flags, display ordering).
3. **`DEVELOPER_CONTROLLED`**: Permanent code-controlled assets protected by the Design Freeze (Hero structures, layout grids, SVG algorithms, canvas shaders).

---

## 3. Publishing & Public Performance Optimization

To protect public page load speeds, public routes **never** execute blocking database queries on live visitor requests:
```text
Admin Editor (MySQL) 
       ↓ 
Draft Version 
       ↓ 
6-Gate Validation 
       ↓ 
Executive Approval 
       ↓ 
Published Snapshot Generation 
       ↓ 
Optimized Public DOM
```
