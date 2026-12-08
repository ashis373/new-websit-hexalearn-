import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Lock, 
  CheckCircle2,
  ArrowRight, 
  ChevronRight,
  Layers,
  FileCheck,
  KeyRound,
  Shield,
  Award,
  CheckSquare
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { CompanyHero } from '../../components/ui/CompanyHero';

interface QualitySecurityPageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

export const QualitySecurityPage: React.FC<QualitySecurityPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [activePillarIndex, setActivePillarIndex] = useState<number>(0);
  const [activeLifecycleIndex, setActiveLifecycleIndex] = useState<number>(0);

  React.useEffect(() => {
    window.scrollTo(0, 0);
    Telemetry.trackPageView('/company/quality-security');
  }, []);

  // 1. ASSURANCE FRAMEWORK (3 Core Pillars + Supporting Proof)
  const ASSURANCE_PILLARS = [
    {
      id: 'iso-9001',
      num: '01',
      title: 'Quality Management System',
      standard: 'ISO 9001:2015 Certified',
      badge: 'GOVERNED QUALITY',
      icon: Award,
      summary: 'Structured quality management, disciplined execution processes, and continuous delivery improvement across all project engagements.',
      commitments: [
        'Documented quality control checkpoints at every delivery milestone.',
        'Structured peer review and technical validation protocols.',
        'Continuous process refinement driven by client feedback and metrics.'
      ],
      buyerValue: 'Consistent execution, predictable delivery timelines, and verified production standards.'
    },
    {
      id: 'iso-27001',
      num: '02',
      title: 'Information Security Governance',
      standard: 'ISO 27001:2022 Certified',
      badge: 'INFORMATION SECURITY',
      icon: Shield,
      summary: 'Enterprise-grade information security management protecting sensitive project assets, client communications, and delivery infrastructure.',
      commitments: [
        'Strict role-based access controls and least-privilege principles.',
        'Secure asset handling and controlled development environments.',
        'Regular security policy reviews and employee governance training.'
      ],
      buyerValue: 'Robust risk mitigation and comprehensive protection of confidential enterprise information.'
    },
    {
      id: 'accessibility',
      num: '03',
      title: 'Accessibility & Inclusion',
      standard: 'WCAG 2.1 AA & Section 508',
      badge: 'UNIVERSAL ACCESS',
      icon: Layers,
      summary: 'Digital learning and software built with accessibility from the ground up, ensuring inclusive experiences for all audiences.',
      commitments: [
        'Assistive technology compatibility and screen-reader testing.',
        'Comprehensive keyboard navigation and color contrast compliance.',
        'Documented VPAT accessibility assessments available on request.'
      ],
      buyerValue: 'Legal compliance peace-of-mind and universally accessible digital experiences.'
    }
  ];

  // 2. QUALITY & SECURITY ACROSS DELIVERY (4-Part Assurance Lifecycle)
  const ASSURANCE_LIFECYCLE = [
    {
      step: '01',
      title: 'Plan',
      subtitle: 'Governance from Day One',
      desc: 'Requirements, quality benchmarks, risks, and security parameters are explicitly established before execution begins.',
      deliverable: 'Quality & Governance Plan',
      focus: 'Risk assessment & compliance scoping'
    },
    {
      step: '02',
      title: 'Build',
      subtitle: 'Controlled Execution',
      desc: 'Disciplined development with controlled access environments, structured peer reviews, and secure code practices.',
      deliverable: 'Controlled Development Workflows',
      focus: 'Access governance & peer validation'
    },
    {
      step: '03',
      title: 'Validate',
      subtitle: 'Multi-Layer Assurance',
      desc: 'Rigorous quality verification, accessibility evaluation, and pre-release security validation checks.',
      deliverable: 'Verification & QA Audit Sign-Off',
      focus: 'Functional, UX & accessibility testing'
    },
    {
      step: '04',
      title: 'Release',
      subtitle: 'Protected Handover',
      desc: 'Controlled deployment, milestone acceptance sign-offs, and structured transfer of all project deliverables and IP.',
      deliverable: 'Documented Handover & IP Transfer',
      focus: 'Acceptance verification & ownership transfer'
    }
  ];

  // 3. DATA PROTECTION & CLIENT OWNERSHIP PRINCIPLES
  const OWNERSHIP_PRINCIPLES = [
    {
      icon: KeyRound,
      title: '100% Client IP & Source Ownership',
      desc: 'All custom source code, instructional blueprints, design files, and final project assets are transferred fully to your organization in accordance with engagement terms.'
    },
    {
      icon: Lock,
      title: 'Controlled Access Management',
      desc: 'Strict access governance ensures only designated, vetted project practitioners have access to your sensitive project repositories and staging environments.'
    },
    {
      icon: ShieldCheck,
      title: 'Secure Handling & Confidentiality',
      desc: 'Robust data management and confidentiality practices safeguard your proprietary knowledge, brand assets, and organizational data throughout delivery.'
    },
    {
      icon: FileCheck,
      title: 'Structured Delivery Handover',
      desc: 'Transparent handover protocols ensure full documentation, complete asset packaging, and organized transfer with zero vendor runtime lock-in.'
    }
  ];

  // 4. ENTERPRISE COMPLIANCE & PROCUREMENT PILLARS
  const COMPLIANCE_ITEMS = [
    {
      title: 'Verified Certifications',
      desc: 'Official ISO 9001:2015 and ISO 27001:2022 documentation available for procurement verification.'
    },
    {
      title: 'Security Governance Summaries',
      desc: 'Documented Information Security policies and access governance overviews available for qualified vendor reviews.'
    },
    {
      title: 'Accessibility Documentation',
      desc: 'Voluntary Product Accessibility Templates (VPAT) and WCAG conformance records provided where applicable.'
    },
    {
      title: 'Mutual NDA & Assessment Support',
      desc: 'Prompt coordination on mutual non-disclosure agreements and enterprise vendor assessment requirements.'
    }
  ];

  return (
    <div className="quality-security-page" style={{ backgroundColor: '#ffffff' }}>
      {/* ========================================================================= */}
      {/* 01. HERO: QUALITY, SECURITY & GOVERNANCE                                  */}
      {/* ========================================================================= */}
      <CompanyHero
        variant="authority"
        motif="shield"
        breadcrumbs={[
          { label: 'Company', route: '/about-hexalearn' },
          { label: 'Quality, Security & Governance' }
        ]}
        eyebrow={{
          text: 'QUALITY, SECURITY & GOVERNANCE',
          icon: <ShieldCheck size={14} color="var(--brand-cyan-300, #00d2d4)" />
        }}
        headline="Quality, security and governance built into delivery."
        description="Formal ISO certifications, disciplined quality assurance, accessibility governance, and 100% client intellectual property ownership engineered into every enterprise engagement."
        primaryAction={{
          label: 'Discuss Governance & Standards',
          onClick: () => onOpenConsultation('Quality & Security Assurance Review'),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'Request Compliance Info',
          onClick: () => onOpenConsultation('Compliance Information Request')
        }}
        onNavigate={onNavigate}
        sideContent={
          <div 
            className="hero-assurance-orbit"
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '460px',
              height: '420px',
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <svg
              viewBox="0 0 460 420"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none'
              }}
            >
              <circle cx="230" cy="210" r="175" stroke="rgba(0, 210, 212, 0.2)" strokeWidth="1.5" strokeDasharray="4 4" />
              <circle cx="230" cy="210" r="130" stroke="rgba(0, 210, 212, 0.4)" strokeWidth="1.5" />
              <circle cx="230" cy="210" r="85" stroke="rgba(62, 143, 42, 0.35)" strokeWidth="1.5" strokeDasharray="6 6" />
              <line x1="230" y1="45" x2="230" y2="375" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="60" y1="210" x2="400" y2="210" stroke="rgba(0, 210, 212, 0.25)" strokeWidth="1" strokeDasharray="3 3" />
              <line x1="125" y1="105" x2="230" y2="210" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.5" />
              <line x1="335" y1="105" x2="230" y2="210" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.5" />
              <line x1="125" y1="315" x2="230" y2="210" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.5" />
              <line x1="335" y1="315" x2="230" y2="210" stroke="rgba(0, 210, 212, 0.35)" strokeWidth="1.5" />
            </svg>
            <div style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 18, 48, 0.95)',
              border: '2px solid var(--brand-cyan-300, #00d2d4)',
              boxShadow: '0 0 35px rgba(0, 210, 212, 0.4), inset 0 0 20px rgba(0, 69, 147, 0.5)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              zIndex: 3,
              position: 'relative'
            }}>
              <ShieldCheck size={26} color="var(--brand-cyan-300, #00d2d4)" style={{ marginBottom: '4px' }} />
              <div style={{ fontSize: '0.68rem', fontWeight: 900, color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase', lineHeight: 1.15 }}>
                ENTERPRISE<br />ASSURANCE
              </div>
            </div>
            <div style={{
              position: 'absolute',
              top: '55px',
              left: '45px',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(0, 23, 56, 0.9)',
              border: '1.5px solid var(--brand-primary, #3E8F2A)',
              padding: '0.45rem 0.85rem',
              borderRadius: '9999px',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
            }}>
              <Award size={15} color="var(--brand-primary, #3E8F2A)" />
              <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#ffffff' }}>QUALITY</span>
            </div>
            <div style={{
              position: 'absolute',
              top: '55px',
              right: '45px',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(0, 23, 56, 0.9)',
              border: '1.5px solid var(--brand-cyan-300, #00d2d4)',
              padding: '0.45rem 0.85rem',
              borderRadius: '9999px',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
            }}>
              <Lock size={15} color="var(--brand-cyan-300, #00d2d4)" />
              <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#ffffff' }}>SECURITY</span>
            </div>
            <div style={{
              position: 'absolute',
              bottom: '55px',
              left: '35px',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(0, 23, 56, 0.9)',
              border: '1.5px solid var(--brand-blue-400, #38bdf8)',
              padding: '0.45rem 0.85rem',
              borderRadius: '9999px',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
            }}>
              <FileCheck size={15} color="var(--brand-blue-400, #38bdf8)" />
              <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#ffffff' }}>COMPLIANCE</span>
            </div>
            <div style={{
              position: 'absolute',
              bottom: '55px',
              right: '35px',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(0, 23, 56, 0.9)',
              border: '1.5px solid #ffcd26',
              padding: '0.45rem 0.85rem',
              borderRadius: '9999px',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.3)'
            }}>
              <KeyRound size={15} color="#ffcd26" />
              <span style={{ fontSize: '0.74rem', fontWeight: 800, color: '#ffffff' }}>OWNERSHIP</span>
            </div>
          </div>
        }
      />

      {/* ========================================================================= */}
      {/* 02. SECTION: ASSURANCE FRAMEWORK (3 PILLARS + SUPPORTING PROOF)           */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(4.5rem, 6vw, 6rem) 0', backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-light, #e2e8f0)', position: 'relative' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '820px', marginBottom: '3rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--brand-primary, #3E8F2A)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.5rem'
            }}>
              <ShieldCheck size={14} />
              <span>FORMAL GOVERNANCE FOUNDATIONS</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
              The formal standards behind our assurance promise.
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Independent certifications and established compliance frameworks ensure consistent delivery quality, security governance, and digital inclusion across every project.
            </p>
          </div>

          <div 
            className="assurance-pillars-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '1.75rem',
              marginBottom: '2.5rem'
            }}
          >
            {ASSURANCE_PILLARS.map((pillar, idx) => {
              const IconComp = pillar.icon;
              const isSelected = activePillarIndex === idx;

              return (
                <div
                  key={pillar.id}
                  onClick={() => setActivePillarIndex(idx)}
                  className="assurance-pillar-card"
                  style={{
                    backgroundColor: isSelected ? '#ffffff' : 'var(--bg-secondary, #f8fafc)',
                    borderRadius: '16px',
                    padding: '2.25rem 1.85rem',
                    border: isSelected ? '2px solid var(--brand-primary, #3E8F2A)' : '1.5px solid var(--border-light, #e2e8f0)',
                    borderTop: `4px solid ${isSelected ? 'var(--brand-primary, #3E8F2A)' : 'var(--brand-blue-600, #004593)'}`,
                    boxShadow: isSelected ? '0 16px 36px rgba(0, 18, 56, 0.08)' : '0 4px 16px rgba(0, 18, 56, 0.02)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                      <div style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        backgroundColor: isSelected ? 'rgba(62, 143, 42, 0.12)' : '#ffffff',
                        border: '1px solid var(--border-light, #e2e8f0)',
                        color: isSelected ? 'var(--brand-primary, #3E8F2A)' : 'var(--brand-blue-600, #004593)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}>
                        <IconComp size={22} />
                      </div>
                      <span style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        fontFamily: 'monospace',
                        color: isSelected ? 'var(--brand-primary, #3E8F2A)' : 'var(--text-muted, #64748b)',
                        backgroundColor: isSelected ? 'rgba(62, 143, 42, 0.08)' : 'rgba(0, 18, 56, 0.04)',
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px'
                      }}>
                        {pillar.standard}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.35rem' }}>
                      {pillar.badge}
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.75rem 0', lineHeight: 1.25 }}>
                      {pillar.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: '0 0 1.5rem 0' }}>
                      {pillar.summary}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.5rem' }}>
                      {pillar.commitments.map((item, cIdx) => (
                        <div key={cIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45 }}>
                          <CheckCircle2 size={15} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0, marginTop: '2px' }} />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{
                    borderTop: '1px solid var(--border-light, #e2e8f0)',
                    paddingTop: '1rem',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'var(--brand-navy-950, #000c22)',
                    lineHeight: 1.4
                  }}>
                    <span style={{ color: 'var(--brand-primary, #3E8F2A)' }}>Value: </span>
                    {pillar.buyerValue}
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{
            backgroundColor: 'var(--bg-secondary, #f8fafc)',
            borderRadius: '12px',
            border: '1px solid var(--border-light, #e2e8f0)',
            padding: '1.25rem 1.75rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
            alignItems: 'center'
          }} className="supporting-proof-ribbon">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <CheckSquare size={18} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '0.85rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 700 }}>
                Documented Quality Controls <span style={{ color: 'var(--text-muted, #64748b)', fontWeight: 400 }}>· Gated sprint milestones</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <KeyRound size={18} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '0.85rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 700 }}>
                Full Client IP Transfer <span style={{ color: 'var(--text-muted, #64748b)', fontWeight: 400 }}>· Agreed code & deliverables</span>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Layers size={18} color="var(--brand-cyan-500, #00b4b6)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '0.85rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 700 }}>
                Learning Interoperability <span style={{ color: 'var(--text-muted, #64748b)', fontWeight: 400 }}>· SCORM, xAPI & LMS ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. SECTION: QUALITY & SECURITY ACROSS DELIVERY (4-PART LIFECYCLE)        */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(5rem, 6.5vw, 6.5rem) 0', backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.9rem',
              borderRadius: '9999px',
              backgroundColor: 'rgba(0, 210, 212, 0.12)',
              border: '1px solid rgba(0, 210, 212, 0.3)',
              color: 'var(--brand-cyan-300, #00d2d4)',
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.85rem'
            }}>
              <ShieldCheck size={13} color="var(--brand-cyan-300, #00d2d4)" />
              <span>ASSURANCE EMBEDDED IN DELIVERY</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.9rem, 3.4vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.85rem 0', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Quality and security are part of delivery, not afterthoughts.
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              Rather than testing quality and security at the conclusion of a project, our teams systematically embed governance at every milestone.
            </p>
          </div>

          <div 
            className="lifecycle-assurance-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.5rem',
              position: 'relative'
            }}
          >
            {ASSURANCE_LIFECYCLE.map((stage, idx) => {
              const isSelected = activeLifecycleIndex === idx;

              return (
                <div
                  key={stage.step}
                  onClick={() => setActiveLifecycleIndex(idx)}
                  className="lifecycle-stage-card"
                  style={{
                    backgroundColor: isSelected ? 'rgba(0, 32, 78, 0.85)' : 'rgba(0, 18, 46, 0.65)',
                    borderRadius: '16px',
                    padding: '2rem 1.65rem',
                    border: isSelected ? '1.5px solid var(--brand-cyan-300, #00d2d4)' : '1px solid rgba(255, 255, 255, 0.1)',
                    boxShadow: isSelected ? '0 12px 30px rgba(0, 210, 212, 0.2)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    position: 'relative'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                      <span style={{
                        fontFamily: 'monospace',
                        fontSize: '0.85rem',
                        fontWeight: 900,
                        color: isSelected ? 'var(--brand-navy-950, #000c22)' : 'var(--brand-cyan-300, #00d2d4)',
                        backgroundColor: isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'rgba(0, 210, 212, 0.12)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px'
                      }}>
                        STAGE_{stage.step}
                      </span>
                      <span style={{
                        fontSize: '0.7rem',
                        color: '#94a3b8',
                        fontFamily: 'monospace'
                      }}>
                        {stage.focus}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.35rem 0', lineHeight: 1.2 }}>
                      {stage.title}
                    </h3>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-cyan-300, #00d2d4)', marginBottom: '0.85rem' }}>
                      {stage.subtitle}
                    </div>
                    <p style={{ fontSize: '0.86rem', color: '#94a3b8', lineHeight: 1.55, margin: '0 0 1.5rem 0' }}>
                      {stage.desc}
                    </p>
                  </div>
                  <div style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    paddingTop: '0.85rem',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: isSelected ? 'var(--brand-cyan-300, #00d2d4)' : '#e2e8f0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}>
                    <CheckCircle2 size={14} color="var(--brand-primary, #3E8F2A)" />
                    <span>{stage.deliverable}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. SECTION: DATA PROTECTION & CLIENT OWNERSHIP                           */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(5rem, 6.5vw, 6.5rem) 0', backgroundColor: '#ffffff', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--brand-primary, #3E8F2A)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.5rem'
            }}>
              <KeyRound size={14} />
              <span>DATA PROTECTION & CLIENT OWNERSHIP</span>
            </div>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
              Your data. Your intellectual property. Your ownership.
            </h2>
            <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              We operate under transparent intellectual property agreements and strict data protection practices, ensuring complete ownership transfers to your organization.
            </p>
          </div>

          <div 
            className="ownership-principles-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1.75rem'
            }}
          >
            {OWNERSHIP_PRINCIPLES.map((principle, pIdx) => {
              const IconComp = principle.icon;
              return (
                <div
                  key={pIdx}
                  className="ownership-card"
                  style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: '16px',
                    padding: '2.25rem 2rem',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '1.35rem',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '12px',
                    backgroundColor: '#ffffff',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    color: 'var(--brand-primary, #3E8F2A)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 4px 12px rgba(0, 18, 56, 0.04)'
                  }}>
                    <IconComp size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.6rem 0', lineHeight: 1.3 }}>
                      {principle.title}
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                      {principle.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. SECTION: ENTERPRISE COMPLIANCE & PROCUREMENT                          */}
      {/* ========================================================================= */}
      <section style={{ padding: 'clamp(4.5rem, 6vw, 5.5rem) 0', backgroundColor: 'var(--bg-secondary, #f8fafc)', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '20px',
            border: '1.5px solid var(--border-light, #e2e8f0)',
            padding: 'clamp(2.5rem, 4vw, 3.5rem)',
            boxShadow: '0 8px 30px rgba(0, 18, 56, 0.03)'
          }}>
            <div style={{ maxWidth: '820px', marginBottom: '2.5rem' }}>
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--brand-primary, #3E8F2A)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}>
                <FileCheck size={14} />
                <span>VENDOR EVALUATION & COMPLIANCE FAST-TRACK</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.35rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em' }}>
                Built to support enterprise vendor assessments.
              </h2>
              <p style={{ fontSize: '1.02rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                We provide the necessary documentation, certificates, and compliance assurances to streamline evaluation by your procurement, legal, and security teams.
              </p>
            </div>
            <div 
              className="compliance-compact-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1.5rem',
                marginBottom: '2.5rem'
              }}
            >
              {COMPLIANCE_ITEMS.map((item, cIdx) => (
                <div 
                  key={cIdx}
                  style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: '12px',
                    padding: '1.5rem 1.25rem',
                    border: '1px solid var(--border-light, #e2e8f0)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--brand-primary, #3E8F2A)', marginBottom: '0.65rem' }}>
                    <CheckCircle2 size={16} />
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      AVAILABLE ON REQUEST
                    </span>
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.45rem 0', lineHeight: 1.3 }}>
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <div style={{
              borderTop: '1px solid var(--border-light, #e2e8f0)',
              paddingTop: '1.75rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '1.25rem'
            }}>
              <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary, #334155)', fontWeight: 600 }}>
                Need security documentation, ISO certificates, or a vendor questionnaire completed?
              </div>
              <button
                onClick={() => onOpenConsultation('Compliance Information Request')}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 1.75rem',
                  fontSize: '0.92rem',
                  fontWeight: 800,
                  backgroundColor: 'var(--brand-primary, #3E8F2A)',
                  borderColor: 'var(--brand-primary, #3E8F2A)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  cursor: 'pointer'
                }}
              >
                <span>Request Compliance Information</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. SECTION: CLOSING CTA (ENTERPRISE REVIEW INVITATION)                   */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: 'clamp(4.5rem, 6vw, 6.5rem) 0', position: 'relative', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '650px',
          height: '350px',
          background: 'radial-gradient(circle, rgba(0, 69, 147, 0.3) 0%, rgba(62, 143, 42, 0.1) 45%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />
        <div className="container" style={{ maxWidth: '820px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.35rem 0.9rem',
            borderRadius: '9999px',
            backgroundColor: 'rgba(0, 210, 212, 0.1)',
            border: '1px solid rgba(0, 210, 212, 0.3)',
            color: 'var(--brand-cyan-300, #00d2d4)',
            fontSize: '0.75rem',
            fontWeight: 800,
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '1rem'
          }}>
            <ShieldCheck size={13} color="var(--brand-cyan-300, #00d2d4)" />
            <span>PARTNER WITH CONFIDENCE</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: '#ffffff', marginBottom: '1.15rem', lineHeight: 1.2, fontWeight: 800, letterSpacing: '-0.02em' }}>
            Need to review our quality or security requirements?
          </h2>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, marginBottom: '2.5rem', maxWidth: '700px', margin: '0 auto 2.5rem auto' }}>
            Schedule a conversation with our leadership to discuss your project parameters, security expectations, accessibility needs, and procurement review requirements.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenConsultation('Executive Quality & Security Review')}
              className="btn btn-primary"
              style={{ 
                padding: '0.95rem 2.25rem', 
                fontSize: '0.98rem', 
                fontWeight: 800, 
                backgroundColor: 'var(--brand-primary, #3E8F2A)', 
                borderColor: 'var(--brand-primary, #3E8F2A)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                cursor: 'pointer'
              }}
            >
              <span>Request a Consultation</span>
              <ArrowRight size={16} />
            </button>
            <button
              onClick={() => onNavigate('/company/how-we-work')}
              style={{
                padding: '0.95rem 2rem',
                borderRadius: '6px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff',
                border: '1.5px solid rgba(255, 255, 255, 0.25)',
                fontSize: '0.95rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
              }}
            >
              Explore How We Work
            </button>
          </div>
        </div>
      </section>

      <style>{`
        .assurance-pillar-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(0, 18, 56, 0.08) !important;
        }
        .lifecycle-stage-card:hover {
          transform: translateY(-4px);
          background-color: rgba(0, 32, 78, 0.85) !important;
          border-color: rgba(0, 210, 212, 0.4) !important;
        }
        .ownership-card:hover {
          transform: translateY(-3px);
          border-color: rgba(0, 18, 56, 0.2) !important;
          box-shadow: 0 10px 25px rgba(0, 18, 56, 0.04) !important;
        }
        @media (max-width: 1100px) {
          .assurance-pillars-grid { grid-template-columns: 1fr !important; }
          .lifecycle-assurance-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .compliance-compact-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .supporting-proof-ribbon { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .ownership-principles-grid { grid-template-columns: 1fr !important; }
          .lifecycle-assurance-grid { grid-template-columns: 1fr !important; }
          .compliance-compact-grid { grid-template-columns: 1fr !important; }
          .hero-assurance-orbit { max-width: 320px !important; height: 320px !important; }
        }
      `}</style>
    </div>
  );
};
