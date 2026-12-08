import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Boxes,
  FileCode2,
  Smartphone,
  ShieldCheck,
  Zap,
  RefreshCw,
  Eye,
  Layers,
  Database,
  MonitorCheck,
  Binary
} from 'lucide-react';
import { useBusinessFact } from '../../../services/businessFacts';

interface ContentModernizationPipelineSectionProps {
  whatWeProvide?: {
    heading: string;
    description: string;
    offerings: {
      title: string;
      desc: string;
      deliverables: string[];
    }[];
  };
  onOpenConsultation: (topic: string) => void;
}

export const ContentModernizationPipelineSection: React.FC<ContentModernizationPipelineSectionProps> = ({
  whatWeProvide,
  onOpenConsultation
}) => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'pipeline' | 'formats'>('comparison');
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  const legacyVsModern = [
    {
      factor: 'Browser & platform execution',
      legacy: 'Blocked & dead in modern browsers. Requires decommissioned Flash Player NPAPI plugins or insecure emulators.',
      modern: 'Native semantic HTML5/ES6+. Instant load on Chrome, Edge, Safari, Firefox without any client plugins.'
    },
    {
      factor: 'Mobile & multi-device parity',
      legacy: 'Non-functional on iOS and Android. Fixed 800x600 or 1024x768 desktop layouts that clip and fail on phones.',
      modern: 'Fluid responsive layout. Intelligently adapts from 375px smartphones to 4K desktop screens with touch interactions.'
    },
    {
      factor: 'Accessibility & compliance',
      legacy: 'Inaccessible vector blobs. Fails screen readers, lacks semantic focus landmarks, exposes legal ADA liabilities.',
      modern: 'WCAG, ADA, and 508 compliance. Full keyboard accessibility, ARIA role mapping, high contrast modes, and captioning.'
    },
    {
      factor: 'Telemetry & enterprise sync',
      legacy: 'Brittle SCORM 1.2 tracking prone to session drops and lost completion scores in modern LMS environments.',
      modern: 'Rock-solid SCORM 1.2, SCORM 2004 4th Ed, and xAPI statement streams feeding directly into enterprise HR systems.'
    },
    {
      factor: 'Security & maintenance',
      legacy: 'Deprecated binary codebases with known CVE security flaws. Source .FLA files often lost or corrupted.',
      modern: `Modern componentized source code managed under git. Built in an ${iso9001Fact.display || 'ISO 9001:2015'} & ${iso27001Fact.display || 'ISO/IEC 27001:2022'} certified factory.`
    }
  ];

  const pipelineStages = [
    {
      step: '01',
      title: 'Portfolio Audit & Asset Extraction',
      description: 'Systematic inventory of legacy catalogs. We extract visual vector sprites, high-res audio, transcripts, and branching logic directly from compiled .swf/.zip packages—even if source .fla files are missing.',
      badge: 'Automated Extraction',
      badgeColor: '#0284c7',
      deliverables: ['Decompiled media asset library', 'Instructional complexity grading', 'Missing asset reconciliation']
    },
    {
      step: '02',
      title: 'Instructional Deconstruction & Chunking',
      description: 'Transforming antiquated 60-minute linear slide carousels into high-impact 3–7 minute responsive microlearning modules with modern cognitive pacing and adult learning interaction patterns.',
      badge: 'LXD Refactoring',
      badgeColor: '#004593',
      deliverables: ['Microlearning transition blueprints', 'Modernized scenario scripts', 'Interactive decision check wireframes']
    },
    {
      step: '03',
      title: 'High-Velocity HTML5 & SVG Re-engineering',
      description: 'Rebuilding animations into lightweight HTML5 Canvas, SVG vectors, and responsive CSS grids. Dedicated factory pods convert high volumes simultaneously with 100% brand typography alignment.',
      badge: 'Clean Codebase',
      badgeColor: '#009799',
      deliverables: ['Lightweight HTML5 responsive code', 'Scalable vector SVG illustrations', 'Zero-dependency runtime packages']
    },
    {
      step: '04',
      title: 'WCAG, ADA, and 508 Compliance Verification',
      description: 'Injecting accessible keyboard navigation, tab orders, screen-reader ARIA landmarks, closed captions, and color-contrast calibration to guarantee accessibility compliance across all converted units.',
      badge: 'Accessibility Audited',
      badgeColor: '#2e7d32',
      deliverables: ['WCAG, ADA, and 508 compliance validation', 'Screen-reader verification log', 'Voluntary Product Accessibility Report (VPAT)']
    },
    {
      step: '05',
      title: 'Multi-LMS Staging & Sandbox Telemetry',
      description: 'Rigorous regression testing across production environments (Cornerstone, Moodle Workplace, Canvas, Docebo, SuccessFactors) ensuring seamless HR systems and LMS telemetry reporting.',
      badge: 'Enterprise Staging',
      badgeColor: '#7c3aed',
      deliverables: ['Cross-LMS sandbox certification', 'Dual SCORM/xAPI telemetry packages', 'Production deployment sign-off']
    }
  ];

  const supportedFormats = [
    { format: 'Adobe Flash/Animate (.SWF/.FLA)', type: 'Legacy Interactive', status: 'Automated Extraction & SVG/HTML5 Rebuild' },
    { format: 'Adobe Captivate (Legacy SWF versions)', type: 'Courseware', status: 'Modernized to HTML5 Responsive Storyline/Custom Web' },
    { format: 'Articulate Presenter / Engage / Quizmaker', type: 'Studio 09/13', status: 'Deconstructed into Modern Microlearning Units' },
    { format: 'ToolBook & Authorware Catalogs', type: 'Legacy Engines', status: 'Asset Decompilation & Complete Responsive Architecture' },
    { format: 'Static PDF & Word Training Manuals', type: 'Static Docs', status: 'Transformed into Interactive Digital Learning Experiences' },
    { format: 'PowerPoint Slide Decks (.PPT/.PPTX)', type: 'Slide Decks', status: 'Re-authored into Dynamic Scenarios & Bite-sized Modules' },
    { format: 'Lectora & Trivantis Legacy Builds', type: 'Early Web eLearning', status: 'Refactored for Multi-Device Parity & Modern Accessibility' },
    { format: 'Legacy Video Modules (.FLV/.F4V)', type: 'Obsolete Video', status: 'Remastered to H.264/MP4 with Accessible Interactive Overlays' }
  ];

  return (
    <section id="modernization-pipeline" className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', paddingTop: '4.75rem', paddingBottom: '4.75rem', position: 'relative' }}>
      <style>{`
        #modernization-pipeline {
          overflow-x: hidden;
        }

        /* Metrics Band Responsiveness */
        .catalog-metrics-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.25rem;
          margin-bottom: 3.5rem;
          padding: 1.75rem 2rem;
          background: linear-gradient(135deg, #001738 0%, #000c22 100%);
          border-radius: 20px;
          border: 1px solid rgba(0, 210, 212, 0.25);
          box-shadow: 0 20px 40px -15px rgba(0, 12, 34, 0.5);
        }
        .catalog-metric-divider {
          border-left: 1px solid rgba(255, 255, 255, 0.08);
        }
        @media (max-width: 768px) {
          .catalog-metrics-grid {
            grid-template-columns: 1fr;
            gap: 1rem;
            padding: 1.25rem 1rem;
            margin-bottom: 2.25rem;
          }
          .catalog-metric-divider {
            border-left: none !important;
            border-top: 1px solid rgba(255, 255, 255, 0.08);
            padding-top: 0.85rem !important;
          }
        }

        /* Tab Switcher Responsiveness */
        .catalog-tabs-container {
          display: flex;
          justify-content: center;
          margin-bottom: 2.5rem;
          width: 100%;
        }
        .catalog-tabs-wrapper {
          display: inline-flex;
          padding: 0.35rem;
          background-color: #ffffff;
          border-radius: 999px;
          border: 1px solid rgba(0, 45, 120, 0.1);
          box-shadow: 0 4px 16px rgba(0, 45, 120, 0.04);
        }
        .catalog-tab-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.65rem 1.4rem;
          border-radius: 999px;
          font-size: 0.88rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
          border: none;
          white-space: nowrap;
          font-family: var(--font-sans, "Inter", sans-serif);
        }
        .catalog-tab-scroll-cue {
          display: none;
        }
        @media (max-width: 820px) {
          .catalog-tabs-container {
            justify-content: flex-start !important;
            overflow-x: auto !important;
            -webkit-overflow-scrolling: touch;
            padding: 0.25rem 0.25rem 0.75rem !important;
            scrollbar-width: thin;
            scrollbar-color: rgba(0, 69, 147, 0.3) transparent;
          }
          .catalog-tabs-container::-webkit-scrollbar {
            display: block;
            height: 4px;
          }
          .catalog-tabs-container::-webkit-scrollbar-track {
            background: #f1f5f9;
            border-radius: 4px;
          }
          .catalog-tabs-container::-webkit-scrollbar-thumb {
            background: rgba(0, 69, 147, 0.25);
            border-radius: 4px;
          }
          .catalog-tabs-wrapper {
            display: flex !important;
            width: max-content !important;
            border-radius: 9999px !important;
            margin: 0 auto;
          }
          .catalog-tab-btn {
            padding: 0.55rem 1rem !important;
            font-size: 0.82rem !important;
            flex-shrink: 0 !important;
          }
          .catalog-tab-scroll-cue {
            display: flex !important;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            font-size: 0.75rem;
            color: var(--brand-blue-600, #004593);
            font-weight: 600;
            margin-bottom: 0.65rem;
            text-align: center;
          }
        }

        /* TAB 1: Comparison Table Desktop vs Mobile */
        .catalog-comparison-table {
          background-color: #ffffff;
          border-radius: 24px;
          border: 1px solid rgba(0, 45, 120, 0.08);
          box-shadow: 0 12px 35px -10px rgba(0, 45, 120, 0.06);
          overflow: hidden;
        }
        .comparison-header-row {
          display: grid;
          grid-template-columns: 1.2fr 1.4fr 1.6fr;
          padding: 1.25rem 2rem;
          background-color: #f1f5f9;
          border-bottom: 1px solid #e2e8f0;
          font-size: 0.82rem;
          font-weight: 800;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: var(--brand-navy-950, #000c22);
        }
        .comparison-data-row {
          display: grid;
          grid-template-columns: 1.2fr 1.4fr 1.6fr;
          padding: 1.5rem 2rem;
          border-bottom: 1px solid #f1f5f9;
          align-items: center;
          font-size: 0.92rem;
          line-height: 1.55;
        }
        .comparison-data-row:last-child {
          border-bottom: none;
        }
        .comparison-mobile-badge-legacy {
          display: none;
        }
        .comparison-mobile-badge-modern {
          display: none;
        }

        @media (max-width: 820px) {
          .comparison-header-row {
            display: none !important;
          }
          .comparison-data-row {
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 0.85rem !important;
            padding: 1.25rem 1.15rem !important;
            border-bottom: 1.5px solid #e2e8f0 !important;
          }
          .comparison-dimension-cell {
            font-size: 1.05rem !important;
            font-weight: 800 !important;
            color: var(--brand-navy-950, #000c22) !important;
            padding-bottom: 0.4rem;
            border-bottom: 1px solid #f1f5f9;
          }
          .comparison-legacy-cell {
            padding: 0.85rem 1rem !important;
            background-color: #fef2f2 !important;
            border: 1px solid #fecaca !important;
            border-radius: 12px !important;
            color: #991b1b !important;
            font-size: 0.88rem !important;
          }
          .comparison-modern-cell {
            padding: 0.85rem 1rem !important;
            background-color: #f0fdf4 !important;
            border: 1px solid #bbf7d0 !important;
            border-radius: 12px !important;
            color: #166534 !important;
            font-size: 0.88rem !important;
          }
          .comparison-mobile-badge-legacy {
            display: flex !important;
            align-items: center;
            gap: 0.35rem;
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #dc2626;
            margin-bottom: 0.35rem;
          }
          .comparison-mobile-badge-modern {
            display: flex !important;
            align-items: center;
            gap: 0.35rem;
            font-size: 0.72rem;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #16a34a;
            margin-bottom: 0.35rem;
          }
        }

        /* TAB 2: 5-Stage Factory Pipeline */
        .pipeline-stage-card {
          background-color: #ffffff;
          border-radius: 20px;
          padding: 1.75rem 2.25rem;
          border: 1px solid rgba(0, 45, 120, 0.08);
          box-shadow: 0 8px 24px -6px rgba(0, 45, 120, 0.04);
          display: grid;
          grid-template-columns: 80px 1.4fr 1fr;
          align-items: center;
          gap: 2rem;
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .pipeline-stage-title-mobile-only {
          display: none;
        }
        @media (max-width: 960px) {
          .pipeline-stage-card {
            display: flex !important;
            flex-direction: column !important;
            align-items: stretch !important;
            gap: 1.25rem !important;
            padding: 1.35rem 1.15rem !important;
          }
          .pipeline-stage-header-row {
            display: flex !important;
            align-items: center !important;
            gap: 0.85rem !important;
          }
          .pipeline-stage-title-mobile-only {
            display: block !important;
          }
          .pipeline-stage-title-desktop {
            display: none !important;
          }
          .pipeline-stage-num {
            width: 48px !important;
            height: 48px !important;
            font-size: 1.25rem !important;
            border-radius: 12px !important;
            flex-shrink: 0 !important;
          }
          .pipeline-stage-deliverables {
            width: 100% !important;
          }
        }

        /* TAB 3: Supported Formats Grid */
        .formats-matrix-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
          gap: 1.25rem;
        }
        @media (max-width: 640px) {
          .formats-matrix-grid {
            grid-template-columns: 1fr !important;
          }
          .format-card-item {
            padding: 1.25rem !important;
          }
        }

        /* Bottom CTA */
        @media (max-width: 640px) {
          .catalog-cta-box {
            padding: 1.75rem 1.15rem !important;
            border-radius: 18px !important;
            margin-top: 2.5rem !important;
          }
          .catalog-cta-box h3 {
            font-size: 1.25rem !important;
          }
          .catalog-cta-btn {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>

      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: '2.5rem', textAlign: 'center' }}>
          <div className="badge-pill" style={{ margin: '0 auto 1rem' }}>
            <Boxes size={14} color="var(--brand-blue-600, #004593)" />
            <span>Industrialized catalog transformation factory</span>
          </div>
          <h2 className="section-title" style={{ maxWidth: '860px', margin: '0 auto 1rem', fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', letterSpacing: '-0.02em', color: 'var(--brand-navy-950, #000c22)' }}>
            Reclaim trapped institutional knowledge with industrialized HTML5 engineering
          </h2>
          <p className="section-description" style={{ maxWidth: '780px', margin: '0 auto', fontSize: '1.08rem', lineHeight: 1.65, color: 'var(--text-secondary, #475569)' }}>
            HexaLearn extracts legacy Flash animations, monolithic authoring files, and static manuals-converting them into lightweight, WCAG-compliant interactive HTML5 courseware at high velocity without losing pedagogical nuance.
          </p>
        </div>

        {/* Quantified Metrics Band */}
        <div className="catalog-metrics-grid">
          <div style={{ textAlign: 'center', padding: '0.5rem' }}>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#00D2D4', lineHeight: 1.1, fontFamily: "'JetBrains Mono', monospace" }}>
              7,400+
            </div>
            <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 600, marginTop: '0.35rem' }}>
              Legacy modules modernized
            </div>
          </div>

          <div className="catalog-metric-divider" style={{ textAlign: 'center', padding: '0.5rem' }}>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#67C84A', lineHeight: 1.1, fontFamily: "'JetBrains Mono', monospace" }}>
              45%
            </div>
            <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 600, marginTop: '0.35rem' }}>
              Cost savings vs scratch authoring
            </div>
          </div>

          <div className="catalog-metric-divider" style={{ textAlign: 'center', padding: '0.5rem' }}>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: '#38bdf8', lineHeight: 1.1, fontFamily: "'JetBrains Mono', monospace" }}>
              100%
            </div>
            <div style={{ fontSize: '0.85rem', color: '#94a3b8', fontWeight: 600, marginTop: '0.35rem' }}>
              Mobile & tablet cross-parity
            </div>
          </div>
        </div>

        {/* Mobile Swipe Cue for Tabs */}
        <div className="catalog-tab-scroll-cue">
          <span>← Swipe horizontally to switch views →</span>
        </div>

        {/* View Switcher Tabs */}
        <div className="catalog-tabs-container">
          <div className="catalog-tabs-wrapper" role="tablist" aria-label="Transformation Views">
            <button
              onClick={() => setActiveTab('comparison')}
              role="tab"
              aria-selected={activeTab === 'comparison'}
              className="catalog-tab-btn"
              style={{
                backgroundColor: activeTab === 'comparison' ? 'var(--brand-blue-600, #004593)' : 'transparent',
                color: activeTab === 'comparison' ? '#ffffff' : 'var(--text-secondary, #475569)'
              }}
            >
              <RefreshCw size={15} />
              <span>Legacy vs modernized HTML5</span>
            </button>

            <button
              onClick={() => setActiveTab('pipeline')}
              role="tab"
              aria-selected={activeTab === 'pipeline'}
              className="catalog-tab-btn"
              style={{
                backgroundColor: activeTab === 'pipeline' ? 'var(--brand-blue-600, #004593)' : 'transparent',
                color: activeTab === 'pipeline' ? '#ffffff' : 'var(--text-secondary, #475569)'
              }}
            >
              <Zap size={15} />
              <span>5-stage factory pipeline</span>
            </button>

            <button
              onClick={() => setActiveTab('formats')}
              role="tab"
              aria-selected={activeTab === 'formats'}
              className="catalog-tab-btn"
              style={{
                backgroundColor: activeTab === 'formats' ? 'var(--brand-blue-600, #004593)' : 'transparent',
                color: activeTab === 'formats' ? '#ffffff' : 'var(--text-secondary, #475569)'
              }}
            >
              <FileCode2 size={15} />
              <span>Supported legacy formats</span>
            </button>
          </div>
        </div>

        {/* TAB 1: LEGACY VS MODERNIZED COMPARISON */}
        {activeTab === 'comparison' && (
          <div className="catalog-comparison-table">
            {/* Table Header Bar */}
            <div className="comparison-header-row">
              <div>Operational Dimension</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#dc2626' }}>
                <AlertTriangle size={15} />
                <span>Legacy trapped state (Flash/static)</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: '#16a34a' }}>
                <CheckCircle2 size={15} />
                <span>HexaLearn Modernized HTML5 Architecture</span>
              </div>
            </div>

            {/* Comparison Rows */}
            {legacyVsModern.map((item, idx) => (
              <div
                key={idx}
                className="comparison-data-row"
                style={{
                  backgroundColor: idx % 2 === 0 ? '#ffffff' : 'rgba(248, 250, 252, 0.65)'
                }}
              >
                <div className="comparison-dimension-cell" style={{ fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
                  {item.factor}
                </div>
                <div className="comparison-legacy-cell" style={{ color: '#64748b', paddingRight: '1rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div className="comparison-mobile-badge-legacy">
                    <AlertTriangle size={13} color="#dc2626" />
                    <span>Legacy trapped state</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <span style={{ color: '#ef4444', fontWeight: 800, flexShrink: 0 }}>✕</span>
                    <span>{item.legacy}</span>
                  </div>
                </div>
                <div className="comparison-modern-cell" style={{ color: 'var(--brand-navy-950, #000c22)', fontWeight: 500, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                  <div className="comparison-mobile-badge-modern">
                    <CheckCircle2 size={13} color="#16a34a" />
                    <span>HexaLearn Modernized HTML5</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <span style={{ color: '#22c55e', fontWeight: 800, flexShrink: 0 }}>✓</span>
                    <span>{item.modern}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: 5-STAGE FACTORY PIPELINE */}
        {activeTab === 'pipeline' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {pipelineStages.map((stg, i) => (
              <div
                key={i}
                className="pipeline-stage-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 16px 32px -8px rgba(0, 45, 120, 0.09)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = '0 8px 24px -6px rgba(0, 45, 120, 0.04)';
                }}
              >
                {/* Step Number + Mobile Title */}
                <div className="pipeline-stage-header-row">
                  <div
                    className="pipeline-stage-num"
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '16px',
                      backgroundColor: 'rgba(0, 69, 147, 0.06)',
                      color: stg.badgeColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      fontWeight: 900,
                      fontFamily: "'JetBrains Mono', monospace"
                    }}
                  >
                    {stg.step}
                  </div>
                  <div className="pipeline-stage-title-mobile-only">
                    <h3 style={{ margin: '0 0 0.35rem', fontSize: '1.15rem', color: 'var(--brand-navy-950, #000c22)' }}>
                      {stg.title}
                    </h3>
                    <span
                      style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: '999px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        backgroundColor: `${stg.badgeColor}15`,
                        color: stg.badgeColor
                      }}
                    >
                      {stg.badge}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div>
                  <div className="pipeline-stage-title-desktop" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                    <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--brand-navy-950, #000c22)' }}>
                      {stg.title}
                    </h3>
                    <span
                      style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: '999px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        backgroundColor: `${stg.badgeColor}15`,
                        color: stg.badgeColor
                      }}
                    >
                      {stg.badge}
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.92rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.55 }}>
                    {stg.description}
                  </p>
                </div>

                {/* Verified Deliverables */}
                <div
                  className="pipeline-stage-deliverables"
                  style={{
                    backgroundColor: '#f8fafc',
                    borderRadius: '14px',
                    padding: '1rem 1.25rem',
                    border: '1px solid #e2e8f0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem'
                  }}
                >
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#64748b', marginBottom: '0.2rem' }}>
                    Gate Verification Output
                  </div>
                  {stg.deliverables.map((del, dIdx) => (
                    <div key={dIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.82rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 600 }}>
                      <CheckCircle2 size={13} color="#16a34a" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: SUPPORTED LEGACY FORMATS MATRIX */}
        {activeTab === 'formats' && (
          <div className="formats-matrix-grid">
            {supportedFormats.map((fmt, fIdx) => (
              <div
                key={fIdx}
                className="format-card-item"
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '18px',
                  padding: '1.75rem',
                  border: '1px solid rgba(0, 45, 120, 0.08)',
                  boxShadow: '0 8px 24px -6px rgba(0, 45, 120, 0.04)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', backgroundColor: 'rgba(0, 210, 212, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Binary size={18} color="#009799" />
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', padding: '0.2rem 0.55rem', borderRadius: '6px', backgroundColor: '#f1f5f9', color: '#475569' }}>
                      {fmt.type}
                    </span>
                  </div>
                  <h4 style={{ margin: '0 0 0.5rem', fontSize: '1.05rem', color: 'var(--brand-navy-950, #000c22)' }}>
                    {fmt.format}
                  </h4>
                </div>

                <div style={{ padding: '0.75rem 0.9rem', borderRadius: '10px', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', fontSize: '0.82rem', color: '#004593', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <ArrowRight size={13} color="#00D2D4" />
                  <span>{fmt.status}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Consultative Call to Action Footer inside Section */}
        <div
          className="catalog-cta-box"
          style={{
            marginTop: '3.5rem',
            textAlign: 'center',
            padding: '2.5rem 2rem',
            borderRadius: '24px',
            background: 'linear-gradient(135deg, rgba(0, 69, 147, 0.05) 0%, rgba(0, 210, 212, 0.08) 100%)',
            border: '1px solid rgba(0, 69, 147, 0.12)'
          }}
        >
          <h3 style={{ margin: '0 0 0.75rem', fontSize: '1.5rem', color: 'var(--brand-navy-950, #000c22)' }}>
            Have existing learning content that needs modernization?
          </h3>
          <p style={{ margin: '0 auto 1.5rem', maxWidth: '640px', fontSize: '0.98rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6 }}>
            HexaLearn offers rapid proof-of-concept conversion audits. Share a sample module or catalog inventory to receive a pilot conversion and technical audit within 5 business days.
          </p>
          <div style={{ display: 'inline-flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center', width: '100%' }}>
            <button
              onClick={() => onOpenConsultation('Content & Flash Modernization Catalog Audit')}
              className="btn btn-primary catalog-cta-btn"
              style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700, borderRadius: 'var(--radius-full, 9999px)' }}
            >
              <span>Request catalog conversion audit</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
