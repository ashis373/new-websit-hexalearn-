import React from 'react';
import {
  Layers,
  Compass,
  PanelsTopLeft,
  MousePointer2,
  Smartphone,
  Component,
  Check,
  CheckCircle2,
  Network
} from 'lucide-react';

interface UiUxDesignCapabilitiesProps {
  onStartProject?: () => void;
}

export const UiUxDesignCapabilities: React.FC<UiUxDesignCapabilitiesProps> = () => {
  const offerings = [
    {
      number: '01',
      title: 'User journeys & information architecture',
      shortTitle: 'Structure',
      desc: 'Organize content, functional tasks, and navigation flows around real user mental models.',
      deliverables: [
        'User journey maps',
        'Sitemaps & taxonomy blueprints',
        'Task flow diagrams'
      ],
      milestone: 'Information architecture sign-off',
      icon: Compass,
      accent: '#67C84A'
    },
    {
      number: '02',
      title: 'Wireframes & interface design',
      shortTitle: 'Interface',
      desc: 'Establish page layout, visual hierarchy, responsive structure, and high-fidelity UI presentation.',
      deliverables: [
        'Low-fidelity wireframe flows',
        'High-fidelity UI mockups',
        'Responsive screen layouts'
      ],
      milestone: 'Interface visual design approval',
      icon: PanelsTopLeft,
      accent: '#00BFC3'
    },
    {
      number: '03',
      title: 'Interactive prototypes',
      shortTitle: 'Interaction',
      desc: 'Demonstrate complex workflows and tactile interactions before writing a single line of production code.',
      deliverables: [
        'Clickable Figma prototypes',
        'Micro-interaction animations',
        'Stakeholder validation demos'
      ],
      milestone: 'Prototype interaction sign-off',
      icon: MousePointer2,
      accent: '#67C84A'
    },
    {
      number: '04',
      title: 'Responsive web & mobile design',
      shortTitle: 'Responsive',
      desc: 'Adapt user experiences seamlessly across desktop, tablet, mobile viewports, and specialized devices.',
      deliverables: [
        'Mobile-first design specifications',
        'Tablet breakpoint layouts',
        'Touch-target ergonomics specs'
      ],
      milestone: 'Multi-device responsive validation',
      icon: Smartphone,
      accent: '#00BFC3'
    },
    {
      number: '05',
      title: 'Design systems',
      shortTitle: 'System',
      desc: 'Build reusable UI components, visual design tokens, and comprehensive interface documentation for development squads.',
      deliverables: [
        'Component library (Figma)',
        'Design tokens (JSON/CSS)',
        'UI component documentation'
      ],
      milestone: 'Design system handoff complete',
      icon: Component,
      accent: '#67C84A'
    }
  ];

  const featured = offerings[0];
  const listItems = offerings.slice(1);
  const FeaturedIcon = featured.icon;

  return (
    <section
      id="section-capabilities"
      className="ux-capabilities"
      style={{
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 1.5rem',
        background: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        overflow: 'hidden'
      }}
    >
      <style>{`
        .ux-capabilities * {
          box-sizing: border-box;
        }

        .ux-header {
          max-width: 820px;
          margin: 0 auto clamp(2rem, 3.5vw, 3.25rem);
          text-align: center;
        }

        .ux-layout {
          display: grid;
          grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.05fr);
          gap: clamp(2rem, 4vw, 3.25rem);
          align-items: stretch;
          max-width: 1440px;
          margin: 0 auto;
        }

        /* Left Featured Column */
        .ux-featured {
          position: relative;
          display: flex;
          flex-direction: column;
          padding: clamp(1.75rem, 2.5vw, 2.25rem);
          background: #001238;
          border-radius: 20px;
          border: 1px solid rgba(103, 200, 74, 0.28);
          box-shadow: 0 20px 48px rgba(0, 18, 56, 0.22);
          overflow: hidden;
          color: #ffffff;
        }

        .ux-featured-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .ux-featured-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #8fa6c2;
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .ux-featured-number {
          color: #67C84A;
          font-size: 0.95rem;
          font-weight: 800;
          font-family: var(--font-display, 'Outfit', sans-serif);
        }

        .ux-featured h3 {
          margin: 0 0 0.75rem;
          color: #ffffff;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.35rem, 2vw, 1.7rem);
          font-weight: 800;
          line-height: 1.25;
          letter-spacing: -0.015em;
        }

        .ux-featured-desc {
          margin: 0 0 1.25rem;
          color: #c4d5df;
          font-size: 0.92rem;
          line-height: 1.65;
          font-family: var(--font-sans, "Inter", sans-serif);
        }

        .ux-featured-deliverables {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));
          gap: 0.55rem;
          margin-bottom: 1.25rem;
        }

        .ux-featured-del-item {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          color: #e2f2e8;
          font-size: 0.8rem;
          font-weight: 600;
        }

        .ux-featured-milestone {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding-top: 0.85rem;
          margin-bottom: 0.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.12);
          color: #8fe078;
          font-size: 0.76rem;
          font-weight: 700;
        }

        /* Interactive Canvas inside Featured Card */
        .ux-canvas {
          position: relative;
          border-radius: 14px;
          background: #021a42;
          border: 1px solid rgba(103, 200, 74, 0.3);
          padding: 1.25rem;
          overflow: hidden;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
          margin-top: 1rem;
        }

        .ux-canvas-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 12px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 14px;
        }

        .ux-canvas-label {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #f1f5f9;
          font: 800 .74rem/1 var(--font-sans, Inter, sans-serif);
          letter-spacing: .06em;
        }

        .ux-canvas-status {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #67C84A;
          font: 700 .68rem/1 var(--font-sans, Inter, sans-serif);
        }

        .ux-browser {
          background: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.12);
          margin-bottom: 12px;
        }

        .ux-browser-bar {
          display: flex;
          align-items: center;
          gap: 5px;
          height: 24px;
          padding: 0 10px;
          background: #f1f5f9;
          border-bottom: 1px solid #e2e8f0;
        }

        .ux-browser-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #cbd5e1;
        }

        .ux-browser-content {
          padding: 12px;
        }

        .ux-ui-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
        }

        .ux-ui-logo {
          display: flex;
          align-items: center;
          gap: 6px;
          color: #001238;
          font: 800 .68rem/1 var(--font-heading, 'Plus Jakarta Sans', sans-serif);
        }

        .ux-logo-mark {
          width: 14px;
          height: 14px;
          border-radius: 4px;
          background: linear-gradient(135deg, #67c84a, #00bfc3);
        }

        .ux-ui-nav {
          display: flex;
          gap: 8px;
        }

        .ux-ui-nav span {
          width: 20px;
          height: 3px;
          border-radius: 3px;
          background: #cbd5e1;
        }

        .ux-ui-hero {
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          gap: 10px;
          align-items: center;
          margin-bottom: 10px;
        }

        .ux-ui-lines {
          display: grid;
          gap: 5px;
        }

        .ux-ui-line {
          height: 5px;
          border-radius: 4px;
          background: #e2e8f0;
        }

        .ux-ui-line.dark {
          width: 88%;
          height: 8px;
          background: #001238;
        }

        .ux-ui-line.green {
          width: 65%;
          background: #67c84a;
        }

        .ux-ui-line.short {
          width: 50%;
        }

        .ux-ui-visual {
          height: 64px;
          border-radius: 6px;
          background: linear-gradient(145deg, #e5f4df, #dff4f4);
          position: relative;
          overflow: hidden;
        }

        .ux-ui-visual::before {
          content: '';
          position: absolute;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 1px solid rgba(62,143,42,.35);
          top: 10px;
          left: 14px;
        }

        .ux-ui-cards {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 6px;
        }

        .ux-ui-card {
          height: 48px;
          padding: 6px;
          border: 1px solid #e2e8f0;
          border-radius: 5px;
          background: #f8fafc;
        }

        .ux-ui-card-mark {
          width: 12px;
          height: 12px;
          margin-bottom: 6px;
          border-radius: 3px;
          background: #e6f4df;
        }

        .ux-ui-card-line {
          width: 70%;
          height: 3px;
          border-radius: 3px;
          background: #cbd5e1;
        }

        .ux-insight-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }

        .ux-insight {
          padding: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 8px;
          background: rgba(0, 10, 30, 0.55);
        }

        .ux-insight-label {
          color: #94a3b8;
          font: 700 .62rem/1.2 var(--font-sans, Inter, sans-serif);
          letter-spacing: .04em;
        }

        .ux-insight-value {
          margin-top: 4px;
          color: #ffffff;
          font: 800 .88rem/1 var(--font-heading, 'Plus Jakarta Sans', sans-serif);
        }

        .ux-insight-bars {
          display: flex;
          align-items: end;
          gap: 3px;
          height: 20px;
          margin-top: 6px;
        }

        .ux-insight-bars span {
          flex: 1;
          border-radius: 2px 2px 0 0;
          background: #67c84a;
        }

        .ux-insight-bars span:nth-child(1) { height: 35%; }
        .ux-insight-bars span:nth-child(2) { height: 55%; }
        .ux-insight-bars span:nth-child(3) { height: 42%; }
        .ux-insight-bars span:nth-child(4) { height: 85%; }
        .ux-insight-bars span:nth-child(5) { height: 68%; }
        .ux-insight-bars span:nth-child(6) { height: 100%; }

        .ux-canvas-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          margin-top: 12px;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          color: #94a3b8;
          font: 700 .65rem/1.4 var(--font-sans, Inter, sans-serif);
        }

        .ux-canvas-footer strong {
          color: #67C84A;
        }

        /* Right List Column */
        .ux-right-column {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .ux-right-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.5rem;
          color: #64748b;
          font-size: 0.74rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
        }

        .ux-right-line {
          flex: 1;
          height: 1px;
          background: #e2e8f0;
        }

        .ux-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 1.4rem 1.5rem;
          transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
          position: relative;
        }

        .ux-card:hover {
          border-color: rgba(62, 143, 42, 0.45);
          transform: translateY(-3px);
          box-shadow: 0 12px 28px rgba(0, 18, 56, 0.06);
        }

        .ux-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.65rem;
        }

        .ux-card-number {
          font-family: var(--font-display, 'Outfit', sans-serif);
          font-size: 0.85rem;
          font-weight: 800;
          color: #3E8F2A;
          letter-spacing: 0.04em;
        }

        .ux-card-icon {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          display: grid;
          place-items: center;
          background: #f0f8ed;
          color: #3E8F2A;
        }

        .ux-card h3 {
          margin: 0 0 0.45rem;
          color: var(--brand-navy-950, #001238);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1.15rem;
          font-weight: 800;
          line-height: 1.3;
          letter-spacing: -0.01em;
        }

        .ux-card p {
          margin: 0 0 1rem;
          color: #475569;
          font-size: 0.88rem;
          line-height: 1.6;
        }

        .ux-deliverables-label {
          color: #64748b;
          font-size: 0.69rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 0.45rem;
        }

        .ux-deliverables-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem 1.25rem;
          margin-bottom: 0.75rem;
        }

        .ux-deliverable-item {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          color: #334155;
          font-size: 0.825rem;
          font-weight: 600;
        }

        .ux-milestone {
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 0.75rem;
          padding-top: 0.75rem;
          border-top: 1px solid #edf2f7;
          background: transparent;
          color: #28752b;
          font-size: 0.76rem;
          font-weight: 700;
          line-height: 1.4;
        }

        @media (max-width: 1024px) {
          .ux-layout {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <header className="ux-header">
          {/* Eyebrow badge matching design system */}
          <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
            <Layers size={14} color="var(--brand-primary, #3E8F2A)" strokeWidth={2.4} />
            <span>OUR CAPABILITIES</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: '#000c22',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              margin: '0 auto 13px',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            User-centered experience design
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-secondary, #334155)',
              lineHeight: 1.65,
              margin: '0 auto',
              maxWidth: '780px',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            We design intuitive, research-driven digital interfaces that eliminate user friction, enhance engagement, and connect customer journeys with enterprise business goals.
          </p>
        </header>

        <div className="ux-layout">
          {/* LEFT: FEATURED CAPABILITY + GRAPHIC WORKSPACE */}
          <article className="ux-featured">
            <div className="ux-featured-top">
              <span className="ux-featured-tag">
                <FeaturedIcon size={16} color="#67C84A" />
                FEATURED CAPABILITY
              </span>
              <span className="ux-featured-number">{featured.number}</span>
            </div>

            <h3>{featured.title}</h3>
            <p className="ux-featured-desc">{featured.desc}</p>

            <div className="ux-featured-deliverables">
              {featured.deliverables.map((item) => (
                <div className="ux-featured-del-item" key={item}>
                  <Check size={14} color="#67C84A" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="ux-featured-milestone">
              <CheckCircle2 size={15} color="#8fe078" />
              <span>{featured.milestone}</span>
            </div>

            {/* Interactive User Journey & IA Blueprint Diagram */}
            <div
              style={{
                backgroundColor: 'rgba(2, 26, 66, 0.92)',
                border: '1px solid rgba(103, 200, 74, 0.3)',
                borderRadius: '14px',
                padding: '1.15rem 1.25rem',
                margin: '0.25rem 0 0.5rem',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.25)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '0.85rem'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Network size={14} color="#67C84A" />
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 800, letterSpacing: '0.08em' }}>
                    USER JOURNEY &amp; IA BLUEPRINT
                  </span>
                </div>
                <span style={{ fontSize: '0.68rem', color: '#67C84A', fontWeight: 700 }}>
                  ● 3-Click Navigation Verified
                </span>
              </div>

              {/* Vector User Flow Diagram */}
              <svg viewBox="0 0 540 135" style={{ width: '100%', height: 'auto', display: 'block' }}>
                <defs>
                  <linearGradient id="flowGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#67C84A" />
                    <stop offset="50%" stopColor="#00D2D4" />
                    <stop offset="100%" stopColor="#67C84A" />
                  </linearGradient>
                </defs>

                {/* Connecting Paths */}
                <path d="M 105 68 L 155 68" stroke="url(#flowGrad)" strokeWidth="2" strokeDasharray="3 3" />
                <path d="M 245 68 L 295 68" stroke="url(#flowGrad)" strokeWidth="2" strokeDasharray="3 3" />
                <path d="M 385 68 L 435 68" stroke="url(#flowGrad)" strokeWidth="2" strokeDasharray="3 3" />

                {/* Branching Sub-path */}
                <path d="M 200 44 C 200 18, 340 18, 340 44" fill="none" stroke="rgba(0, 210, 212, 0.45)" strokeWidth="1.5" strokeDasharray="2 2" />
                <text x="270" y="24" textAnchor="middle" fill="#00D2D4" fontSize="7.5" fontWeight="700">Accelerated Fast-Path</text>

                {/* Node 1: Entry & Intent */}
                <g transform="translate(15, 44)">
                  <rect width="90" height="48" rx="8" fill="#001238" stroke="rgba(103, 200, 74, 0.55)" strokeWidth="1.2" />
                  <circle cx="15" cy="17" r="3.5" fill="#67C84A" />
                  <text x="24" y="20" fill="#ffffff" fontSize="8.5" fontWeight="800">User Entry</text>
                  <text x="12" y="34" fill="#94a3b8" fontSize="7">Search / SSO Portal</text>
                </g>

                {/* Node 2: IA & Taxonomy */}
                <g transform="translate(155, 44)">
                  <rect width="90" height="48" rx="8" fill="#001238" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.2" />
                  <circle cx="15" cy="17" r="3.5" fill="#00D2D4" />
                  <text x="24" y="20" fill="#ffffff" fontSize="8.5" fontWeight="800">IA Taxonomy</text>
                  <text x="12" y="34" fill="#94a3b8" fontSize="7">Faceted Navigation</text>
                </g>

                {/* Node 3: Interaction & Task */}
                <g transform="translate(295, 44)">
                  <rect width="90" height="48" rx="8" fill="#001238" stroke="rgba(103, 200, 74, 0.55)" strokeWidth="1.2" />
                  <circle cx="15" cy="17" r="3.5" fill="#67C84A" />
                  <text x="24" y="20" fill="#ffffff" fontSize="8.5" fontWeight="800">Interaction</text>
                  <text x="12" y="34" fill="#94a3b8" fontSize="7">Zero Friction Flow</text>
                </g>

                {/* Node 4: Task Goal Success */}
                <g transform="translate(435, 44)">
                  <rect width="90" height="48" rx="8" fill="#001238" stroke="rgba(0, 210, 212, 0.65)" strokeWidth="1.2" />
                  <circle cx="15" cy="17" r="3.5" fill="#00D2D4" />
                  <text x="24" y="20" fill="#ffffff" fontSize="8.5" fontWeight="800">Goal Success</text>
                  <text x="12" y="34" fill="#94a3b8" fontSize="7">99.4% Task Complete</text>
                </g>
              </svg>

              {/* Telemetry metadata footer */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.5rem',
                  marginTop: '0.75rem',
                  paddingTop: '0.65rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  fontSize: '0.72rem',
                  color: '#94a3b8'
                }}
              >
                <span style={{ color: '#67C84A', fontWeight: 700 }}>✓ Low cognitive load verified</span>
                <span>Figma Tokens · 100% Componentized</span>
              </div>
            </div>

            {/* Embedded Live Workspace Graphic */}
            <div className="ux-canvas">
              <div className="ux-canvas-header">
                <div className="ux-canvas-label">
                  <PanelsTopLeft size={15} color="#67C84A" />
                  PRODUCT DESIGN WORKSPACE
                </div>
                <div className="ux-canvas-status">
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#67C84A' }} />
                  LIVE PREVIEW
                </div>
              </div>

              <div className="ux-browser">
                <div className="ux-browser-bar">
                  <span className="ux-browser-dot" />
                  <span className="ux-browser-dot" />
                  <span className="ux-browser-dot" />
                </div>

                <div className="ux-browser-content">
                  <div className="ux-ui-top">
                    <div className="ux-ui-logo">
                      <span className="ux-logo-mark" />
                      PRODUCT/EXPERIENCE
                    </div>
                    <div className="ux-ui-nav">
                      <span /><span /><span />
                    </div>
                  </div>

                  <div className="ux-ui-hero">
                    <div>
                      <div className="ux-ui-lines">
                        <span className="ux-ui-line dark" />
                        <span className="ux-ui-line green" />
                        <span className="ux-ui-line short" />
                      </div>
                    </div>
                    <div className="ux-ui-visual" />
                  </div>

                  <div className="ux-ui-cards">
                    {[1, 2, 3].map((item) => (
                      <div className="ux-ui-card" key={item}>
                        <div className="ux-ui-card-mark" />
                        <div className="ux-ui-card-line" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="ux-insight-row">
                <div className="ux-insight">
                  <div className="ux-insight-label">DESIGN CONSISTENCY</div>
                  <div className="ux-insight-value">Unified UI</div>
                  <div className="ux-insight-bars">
                    {[1, 2, 3, 4, 5, 6].map((item) => <span key={item} />)}
                  </div>
                </div>

                <div className="ux-insight">
                  <div className="ux-insight-label">DEVICE EXPERIENCE</div>
                  <div className="ux-insight-value">Responsive</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 8, color: '#67C84A' }}>
                    <Smartphone size={16} />
                    <PanelsTopLeft size={16} />
                    <Component size={16} />
                  </div>
                </div>
              </div>

              <div className="ux-canvas-footer">
                <span>DESIGN SYSTEM · PROTOTYPE · INTERFACE</span>
                <span><strong>UX → UI → BUILD</strong></span>
              </div>
            </div>
          </article>

          {/* RIGHT: REMAINING CAPABILITIES */}
          <div className="ux-right-column">
            <div className="ux-right-header">
              <span>OUR DESIGN CAPABILITIES</span>
              <span className="ux-right-line" />
            </div>

            {listItems.map((offering) => {
              const Icon = offering.icon;

              return (
                <article className="ux-card" key={offering.number}>
                  <div className="ux-card-top">
                    <span className="ux-card-number">{offering.number}</span>
                    <span className="ux-card-icon"><Icon size={16} /></span>
                  </div>

                  <h3>{offering.title}</h3>
                  <p>{offering.desc}</p>

                  <div className="ux-deliverables-label">CORE DELIVERABLES</div>
                  <div className="ux-deliverables-list">
                    {offering.deliverables.map((item) => (
                      <div className="ux-deliverable-item" key={item}>
                        <Check size={14} color="#3E8F2A" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="ux-milestone">
                    <CheckCircle2 size={14} color="#28752b" />
                    <span>{offering.milestone}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
