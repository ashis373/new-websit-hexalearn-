
import React from 'react';
import {
  FileCheck,
  Keyboard,
  Volume2,
  Eye,
  AlertCircle,
  Video,
  FileSpreadsheet,
  ShieldCheck,
  Sliders,
  CheckCircle2,
  Accessibility,
  ScanEye,
  MonitorCheck
} from 'lucide-react';

export const AccessibilityTestingCapabilities: React.FC = () => {
  const capabilities = [
    {
      title: 'WCAG compliance audits',
      description:
        'Assess success criteria from agreed accessibility standards for rigorous WCAG, ADA, and 508 compliance audits.',
      assurance: 'Level AA compliance gating',
      icon: FileCheck
    },
    {
      title: 'Keyboard navigation & focus',
      description:
        'Check logical tab order, visible focus rings, bypass links, and complete keyboard trap elimination.',
      assurance: '100% mouse-free operability',
      icon: Keyboard
    },
    {
      title: 'Screen reader verification',
      description:
        'Review NVDA, JAWS, and VoiceOver accessibility tree names, ARIA landmarks, roles, and live notifications.',
      assurance: 'Native assistive tech parity',
      icon: Volume2
    },
    {
      title: 'Visual contrast & zoom reflow',
      description:
        'Evaluate 4.5:1 text contrast ratios, 200% zoom reflow, readable typography, and non-color sensory signifiers.',
      assurance: 'Color contrast & reflow audit',
      icon: Eye
    },
    {
      title: 'Accessible forms & error triage',
      description:
        'Verify explicit label associations, input instructions, real-time validation feedback, and automated error suggestions.',
      assurance: 'Explicit ARIA-describedby links',
      icon: AlertCircle
    },
    {
      title: 'Multimedia captions & transcripts',
      description:
        'Audit informative alternative text, synchronized video captions, audio transcripts, and accessible interactive controls.',
      assurance: '100% captioned media assets',
      icon: Video
    },
    {
      title: 'VPAT & ACR statement creation',
      description:
        'Document formal Voluntary Product Accessibility Templates (VPAT 2.4) and Accessibility Conformance Reports (ACR).',
      assurance: 'Audited ACR documentation',
      icon: FileSpreadsheet
    },
    {
      title: 'Automated CI/CD a11y gating',
      description:
        'Integrate axe-core, Pa11y, and Lighthouse rules directly into pull requests to prevent accessibility regressions.',
      assurance: 'Zero build-break a11y defects',
      icon: ShieldCheck
    }
  ];

  const dimensions = [
    {
      icon: Keyboard,
      title: 'Keyboard access',
      description: 'Navigation and focus'
    },
    {
      icon: Volume2,
      title: 'Assistive technology',
      description: 'Screen reader compatibility'
    },
    {
      icon: Eye,
      title: 'Visual accessibility',
      description: 'Contrast and reflow'
    },
    {
      icon: ShieldCheck,
      title: 'Compliance assurance',
      description: 'Standards and reporting'
    }
  ];

  return (
    <section id="section-capabilities" className="accessibility-section">
      <style>{`
        .accessibility-section {
          --access-navy: #000c22;
          --access-navy-light: #001738;
          --access-green: #49A429;
          --access-green-dark: #397d25;
          --access-green-light: #8ed16f;
          --access-green-bg: #f1f8ed;
          --access-green-border: #d9ebd0;
          --access-text: #526174;
          --access-border: #e8edf3;

          padding: clamp(3.5rem, 5.5vw, 5rem) 0;
          background: #ffffff;
          border-bottom: 1px solid var(--access-border);
          font-family: var(--font-sans, 'Inter', sans-serif);
          overflow: hidden;
        }

        .accessibility-container {
          width: 100%;
          max-width: var(--container-wide, 1440px);
          padding: 0 1.5rem;
          margin: 0 auto;
          box-sizing: border-box;
        }

        /* Section heading */

        .accessibility-header {
          max-width: 820px;
          margin: 0 auto 3.25rem;
          text-align: center;
        }

        .accessibility-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.4rem 0.9rem;
          border-radius: 999px;
          background: var(--access-green-bg);
          border: 1px solid var(--access-green-border);
          color: var(--access-green-dark);
          font-size: 0.72rem;
          font-weight: 800;
          letter-spacing: 0.075em;
          margin-bottom: 1.2rem;
        }

        .accessibility-header h2 {
          color: var(--access-navy);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(2rem, 3.5vw, 2.75rem);
          line-height: 1.2;
          letter-spacing: -0.03em;
          font-weight: 800;
          margin: 0 0 1rem;
        }

        .accessibility-header p {
          max-width: 790px;
          margin: 0 auto;
          color: var(--access-text);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.7;
        }

        /* Main two-column layout */

        .accessibility-layout {
          display: grid;
          grid-template-columns: minmax(min(100%, 290px), 0.82fr) minmax(0, 1.55fr);
          gap: clamp(2rem, 4vw, 4rem);
          align-items: stretch;
        }

        /* Left assessment panel */

        .accessibility-panel {
          position: relative;
          background: var(--access-navy);
          border-radius: 22px;
          padding: clamp(1.5rem, 2.5vw, 2.25rem);
          color: #ffffff;
          display: flex;
          flex-direction: column;
          align-self: stretch;
          height: 100%;
          min-height: 0;
          box-sizing: border-box;
          overflow: hidden;
        }

        .accessibility-panel::before {
          content: '';
          position: absolute;
          width: 290px;
          height: 290px;
          border: 1px solid rgba(73, 164, 41, 0.25);
          border-radius: 50%;
          right: -145px;
          top: 65px;
          box-shadow:
            0 0 0 28px rgba(73, 164, 41, 0.045),
            0 0 0 58px rgba(73, 164, 41, 0.025);
          pointer-events: none;
        }

        .accessibility-panel-top {
          position: relative;
          z-index: 1;
        }

        .accessibility-panel-label {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          color: var(--access-green-light);
          font-size: 0.7rem;
          font-weight: 800;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
        }

        .accessibility-visual {
          width: 76px;
          height: 76px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--access-green-light);
          background: rgba(73, 164, 41, 0.12);
          border: 1px solid rgba(73, 164, 41, 0.3);
          margin-bottom: 1.6rem;
        }

        .accessibility-panel h3 {
          position: relative;
          z-index: 1;
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: clamp(1.45rem, 2vw, 1.8rem);
          line-height: 1.3;
          letter-spacing: -0.025em;
          font-weight: 800;
          color: #ffffff;
          margin: 0 0 0.8rem;
        }

        .accessibility-panel-intro {
          position: relative;
          z-index: 1;
          color: #b6c2d3;
          font-size: 0.91rem;
          line-height: 1.7;
          margin: 0 0 2rem;
        }

        /* Checklist */

        .accessibility-checklist {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 0;
          margin-top: auto;
        }

        .accessibility-check {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          padding: 0.9rem 0;
          border-bottom: 1px solid rgba(255, 255, 255, 0.11);
        }

        .accessibility-check:last-child {
          border-bottom: 0;
        }

        .accessibility-check-icon {
          width: 31px;
          height: 31px;
          border-radius: 9px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--access-green-light);
          background: rgba(73, 164, 41, 0.14);
        }

        .accessibility-check span {
          color: #e2eaf3;
          font-size: 0.85rem;
          font-weight: 600;
          line-height: 1.4;
        }

        .accessibility-panel-footer {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 0.55rem;
          margin-top: 1.6rem;
          padding: 0.85rem 1rem;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 11px;
          color: #b9e7a8;
          font-size: 0.77rem;
          font-weight: 700;
        }

        /* Right capability list */

        .accessibility-list {
          display: flex;
          flex-direction: column;
          min-width: 0;
          height: 100%;
        }

        .accessibility-list-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          padding-bottom: 1.15rem;
          border-bottom: 1px solid var(--access-border);
          margin-bottom: 0.2rem;
        }

        .accessibility-list-heading h3 {
          color: var(--access-navy);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 1.1rem;
          font-weight: 800;
          margin: 0;
        }

        .accessibility-count {
          color: var(--access-green-dark);
          background: var(--access-green-bg);
          border: 1px solid var(--access-green-border);
          padding: 0.35rem 0.7rem;
          border-radius: 999px;
          font-size: 0.72rem;
          font-weight: 800;
          white-space: nowrap;
        }

        .accessibility-item {
          display: grid;
          grid-template-columns: 38px 42px minmax(0, 1fr);
          align-items: start;
          gap: 0.9rem;
          padding: 1.15rem 0.25rem;
          border-bottom: 1px solid #edf1f5;
          background: transparent;
          transition: none;
          box-sizing: border-box;
        }

        /* Fixed hover: no color change and no movement */

        .accessibility-item:hover {
          background: transparent;
          padding-left: 0.25rem;
          padding-right: 0.25rem;
          transform: none;
        }

        .accessibility-number {
          color: #9aa7b7;
          font-family: 'Outfit', sans-serif;
          font-size: 0.85rem;
          font-weight: 700;
          padding-top: 0.55rem;
        }

        .accessibility-item-icon {
          width: 40px;
          height: 40px;
          border-radius: 11px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--access-green-dark);
          background: var(--access-green-bg);
          border: 1px solid var(--access-green-border);
          box-sizing: border-box;
          flex-shrink: 0;
        }

        .accessibility-item-content {
          min-width: 0;
        }

        .accessibility-item-title {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.55rem;
          margin-bottom: 0.35rem;
        }

        .accessibility-item-title h4 {
          color: var(--access-navy-light);
          font-family: var(--font-heading, 'Plus Jakarta Sans', sans-serif);
          font-size: 0.99rem;
          line-height: 1.4;
          font-weight: 800;
          margin: 0;
        }

        .accessibility-chip {
          color: var(--access-green-dark);
          background: var(--access-green-bg);
          border: 1px solid var(--access-green-border);
          border-radius: 5px;
          padding: 0.2rem 0.45rem;
          font-size: 0.63rem;
          line-height: 1.3;
          font-weight: 800;
          white-space: nowrap;
        }

        .accessibility-item-content p {
          color: #5b6879;
          font-size: 0.84rem;
          line-height: 1.6;
          margin: 0 0 0.45rem;
        }

        .accessibility-assurance {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          color: var(--access-green-dark);
          font-size: 0.73rem;
          line-height: 1.4;
          font-weight: 700;
        }

        /* Bottom testing dimensions */

        .accessibility-dimensions {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          margin-top: 3rem;
          padding: 1.4rem 1.5rem;
          background: #f7f9fb;
          border: 1px solid var(--access-border);
          border-radius: 16px;
        }

        .accessibility-dimension {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          padding: 0.3rem 1.2rem;
          border-right: 1px solid #dfe6ed;
          min-width: 0;
        }

        .accessibility-dimension:first-child {
          padding-left: 0;
        }

        .accessibility-dimension:last-child {
          border-right: 0;
          padding-right: 0;
        }

        .accessibility-dimension-icon {
          width: 39px;
          height: 39px;
          border-radius: 11px;
          background: #ffffff;
          border: 1px solid #e3eaf0;
          color: var(--access-green-dark);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .accessibility-dimension strong {
          display: block;
          color: var(--access-navy-light);
          font-size: 0.79rem;
          font-weight: 800;
          line-height: 1.4;
          margin-bottom: 0.15rem;
        }

        .accessibility-dimension span {
          display: block;
          color: #718096;
          font-size: 0.69rem;
          line-height: 1.4;
        }

        /* Tablet */

        @media (max-width: 1000px) {
          .accessibility-layout {
            grid-template-columns: minmax(min(100%, 260px), 0.75fr) minmax(0, 1.25fr);
            gap: 1.75rem;
          }

          .accessibility-dimensions {
            grid-template-columns: repeat(2, minmax(0, 1fr));
            row-gap: 1.25rem;
          }

          .accessibility-dimension:nth-child(2) {
            border-right: 0;
          }

          .accessibility-dimension:nth-child(3) {
            padding-left: 0;
          }
        }

        /* Mobile */

        @media (max-width: 720px) {
          .accessibility-container {
            padding: 0 1.1rem;
          }

          .accessibility-header {
            margin-bottom: 2.25rem;
          }

          .accessibility-layout {
            grid-template-columns: 1fr;
            align-items: stretch;
          }

          .accessibility-panel {
            height: auto;
            min-height: auto;
          }

          .accessibility-list {
            height: auto;
          }

          .accessibility-checklist {
            margin-top: 1.5rem;
          }

          .accessibility-item {
            grid-template-columns: 27px 38px minmax(0, 1fr);
            gap: 0.65rem;
          }

          .accessibility-item-icon {
            width: 36px;
            height: 36px;
          }

          .accessibility-item-title {
            align-items: flex-start;
            flex-direction: column;
            gap: 0.3rem;
          }

          .accessibility-dimensions {
            padding: 1.2rem;
            gap: 1rem 0.5rem;
          }

          .accessibility-dimension {
            padding: 0.25rem 0.6rem;
          }

          .accessibility-dimension-icon {
            width: 34px;
            height: 34px;
          }
        }

        @media (max-width: 420px) {
          .accessibility-dimensions {
            grid-template-columns: 1fr;
          }

          .accessibility-dimension,
          .accessibility-dimension:nth-child(3) {
            padding: 0.4rem 0;
            border-right: 0;
          }

          .accessibility-list-heading {
            align-items: flex-start;
            flex-direction: column;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .accessibility-item {
            transition: none;
          }
        }
      `}</style>

      <div className="accessibility-container">

        {/* Section heading */}
        <div className="accessibility-header">
          <div className="badge-pill" style={{ marginBottom: '1.2rem' }}>
            <Sliders size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>CORE QUALITY ENGINEERING CAPABILITIES</span>
          </div>

          <h2>Identify accessibility barriers</h2>

          <p>
            Comprehensive accessibility evaluations covering keyboard
            navigation, screen reader compatibility, and WCAG, ADA, and
            508 compliance audits.
          </p>
        </div>

        {/* Main layout */}
        <div className="accessibility-layout">

          {/* Left assessment panel */}
          <aside className="accessibility-panel">

            <div className="accessibility-panel-top">
              <div className="accessibility-panel-label">
                <Accessibility size={15} />
                ACCESSIBILITY ASSESSMENT
              </div>

              <div className="accessibility-visual">
                <ScanEye size={39} strokeWidth={1.5} />
              </div>

              <h3>Build experiences everyone can access</h3>

              <p className="accessibility-panel-intro">
                Evaluate digital products through inclusive design
                principles, assistive technology testing, and
                accessibility standards.
              </p>
            </div>

            <div className="accessibility-checklist">
              {dimensions.map((dim) => {
                const DimIcon = dim.icon;
                return (
                  <div className="accessibility-check" key={dim.title}>
                    <div className="accessibility-check-icon">
                      <DimIcon size={16} />
                    </div>
                    <div>
                      <div style={{ color: '#ffffff', fontSize: '0.88rem', fontWeight: 700, lineHeight: 1.3 }}>
                        {dim.title}
                      </div>
                      <div style={{ color: '#9bb0c9', fontSize: '0.76rem', lineHeight: 1.4, marginTop: '2px' }}>
                        {dim.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="accessibility-panel-footer">
              <CheckCircle2 size={16} />
              Inclusive digital experience validation
            </div>

          </aside>

          {/* Right capability list */}
          <div className="accessibility-list">

            <div className="accessibility-list-heading">
              <h3>Accessibility testing capabilities</h3>
              <span className="accessibility-count">
                08 CAPABILITIES
              </span>
            </div>

            {capabilities.map((c, i) => {
              const Icon = c.icon;

              return (
                <article className="accessibility-item" key={c.title}>
                  <span className="accessibility-number">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="accessibility-item-icon">
                    <Icon size={19} strokeWidth={1.8} />
                  </div>

                  <div className="accessibility-item-content">

                    <div className="accessibility-item-title">
                      <h4>{c.title}</h4>
                    </div>

                    <p>{c.description}</p>

                    <div className="accessibility-assurance">
                      <CheckCircle2 size={13} />
                      {c.assurance}
                    </div>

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
