import React, { useState } from 'react';
import {
  Compass,
  PenTool,
  Palette,
  MousePointerClick,
  Code2,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  Workflow
} from 'lucide-react';

interface JourneyStage {
  step: string;
  label: string;
  phase: string;
  description: string;
  artifact: string;
  milestone: string;
  icon: React.FC<{ size?: number; color?: string }>;
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: '01',
    label: 'Strategy',
    phase: 'ALIGNMENT',
    description:
      'Define audience personas, business KPIs, information hierarchy, and technical platform selection across WordPress, Shopify, headless CMS, or bespoke React/Next.js.',
    artifact: 'Site architecture & technology blueprint',
    milestone: 'Stakeholder scope & roadmap signed off',
    icon: Compass
  },
  {
    step: '02',
    label: 'Wireframing',
    phase: 'STRUCTURE',
    description:
      'Map page skeletons, conversion funnels, responsive grid breakpoints, and content hierarchies before visual styling begins.',
    artifact: 'Low-fidelity responsive wireframe deck',
    milestone: 'User flow & navigation matrix validated',
    icon: PenTool
  },
  {
    step: '03',
    label: 'UI/UX design',
    phase: 'SYSTEMS',
    description:
      'Craft high-contrast brand typography, color tokens, custom iconography, and reusable Figma component libraries built for WCAG, ADA, and 508 compliance.',
    artifact: 'Figma design system & style guide',
    milestone: 'Brand tokens & contrast ratios audited',
    icon: Palette
  },
  {
    step: '04',
    label: 'Prototyping',
    phase: 'VALIDATION',
    description:
      'Simulate micro-interactions, form workflows, checkout steps, and responsive screen transitions for realistic stakeholder walkthroughs prior to coding.',
    artifact: 'Interactive clickable desktop & mobile prototype',
    milestone: 'UX flows & usability sign-off completed',
    icon: MousePointerClick
  },
  {
    step: '05',
    label: 'Development',
    phase: 'ENGINEERING',
    description:
      'Translate approved designs into semantic HTML5, modular CSS, React/Next.js, PHP, CMS themes, payment gateways, and REST API backend integrations.',
    artifact: 'Version-controlled full-stack repository',
    milestone: 'Staging build & CMS schemas deployed',
    icon: Code2
  },
  {
    step: '06',
    label: 'Testing',
    phase: 'VERIFICATION',
    description:
      'Run cross-browser BrowserStack verification, Lighthouse performance benchmarks, security checks, technical SEO tags, and screen-reader audits.',
    artifact: 'QA, Core Web Vitals & compliance scorecard',
    milestone: 'WCAG, ADA, and 508 compliance verified',
    icon: ShieldCheck
  },
  {
    step: '07',
    label: 'Deployment',
    phase: 'LAUNCH & CARE',
    description:
      'Execute zero-downtime DNS cutover, configure GA4, Search Console, and Tag Manager telemetry, and initiate ongoing maintenance monitoring.',
    artifact: 'Production live release & telemetry handoff',
    milestone: 'Zero-downtime go-live & SLA active',
    icon: Rocket
  }
];

export const WebsiteCreationJourney: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const current = JOURNEY_STAGES[selectedIndex];
  const CurrentIcon = current.icon;

  return (
    <section
      id="section-journey"
      style={{
        backgroundColor: '#f8fafc',
        paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        borderBottom: '1px solid #e2e8f0',
        position: 'relative'
      }}
    >
      <style>{`
        .wd-journey-rail {
          display: grid;
          grid-template-columns: repeat(7, minmax(0, 1fr));
          gap: 0.75rem;
          position: relative;
        }
        .wd-journey-detail {
          display: grid;
          grid-template-columns: minmax(0, 1.35fr) minmax(0, 0.85fr);
          gap: 2rem;
          align-items: center;
        }
        @media (max-width: 1024px) {
          .wd-journey-rail {
            grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
          }
        }
        @media (max-width: 900px) {
          .wd-journey-detail {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
        }
        @media (max-width: 640px) {
          .wd-journey-rail {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
      `}</style>

      <div style={{ maxWidth: 'var(--container-max, 1280px)', margin: '0 auto', padding: '0 1.5rem' }}>
        {/* Header */}
        <div style={{ maxWidth: '800px', marginBottom: 'clamp(2rem, 3.5vw, 3.25rem)' }}>
          <div
            className="badge-pill"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontWeight: 800,
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full, 9999px)',
              backgroundColor: 'rgba(73, 164, 41, 0.10)',
              color: 'var(--brand-primary, #3E8F2A)',
              border: '1px solid rgba(73, 164, 41, 0.25)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.85rem',
              textAlign: 'left'
            }}
          >
            <Workflow size={14} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
            <span>FROM DESIGN TO DEVELOPMENT</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: 'var(--brand-navy-950, #001238)',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              margin: '0 0 1rem 0',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            One connected creation workflow from concept to launch
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-secondary, #475569)',
              lineHeight: 1.65,
              maxWidth: '800px',
              margin: 0,
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Design and engineering work side-by-side at every handoff—preserving visual precision,
            responsive integrity, and measurable delivery velocity across all seven stages.
          </p>
        </div>

        {/* 7-Stage Pipeline Selector Rail */}
        <div className="wd-journey-rail" style={{ marginBottom: '1.75rem' }}>
          {JOURNEY_STAGES.map((stage, idx) => {
            const IconComp = stage.icon;
            const isActive = idx === selectedIndex;
            return (
              <button
                key={stage.step}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  gap: '0.6rem',
                  padding: '1rem',
                  borderRadius: '14px',
                  border: isActive ? '1.5px solid #00D2D4' : '1px solid #e2e8f0',
                  backgroundColor: isActive ? '#001238' : '#ffffff',
                  color: isActive ? '#ffffff' : '#001238',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s ease',
                  boxShadow: isActive ? '0 12px 26px -8px rgba(0, 18, 56, 0.28)' : '0 2px 8px rgba(0, 18, 56, 0.03)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      flexShrink: 0,
                      borderRadius: '50%',
                      backgroundColor: isActive ? 'rgba(103, 200, 74, 0.16)' : '#f1f5f9',
                      border: isActive ? '1px solid rgba(103, 200, 74, 0.45)' : '1px solid #e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <IconComp size={16} color={isActive ? '#67C84A' : '#004593'} />
                  </div>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      fontFamily: 'var(--font-display, "Outfit", sans-serif)',
                      color: isActive ? '#00D2D4' : '#94a3b8'
                    }}
                  >
                    {stage.step}
                  </span>
                </div>

                <div>
                  <div style={{ fontSize: '0.66rem', fontWeight: 800, color: isActive ? '#67C84A' : '#64748b', letterSpacing: '0.06em' }}>
                    {stage.phase}
                  </div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 700, color: isActive ? '#ffffff' : '#001238', marginTop: '2px' }}>
                    {stage.label}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspection Bar */}
        <div
          className="wd-journey-detail"
          style={{
            backgroundColor: '#ffffff',
            borderRadius: '18px',
            border: '1.5px solid #e2e8f0',
            padding: 'clamp(1.35rem, 2.5vw, 2rem)',
            boxShadow: '0 10px 28px -10px rgba(0, 18, 56, 0.08)'
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  flexShrink: 0,
                  borderRadius: '9px',
                  backgroundColor: '#001238',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <CurrentIcon size={17} color="#00D2D4" />
              </div>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: '#3E8F2A',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                STAGE {current.step} · {current.phase}
              </span>
            </div>

            <h3
              style={{
                fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                fontWeight: 800,
                color: '#001238',
                lineHeight: 1.3,
                margin: '0 0 0.5rem 0',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              {current.label}
            </h3>

            <p style={{ fontSize: '0.95rem', color: '#475569', lineHeight: 1.65, margin: 0 }}>
              {current.description}
            </p>
          </div>

          <div
            style={{
              backgroundColor: '#000c22',
              color: '#ffffff',
              borderRadius: '14px',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem'
            }}
          >
            <div>
              <div style={{ fontSize: '0.69rem', fontWeight: 800, color: '#00D2D4', letterSpacing: '0.08em', marginBottom: '0.25rem' }}>
                PRIMARY OUTPUT ARTIFACT
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff' }}>
                {current.artifact}
              </div>
            </div>

            <div style={{ height: '1px', backgroundColor: 'rgba(255, 255, 255, 0.12)' }} />

            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <CheckCircle2 size={15} color="#67C84A" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#67C84A' }}>
                {current.milestone}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
