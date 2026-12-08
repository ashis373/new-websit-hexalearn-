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
  CheckSquare,
  Compass,
  Code2,
  Zap
} from 'lucide-react';
import { Telemetry } from '../../../services/telemetry';
import { CompanyHero } from '../../../components/ui/CompanyHero';
import { QualitySecurityShieldGraphic } from '../../../components/ui/QualitySecurityShieldGraphic';
import { useBusinessFact } from '../../../services/businessFacts';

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

  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');

  React.useEffect(() => {
    window.scrollTo(0, 0);
    Telemetry.trackPageView('/company/quality-security');
  }, []);

  // 1. ASSURANCE FRAMEWORK (3 Core Pillars + Supporting Proof)
  const ASSURANCE_PILLARS = [
    {
      id: 'iso-9001',
      num: '01',
      title: 'Quality management',
      standard: `${iso9001Fact.display || 'ISO 9001:2015'} Certified`,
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
      title: 'Information security',
      standard: `${iso27001Fact.display || 'ISO/IEC 27001:2022'} Certified`,
      badge: 'DATA & ASSET PROTECTION',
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
      title: 'Accessibility & inclusion',
      standard: 'WCAG, ADA, and 508 compliance',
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
      title: 'Plan & scope',
      subtitle: 'Governance from day one',
      desc: 'Requirements, quality benchmarks, risks, and security parameters are explicitly established and locked before execution begins.',
      deliverable: 'Quality & governance plan',
      focus: 'Risk & compliance scoping',
      color: '#00d2d4',
      icon: Compass,
      metric: '100% Scope Lock'
    },
    {
      step: '02',
      title: 'Controlled build',
      subtitle: 'Controlled sprint execution',
      desc: 'Disciplined development with isolated access environments, automated unit tests, structured peer reviews, and secure code practices.',
      deliverable: 'Controlled development workflows',
      focus: 'Access & peer validation',
      color: '#0284c7',
      icon: Code2,
      metric: 'Zero-Unchecked Commits'
    },
    {
      step: '03',
      title: 'Multi-layer validate',
      subtitle: 'Comprehensive audit & QA',
      desc: 'Rigorous quality verification across WCAG, ADA, and 508 compliance, SCORM & xAPI conformance, and security vulnerability scanning.',
      deliverable: 'Verification & QA audit sign-off',
      focus: 'Accessibility & security audits',
      color: '#67C84A',
      icon: ShieldCheck,
      metric: 'Zero-Defect Standard'
    },
    {
      step: '04',
      title: 'Protected release',
      subtitle: 'Handover & IP ownership',
      desc: 'Controlled deployment, milestone acceptance sign-offs, and structured transfer of 100% full project source code, assets, and IP.',
      deliverable: 'Documented handover & IP transfer',
      focus: 'Ownership & acceptance',
      color: '#ffcd26',
      icon: KeyRound,
      metric: '100% Client IP Transfer'
    }
  ];

  // 3. DATA PROTECTION & CLIENT OWNERSHIP PRINCIPLES
  const OWNERSHIP_PRINCIPLES = [
    {
      num: '01',
      icon: KeyRound,
      color: '#3E8F2A',
      bgLight: 'rgba(62, 143, 42, 0.08)',
      borderAccent: 'rgba(62, 143, 42, 0.28)',
      title: '100% client IP & source ownership',
      badge: 'ZERO VENDOR LOCK-IN',
      tagline: 'Complete IP transfer',
      desc: 'All custom source code, instructional blueprints, design files, and final project assets are transferred fully to your organization in accordance with engagement terms.'
    },
    {
      num: '02',
      icon: Lock,
      color: '#004593',
      bgLight: 'rgba(0, 69, 147, 0.08)',
      borderAccent: 'rgba(0, 69, 147, 0.28)',
      title: 'Controlled access management',
      badge: 'LEAST-PRIVILEGE IAM',
      tagline: 'Vetted practitioner isolation',
      desc: 'Strict access governance ensures only designated, vetted project practitioners have access to your sensitive project repositories and staging environments.'
    },
    {
      num: '03',
      icon: ShieldCheck,
      color: '#0099b8',
      bgLight: 'rgba(0, 153, 184, 0.08)',
      borderAccent: 'rgba(0, 153, 184, 0.28)',
      title: 'Secure handling & confidentiality',
      badge: 'STRICT NDA PROTOCOL',
      tagline: 'Enterprise asset safeguards',
      desc: 'Robust data management and confidentiality practices safeguard your proprietary knowledge, brand assets, and organizational data throughout delivery.'
    },
    {
      num: '04',
      icon: FileCheck,
      color: '#d97706',
      bgLight: 'rgba(217, 119, 6, 0.08)',
      borderAccent: 'rgba(217, 119, 6, 0.28)',
      title: 'Structured delivery handover',
      badge: 'VERIFIED RUNBOOKS',
      tagline: 'Documented operational runbooks',
      desc: 'Transparent handover protocols ensure full documentation, complete asset packaging, and organized transfer with zero vendor runtime lock-in.'
    }
  ];

  // 4. ENTERPRISE COMPLIANCE & PROCUREMENT PILLARS
  const COMPLIANCE_ITEMS = [
    {
      id: 'certifications',
      num: '01',
      icon: Award,
      badge: 'OFFICIAL REGISTRAR AUDIT',
      status: 'ACCREDITED CERTIFICATE',
      color: '#3E8F2A',
      bgLight: 'rgba(62, 143, 42, 0.08)',
      borderAccent: 'rgba(62, 143, 42, 0.28)',
      title: 'Verified ISO certifications',
      subtitle: `${iso9001Fact.display || 'ISO 9001:2015'} & ${iso27001Fact.display || 'ISO/IEC 27001:2022'}`,
      desc: 'Official accredited documentation, registrar audit summaries, and recertification records available for immediate procurement verification.'
    },
    {
      id: 'infosec',
      num: '02',
      icon: ShieldCheck,
      badge: 'SECURITY GOVERNANCE DOSSIER',
      status: 'ENTERPRISE ACCESS PROTOCOL',
      color: '#004593',
      bgLight: 'rgba(0, 69, 147, 0.08)',
      borderAccent: 'rgba(0, 69, 147, 0.28)',
      title: 'Security governance summaries',
      subtitle: 'ISMS policies & access controls',
      desc: 'Comprehensive Information Security policies, least-privilege access governance, and infrastructure encryption standards for vendor reviews.'
    },
    {
      id: 'accessibility',
      num: '03',
      icon: Layers,
      badge: 'VPAT & ACCESSIBILITY AUDIT',
      status: 'VERIFIED COMPLIANCE ASSESSMENT',
      color: '#0099b8',
      bgLight: 'rgba(0, 153, 184, 0.08)',
      borderAccent: 'rgba(0, 153, 184, 0.28)',
      title: 'Accessibility documentation',
      subtitle: 'WCAG, ADA, and 508 compliance',
      desc: 'Voluntary Product Accessibility Templates (VPATs), WCAG, ADA, and 508 compliance records are provided for government and enterprise deployments.'
    },
    {
      id: 'nda',
      num: '04',
      icon: KeyRound,
      badge: 'FAST-TRACK MUTUAL NDA',
      status: '24-HOUR TURNAROUND SLA',
      color: '#d97706',
      bgLight: 'rgba(217, 119, 6, 0.08)',
      borderAccent: 'rgba(217, 119, 6, 0.28)',
      title: 'Mutual NDA & assessment support',
      subtitle: 'Mutual legal protection',
      desc: 'Rapid mutual Non-Disclosure Agreement (NDA) execution and fast-turnaround completion of enterprise Vendor Security Questionnaires (VSQ).'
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
          { label: 'Home', route: '/' },
          { label: 'Company', route: '/about-hexalearn' },
          { label: 'Quality & security' }
        ]}
        headline={
          <>
            Enterprise quality,<br />
            rigorous security governance<br />
            <span style={{
              background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>
              Built into every delivery
            </span>
          </>
        }
        description="Formal ISO certifications, disciplined quality assurance, accessibility governance, and 100% client intellectual property ownership engineered into every enterprise engagement."
        primaryAction={{
          label: 'Discuss governance & standards',
          onClick: () => onOpenConsultation('Quality & security assurance review'),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'Request compliance info',
          onClick: () => onOpenConsultation('Compliance Information Request')
        }}
        onNavigate={onNavigate}
        sideContent={
          <QualitySecurityShieldGraphic
            onSelectPillar={(pillarId) => {
              if (pillarId === 'iso-9001') setActivePillarIndex(0);
              else if (pillarId === 'iso-27001') setActivePillarIndex(1);
              else if (pillarId === 'accessibility') setActivePillarIndex(2);
            }}
          />
        }
      />

      {/* ========================================================================= */}
      {/* 02. SECTION: ASSURANCE FRAMEWORK (3 PILLARS + SUPPORTING PROOF)           */}
      {/* ========================================================================= */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff', position: 'relative' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ display: 'inline-flex', marginBottom: '1.25rem', textAlign: 'left' }}>
              <ShieldCheck size={14} color="var(--brand-primary)" style={{ flexShrink: 0 }} />
              <span>ASSURANCE FRAMEWORK · FORMAL GOVERNANCE FOUNDATIONS</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 1.25rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              The formal standards behind our assurance promise
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.7, margin: '0 auto', maxWidth: '780px' }}>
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
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    padding: '2.25rem 1.85rem',
                    borderWidth: '2px',
                    borderStyle: 'solid',
                    borderColor: isSelected ? 'var(--brand-primary, #3E8F2A)' : 'var(--border-light, #e2e8f0)',
                    borderTopWidth: '4px',
                    borderTopColor: isSelected ? 'var(--brand-primary, #3E8F2A)' : 'var(--brand-blue-600, #004593)',
                    boxShadow: isSelected ? '0 18px 36px rgba(62, 143, 42, 0.12), 0 4px 12px rgba(0, 18, 56, 0.04)' : '0 4px 16px rgba(0, 18, 56, 0.04)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    boxSizing: 'border-box',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                      <div style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '12px',
                        backgroundColor: isSelected ? 'rgba(62, 143, 42, 0.12)' : 'var(--bg-secondary, #f8fafc)',
                        border: '1px solid var(--border-light, #e2e8f0)',
                        color: isSelected ? 'var(--brand-primary, #3E8F2A)' : 'var(--brand-blue-600, #004593)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'all 0.2s ease'
                      }}>
                        <IconComp size={22} />
                      </div>
                      <span style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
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
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. SECTION: QUALITY & SECURITY ACROSS DELIVERY (4-PART LIFECYCLE)        */}
      {/* ========================================================================= */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', position: 'relative', overflow: 'hidden' }}>
        {/* Ambient Matrix Grid Background */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          pointerEvents: 'none'
        }} />

        {/* Ambient Radial Aurora Glow Flare */}
        <div style={{
          position: 'absolute',
          top: '20%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '650px',
          height: '350px',
          background: 'radial-gradient(ellipse at center, rgba(0, 210, 212, 0.15) 0%, rgba(103, 200, 74, 0.08) 50%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Section Header */}
          <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill dark" style={{ display: 'inline-flex', marginBottom: '1.25rem', textAlign: 'left' }}>
              <ShieldCheck size={14} color="var(--brand-cyan-300, #00d2d4)" style={{ flexShrink: 0 }} />
              <span>DELIVERY LIFECYCLE · EMBEDDED QUALITY &amp; SECURITY</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 1.25rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Quality and security are part of delivery, not afterthoughts
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.7, margin: '0 auto', maxWidth: '780px' }}>
              Rather than testing quality and security at the conclusion of a project, our teams systematically embed governance, and validation gates at every delivery milestone.
            </p>
          </div>

          {/* Dynamic Laser Pipeline Highway Linking the 4 Stages (Centered Above Each Column) */}
          <div style={{ position: 'relative', marginBottom: '1.25rem', padding: '0' }}>
            <svg
              viewBox="0 0 1000 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              style={{ width: '100%', height: 'auto', display: 'block', overflow: 'hidden' }}
            >
              {/* Background conduit dashed line centered across 4 columns */}
              <line x1="125" y1="18" x2="875" y2="18" stroke="rgba(255, 255, 255, 0.15)" strokeWidth="2" strokeDasharray="6 6" />

              {/* Active Laser Progress Beam */}
              <line
                x1="125"
                y1="18"
                x2={125 + (activeLifecycleIndex / 3) * 750}
                y2="18"
                stroke={ASSURANCE_LIFECYCLE[activeLifecycleIndex].color}
                strokeWidth="3.5"
                strokeLinecap="round"
                style={{ transition: 'all 0.35s ease' }}
              />

              {/* 4 Stage Intercept Waypoints centered at 125, 375, 625, 875 */}
              {[0, 1, 2, 3].map((stepIdx) => {
                const waypointX = 125 + stepIdx * 250;
                const isPassedOrActive = stepIdx <= activeLifecycleIndex;
                const isActive = stepIdx === activeLifecycleIndex;
                const st = ASSURANCE_LIFECYCLE[stepIdx];

                return (
                  <g key={stepIdx} style={{ cursor: 'pointer' }} onClick={() => setActiveLifecycleIndex(stepIdx)}>
                    {isActive && (
                      <circle
                        cx={waypointX}
                        cy="18"
                        r="15"
                        fill={st.color}
                        opacity="0.25"
                        style={{ filter: 'blur(4px)' }}
                      />
                    )}
                    <circle
                      cx={waypointX}
                      cy="18"
                      r={isActive ? 8.5 : 6}
                      fill={isPassedOrActive ? st.color : 'rgba(0, 18, 46, 0.95)'}
                      stroke={isActive ? '#ffffff' : isPassedOrActive ? st.color : 'rgba(255, 255, 255, 0.3)'}
                      strokeWidth={isActive ? 2.5 : 1.5}
                      style={{ transition: 'all 0.3s ease' }}
                    />
                    <text
                      x={waypointX}
                      y="18"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isPassedOrActive ? '#000c22' : 'rgba(255, 255, 255, 0.6)'}
                      fontSize="9.5px"
                      fontWeight="900"
                      fontFamily="var(--font-sans, 'Inter', sans-serif)"
                      style={{ pointerEvents: 'none' }}
                    >
                      {stepIdx + 1}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* 4 Stage Cards Grid with Zero Overlap */}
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
              const IconComp = stage.icon;

              return (
                <div
                  key={stage.step}
                  onClick={() => setActiveLifecycleIndex(idx)}
                  className="lifecycle-stage-card"
                  style={{
                    backgroundColor: isSelected
                      ? 'rgba(0, 24, 60, 0.95)'
                      : 'rgba(0, 14, 38, 0.72)',
                    borderRadius: '16px',
                    padding: '1.75rem 1.5rem',
                    border: `2px solid ${isSelected ? stage.color : 'rgba(255, 255, 255, 0.1)'}`,
                    boxShadow: isSelected
                      ? `0 16px 36px ${stage.color}25, inset 0 1px 0 rgba(255, 255, 255, 0.15)`
                      : '0 4px 20px rgba(0, 0, 0, 0.25)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
                    position: 'relative',
                    boxSizing: 'border-box'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = 'rgba(0, 20, 52, 0.88)';
                      e.currentTarget.style.borderColor = 'rgba(0, 210, 212, 0.4)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.backgroundColor = 'rgba(0, 14, 38, 0.72)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    }
                  }}
                >
                  <div>
                    {/* Top Row: Icon + Stage Badge (Gate Pill removed) */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <div style={{
                          width: '36px',
                          height: '36px',
                          borderRadius: '9px',
                          backgroundColor: `${stage.color}18`,
                          border: `1px solid ${stage.color}55`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: stage.color,
                          flexShrink: 0
                        }}>
                          <IconComp size={18} />
                        </div>
                        <span style={{
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: isSelected ? stage.color : '#cbd5e1',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase'
                        }}>
                          STAGE {stage.step}
                        </span>
                      </div>
                    </div>

                    {/* Stage Title */}
                    <h3 style={{ fontSize: '1.22rem', fontWeight: 850, color: '#ffffff', margin: '0 0 0.35rem 0', lineHeight: 1.25 }}>
                      {stage.title}
                    </h3>

                    {/* Subtitle / Focus Pill on its own dedicated row */}
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      padding: '0.15rem 0.5rem',
                      borderRadius: '4px',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: stage.color,
                      marginBottom: '0.85rem'
                    }}>
                      <span>{stage.focus}</span>
                    </div>

                    {/* Description */}
                    <p style={{ fontSize: '0.84rem', color: '#94a3b8', lineHeight: 1.55, margin: '0 0 1.35rem 0' }}>
                      {stage.desc}
                    </p>
                  </div>

                  {/* Bottom Deliverable Verification Pill */}
                  <div style={{
                    borderTop: '1px solid rgba(255, 255, 255, 0.1)',
                    paddingTop: '0.85rem',
                    fontSize: '0.75rem',
                    fontWeight: 750,
                    color: isSelected ? '#ffffff' : '#cbd5e1',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}>
                    <CheckCircle2 size={15} color={stage.color} style={{ flexShrink: 0 }} />
                    <span>{stage.deliverable}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* 04. SECTION: DATA PROTECTION & CLIENT OWNERSHIP                           */}
      {/* ========================================================================= */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff', position: 'relative' }}>
        <div className="container-wide">
          {/* Centered Section Header */}
          <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ marginBottom: '1.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.45rem', textAlign: 'left' }}>
              <KeyRound size={14} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
              <span>CLIENT OWNERSHIP · DATA PROTECTION &amp; IP TRANSFER</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 1.25rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Your intellectual property rights, data protection, & ownership transfer
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.7, margin: '0 auto', maxWidth: '780px' }}>
              We operate under transparent intellectual property agreements and strict data protection practices, ensuring complete ownership transfers to your organization.
            </p>
          </div>

          {/* 4 Totally Redesigned Architectural Ownership Cards */}
          <div
            className="ownership-principles-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.25rem',
              marginBottom: '1.5rem'
            }}
          >
            {OWNERSHIP_PRINCIPLES.map((principle, pIdx) => {
              const IconComp = principle.icon;
              return (
                <div
                  key={pIdx}
                  className="ownership-card"
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    padding: '1.65rem 1.4rem 1.4rem',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    borderTop: `4px solid ${principle.color}`,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative',
                    transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 4px 18px rgba(0, 18, 56, 0.04)',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = principle.color;
                    e.currentTarget.style.boxShadow = `0 14px 30px ${principle.borderAccent}`;
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.borderTopColor = principle.color;
                    e.currentTarget.style.boxShadow = '0 4px 18px rgba(0, 18, 56, 0.04)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div>
                    {/* Top Row: Icon Badge & Status Pill */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem' }}>
                      <div
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          backgroundColor: principle.bgLight,
                          border: `1.5px solid ${principle.borderAccent}`,
                          color: principle.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          boxShadow: `0 4px 10px ${principle.borderAccent}`
                        }}
                      >
                        <IconComp size={22} />
                      </div>

                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: principle.color,
                          backgroundColor: principle.bgLight,
                          border: `1px solid ${principle.borderAccent}`,
                          padding: '0.22rem 0.6rem',
                          borderRadius: '6px',
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase'
                        }}
                      >
                        {principle.badge}
                      </span>
                    </div>

                    {/* Card Title */}
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.55rem 0', lineHeight: 1.3 }}>
                      {principle.title}
                    </h3>

                    {/* Card Description */}
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: '0 0 1.15rem 0' }}>
                      {principle.desc}
                    </p>
                  </div>

                  {/* Bottom Verification Guarantee Pill */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      padding: '0.45rem 0.7rem',
                      borderRadius: '8px',
                      backgroundColor: principle.bgLight,
                      border: `1px solid ${principle.borderAccent}`,
                      color: 'var(--brand-navy-950, #000c22)',
                      fontSize: '0.76rem',
                      fontWeight: 750
                    }}
                  >
                    <CheckCircle2 size={14} color={principle.color} style={{ flexShrink: 0 }} />
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{principle.tagline}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compact Integrated Trust Assurance Ribbon aligned with 4 ownership cards */}
          <div
            className="supporting-proof-ribbon"
            style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              border: '1px solid var(--border-light, #e2e8f0)',
              borderRadius: '12px',
              padding: '0.85rem 1.25rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1.25rem',
              alignItems: 'center',
              fontSize: '0.82rem',
              fontWeight: 750,
              color: 'var(--brand-navy-950, #000c22)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', textAlign: 'center' }}>
              <CheckCircle2 size={15} color="#3E8F2A" style={{ flexShrink: 0 }} />
              <span>100% client source code transfer</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', textAlign: 'center' }}>
              <CheckCircle2 size={15} color="#004593" style={{ flexShrink: 0 }} />
              <span>Isolated development repositories</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', textAlign: 'center' }}>
              <CheckCircle2 size={15} color="#0099b8" style={{ flexShrink: 0 }} />
              <span>Strict mutual NDA safeguards</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.45rem', textAlign: 'center' }}>
              <CheckCircle2 size={15} color="#d97706" style={{ flexShrink: 0 }} />
              <span>Zero runtime vendor lock-in</span>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. SECTION: ENTERPRISE COMPLIANCE & PROCUREMENT (FAST-TRACK GATEWAY)      */}
      {/* ========================================================================= */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff', position: 'relative' }}>
        <div className="container-wide">
          {/* Centered Section Header */}
          <div style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ marginBottom: '1.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.45rem', textAlign: 'left' }}>
              <FileCheck size={14} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
              <span>VENDOR EVALUATION · FAST-TRACK ENTERPRISE COMPLIANCE</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 1.25rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
              Built to support enterprise vendor assessments
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.7, margin: '0 auto' }}>
              We provide the necessary documentation, certificates, and compliance assurances to streamline evaluation by your procurement, legal, and security teams with guaranteed 24-hour response SLAs.
            </p>
          </div>

          {/* Dual-Pillar Procurement Gateway Grid */}
          <div
            className="procurement-gateway-grid"
            style={{
              marginBottom: '2.5rem'
            }}
          >
            {/* Left Pillar: Governed Quality & Fast-Track Telemetry Card */}
            <div
              style={{
                backgroundColor: 'var(--brand-navy-950, #000c22)',
                borderRadius: '18px',
                padding: '2.25rem 2rem',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 20px 45px rgba(0, 18, 56, 0.15)',
                border: '1.5px solid rgba(0, 210, 212, 0.3)'
              }}
              className="governed-quality-telemetry-card"
            >
              {/* Background Architectural Lattice Grid */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage: `
                    radial-gradient(circle at 85% 15%, rgba(0, 210, 212, 0.15) 0%, transparent 60%),
                    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
                  `,
                  backgroundSize: '100% 100%, 24px 24px, 24px 24px',
                  pointerEvents: 'none'
                }}
                aria-hidden="true"
              />

              <div style={{ position: 'relative', zIndex: 1 }}>
                {/* Header Badge Row */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                  <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.06em', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                    GOVERNED QUALITY TELEMETRY
                  </span>
                </div>

                <h3 style={{ fontSize: '1.38rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0', lineHeight: 1.25 }}>
                  Enterprise scale with precision governance
                </h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
                  From global supply chains to fortune 500 retail networks and accredited universities, every deliverable is verified through our {iso9001Fact.display || 'ISO 9001:2015'} quality gates and {iso27001Fact.display || 'ISO/IEC 27001:2022'} data isolation frameworks.
                </p>

                {/* SVG Defect Burndown & Verification Curve */}
                <div style={{ position: 'relative', width: '100%', height: '120px', marginBottom: '1.25rem' }}>
                  <svg viewBox="0 0 440 120" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
                    <defs>
                      <linearGradient id="burndownGradQS" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#f87171" />
                        <stop offset="50%" stopColor="#fbbf24" />
                        <stop offset="100%" stopColor="#67C84A" />
                      </linearGradient>
                      <linearGradient id="verifyGradQS" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#004593" />
                        <stop offset="100%" stopColor="#00d2d4" />
                      </linearGradient>
                    </defs>

                    {/* Stage Grid lines */}
                    <line x1="30" y1="20" x2="420" y2="20" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <line x1="30" y1="55" x2="420" y2="55" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                    <line x1="30" y1="92" x2="420" y2="92" stroke="rgba(255,255,255,0.12)" />

                    {/* Defect Burndown Curve: Drops from defects to 0 at release gate */}
                    <path
                      d="M 35 25 C 100 25, 170 55, 260 78 C 330 90, 385 92, 415 92"
                      stroke="url(#burndownGradQS)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* Test Coverage / Verification Curve: Rises to 100% */}
                    <path
                      d="M 35 85 C 110 80, 180 50, 270 32 C 340 22, 380 20, 415 20"
                      stroke="url(#verifyGradQS)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />

                    {/* End Nodes */}
                    <circle cx="415" cy="20" r="4.5" fill="#00d2d4" />
                    <circle cx="415" cy="92" r="5" fill="#67C84A" />

                    {/* Labels on Curve */}
                    <text x="435" y="10" textAnchor="end" fill="#00d2d4" fontSize="9" fontWeight="800" fontFamily="var(--font-sans, 'Inter', sans-serif)">100% AUDIT PASS</text>
                    <text x="435" y="106" textAnchor="end" fill="#67C84A" fontSize="9" fontWeight="800" fontFamily="var(--font-sans, 'Inter', sans-serif)">0 CRITICAL DEFECTS</text>

                    {/* Stage labels */}
                    <text x="35" y="106" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-sans, 'Inter', sans-serif)">STAGING</text>
                    <text x="155" y="106" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-sans, 'Inter', sans-serif)">SECURITY SCAN</text>
                    <text x="285" y="106" fill="rgba(255,255,255,0.5)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-sans, 'Inter', sans-serif)">REGRESSION</text>
                    <text x="435" y="116" textAnchor="end" fill="#67C84A" fontSize="8.5" fontWeight="800" fontFamily="var(--font-sans, 'Inter', sans-serif)">RELEASE GATE</text>
                  </svg>
                </div>

                {/* 3 Telemetry Stream Status Rows */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginBottom: '1.5rem' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.7rem 0.9rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderRadius: '8px',
                    border: '1px solid rgba(0, 210, 212, 0.25)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <CheckCircle2 size={16} color="var(--brand-cyan-300, #00d2d4)" />
                      <span style={{ fontSize: '0.82rem', color: '#ffffff', fontWeight: 700 }}>Zero critical defects</span>
                    </div>
                    <span style={{ fontSize: '0.74rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)', color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 800, letterSpacing: '0.04em' }}>100% PASS</span>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.7rem 0.9rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderRadius: '8px',
                    border: '1px solid rgba(73, 164, 41, 0.25)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <ShieldCheck size={16} color="var(--brand-green-500, #49A429)" />
                      <span style={{ fontSize: '0.82rem', color: '#ffffff', fontWeight: 700 }}>{iso9001Fact.display || 'ISO 9001:2015'} &amp; {iso27001Fact.display || 'ISO/IEC 27001:2022'}</span>
                    </div>
                    <span style={{ fontSize: '0.74rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)', color: 'var(--brand-green-500, #49A429)', fontWeight: 800, letterSpacing: '0.04em' }}>ISOLATED</span>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.7rem 0.9rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.04)',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 205, 38, 0.25)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                      <Award size={16} color="var(--brand-gold-400, #ffcd26)" />
                      <span style={{ fontSize: '0.82rem', color: '#ffffff', fontWeight: 700 }}>WCAG, ADA, and 508 compliance audits</span>
                    </div>
                    <span style={{ fontSize: '0.74rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)', color: 'var(--brand-gold-400, #ffcd26)', fontWeight: 800, letterSpacing: '0.04em' }}>AUDITED</span>
                  </div>
                </div>
              </div>

              {/* Action Button & Footer */}
              <div style={{ position: 'relative', zIndex: 1, marginTop: '0.5rem', paddingTop: '1rem', borderTop: '1px solid rgba(255, 255, 255, 0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>
                  Verified enterprise delivery integrity
                </span>
                <button
                  type="button"
                  onClick={() => onOpenConsultation('Compliance Information Request')}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--brand-accent-vibrant, #67C84A)',
                    fontSize: '0.82rem',
                    fontWeight: 750,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: 0
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#ffffff'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--brand-accent-vibrant, #67C84A)'; }}
                >
                  <span>Quality standards</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Right Pillar: 4 Verifiable Governance Dossier Cards */}
            <div className="dossier-cards-grid">
              {COMPLIANCE_ITEMS.map((item) => {
                const IconComp = item.icon;

                return (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: '#ffffff',
                      border: '1.5px solid var(--border-light, #e2e8f0)',
                      borderTop: `4px solid ${item.color}`,
                      borderRadius: '16px',
                      padding: '1.65rem 1.45rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                      position: 'relative'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = item.color;
                      e.currentTarget.style.borderTopColor = item.color;
                      e.currentTarget.style.transform = 'translateY(-4px)';
                      e.currentTarget.style.boxShadow = `0 14px 30px ${item.borderAccent}`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                      e.currentTarget.style.borderTopColor = item.color;
                      e.currentTarget.style.transform = 'none';
                      e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 18, 56, 0.03)';
                    }}
                  >
                    <div>
                      {/* Top Row: Icon + Badge */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.15rem' }}>
                        <div style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          backgroundColor: item.bgLight,
                          border: `1.5px solid ${item.borderAccent}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: item.color,
                          flexShrink: 0
                        }}>
                          <IconComp size={22} />
                        </div>

                        <span style={{
                          padding: '0.22rem 0.65rem',
                          borderRadius: '6px',
                          backgroundColor: item.bgLight,
                          border: `1px solid ${item.borderAccent}`,
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: item.color,
                          fontFamily: 'var(--font-sans, "Inter", sans-serif)',
                          letterSpacing: '0.05em',
                          textTransform: 'uppercase'
                        }}>
                          {item.badge}
                        </span>
                      </div>

                      {/* Card Title */}
                      <h4 style={{ fontSize: '1.08rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.3rem 0', lineHeight: 1.3 }}>
                        {item.title}
                      </h4>

                      {/* Card Subtitle */}
                      <div style={{ fontSize: '0.78rem', fontWeight: 750, color: item.color, marginBottom: '0.65rem' }}>
                        {item.subtitle}
                      </div>

                      {/* Card Description */}
                      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                        {item.desc}
                      </p>
                    </div>

                    {/* Bottom Ready Status Indicator */}
                    <div style={{
                      borderTop: '1px solid #f1f5f9',
                      marginTop: '1.15rem',
                      paddingTop: '0.75rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #000c22)',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                    }}>
                      <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: item.color, boxShadow: `0 0 6px ${item.borderAccent}` }} />
                      <span>{item.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Enterprise Trust Strip */}
          <div style={{
            backgroundColor: 'var(--bg-secondary, #f8fafc)',
            border: '1px solid var(--border-light, #e2e8f0)',
            borderRadius: '14px',
            padding: '1.25rem 1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1.25rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <ShieldCheck size={20} color="var(--brand-primary, #3E8F2A)" />
              <div style={{ fontSize: '0.92rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 750 }}>
                Need Vendor Security Questionnaires (VSQ) or mutual NDAs expedited?
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>
                Direct legal & security team alignment
              </span>
              <button
                onClick={() => onOpenConsultation('Compliance Information Request')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--brand-blue-600, #004593)',
                  fontSize: '0.86rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <span>Fast-track review</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. SECTION: CLOSING CTA (ENTERPRISE REVIEW INVITATION)                   */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: '5rem 0', position: 'relative', overflow: 'hidden' }}>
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
          <div className="badge-pill dark" style={{ margin: '0 auto 1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>DIRECT PRACTICE ALIGNMENT</span>
          </div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', color: '#ffffff', margin: '0 0 1.25rem 0', lineHeight: 1.2, fontWeight: 800, letterSpacing: '-0.025em' }}>
            Need to review our quality or security requirements
          </h2>
          <p style={{ fontSize: '1.125rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.7, margin: '0 auto 2.5rem auto', maxWidth: '720px' }}>
            Schedule a conversation with our team to discuss your project parameters, security expectations, accessibility needs, and procurement review requirements.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenConsultation('Executive Quality & Security Review')}
              className="btn btn-primary"
              style={{
                padding: '0.85rem 2rem',
                fontSize: '15.2px',
                fontWeight: 700,
                gap: '0.65rem'
              }}
            >
              <span>Request a consultation</span>
              <ArrowRight size={18} color="#ffffff" strokeWidth={2.2} />
            </button>
            <button
              onClick={() => onNavigate('/company/how-we-work')}
              className="btn btn-secondary"
              style={{
                padding: '0.85rem 1.75rem',
                fontSize: '15.2px',
                fontWeight: 700,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderColor: 'rgba(255, 255, 255, 0.25)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.14)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Explore how we work</span>
            </button>
          </div>
        </div>
      </section>

      <style>{`
        .quality-security-page .company-hero-grid {
          grid-template-columns: 1.2fr 0.9fr !important;
          align-items: center;
        }
        .quality-security-page .company-hero-grid h1 {
          font-size: 2.65rem !important;
          line-height: 1.2 !important;
        }
        .assurance-pillar-card:hover {
          box-shadow: 0 16px 36px rgba(0, 18, 56, 0.08) !important;
        }
        .lifecycle-stage-card:hover {
          background-color: rgba(0, 32, 78, 0.85) !important;
          border-color: rgba(0, 210, 212, 0.4) !important;
        }
        .ownership-card:hover {
          transform: translateY(-3px);
          border-color: rgba(0, 18, 56, 0.2) !important;
          box-shadow: 0 10px 25px rgba(0, 18, 56, 0.04) !important;
        }
        .procurement-gateway-grid {
          display: grid;
          grid-template-columns: 1fr 1.35fr;
          gap: 2rem;
          align-items: stretch;
        }
        .dossier-cards-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.25rem;
        }
        @media (max-width: 1024px) {
          .quality-security-page .company-hero-grid { grid-template-columns: 1fr !important; }
          .assurance-pillars-grid { grid-template-columns: 1fr !important; }
          .ownership-principles-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .lifecycle-assurance-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .compliance-compact-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .supporting-proof-ribbon { grid-template-columns: repeat(2, 1fr) !important; }
          .procurement-gateway-grid { grid-template-columns: 1fr !important; gap: 1.75rem !important; }
        }
        @media (max-width: 768px) {
          .quality-security-page .company-hero-grid h1 {
            font-size: 2.15rem !important;
          }
          .quality-security-page h2 {
            font-size: 1.85rem !important;
            line-height: 1.25 !important;
          }
          .ownership-principles-grid { grid-template-columns: 1fr !important; }
          .supporting-proof-ribbon { grid-template-columns: 1fr !important; }
          .lifecycle-assurance-grid { grid-template-columns: 1fr !important; }
          .compliance-compact-grid { grid-template-columns: 1fr !important; }
          .hero-assurance-orbit { max-width: 320px !important; height: 320px !important; }
          .procurement-gateway-grid { grid-template-columns: 1fr !important; gap: 1.5rem !important; }
          .dossier-cards-grid { grid-template-columns: 1fr !important; gap: 1rem !important; }
          .governed-quality-telemetry-card { padding: 1.5rem 1.25rem !important; }
        }
      `}</style>
    </div>
  );
};
