
import React from 'react';
import { getAppUrl } from '../../../urlHelper';
import {
  Scan,
  LayoutGrid,
  MousePointer,
  Smartphone,
  Navigation,
  Component,
  Compass,
  SunMoon,
  Sliders,
  CheckCircle2,
  Monitor,
  Tablet,
  Palette,
  Type,
  Layers,
  Eye,
  Move,
  Accessibility,
  ArrowRight
} from 'lucide-react';

const capabilities = [
  {
    title: 'Visual & pixel audits',
    description: 'Compare implemented pages with approved design specifications, accounting for viewport and sub-pixel rendering.',
    assurance: '1:1 design fidelity audit',
    color: '#004593',
    icon: Scan,
    chip: 'Pixel Precision'
  },
  {
    title: 'Layout consistency',
    description: 'Identify 8pt spacing drift, typography scale hierarchies, color token mismatches, and component variances.',
    assurance: 'Design token verification',
    color: '#0284c7',
    icon: LayoutGrid,
    chip: 'Token Alignment'
  },
  {
    title: 'Interaction testing',
    description: 'Review buttons, dropdowns, forms, modals, hover states, micro-animations, and dynamic feedback loops.',
    assurance: 'Fluid state transitions',
    color: '#059669',
    icon: MousePointer,
    chip: 'Micro-Interactions'
  },
  {
    title: 'Responsive design review',
    description: 'Check interface reflow, 48px touch targets, and content wrapping across mobile, tablet, and desktop viewports.',
    assurance: 'Multi-breakpoint inspection',
    color: '#7c3aed',
    icon: Smartphone,
    chip: 'Responsive Breakpoints'
  },
  {
    title: 'User journey evaluation',
    description: 'Identify confusing navigation, cognitive friction, ambiguous CTAs, and missing form confirmations.',
    assurance: 'Cognitive walkthrough analysis',
    color: '#d97706',
    icon: Navigation,
    chip: 'Journey Friction'
  },
  {
    title: 'Design system validation',
    description: 'Audit Storybook components against defined design token libraries, variants, and style guide rules.',
    assurance: 'Storybook component compliance',
    color: '#e11d48',
    icon: Component,
    chip: 'Component Libraries'
  },
  {
    title: 'Heuristic usability evaluation',
    description: 'Evaluate visibility of system status, error recovery, user control, and consistency against industry heuristics.',
    assurance: '10-point heuristic review',
    color: '#0891b2',
    icon: Compass,
    chip: 'Nielsen Heuristics'
  },
  {
    title: 'Dark & light mode validation',
    description: 'Audit semantic color token switching, contrast ratios, and asset inverted rendering across dual color themes.',
    assurance: 'Dual-theme color parity',
    color: '#10b981',
    icon: SunMoon,
    chip: 'Theme Parity'
  }
];

const reviewDimensions = [
  {
    icon: Eye,
    title: 'Visual accuracy',
    description: 'Design alignment, spacing, and typography'
  },
  {
    icon: MousePointer,
    title: 'Interaction quality',
    description: 'Controls, states, and user feedback'
  },
  {
    icon: Smartphone,
    title: 'Responsive behavior',
    description: 'Mobile, tablet, and desktop layouts'
  },
  {
    icon: Accessibility,
    title: 'Usability',
    description: 'Navigation, clarity, and user control'
  }
];

const InterfacePreview: React.FC = () => (
  <div className="ux-preview">
    <div className="ux-preview-top">
      <div>
        <span className="ux-preview-eyebrow">INTERFACE INSPECTION</span>
        <h3>Design review workspace</h3>
      </div>
      <span className="ux-preview-status">
        <span /> Review view
      </span>
    </div>

    <div className="ux-device-tabs">
      <span className="active"><Monitor size={14} /> Desktop</span>
      <span><Tablet size={14} /> Tablet</span>
      <span><Smartphone size={14} /> Mobile</span>
    </div>

    <div className="ux-browser">
      <div className="ux-browser-bar">
        <div className="ux-browser-dots">
          <i /><i /><i />
        </div>
        <div className="ux-browser-address">application.interface / dashboard</div>
        <Layers size={13} />
      </div>

      <div className="ux-screen">
        <div className="ux-screen-nav">
          <div className="ux-screen-logo">
            <span />
            <b>Workspace</b>
          </div>
          <div className="ux-screen-nav-links">
            <span>Overview</span>
            <span>Projects</span>
            <span>Reports</span>
          </div>
          <div className="ux-screen-avatar">A</div>
        </div>

        <div className="ux-screen-content">
          <div className="ux-screen-heading">
            <div>
              <small>WORKSPACE / OVERVIEW</small>
              <strong>Welcome back</strong>
              <p>Here is an overview of your workspace.</p>
            </div>
            <div className="ux-screen-button">View report</div>
          </div>

          <div className="ux-screen-metrics">
            <div>
              <span>Projects</span>
              <b>24</b>
              <i />
            </div>
            <div>
              <span>Tasks completed</span>
              <b>86%</b>
              <i />
            </div>
            <div>
              <span>Team members</span>
              <b>12</b>
              <i />
            </div>
          </div>

          <div className="ux-screen-bottom">
            <div className="ux-screen-chart">
              <span>Activity overview</span>
              <div className="ux-chart-bars">
                {[36, 58, 43, 72, 52, 86, 62, 95, 67, 78, 55, 88].map((h, i) => (
                  <i key={i} style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="ux-chart-axis">
                <span>Week 01</span><span>Week 02</span><span>Week 03</span>
              </div>
            </div>
            <div className="ux-screen-side">
              <span>Recent activity</span>
              <i /><i /><i />
            </div>
          </div>
        </div>

        <div className="ux-inspection-marker marker-one">
          <span>01</span>
          <i />
        </div>
        <div className="ux-inspection-marker marker-two">
          <span>02</span>
          <i />
        </div>
        <div className="ux-inspection-marker marker-three">
          <span>03</span>
          <i />
        </div>
      </div>
    </div>

    <div className="ux-preview-legend">
      <span><i className="ux-legend-blue" /> Layout inspection</span>
      <span><i className="ux-legend-green" /> Interaction review</span>
      <span><i className="ux-legend-gold" /> Visual checkpoints</span>
    </div>

    <div className="ux-preview-note">
      <Scan size={17} />
      <span>Inspecting layout, components, and interaction states across viewports</span>
    </div>
  </div>
);

interface UiUxTestingCapabilitiesProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (source?: string) => void;
}

export const UiUxTestingCapabilities: React.FC<UiUxTestingCapabilitiesProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  return (
    <section id="section-capabilities" className="ux-section">
      <style>{`
        .ux-section {
          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          background: #fff;
          border-bottom: 1px solid #e2e8f0;
          font-family: var(--font-sans, Inter, sans-serif);
        }

        .ux-container {
          max-width: var(--container-wide, 1440px);
          margin: 0 auto;
          padding: 0 1.5rem;
          box-sizing: border-box;
        }

        .ux-heading {
          max-width: 820px;
          margin: 0 auto clamp(2.5rem, 4vw, 3.25rem);
          text-align: center;
        }

        .ux-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: .45rem;
          padding: .4rem .95rem;
          margin-bottom: 1.25rem;
          border: 1px solid #bbf7d0;
          border-radius: 9999px;
          background: #f0fdf4;
          color: #15803d;
          font-size: .8rem;
          font-weight: 800;
          letter-spacing: .06em;
          text-transform: uppercase;
        }

        .ux-heading h2 {
          margin: 0 auto 1.15rem;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          font-weight: 800;
          line-height: 1.2;
          letter-spacing: -.025em;
        }

        .ux-heading p {
          max-width: 800px;
          margin: 0 auto;
          color: #475467;
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.65;
        }

        /* Main workspace */

        .ux-workspace {
          display: grid;
          grid-template-columns: minmax(0, 1.05fr) minmax(0, .95fr);
          gap: clamp(2rem, 4vw, 4rem);
          align-items: start;
        }

        .ux-preview-column {
          position: sticky;
          top: calc(var(--header-height, 4.5rem) + 1.5rem);
          z-index: 5;
        }

        .ux-preview {
          min-width: 0;
          padding: clamp(1.2rem, 2.3vw, 2rem);
          border: 1px solid #dce5ed;
          border-radius: 16px;
          background: #f7f9fc;
          position: relative;
        }

        .ux-preview-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: .8rem;
          margin-bottom: 1.4rem;
        }

        .ux-preview-eyebrow {
          display: block;
          margin-bottom: .5rem;
          color: #64748b;
          font-size: .68rem;
          font-weight: 800;
          letter-spacing: .09em;
        }

        .ux-preview-top h3 {
          margin: 0;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 1.2rem;
          font-weight: 800;
        }

        .ux-preview-status {
          display: inline-flex;
          align-items: center;
          gap: .4rem;
          padding: .35rem .6rem;
          border: 1px solid #dce5ed;
          border-radius: 999px;
          background: #fff;
          color: #526174;
          font-size: .68rem;
          font-weight: 750;
          white-space: nowrap;
        }

        .ux-preview-status span {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #49a429;
        }

        .ux-device-tabs {
          display: flex;
          align-items: center;
          gap: .45rem;
          margin-bottom: .8rem;
          flex-wrap: wrap;
        }

        .ux-device-tabs span {
          display: inline-flex;
          align-items: center;
          gap: .4rem;
          padding: .45rem .65rem;
          border-radius: 6px;
          color: #64748b;
          font-size: .72rem;
          font-weight: 700;
        }

        .ux-device-tabs span.active {
          color: #004593;
          background: #e9f2fc;
        }

        .ux-browser {
          position: relative;
          border: 1px solid #d6e0ea;
          border-radius: 10px;
          background: #fff;
          box-shadow: 0 12px 30px rgba(0, 20, 50, .07);
        }

        .ux-browser-bar {
          height: 35px;
          display: flex;
          align-items: center;
          gap: .7rem;
          padding: 0 .75rem;
          border-bottom: 1px solid #e8edf2;
          color: #8493a6;
        }

        .ux-browser-dots {
          display: flex;
          gap: 4px;
        }

        .ux-browser-dots i {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #cbd5e1;
        }

        .ux-browser-address {
          flex: 1;
          padding: .25rem .55rem;
          border-radius: 4px;
          background: #f3f6f9;
          color: #94a3b8;
          font-size: .6rem;
        }

        .ux-screen {
          position: relative;
          overflow: hidden;
          background: #fff;
          min-height: 295px;
        }

        .ux-screen-nav {
          height: 43px;
          padding: 0 12px;
          display: flex;
          align-items: center;
          gap: 1rem;
          border-bottom: 1px solid #edf0f4;
        }

        .ux-screen-logo {
          display: flex;
          align-items: center;
          gap: 5px;
          color: #142b48;
          font-size: .65rem;
        }

        .ux-screen-logo span {
          width: 15px;
          height: 15px;
          border-radius: 4px;
          background: #49a429;
        }

        .ux-screen-nav-links {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex: 1;
          color: #8290a2;
          font-size: .55rem;
        }

        .ux-screen-avatar {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #e8f2fc;
          color: #004593;
          font-size: .6rem;
          font-weight: 800;
        }

        .ux-screen-content {
          padding: 15px 14px;
        }

        .ux-screen-heading {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: .6rem;
        }

        .ux-screen-heading small {
          display: block;
          margin-bottom: 5px;
          color: #94a3b8;
          font-size: .48rem;
          font-weight: 800;
          letter-spacing: .06em;
        }

        .ux-screen-heading strong {
          display: block;
          color: #142b48;
          font-size: .95rem;
          font-weight: 800;
        }

        .ux-screen-heading p {
          margin: 4px 0 0;
          color: #8290a2;
          font-size: .57rem;
        }

        .ux-screen-button {
          padding: 7px 10px;
          border-radius: 4px;
          background: #004593;
          color: white;
          font-size: .55rem;
          font-weight: 700;
          white-space: nowrap;
        }

        .ux-screen-metrics {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-top: 15px;
        }

        .ux-screen-metrics > div {
          position: relative;
          padding: 9px;
          border: 1px solid #e9eef3;
          border-radius: 5px;
          background: #fff;
        }

        .ux-screen-metrics span {
          display: block;
          color: #8290a2;
          font-size: .52rem;
        }

        .ux-screen-metrics b {
          display: block;
          margin-top: 5px;
          color: #142b48;
          font-size: .9rem;
        }

        .ux-screen-metrics i {
          position: absolute;
          top: 10px;
          right: 9px;
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #49a429;
        }

        .ux-screen-bottom {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 9px;
          margin-top: 10px;
        }

        .ux-screen-chart,
        .ux-screen-side {
          min-width: 0;
          padding: 9px;
          border: 1px solid #e9eef3;
          border-radius: 5px;
        }

        .ux-screen-chart > span,
        .ux-screen-side > span {
          display: block;
          color: #526174;
          font-size: .57rem;
          font-weight: 750;
        }

        .ux-chart-bars {
          height: 65px;
          display: flex;
          align-items: flex-end;
          gap: 5px;
          margin-top: 8px;
          padding: 0 2px;
          border-bottom: 1px solid #e9eef3;
          background: repeating-linear-gradient(
            to bottom,
            transparent 0,
            transparent 20px,
            #eef2f6 21px
          );
        }

        .ux-chart-bars i {
          flex: 1;
          border-radius: 2px 2px 0 0;
          background: #b8dba9;
        }

        .ux-chart-bars i:nth-child(3n) {
          background: #49a429;
        }

        .ux-chart-axis {
          display: flex;
          justify-content: space-between;
          margin-top: 5px;
          color: #94a3b8;
          font-size: .43rem;
        }

        .ux-screen-side i {
          display: block;
          height: 6px;
          margin-top: 12px;
          border-radius: 3px;
          background: #e8eef5;
        }

        .ux-screen-side i:nth-child(3) {
          width: 78%;
        }

        .ux-screen-side i:nth-child(4) {
          width: 90%;
        }

        /* Inspection markers */

        .ux-inspection-marker {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 6px;
          z-index: 3;
          pointer-events: none;
        }

        .ux-inspection-marker span {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 24px;
          height: 24px;
          border: 2px solid #fff;
          border-radius: 50%;
          background: #004593;
          box-shadow: 0 2px 8px rgba(0, 20, 50, .25);
          color: #fff;
          font-size: .65rem;
          font-weight: 800;
          line-height: 1;
          text-align: center;
        }

        .ux-inspection-marker i {
          display: block;
          width: 22px;
          height: 1.5px;
          background: #004593;
        }

        .marker-one {
          top: 24%;
          right: 5%;
        }

        .marker-two {
          top: 48%;
          right: 32%;
        }

        .marker-three {
          bottom: 12%;
          right: 9%;
        }

        .marker-two span {
          background: #49a429;
        }

        .marker-two i {
          background: #49a429;
        }

        .marker-three span {
          background: #b78a20;
        }

        .marker-three i {
          background: #b78a20;
        }

        .ux-preview-legend {
          display: flex;
          flex-wrap: wrap;
          gap: .9rem 1.1rem;
          margin-top: 1rem;
        }

        .ux-preview-legend span {
          display: inline-flex;
          align-items: center;
          gap: .4rem;
          color: #64748b;
          font-size: .66rem;
          font-weight: 650;
        }

        .ux-preview-legend i {
          width: 7px;
          height: 7px;
          border-radius: 50%;
        }

        .ux-legend-blue { background: #004593; }
        .ux-legend-green { background: #49a429; }
        .ux-legend-gold { background: #b78a20; }

        .ux-preview-note {
          display: flex;
          align-items: flex-start;
          gap: .6rem;
          margin-top: 1.25rem;
          padding-top: 1rem;
          border-top: 1px solid #e2e8f0;
          color: #526174;
          font-size: .76rem;
          line-height: 1.5;
        }

        .ux-preview-note svg {
          flex-shrink: 0;
          color: #49a429;
        }

        /* Capability list */

        .ux-capability-panel {
          min-width: 0;
        }

        .ux-panel-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: .8rem;
          padding-bottom: 1rem;
          margin-bottom: .4rem;
          border-bottom: 1px solid #dfe5ec;
        }

        .ux-panel-heading h3 {
          margin: 0;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: 1.15rem;
          font-weight: 800;
        }

        .ux-panel-heading span {
          color: #64748b;
          font-size: .72rem;
          font-weight: 750;
          white-space: nowrap;
        }

        .ux-capability-row {
          display: grid;
          grid-template-columns: 34px minmax(0, 1fr);
          gap: .8rem;
          padding: 1.05rem 0;
          border-bottom: 1px solid #edf0f4;
        }

        .ux-row-number {
          padding-top: 2px;
          color: #a0adbc;
          font-size: .72rem;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }

        .ux-row-content {
          min-width: 0;
        }

        .ux-row-title {
          display: flex;
          align-items: center;
          gap: .55rem;
          margin-bottom: .4rem;
        }

        .ux-row-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 29px;
          height: 29px;
          flex: 0 0 29px;
          border-radius: 7px;
        }

        .ux-row-title h4 {
          margin: 0;
          color: #000c22;
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: .94rem;
          font-weight: 800;
          line-height: 1.35;
        }

        .ux-row-content > p {
          margin: 0 0 .55rem;
          color: #526174;
          font-size: .81rem;
          line-height: 1.6;
        }

        .ux-row-footer {
          display: flex;
          align-items: center;
          gap: .4rem;
          color: #475569;
          font-size: .72rem;
          font-weight: 700;
          line-height: 1.45;
        }

        .ux-row-footer svg {
          flex-shrink: 0;
        }

        /* Review dimensions */

        .ux-review-strip {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          margin-top: 3rem;
          padding: 1.35rem 0;
          border-top: 1px solid #dfe5ec;
          border-bottom: 1px solid #dfe5ec;
        }

        .ux-review-item {
          display: flex;
          align-items: center;
          gap: .8rem;
          padding: .2rem 1.1rem;
          border-right: 1px solid #e2e8f0;
        }

        .ux-review-item:first-child {
          padding-left: 0;
        }

        .ux-review-item:last-child {
          border-right: 0;
        }

        .ux-review-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          flex: 0 0 36px;
          border-radius: 9px;
          background: #f0fdf4;
          color: #49a429;
        }

        .ux-review-item strong {
          display: block;
          margin-bottom: .2rem;
          color: #000c22;
          font-size: .8rem;
          font-weight: 800;
        }

        .ux-review-item small {
          display: block;
          color: #64748b;
          font-size: .69rem;
          line-height: 1.45;
        }

        .ux-bottom-note {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-top: 1.3rem;
        }

        .ux-bottom-note p {
          margin: 0;
          color: #64748b;
          font-size: .8rem;
          line-height: 1.6;
        }

        .ux-bottom-note strong {
          color: #000c22;
        }

        .ux-bottom-link {
          display: inline-flex;
          align-items: center;
          gap: .4rem;
          color: #004593;
          font-size: .8rem;
          font-weight: 750;
          white-space: nowrap;
        }

        @media (max-width: 1050px) {
          .ux-workspace {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: 1.5rem;
          }

          .ux-review-item {
            padding: .2rem .65rem;
          }
        }

        @media (max-width: 800px) {
          .ux-workspace {
            grid-template-columns: 1fr;
            gap: 2rem;
          }

          .ux-preview {
            max-width: 650px;
            width: 100%;
            margin: 0 auto;
          }

          .ux-review-strip {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            row-gap: 1.2rem;
          }

          .ux-review-item:nth-child(2) {
            border-right: 0;
          }

          .ux-review-item:nth-child(3) {
            padding-left: 0;
          }
        }

        @media (max-width: 520px) {
          .ux-container {
            padding: 0 1rem;
          }

          .ux-preview {
            padding: 1rem;
          }

          .ux-preview-top {
            flex-wrap: wrap;
          }

          .ux-screen-nav-links {
            gap: .5rem;
          }

          .ux-screen-nav-links span {
            font-size: .48rem;
          }

          .ux-screen {
            min-height: 260px;
          }

          .ux-screen-content {
            padding: 12px 9px;
          }

          .ux-screen-metrics {
            gap: 5px;
          }

          .ux-screen-metrics > div {
            padding: 7px;
          }

          .ux-screen-metrics span {
            font-size: .46rem;
          }

          .ux-screen-metrics b {
            font-size: .8rem;
          }

          .ux-capability-row {
            gap: .55rem;
          }

          .ux-review-strip {
            grid-template-columns: 1fr;
            row-gap: .9rem;
          }

          .ux-review-item,
          .ux-review-item:nth-child(3) {
            padding: .2rem 0;
            border-right: 0;
          }

          .ux-bottom-note {
            align-items: flex-start;
            flex-direction: column;
          }
        }
      `}</style>

      <div className="ux-container">
        <header className="ux-heading">
          <div className="badge-pill" style={{ marginBottom: '1.2rem' }}>
            <Palette size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CORE QUALITY ENGINEERING CAPABILITIES</span>
          </div>

          <h2>Review usability and visual accuracy</h2>

          <p>
            Design token verification, sub-pixel rendering inspection,
            and user interaction audits aligned with your design system.
          </p>
        </header>

        <div className="ux-workspace">
          <div className="ux-preview-column">
            <InterfacePreview />
          </div>

          <div className="ux-capability-panel">
            <div className="ux-panel-heading">
              <h3>What we evaluate</h3>
              <span>08 inspection areas</span>
            </div>

            {capabilities.map((capability, index) => {
              const Icon = capability.icon;

              return (
                <article className="ux-capability-row" key={capability.title}>
                  <span className="ux-row-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="ux-row-content">
                    <div className="ux-row-title">
                      <span
                        className="ux-row-icon"
                        style={{
                          color: capability.color,
                          background: `${capability.color}10`
                        }}
                      >
                        <Icon size={17} strokeWidth={1.9} />
                      </span>

                      <h4>{capability.title}</h4>
                    </div>

                    <p>{capability.description}</p>

                    <div className="ux-row-footer">
                      <CheckCircle2
                        size={14}
                        color={capability.color}
                      />
                      <span>{capability.assurance}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="ux-review-strip">
          {reviewDimensions.map((dimension) => {
            const Icon = dimension.icon;

            return (
              <div className="ux-review-item" key={dimension.title}>
                <span className="ux-review-icon">
                  <Icon size={18} />
                </span>

                <div>
                  <strong>{dimension.title}</strong>
                  <small>{dimension.description}</small>
                </div>
              </div>
            );
          })}
        </div>

        <div className="ux-bottom-note">
          <p>
            <strong>Consistent experiences across every screen.</strong>
            {' '}Review design implementation, interactions, and usability.
          </p>

          <a
            href={getAppUrl('/contact')}
            onClick={(e) => {
              e.preventDefault();
              if (onOpenConsultation) {
                onOpenConsultation('UI/UX Quality Assurance Consultation');
              } else if (onNavigate) {
                onNavigate('/contact');
              } else {
                window.location.href = getAppUrl('/contact');
              }
            }}
            className="ux-bottom-link"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              color: '#004593',
              fontSize: '0.82rem',
              fontWeight: 750,
              textDecoration: 'none',
              padding: '0.45rem 0.95rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(0, 69, 147, 0.08)',
              border: '1px solid rgba(0, 69, 147, 0.16)',
              transition: 'all 0.2s ease',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 69, 147, 0.14)';
              e.currentTarget.style.transform = 'translateY(-1px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(0, 69, 147, 0.08)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <span>UI/UX quality assurance</span>
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};
