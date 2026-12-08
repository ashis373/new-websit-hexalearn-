import React, { useEffect } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  Workflow,
  ChevronRight,
  Zap,
  Building2,
  HelpCircle,
  TrendingUp,
  Cpu,
  Globe2
} from 'lucide-react';
import { IndustryDetailData } from '../../data/industries';
import { IndustryHero, IndustryMotifType } from '../ui/IndustryHero';
import { IndustryHeroGraphic } from '../ui/IndustryHeroGraphic';
import { useFactFormatter } from '../../services/businessFacts';

interface IndustryPageTemplateProps {
  data: IndustryDetailData;
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

export const IndustryPageTemplate: React.FC<IndustryPageTemplateProps> = ({
  data,
  onOpenConsultation,
  onNavigate
}) => {
  const formatFacts = useFactFormatter();
  // Always scroll to top when navigating to an industry page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [data.id]);

  // Map industry id/slug to custom SVG motif
  const getIndustryMotif = (id: string): IndustryMotifType => {
    switch (id) {
      case 'healthcare-life-sciences':
        return 'healthcare';
      case 'pharmaceuticals':
        return 'pharma';
      case 'bfsi':
        return 'finance';
      case 'automotive-manufacturing':
        return 'manufacturing';
      case 'technology-software':
        return 'technology';
      case 'education-edtech':
        return 'education';
      case 'retail-consumer':
        return 'retail';
      case 'logistics-supply-chain':
        return 'logistics';
      case 'energy-utilities':
        return 'energy';
      case 'professional-services':
        return 'professional';
      case 'aviation-aerospace':
        return 'aviation';
      case 'real-estate-infrastructure':
        return 'realestate';
      default:
        return 'general';
    }
  };

  const formatStandardText = (text: string): React.ReactNode => {
    const dynamicText = formatFacts(text);
    const parts = dynamicText.split(/(\b\d+(?:st|nd|rd|th)\b)/g);
    return parts.map((part, idx) => {
      const match = part.match(/^(\d+)(st|nd|rd|th)$/);
      return match ? (
        <React.Fragment key={idx}>
          {match[1]}
          <sup style={{ fontSize: '0.68em', lineHeight: 0, verticalAlign: 'super' }}>{match[2]}</sup>
        </React.Fragment>
      ) : (
        part
      );
    });
  };

  return (
    <div className="industry-page-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>
      {/* 01. BRAND AUTHORITY INDUSTRY HERO WITH BESPOKE SECTOR LINE GRAPHIC */}
      <IndustryHero
        motif={getIndustryMotif(data.id)}
        breadcrumbs={[
          { label: 'Home', route: '/' },
          { label: 'Industries', route: '/industries' },
          { label: data.name }
        ]}
        eyebrow={{
          text: data.eyebrow,
          icon: <Building2 size={14} color="var(--brand-cyan-300, #00d2d4)" />
        }}
        headline={data.heroHeadline}
        description={data.heroDescription}
        primaryAction={{
          label: 'Discuss initiative',
          onClick: () => onOpenConsultation(`${data.name} Industry Consultation`),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'Explore capabilities',
          onClick: () => {
            document.getElementById('industry-capabilities')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        onNavigate={onNavigate}
        sideContent={
          <IndustryHeroGraphic industryId={data.id} industryName={data.name} />
        }
      />

      {/* 02. INDUSTRY OPERATIONAL CHALLENGES */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }} className="industry-challenge-grid">
            <div className="section-header text-left" style={{ margin: 0 }}>
              <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
                <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>THE INDUSTRY REALITY</span>
              </div>
              <h2 className="section-title" style={{ margin: '0 0 1rem 0' }}>
                {data.challenges.heading}
              </h2>
              <p className="section-description" style={{ margin: 0 }}>
                {data.challenges.description}
              </p>
            </div>

            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '12px',
              padding: '2.25rem',
              border: '1px solid var(--border-light, #e2e8f0)',
              borderLeft: '4px solid var(--brand-blue-600, #004593)',
              boxShadow: '0 10px 30px rgba(0, 18, 56, 0.04)'
            }}>
              <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', marginBottom: '1.25rem', letterSpacing: '0.04em' }}>
                High-consequence challenges we solve
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                {data.challenges.frictionPoints.map((point, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.5 }}>
                    <CheckCircle2 size={16} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{formatFacts(point)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. WHAT HEXALEARN DELIVERS (CAPABILITY PILLARS) */}
      <section id="industry-capabilities" className="section" style={{ backgroundColor: '#ffffff', padding: '5.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div className="section-header text-center" style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem', display: 'inline-flex' }}>
              <Building2 size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>TAILORED CAPABILITY ARCHITECTURE</span>
            </div>
            <h2 className="section-title" style={{ margin: '0 auto 0.5rem auto', textAlign: 'center' }}>
              {data.whatWeDeliver.heading}
            </h2>
            <p className="section-description" style={{ margin: '0 auto', textAlign: 'center' }}>
              {data.whatWeDeliver.description}
            </p>
          </div>

          {/* Capability Pillars: Balanced 3-column/2-column Grid */}
          <div className="industry-pillars-grid">
            {data.whatWeDeliver.pillars.map((pillar, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  borderRadius: '12px',
                  padding: '2.25rem',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  borderLeft: '4px solid var(--brand-blue-600, #004593)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 18px rgba(0, 18, 56, 0.03)'
                }}
              >
                <div>
                  <h3 style={{ fontSize: '1.3rem', color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.65rem', lineHeight: 1.25, fontWeight: 800 }}>
                    {pillar.title}
                  </h3>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                    {pillar.description}
                  </p>
                </div>

                <div style={{ paddingTop: '1.25rem', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', textTransform: 'uppercase', marginBottom: '0.65rem', letterSpacing: '0.04em' }}>
                    Key deliverables:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                    {pillar.deliverables.map((d, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.85rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 600 }}>
                        <CheckCircle2 size={14} color="var(--brand-blue-600, #004593)" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. CROSS-PRACTICE CAPABILITY MATRIX (HOW THE 5 DISCIPLINES COMBINE) */}
      <section className="section" style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: '5.5rem 0' }}>
        <div className="container-wide">
          <div className="section-header text-center" style={{ maxWidth: '820px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
            <div className="badge-pill dark" style={{ marginBottom: '0.85rem', display: 'inline-flex' }}>
              <Workflow size={14} />
              <span>INTEGRATED SQUAD DELIVERY</span>
            </div>
            <h2 className="section-title" style={{ color: '#ffffff', margin: '0 auto 0.5rem auto', textAlign: 'center' }}>
              How our five disciplines unite for {data.name}?
            </h2>
            <p className="section-description" style={{ color: 'var(--text-inverse-muted, #94a3b8)', margin: '0 auto', textAlign: 'center' }}>
              One accountable master partnership eliminating the friction of managing separate instructional, software, creative, and QA vendors.
            </p>
          </div>

          <div style={{
            maxWidth: '1040px',
            margin: '0 auto',
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '14px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            overflow: 'hidden'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '220px 300px 1fr',
              gap: '1.75rem',
              padding: '1.2rem 1.75rem',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: 'var(--brand-cyan-300, #00d2d4)',
              textTransform: 'uppercase',
              alignItems: 'center'
            }} className="matrix-header-grid">
              <div>PRACTICE AREA</div>
              <div>SPECIFIC INDUSTRY NEED</div>
              <div>SYNCHRONIZED SOLUTION DELIVERED</div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {data.practiceMapping.map((map, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '220px 300px 1fr',
                    gap: '1.75rem',
                    padding: '1.35rem 1.75rem',
                    borderBottom: idx !== data.practiceMapping.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                    alignItems: 'center',
                    transition: 'background-color 0.2s'
                  }}
                  className="matrix-row-grid"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: map.color, flexShrink: 0 }}></div>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', whiteSpace: 'nowrap' }}>
                      {map.practiceName}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.88rem', color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 600 }}>
                    {formatFacts(map.industryNeed)}
                  </div>

                  <div style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55 }}>
                    {formatFacts(map.solutionDelivered)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05. UNIFIED ENTERPRISE GOVERNANCE, OUTCOMES & ECOSYSTEM HUB */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          {/* Centered Section Header */}
          <div className="section-header text-center" style={{ maxWidth: '840px', margin: '0 auto 3rem auto', textAlign: 'center' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem', display: 'inline-flex' }}>
              <TrendingUp size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>GOVERNANCE, OUTCOMES, & STANDARDS</span>
            </div>
            <h2 className="section-title" style={{ margin: '0 auto 0.5rem auto', textAlign: 'center' }}>
              Engineered outcomes, enterprise governance for {data.name}
            </h2>
            <p className="section-description" style={{ margin: '0 auto', textAlign: 'center' }}>
              Quantifiable operational velocity, rigorous regulatory conformance, and transparent delivery governance verified in production.
            </p>
          </div>

          {/* 1. Measurable Impact Metrics Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem',
            marginBottom: '1.25rem'
          }}>
            {data.outcomes.highlights.map((h, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  padding: '1.5rem 1.75rem',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  boxShadow: '0 4px 16px rgba(0, 18, 56, 0.03)',
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '140px',
                  transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '3px',
                  background: 'linear-gradient(90deg, var(--brand-blue-600, #004593), var(--brand-cyan-300, #00d2d4))'
                }} />
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.6rem', flexWrap: 'wrap' }}>
                  <span style={{
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    color: 'var(--brand-blue-600, #004593)',
                    lineHeight: 1.15,
                    letterSpacing: '-0.02em',
                    whiteSpace: 'nowrap'
                  }}>
                    {formatFacts(h.value)}
                  </span>
                  <span style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: 'var(--brand-blue-600, #004593)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    padding: '0.25rem 0.6rem',
                    borderRadius: '4px',
                    whiteSpace: 'nowrap'
                  }}>
                    {h.label}
                  </span>
                </div>
                <div style={{ fontSize: '0.86rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.45, marginTop: 'auto' }}>
                  {h.desc}
                </div>
              </div>
            ))}
          </div>

          {/* 2. Strategic Business Value Gains */}
          {data.outcomes.strategicGains && data.outcomes.strategicGains.length > 0 && (
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.25rem',
              marginBottom: '2rem'
            }}>
              {data.outcomes.strategicGains.map((gain, i) => (
                <div
                  key={i}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '12px',
                    padding: '1.25rem 1.75rem',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    boxShadow: '0 4px 16px rgba(0, 18, 56, 0.02)',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.65rem',
                    fontSize: '0.86rem',
                    color: 'var(--brand-navy-950, #0f172a)',
                    lineHeight: 1.45,
                    fontWeight: 500
                  }}
                >
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(62, 143, 42, 0.1)',
                    flexShrink: 0,
                    marginTop: '1px'
                  }}>
                    <CheckCircle2 size={13} color="var(--brand-primary, #3E8F2A)" />
                  </div>
                  <span>{gain}</span>
                </div>
              ))}
            </div>
          )}

          {/* 3. Balanced 2-Column: Standards & Tech Ecosystem + Governance FAQs */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.75rem',
            marginBottom: '2rem'
          }} className="governance-hub-grid">
            {/* Left: Supported Standards & Technology Platforms */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '2rem',
              border: '1px solid var(--border-light, #e2e8f0)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)'
            }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
                  <div style={{ width: '34px', height: '34px', borderRadius: '8px', backgroundColor: 'rgba(0, 69, 147, 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Cpu size={18} color="var(--brand-blue-600, #004593)" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', color: 'var(--brand-navy-950, #000c22)', margin: 0, fontWeight: 800 }}>
                      Supported standards & platforms
                    </h3>
                  </div>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #64748b)', margin: '0 0 1.5rem 0', lineHeight: 1.5 }}>
                  Rigorous regulatory compliance and enterprise software interoperability.
                </p>

                {/* Platforms */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                    ENTERPRISE PLATFORMS & ARCHITECTURE
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {data.technologiesAndStandards.platforms.map((p, i) => (
                      <span key={i} style={{ fontSize: '0.78rem', fontWeight: 600, padding: '0.35rem 0.75rem', borderRadius: '6px', backgroundColor: 'var(--bg-secondary, #f8fafc)', border: '1px solid var(--border-light, #cbd5e1)', color: 'var(--brand-navy-950, #000c22)' }}>
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Standards */}
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
                    GOVERNANCE & COMPLIANCE STANDARDS
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {data.technologiesAndStandards.standards.map((s, i) => (
                      <span key={i} style={{ fontSize: '0.78rem', fontWeight: 700, padding: '0.35rem 0.75rem', borderRadius: '6px', backgroundColor: 'rgba(0, 69, 147, 0.08)', border: '1px solid rgba(0, 69, 147, 0.2)', color: 'var(--brand-blue-600, #004593)' }}>
                        {formatStandardText(s)}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: FAQs */}
            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '2rem',
              border: '1px solid var(--border-light, #e2e8f0)',
              boxShadow: '0 4px 20px rgba(0, 18, 56, 0.03)',
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.5rem' }}>
                <div style={{ width: '34px', height: '34px', borderRadius: '8px', backgroundColor: 'rgba(62, 143, 42, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <HelpCircle size={18} color="var(--brand-primary, #3E8F2A)" />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--brand-navy-950, #000c22)', margin: 0, fontWeight: 800 }}>
                    Governance & delivery FAQs
                  </h3>
                </div>
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary, #64748b)', margin: '0 0 1.25rem 0', lineHeight: 1.5 }}>
                Direct answers to architecture, security, and onboarding questions.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {data.faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: '8px',
                      padding: '1.15rem 1.25rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      borderLeft: '3px solid var(--brand-blue-600, #004593)'
                    }}
                  >
                    <h4 style={{ fontSize: '0.92rem', color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.35rem', fontWeight: 800, lineHeight: 1.35, textWrap: 'wrap' }}>
                      {faq.question}
                    </h4>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.5, margin: 0 }}>
                      {formatFacts(faq.answer)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 4. Cross-Sector Mobility Quick Switcher */}
          {data.relatedIndustries && data.relatedIndustries.length > 0 && (
            <div style={{
              background: 'linear-gradient(145deg, #ffffff 0%, rgba(248, 250, 252, 0.95) 100%)',
              borderRadius: '16px',
              padding: '1.85rem 2.25rem',
              border: '1px solid var(--border-light, #e2e8f0)',
              borderTop: '3px solid var(--brand-blue-600, #004593)',
              boxShadow: '0 8px 30px rgba(0, 18, 56, 0.04)',
              position: 'relative'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    border: '1px solid rgba(0, 69, 147, 0.15)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 2px 8px rgba(0, 69, 147, 0.1)'
                  }}>
                    <Globe2 size={18} color="var(--brand-blue-600, #004593)" />
                  </div>
                  <div>
                    <span style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', letterSpacing: '-0.01em' }}>
                      Cross-sector mobility: explore related industry verticals
                    </span>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #475569)', marginTop: '0.15rem' }}>
                      Discover how HexaLearn's multi-disciplinary engineering frameworks adapt to related enterprise sectors.
                    </div>
                  </div>
                </div>
                <div style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  color: 'var(--brand-blue-600, #004593)',
                  backgroundColor: 'rgba(0, 69, 147, 0.06)',
                  padding: '0.3rem 0.75rem',
                  borderRadius: '999px',
                  border: '1px solid rgba(0, 69, 147, 0.15)',
                  letterSpacing: '0.04em',
                  textTransform: 'uppercase'
                }}>
                  Related Practices
                </div>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${data.relatedIndustries.length}, 1fr)`,
                gap: '1.25rem'
              }} className="mobility-cards-grid">
                {data.relatedIndustries.map((rel, i) => (
                  <a
                    key={i}
                    href={rel.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(rel.slug);
                    }}
                    className="mobility-card"
                    style={{
                      padding: '1.25rem 1.4rem',
                      borderRadius: '12px',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      borderLeft: '4px solid var(--brand-blue-600, #004593)',
                      textDecoration: 'none',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '1rem',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                      boxShadow: '0 2px 10px rgba(0, 18, 56, 0.03)',
                      position: 'relative'
                    }}
                  >
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div className="mobility-card-title" style={{ fontSize: '0.96rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', transition: 'color 0.2s ease', lineHeight: 1.3 }}>
                        {rel.name}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #475569)', marginTop: '0.25rem', lineHeight: 1.4 }}>
                        {rel.tagline}
                      </div>
                    </div>
                    <div className="mobility-arrow-badge" style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(0, 69, 147, 0.06)',
                      border: '1px solid rgba(0, 69, 147, 0.15)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      color: 'var(--brand-blue-600, #004593)',
                      transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}>
                      <ArrowRight size={17} className="mobility-arrow-icon" style={{ transition: 'transform 0.25s ease' }} />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 11. CONSULTATIVE INDUSTRY CTA WITH HIGH CONTRAST BRAND NAVY */}
      <section style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: '5.5rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="badge-pill dark" style={{ margin: '0 auto 1.25rem' }}>
            <Zap size={14} color="#67C84A" />
            <span>ACCELERATE YOUR INDUSTRY INITIATIVES</span>
          </div>

          <h2 className="section-title" style={{ color: '#ffffff', marginBottom: '1rem' }}>
            Have an industry-specific transformation initiative?
          </h2>

          <p className="section-description" style={{ color: 'var(--text-inverse-muted, #94a3b8)', margin: '0 auto 2.5rem', maxWidth: '720px' }}>
            Let's discuss the learning, technology, and delivery requirements behind your {data.name.replace('Real Estate', 'Real\u00A0Estate')} goals with our practice directors.
          </p>

          <button
            onClick={() => onOpenConsultation(`${data.name} Initiative Scoping`)}
            className="btn btn-primary"
            style={{ padding: '0.95rem 2.25rem', fontSize: '1rem', fontWeight: 800, margin: '0 auto' }}
          >
            <span>Discuss your initiative</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </section>

      <style>{`
        .industry-pillars-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        @media (max-width: 1024px) {
          .industry-pillars-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 900px) {
          .industry-challenge-grid, .industry-case-card, .governance-hub-grid {
            grid-template-columns: 1fr !important;
          }
          .mobility-cards-grid {
            grid-template-columns: 1fr !important;
          }
          .matrix-header-grid {
            display: none !important;
          }
          .matrix-row-grid {
            grid-template-columns: 1fr !important;
            gap: 0.5rem !important;
          }
        }

        .mobility-card:hover {
          border-color: var(--brand-blue-600, #004593) !important;
          border-left-color: var(--brand-primary, #3E8F2A) !important;
          transform: translateY(-3px) !important;
          box-shadow: 0 10px 25px rgba(0, 69, 147, 0.1) !important;
          background: linear-gradient(145deg, #ffffff 0%, rgba(240, 249, 255, 0.75) 100%) !important;
        }

        .mobility-card:hover .mobility-card-title {
          color: var(--brand-blue-600, #004593) !important;
        }

        .mobility-card:hover .mobility-arrow-badge {
          background-color: var(--brand-blue-600, #004593) !important;
          border-color: var(--brand-blue-600, #004593) !important;
          color: #ffffff !important;
          box-shadow: 0 4px 14px rgba(0, 69, 147, 0.3) !important;
        }

        .mobility-card:hover .mobility-arrow-icon {
          transform: translateX(3px);
        }

        @media (max-width: 640px) {
          .industry-pillars-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
