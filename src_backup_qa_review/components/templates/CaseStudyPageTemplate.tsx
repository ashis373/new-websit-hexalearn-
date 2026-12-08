import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  ChevronRight, 
  Building2, 
  MapPin, 
  Layers, 
  Cpu, 
  Clock,
  Sparkles,
  TrendingUp
} from 'lucide-react';
import { CaseStudyDetailData } from '../../data/caseStudies';

interface CaseStudyPageTemplateProps {
  data: CaseStudyDetailData;
  onOpenConsultation: (topic: string) => void;
}

/**
 * CaseStudyPageTemplate — Standard Enterprise Case Study Detail Template
 * Provides the executive-grade case study experience:
 * 1. Breadcrumb + Eyebrow + Hero
 * 2. Executive Summary Quick-Scan Card
 * 3. Business Challenge & Operational Friction
 * 4. 4-Stage Synchronized Approach
 * 5. Multi-Disciplinary Solution Breakdown
 * 6. Verified Outcomes & Quantified Metrics
 * 7. Technology & Standards Stack
 * 8. Participating Internal Practice Model
 * 9. Related Services & Industry Links
 * 10. Contextual Consultation CTA
 */
export const CaseStudyPageTemplate: React.FC<CaseStudyPageTemplateProps> = ({
  data,
  onOpenConsultation
}) => {
  return (
    <div className="case-study-page-wrapper">
      {/* 01. BREADCRUMBS & HERO SECTION */}
      <section style={{
        paddingTop: 'calc(var(--header-height) + 4.5rem)',
        paddingBottom: '5rem',
        backgroundColor: '#001238',
        backgroundImage: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(73, 164, 41, 0.15), transparent 60%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle Circuit Grid Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.85,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.825rem', color: 'rgba(255, 255, 255, 0.6)' }}>
            <a href="/" style={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none' }}>Home</a>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <a href="/case-studies" style={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none' }}>Case Studies</a>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: '#00d2d4', fontWeight: 600 }}>{data.sector}</span>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: '#ffffff', fontWeight: 700 }}>{data.title}</span>
          </nav>

          <div style={{ maxWidth: '920px' }}>
            <div className="badge-pill dark" style={{ marginBottom: '1.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.45rem', padding: '0.35rem 0.9rem', borderRadius: 'var(--radius-full)', backgroundColor: 'rgba(73, 164, 41, 0.12)', border: '1px solid rgba(73, 164, 41, 0.35)', color: 'var(--brand-accent-vibrant, #67C84A)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              <Building2 size={14} color="var(--brand-accent-vibrant, #67C84A)" />
              <span>{data.eyebrow}</span>
            </div>

            <h1 style={{ fontSize: 'clamp(2.25rem, 4vw, 3.4rem)', color: '#ffffff', marginBottom: '1.35rem', lineHeight: 1.18, letterSpacing: '-0.025em', fontWeight: 800 }}>
              {data.title}
            </h1>

            <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', color: 'rgba(255, 255, 255, 0.82)', lineHeight: 1.6, marginBottom: '2rem' }}>
              {data.heroSummary}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', fontSize: '0.875rem', color: 'rgba(255, 255, 255, 0.75)', marginBottom: '2.25rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Building2 size={15} color="#00d2d4" />
                <strong style={{ color: '#ffffff' }}>Client:</strong> {data.clientType}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <MapPin size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <strong style={{ color: '#ffffff' }}>Region:</strong> {data.location}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Layers size={15} color="#38bdf8" />
                <strong style={{ color: '#ffffff' }}>Sector:</strong> {data.sector}
              </span>
            </div>

            <div>
              <button
                onClick={() => onOpenConsultation(`Case Study Inquiry: ${data.title}`)}
                className="btn btn-primary"
                style={{ padding: '0.9rem 2rem', fontSize: '1rem' }}
              >
                <span>Discuss a Similar Initiative</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 02. EXECUTIVE SUMMARY QUICK-SCAN CARD */}
      <section className="section section-subtle" style={{ position: 'relative' }}>
        <div className="container-wide">
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem',
            border: '1.5px solid var(--border-light)',
            boxShadow: '0 15px 35px rgba(0, 18, 56, 0.05)'
          }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.5rem' }}>
              EXECUTIVE ENGAGEMENT SUMMARY
            </div>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '2rem'
            }}>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  The Client
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--brand-navy-950)', lineHeight: 1.5, fontWeight: 600 }}>
                  {data.executiveSummary.clientContext}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  Core Challenge
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--brand-navy-950)', lineHeight: 1.5 }}>
                  {data.executiveSummary.coreProblem}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  Delivered Solution
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--brand-navy-950)', lineHeight: 1.5 }}>
                  {data.executiveSummary.deliveredSolution}
                </div>
              </div>

              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                  Business Impact
                </div>
                <div style={{ fontSize: '0.9rem', color: 'var(--brand-navy-950)', lineHeight: 1.5, fontWeight: 700 }}>
                  {data.executiveSummary.businessImpact}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. BUSINESS CHALLENGE */}
      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }} className="case-study-challenge-grid">
            <div>
              <div className="badge-pill" style={{ marginBottom: '1rem' }}>
                <Clock size={14} color="var(--brand-blue-600)" />
                <span>The Business Context</span>
              </div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>
                {data.challenge.heading}
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                {data.challenge.description}
              </p>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
              border: '1.5px solid var(--border-light)'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-navy-950)', textTransform: 'uppercase', marginBottom: '1rem' }}>
                Key Operational Friction Points Overcome
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {data.challenge.frictionPoints.map((point, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--brand-navy-950)' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--brand-cyan-300)', marginTop: '8px', flexShrink: 0 }}></div>
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. APPROACH & EXECUTION RIGOR */}
      <section className="section section-dark" style={{ backgroundColor: 'var(--brand-navy-950)', color: '#ffffff' }}>
        <div className="container-wide">
          <div className="section-header">
            <div className="badge-pill dark">
              <Layers size={14} color="var(--brand-cyan-300)" />
              <span style={{ color: '#ffffff' }}>Execution Framework</span>
            </div>
            <h2 className="section-title" style={{ color: '#ffffff' }}>
              {data.approach.heading}
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${data.approach.steps.length}, minmax(0, 1fr))`,
            gap: '1.5rem'
          }} className="case-study-steps-grid">
            {data.approach.steps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.75rem'
                }}
              >
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                  STEP {step.number}
                </div>
                <h3 style={{ fontSize: '1.1rem', color: '#ffffff', marginBottom: '0.5rem' }}>
                  {step.title}
                </h3>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-inverse-muted)', lineHeight: 1.5, margin: 0 }}>
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 05. SOLUTION BREAKDOWN */}
      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div className="section-header">
            <div className="badge-pill">
              <Sparkles size={14} color="var(--brand-blue-600)" />
              <span>Multi-Disciplinary Delivery</span>
            </div>
            <h2 className="section-title">
              What HexaLearn Engineered & Delivered
            </h2>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${data.solutionBreakdown.length}, minmax(0, 1fr))`,
            gap: '1.75rem'
          }} className="case-study-solution-grid">
            {data.solutionBreakdown.map((sol, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2rem',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                    {sol.category}
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                    {sol.description}
                  </p>
                </div>

                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '0.725rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Deliverables:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {sol.deliverables.map((d, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.825rem', color: 'var(--brand-navy-950)', fontWeight: 600 }}>
                        <CheckCircle2 size={14} color="var(--brand-blue-600)" />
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

      {/* 06. VERIFIED OUTCOMES & IMPACT */}
      <section className="section section-subtle">
        <div className="container-wide">
          <div className="section-header">
            <div className="badge-pill">
              <TrendingUp size={14} color="var(--brand-blue-600)" />
              <span>Verified Results</span>
            </div>
            <h2 className="section-title">
              Measurable Business Outcomes
            </h2>
          </div>

          {/* Metric Highlights Cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.5rem',
            marginBottom: '2.5rem'
          }}>
            {data.outcomes.metricHighlights.map((m, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-xl)',
                  padding: '2rem',
                  border: '1.5px solid var(--border-light)',
                  textAlign: 'center',
                  boxShadow: '0 10px 25px rgba(0, 45, 120, 0.04)'
                }}
              >
                <div style={{ fontSize: 'clamp(2.2rem, 3.5vw, 3rem)', fontWeight: 800, color: 'var(--brand-blue-600)', lineHeight: 1, marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>
                  {m.value}
                </div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--brand-navy-950)', marginBottom: '0.25rem' }}>
                  {m.label}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  {m.desc}
                </div>
              </div>
            ))}
          </div>

          {/* Qualitative Gains */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            padding: '2rem 2.5rem',
            border: '1px solid var(--border-light)'
          }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-navy-950)', textTransform: 'uppercase', marginBottom: '1rem' }}>
              Strategic Enterprise Gains
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
              {data.outcomes.qualitativeGains.map((gain, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                  <CheckCircle2 size={16} color="var(--brand-green-500)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{gain}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07. TECHNOLOGY STACK & STANDARDS */}
      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div style={{
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem',
            border: '1.5px solid var(--border-light)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '2rem'
          }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                <Cpu size={22} color="var(--brand-blue-600)" />
                <h3 style={{ fontSize: '1.25rem', color: 'var(--brand-navy-950)', margin: 0 }}>
                  Technology Stack & Delivery Standards
                </h3>
              </div>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', margin: 0 }}>
                Only technologies, platforms, and governance standards actually deployed in this engagement.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {data.techAndStandards.technologies.map((t, i) => (
                <span key={i} style={{ fontSize: '0.775rem', fontWeight: 700, padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: '#ffffff', border: '1px solid var(--border-light)', color: 'var(--brand-navy-950)' }}>
                  {t}
                </span>
              ))}
              {data.techAndStandards.standards.map((s, i) => (
                <span key={i} style={{ fontSize: '0.775rem', fontWeight: 700, padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-md)', backgroundColor: 'rgba(0, 69, 147, 0.08)', border: '1px solid rgba(0, 69, 147, 0.2)', color: 'var(--brand-blue-600)' }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 08. RELATED SERVICES & INDUSTRY CROSS-LINKS */}
      <section className="section section-subtle">
        <div className="container-wide">
          <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              CAPABILITY CROSS-LINKS
            </span>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--brand-navy-950)', margin: 0 }}>
              Related Capabilities & Industry Experience
            </h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '1.25rem'
          }}>
            {data.relatedServices.map((rel, i) => (
              <a
                key={i}
                href={rel.slug}
                style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--border-light)',
                  textDecoration: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue-600)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.transform = 'none';
                }}
              >
                <div>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                    {rel.category}
                  </span>
                  <div style={{ fontSize: '0.925rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>
                    {rel.name}
                  </div>
                </div>
                <ChevronRight size={16} color="var(--brand-blue-600)" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 09. CONSULTATIVE CASE STUDY CTA */}
      <section className="section section-dark" style={{ backgroundColor: 'var(--brand-navy-950)', color: '#ffffff', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="badge-pill dark" style={{ margin: '0 auto 1.5rem' }}>
            <Sparkles size={14} color="var(--brand-cyan-300)" />
            <span style={{ color: '#ffffff' }}>Working on a Similar Challenge?</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: '#ffffff', marginBottom: '1.25rem', lineHeight: 1.2 }}>
            Let's discuss your {data.sector} requirements
          </h2>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-inverse-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
            Explore how our integrated delivery squads can tailor an identical standard of execution for your organization.
          </p>

          <button
            onClick={() => onOpenConsultation(`Initiative Consultation: ${data.title}`)}
            className="btn btn-primary"
            style={{ padding: '0.95rem 2.25rem', fontSize: '1.05rem', margin: '0 auto' }}
          >
            <span>Discuss Your Initiative</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .case-study-challenge-grid, .case-study-steps-grid, .case-study-solution-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
