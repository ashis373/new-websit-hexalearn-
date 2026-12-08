import React from 'react';
import { 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  FileCheck, 
  Gauge, 
  Award, 
  ArrowRight, 
  Workflow 
} from 'lucide-react';

interface QualityAssuranceProps {
  onOpenConsultation: () => void;
}

export const QualityAssurance: React.FC<QualityAssuranceProps> = ({ onOpenConsultation }) => {
  return (
    <section id="quality-showcase" className="section" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <ShieldCheck size={14} color="var(--dep-qa)" />
            <span>Process Discipline & Zero Defects</span>
          </div>
          <h2 className="section-title">
            Quality is engineered into every delivery
          </h2>
          <p className="section-description">
            At HexaLearn, Quality Assurance is not a post-development checklist. It is an engineering discipline embedded across discovery, architecture, UI/UX, content production, and release validation.
          </p>
        </div>

        {/* 2-Column ISO Standards & QA Process Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.75rem',
          alignItems: 'center',
          marginBottom: '1.75rem'
        }} className="qa-grid">
          {/* Left: Certifications & Security */}
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-xl)',
            padding: '1.75rem',
            border: '1px solid var(--border-light)'
          }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--brand-blue-600)', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              <Award size={15} /> Certified Quality Management
            </div>

            <h3 style={{ fontSize: '1.45rem', color: 'var(--brand-navy-950)', marginBottom: '0.65rem' }}>
              ISO Certified Process Maturity
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '1.25rem', fontSize: '0.88rem' }}>
              Our formal quality management system guarantees repeatable excellence, transparent milestone reporting, and strict data confidentiality for enterprise and government partners.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {/* ISO 9001:2015 */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                backgroundColor: '#ffffff',
                padding: '0.85rem 1rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)'
              }}>
                <img
                  src="https://hexalearn.com/wp-content/uploads/2024/05/ISO-logo-9001-2015-1.png"
                  alt="ISO 9001:2015 Certified"
                  style={{ width: '50px', height: '50px', objectFit: 'contain' }}
                  loading="lazy"
                />
                <div>
                  <h4 style={{ fontSize: '1rem', color: 'var(--brand-navy-950)', marginBottom: '0.15rem' }}>
                    ISO 9001:2015
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Quality Management Systems for software engineering & digital learning production.
                  </p>
                </div>
              </div>

              {/* ISO 27001:2022 */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                backgroundColor: '#ffffff',
                padding: '0.85rem 1rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)'
              }}>
                <img
                  src="https://hexalearn.com/wp-content/uploads/2024/05/iso_27001_2022.png"
                  alt="ISO 27001:2022 Certified"
                  style={{ width: '50px', height: '50px', objectFit: 'contain' }}
                  loading="lazy"
                />
                <div>
                  <h4 style={{ fontSize: '1rem', color: 'var(--brand-navy-950)', marginBottom: '0.15rem' }}>
                    ISO 27001:2022
                  </h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', margin: 0 }}>
                    Information Security Management protecting client data, IP, and proprietary assets.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: QA Discipline Framework */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            {[
              {
                title: 'Functional & Cross-Platform Testing',
                desc: 'Rigorous validation across 20+ desktop, tablet, and mobile device viewports, modern browser engines, and operating systems.'
              },
              {
                title: 'Automated Regression Suites',
                desc: 'Continuous automated integration tests running against API endpoints, LMS course states, and database schemas.'
              },
              {
                title: 'WCAG 2.1 AA & ADA Accessibility',
                desc: 'Screen reader compatibility (JAWS/NVDA), high-contrast testing, keyboard-only navigation, and closed-captioning standards.'
              },
              {
                title: 'LMS Standard Conformance',
                desc: 'Zero-defect SCORM 1.2/2004 and xAPI statement verification with live sandbox LRS telemetry tracking.'
              }
            ].map((qa, i) => (
              <div
                key={i}
                style={{
                  padding: '0.85rem 1.15rem',
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '0.85rem'
                }}
              >
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(0, 69, 147, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '0.2rem'
                }}>
                  <CheckCircle2 size={18} color="var(--dep-qa)" />
                </div>
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950)', marginBottom: '0.25rem' }}>
                    {qa.title}
                  </h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: 0 }}>
                    {qa.desc}
                  </p>
                </div>
              </div>
            ))}

            <div style={{ marginTop: '0.5rem' }}>
              <button
                onClick={onOpenConsultation}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.9rem' }}
              >
                <span>Consult Our QA & Testing Team</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .qa-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
