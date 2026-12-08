import React from 'react';
import {
  Layers,
  Sliders,
  Copy,
  FolderGit2,
  Check
} from 'lucide-react';

export const AuthoringCapabilities: React.FC = () => {
  const capabilities = [
    {
      step: '01',
      title: 'Structured lesson and screen creation',
      description: 'Build intuitive, modular course outlines with nested chapters, branching scenarios, and page-by-page screen sequencing without writing a single line of code.',
      deliverables: [
        'Visual drag-and-drop course outline builder',
        'Branching logic trees and conditional screen gates',
        'Pre-built instructional design frameworks',
        'Multi-lingual side-by-side localization editor'
      ],
      iconBg: 'rgba(62, 143, 42, 0.08)',
      iconColor: 'var(--brand-primary, #3E8F2A)',
      badgeBorder: '1px solid rgba(62, 143, 42, 0.22)',
      hoverGlow: 'rgba(62, 143, 42, 0.12)'
    },
    {
      step: '02',
      title: 'Interactive content and assessments',
      description: 'Engage modern learners with rich interactive widgets: scenario-based branching, drag-and-drop sort games, timeline accordions, and diagnostic question banks.',
      deliverables: [
        '20+ customizable interactive learning components',
        'Formative quiz builders with instant feedback',
        'Randomized question banks with scoring rules',
        'WCAG, ADA, and 508 compliance validated components'
      ],
      iconBg: 'rgba(0, 34, 79, 0.06)',
      iconColor: 'var(--brand-navy-900, #001738)',
      badgeBorder: '1px solid rgba(0, 34, 79, 0.16)',
      hoverGlow: 'rgba(0, 34, 79, 0.1)'
    },
    {
      step: '03',
      title: 'Reusable templates and components',
      description: 'Standardize enterprise learning quality by maintaining branded design systems, pre-styled corporate templates, and reusable component libraries across all authors.',
      deliverables: [
        'Global brand tokens (colors, typography, logos)',
        'Pre-approved corporate compliance templates',
        'One-click template cloning and content propagation',
        'Component locking to protect brand consistency'
      ],
      iconBg: 'rgba(245, 158, 11, 0.08)',
      iconColor: '#d97706',
      badgeBorder: '1px solid rgba(245, 158, 11, 0.25)',
      hoverGlow: 'rgba(245, 158, 11, 0.12)'
    },
    {
      step: '04',
      title: 'Media and asset management',
      description: 'Manage institutional training assets with central cloud asset libraries, automated video transcoding, WebP image compression, and accessibility transcription.',
      deliverables: [
        'Central enterprise Digital Asset Management (DAM)',
        'Automated video transcoding and multi-bitrate streaming',
        'Closed-caption (VTT) and transcript generator',
        'Instant asset replacement across all published courses'
      ],
      iconBg: 'rgba(73, 164, 41, 0.08)',
      iconColor: 'var(--brand-accent, #49A429)',
      badgeBorder: '1px solid rgba(73, 164, 41, 0.25)',
      hoverGlow: 'rgba(73, 164, 41, 0.12)'
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative'
      }}
    >
      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          padding: '0 1.5rem',
          boxSizing: 'border-box'
        }}
      >
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
          <div className="badge-pill" style={{ marginBottom: '1rem' }}>
            <Sliders size={14} color="var(--brand-primary, #3E8F2A)" />
            <span>AUTHORING CAPABILITIES</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              color: 'var(--brand-navy-950, #000c22)',
              letterSpacing: '-0.025em',
              marginBottom: '1rem',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            From storyboard to interactive course
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              lineHeight: 1.65,
              color: 'var(--text-secondary, #334155)',
              maxWidth: '800px',
              margin: '0 auto',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            HexaLearn empowers instructional designers, corporate training teams, and authors to craft high-impact, accessible digital courses with unprecedented speed, template standardization, and creative control.
          </p>
        </div>

        {/* 4-Card Capability Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '1.75rem'
          }}
        >
          {capabilities.map((cap, idx) => (
            <div
              key={idx}
              style={{
                borderRadius: '16px',
                border: '1px solid #e2e8f0',
                backgroundColor: '#ffffff',
                padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                boxShadow: '0 4px 16px rgba(0, 0, 0, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.25s ease',
                cursor: 'default'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(62, 143, 42, 0.35)';
                e.currentTarget.style.boxShadow = `0 12px 28px ${cap.hoverGlow}`;
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e2e8f0';
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.04)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <div>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    borderRadius: '10px',
                    backgroundColor: cap.iconBg,
                    color: cap.iconColor,
                    border: cap.badgeBorder,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.95rem',
                    fontWeight: 800,
                    marginBottom: '1.25rem',
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                  }}
                >
                  {cap.step}
                </div>

                <h3
                  style={{
                    fontSize: 'clamp(1.25rem, 2vw, 1.45rem)',
                    fontWeight: 700,
                    color: 'var(--brand-navy-950, #000c22)',
                    marginBottom: '0.75rem',
                    lineHeight: 1.3,
                    minHeight: '3.4rem',
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                  }}
                >
                  {cap.title}
                </h3>

                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary, #334155)',
                    lineHeight: 1.6,
                    marginBottom: '1.5rem',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  {cap.description}
                </p>
              </div>

              <div>
                <div
                  style={{
                    fontSize: '0.69rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--text-muted, #64748b)',
                    marginBottom: '0.75rem'
                  }}
                >
                  CORE DELIVERABLES:
                </div>

                <ul
                  style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.55rem'
                  }}
                >
                  {cap.deliverables.map((deliv, dIdx) => (
                    <li
                      key={dIdx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.55rem',
                        fontSize: '0.825rem',
                        fontWeight: 600,
                        color: 'var(--brand-navy-950, #001738)',
                        lineHeight: 1.45,
                        fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                      }}
                    >
                      <span
                        style={{
                          color: 'var(--brand-primary, #3E8F2A)',
                          fontWeight: 700,
                          flexShrink: 0,
                          marginTop: '1px'
                        }}
                      >
                        ✓
                      </span>
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
