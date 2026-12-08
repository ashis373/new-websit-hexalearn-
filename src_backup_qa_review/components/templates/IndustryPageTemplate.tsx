import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Layers, 
  Workflow, 
  ChevronRight, 
  ShieldCheck, 
  Sparkles, 
  Building2, 
  Clock, 
  HelpCircle,
  TrendingUp,
  Cpu
} from 'lucide-react';
import { IndustryDetailData } from '../../data/industries';
import { IndustryHero, IndustryMotifType } from '../ui/IndustryHero';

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
  // Map industry id/slug to custom SVG motif
  const getIndustryMotif = (id: string): IndustryMotifType => {
    switch (id) {
      case 'healthcare-life-sciences':
      case 'pharmaceuticals':
        return 'healthcare';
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
      default:
        return 'general';
    }
  };

  return (
    <div className="industry-page-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>
      {/* 01. BRAND AUTHORITY INDUSTRY HERO */}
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
          label: `Discuss Your ${data.name} Initiative`,
          onClick: () => onOpenConsultation(`${data.name} Industry Consultation`),
          icon: <ArrowRight size={16} />
        }}
        secondaryAction={{
          label: 'Explore Capabilities',
          onClick: () => {
            document.getElementById('industry-capabilities')?.scrollIntoView({ behavior: 'smooth' });
          }
        }}
        onNavigate={onNavigate}
        sideContent={
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            borderRadius: '14px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            padding: '1.85rem',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem'
          }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              INDUSTRY AT A GLANCE
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff' }}>{data.practiceMapping.length} Disciplines</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>Synchronized Squad</div>
              </div>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff' }}>100%</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>IP Client Ownership</div>
              </div>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff' }}>ISO 9001</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>Quality Management</div>
              </div>
              <div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#ffffff' }}>ISO 27001</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.15rem' }}>Information Security</div>
              </div>
            </div>
          </div>
        }
      />

      {/* 02. INDUSTRY OPERATIONAL CHALLENGES */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }} className="industry-challenge-grid">
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                THE INDUSTRY REALITY
              </div>
              <h2 style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.4rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 1rem 0', letterSpacing: '-0.02em', lineHeight: 1.25 }}>
                {data.challenges.heading}
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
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
                High-Consequence Challenges We Solve
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
                {data.challenges.frictionPoints.map((point, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.5 }}>
                    <CheckCircle2 size={16} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{point}</span>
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
          <div style={{ maxWidth: '680px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              TAILORED CAPABILITY ARCHITECTURE
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>
              {data.whatWeDeliver.heading}
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              {data.whatWeDeliver.description}
            </p>
          </div>

          {/* Capability Pillars: Balanced 3-column / 2-column Grid */}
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
                    Key Deliverables:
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
          <div style={{ maxWidth: '720px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              INTEGRATED SQUAD DELIVERY
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>
              How our five disciplines unite for {data.name}
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              One accountable master partnership eliminating the friction of managing separate instructional, software, creative, and QA vendors.
            </p>
          </div>

          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '14px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            overflow: 'hidden'
          }}>
            <div style={{
              display: 'grid',
              gridTemplateColumns: '240px 1fr 1.3fr',
              padding: '1.25rem 2rem',
              backgroundColor: 'rgba(255, 255, 255, 0.06)',
              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
              fontSize: '0.75rem',
              fontWeight: 800,
              letterSpacing: '0.08em',
              color: 'var(--brand-cyan-300, #00d2d4)',
              textTransform: 'uppercase'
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
                    gridTemplateColumns: '240px 1fr 1.3fr',
                    padding: '1.5rem 2rem',
                    borderBottom: idx !== data.practiceMapping.length - 1 ? '1px solid rgba(255, 255, 255, 0.06)' : 'none',
                    alignItems: 'center',
                    gap: '1rem',
                    transition: 'background-color 0.2s'
                  }}
                  className="matrix-row-grid"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: map.color }}></div>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff' }}>
                      {map.practiceName}
                    </span>
                  </div>

                  <div style={{ fontSize: '0.88rem', color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 600 }}>
                    {map.industryNeed}
                  </div>

                  <div style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55 }}>
                    {map.solutionDelivered}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05. RELEVANT SERVICES DIRECTORY */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: '5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-light, #e2e8f0)', paddingBottom: '1rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              CORE SERVICE ARCHITECTURES
            </span>
            <h3 style={{ fontSize: '1.45rem', color: 'var(--brand-navy-950, #000c22)', margin: '0.35rem 0 0 0', fontWeight: 800 }}>
              Recommended Services for {data.name}
            </h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem'
          }}>
            {data.serviceLinks.map((service, i) => (
              <a
                key={i}
                href={service.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(service.slug);
                }}
                style={{
                  padding: '1.35rem',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  borderLeft: '4px solid var(--brand-blue-600, #004593)',
                  textDecoration: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 10px rgba(0, 18, 56, 0.02)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 18, 56, 0.06)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 18, 56, 0.02)';
                }}
              >
                <div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase' }}>
                    {service.category}
                  </span>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginTop: '0.15rem' }}>
                    {service.name}
                  </div>
                </div>
                <ChevronRight size={16} color="var(--brand-blue-600, #004593)" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 06. VERIFIED INDUSTRY CASE STUDIES & PROOF */}
      {data.caseStudyLinks.length > 0 && (
        <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
          <div className="container-wide">
            <div style={{ maxWidth: '680px', marginBottom: '3.5rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
                VERIFIED DELIVERY PROOF
              </div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>
                {data.name} Transformation Spotlight
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {data.caseStudyLinks.map((cs, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '14px',
                    padding: '2.5rem',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    borderLeft: '5px solid var(--brand-blue-600, #004593)',
                    display: 'grid',
                    gridTemplateColumns: '1.2fr 0.8fr',
                    gap: '2.5rem',
                    alignItems: 'center',
                    boxShadow: '0 10px 25px rgba(0, 18, 56, 0.04)'
                  }}
                  className="industry-case-card"
                >
                  <div>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase' }}>
                      VERIFIED OUTCOME · {cs.metric}
                    </span>
                    <h3 style={{ fontSize: '1.4rem', color: 'var(--brand-navy-950, #000c22)', marginTop: '0.5rem', marginBottom: '0.75rem', lineHeight: 1.25, fontWeight: 800 }}>
                      {cs.title}
                    </h3>
                    <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                      {cs.summary}
                    </p>
                    <button
                      onClick={() => onNavigate(`/case-studies/${cs.slug}`)}
                      className="btn btn-primary"
                      style={{ padding: '0.75rem 1.65rem', fontSize: '0.88rem', fontWeight: 700 }}
                    >
                      <span>Read Case Study</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>

                  <div style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: '10px',
                    padding: '1.85rem',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    textAlign: 'center'
                  }}>
                    <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', lineHeight: 1, marginBottom: '0.5rem' }}>
                      {cs.metric}
                    </div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', fontWeight: 600 }}>
                      Verified Client Outcome
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 07. MEASURABLE STRATEGIC OUTCOMES */}
      <section className="section" style={{ backgroundColor: '#ffffff', padding: '5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '680px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              MEASURABLE IMPACT
            </div>
            <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>
              Outcomes Engineered for {data.name}
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2.5rem'
          }}>
            {data.outcomes.highlights.map((h, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  borderRadius: '12px',
                  padding: '2.25rem',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  borderLeft: '4px solid var(--brand-blue-600, #004593)',
                  textAlign: 'center',
                  boxShadow: '0 4px 18px rgba(0, 18, 56, 0.03)'
                }}
              >
                <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', lineHeight: 1, marginBottom: '0.5rem' }}>
                  {h.value}
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.35rem' }}>
                  {h.label}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.45 }}>
                  {h.desc}
                </div>
              </div>
            ))}
          </div>

          <div style={{
            backgroundColor: 'var(--bg-secondary, #f8fafc)',
            borderRadius: '12px',
            padding: '2.25rem 2.5rem',
            border: '1px solid var(--border-light, #e2e8f0)'
          }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', textTransform: 'uppercase', marginBottom: '1.25rem', letterSpacing: '0.04em' }}>
              Strategic Business Value
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {data.outcomes.strategicGains.map((gain, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5 }}>
                  <CheckCircle2 size={16} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{gain}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 08. TECHNOLOGY & STANDARDS ECOSYSTEM */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '4.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: '14px',
            padding: '2.5rem',
            border: '1px solid var(--border-light, #e2e8f0)',
            borderLeft: '4px solid var(--brand-blue-600, #004593)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem',
            boxShadow: '0 4px 18px rgba(0, 18, 56, 0.03)'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <Cpu size={22} color="var(--brand-blue-600, #004593)" />
                <h3 style={{ fontSize: '1.25rem', color: 'var(--brand-navy-950, #000c22)', margin: 0, fontWeight: 800 }}>
                  Supported Standards & Industry Ecosystem
                </h3>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', margin: 0 }}>
                Rigorous regulatory conformance and integration with industry-standard enterprise software.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {data.technologiesAndStandards.platforms.map((p, i) => (
                <span key={i} style={{ fontSize: '0.78rem', fontWeight: 700, padding: '0.35rem 0.75rem', borderRadius: '6px', backgroundColor: 'var(--bg-secondary, #f8fafc)', border: '1px solid var(--border-light, #cbd5e1)', color: 'var(--brand-navy-950, #000c22)' }}>
                  {p}
                </span>
              ))}
              {data.technologiesAndStandards.standards.map((s, i) => (
                <span key={i} style={{ fontSize: '0.78rem', fontWeight: 700, padding: '0.35rem 0.75rem', borderRadius: '6px', backgroundColor: 'rgba(0, 69, 147, 0.08)', border: '1px solid rgba(0, 69, 147, 0.2)', color: 'var(--brand-blue-600, #004593)' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 09. INDUSTRY FAQs */}
      {data.faqs.length > 0 && (
        <section className="section" style={{ backgroundColor: '#ffffff', padding: '5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
          <div className="container" style={{ maxWidth: '860px' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
                FREQUENTLY ASKED QUESTIONS
              </div>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.5rem 0', letterSpacing: '-0.02em' }}>
                {data.name} Delivery & Governance FAQs
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {data.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: '10px',
                    padding: '1.85rem',
                    border: '1px solid var(--border-light, #e2e8f0)',
                    borderLeft: '4px solid var(--brand-blue-600, #004593)'
                  }}
                >
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.5rem', fontWeight: 800 }}>
                    {faq.question}
                  </h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. RELATED INDUSTRIES CROSS-LINKS */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', padding: '5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-light, #e2e8f0)', paddingBottom: '1rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              CROSS-SECTOR MOBILITY
            </span>
            <h3 style={{ fontSize: '1.45rem', color: 'var(--brand-navy-950, #000c22)', margin: '0.35rem 0 0 0', fontWeight: 800 }}>
              Explore Related Industry Verticals
            </h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem'
          }}>
            {data.relatedIndustries.map((rel, i) => (
              <a
                key={i}
                href={rel.slug}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(rel.slug);
                }}
                style={{
                  padding: '1.35rem',
                  borderRadius: '10px',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--border-light, #e2e8f0)',
                  borderLeft: '4px solid var(--brand-blue-600, #004593)',
                  textDecoration: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.2s ease',
                  boxShadow: '0 2px 10px rgba(0, 18, 56, 0.02)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(0, 18, 56, 0.06)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = '0 2px 10px rgba(0, 18, 56, 0.02)';
                }}
              >
                <div>
                  <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>
                    {rel.name}
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted, #64748b)', marginTop: '0.2rem' }}>
                    {rel.tagline}
                  </div>
                </div>
                <ChevronRight size={16} color="var(--brand-blue-600, #004593)" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONSULTATIVE INDUSTRY CTA WITH HIGH CONTRAST BRAND NAVY */}
      <section style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: '5.5rem 0', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.6rem' }}>
            ACCELERATE YOUR INDUSTRY INITIATIVE
          </div>

          <h2 style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.6rem)', color: '#ffffff', marginBottom: '1rem', lineHeight: 1.2, fontWeight: 800 }}>
            Have an industry-specific transformation initiative?
          </h2>

          <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, marginBottom: '2.5rem' }}>
            Let's discuss the learning, technology, and delivery requirements behind your {data.name} goals with our practice directors.
          </p>

          <button
            onClick={() => onOpenConsultation(`${data.name} Initiative Scoping`)}
            className="btn btn-primary"
            style={{ padding: '0.95rem 2.25rem', fontSize: '1rem', fontWeight: 800, margin: '0 auto' }}
          >
            <span>Discuss Your Initiative</span>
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
          .industry-challenge-grid, .industry-case-card {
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

        @media (max-width: 640px) {
          .industry-pillars-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
