import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  ChevronRight, 
  Workflow, 
  Layers, 
  HelpCircle,
  Clock,
  Globe2
} from 'lucide-react';

export interface ServicePageData {
  title: string;
  category: string;
  tagline: string;
  heroDescription: string;
  businessProblem: {
    heading: string;
    description: string;
    painPoints: string[];
  };
  whatWeProvide: {
    heading: string;
    description: string;
    offerings: {
      title: string;
      desc: string;
      deliverables: string[];
    }[];
  };
  processSteps: {
    step: string;
    title: string;
    description: string;
  }[];
  standardsAndTech: {
    standards: string[];
    platforms: string[];
  };
  useCases: {
    sector: string;
    scenario: string;
    impact: string;
  }[];
  relatedServices: {
    name: string;
    slug: string;
    category: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

interface ServicePageTemplateProps {
  data: ServicePageData;
  onOpenConsultation: (topic: string) => void;
}

/**
 * ServicePageTemplate — Standard Enterprise Service Template Architecture
 * Follows the 10-step enterprise service page structure specified in Phase 3A:
 * 1. Breadcrumb & Hero
 * 2. Business Problem / Context
 * 3. What We Provide / Capabilities
 * 4. Process / Approach
 * 5. Technology & ISO Standards
 * 6. Industry Use Cases
 * 7. Related Services & Internal Links
 * 8. FAQ Accordion
 * 9. Proof & Evidence
 * 10. Consultative CTA
 */
export const ServicePageTemplate: React.FC<ServicePageTemplateProps> = ({
  data,
  onOpenConsultation
}) => {
  return (
    <div className="service-page-wrapper">
      {/* 01. BREADCRUMBS & HERO SECTION */}
      <section style={{
        paddingTop: 'calc(var(--header-height) + 4rem)',
        paddingBottom: '4.5rem',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid var(--border-light)',
        position: 'relative'
      }}>
        <div className="container-wide">
          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" style={{ marginBottom: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.825rem', color: 'var(--text-muted)' }}>
            <a href="/" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Home</a>
            <ChevronRight size={13} />
            <a href="/services" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Services</a>
            <ChevronRight size={13} />
            <span style={{ color: 'var(--brand-blue-600)', fontWeight: 600 }}>{data.category}</span>
            <ChevronRight size={13} />
            <span style={{ color: 'var(--brand-navy-950)', fontWeight: 700 }}>{data.title}</span>
          </nav>

          <div style={{ maxWidth: '880px' }}>
            <div className="badge-pill" style={{ marginBottom: '1rem' }}>
              <Layers size={14} color="var(--brand-blue-600)" />
              <span>{data.category} Enterprise Practice</span>
            </div>

            <h1 style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: 'var(--brand-navy-950)', marginBottom: '1.25rem', lineHeight: 1.18, letterSpacing: '-0.02em' }}>
              {data.title}
            </h1>

            <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.25rem)', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
              {data.heroDescription}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <button
                onClick={() => onOpenConsultation(`${data.title} Engagement`)}
                className="btn btn-primary"
                style={{ padding: '0.85rem 1.85rem', fontSize: '1rem' }}
              >
                <span>Consult with Practice Lead</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => {
                  document.getElementById('service-capabilities')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-secondary"
                style={{ padding: '0.85rem 1.75rem', fontSize: '1rem' }}
              >
                <span>Explore Capabilities</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 02. BUSINESS PROBLEM & ENTERPRISE CONTEXT */}
      <section className="section section-subtle" style={{ position: 'relative' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '3.5rem', alignItems: 'center' }} className="service-problem-grid">
            <div>
              <div className="badge-pill" style={{ marginBottom: '1rem' }}>
                <Clock size={14} color="var(--brand-blue-600)" />
                <span>The Enterprise Challenge</span>
              </div>
              <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '1rem' }}>
                {data.businessProblem.heading}
              </h2>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                {data.businessProblem.description}
              </p>
            </div>

            <div style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-xl)',
              padding: '2rem',
              border: '1.5px solid var(--border-light)',
              boxShadow: '0 10px 25px rgba(0, 45, 120, 0.05)'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', marginBottom: '1rem', letterSpacing: '0.05em' }}>
                Typical Operational Pain Points We Eliminate
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {data.businessProblem.painPoints.map((point, i) => (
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

      {/* 03. WHAT WE PROVIDE / CAPABILITIES */}
      <section id="service-capabilities" className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div className="section-header">
            <div className="badge-pill">
              <Sparkles size={14} color="var(--brand-blue-600)" />
              <span>Full-Lifecycle Delivery</span>
            </div>
            <h2 className="section-title">
              {data.whatWeProvide.heading}
            </h2>
            <p className="section-description">
              {data.whatWeProvide.description}
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem'
          }}>
            {data.whatWeProvide.offerings.map((offering, idx) => (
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
                  <h3 style={{ fontSize: '1.25rem', color: 'var(--brand-navy-950)', marginBottom: '0.65rem' }}>
                    {offering.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                    {offering.desc}
                  </p>
                </div>

                <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '0.725rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Key Deliverables:
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {offering.deliverables.map((d, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--brand-navy-950)', fontWeight: 600 }}>
                        <CheckCircle2 size={13} color="var(--brand-blue-600)" />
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

      {/* 04. PROCESS / APPROACH STEPS */}
      <section className="section section-dark" style={{ backgroundColor: 'var(--brand-navy-950)', color: '#ffffff' }}>
        <div className="container-wide">
          <div className="section-header">
            <div className="badge-pill dark">
              <Workflow size={14} color="var(--brand-cyan-300)" />
              <span style={{ color: '#ffffff' }}>Execution Rigor</span>
            </div>
            <h2 className="section-title" style={{ color: '#ffffff' }}>
              How our synchronized squads deliver
            </h2>
            <p className="section-description" style={{ color: 'var(--text-inverse-muted)' }}>
              From rapid discovery to sprint execution, ISO regression gates, and final enterprise deployment.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${data.processSteps.length}, minmax(0, 1fr))`,
            gap: '1.5rem'
          }} className="service-process-grid">
            {data.processSteps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.75rem',
                  position: 'relative'
                }}
              >
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300)', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                  STEP 0{idx + 1}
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

      {/* 05. TECHNICAL STANDARDS & ISO GOVERNANCE */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container-wide">
          <div style={{
            backgroundColor: '#ffffff',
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
                <ShieldCheck size={24} color="var(--brand-blue-600)" />
                <h3 style={{ fontSize: '1.35rem', color: 'var(--brand-navy-950)', margin: 0 }}>
                  Engineered to Enterprise Standards & ISO Governance
                </h3>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', margin: 0, maxWidth: '680px' }}>
                Full compliance with ISO 9001:2015 quality processes, ISO 27001:2022 security policies, WCAG 2.1 AA accessibility, and industry-specific regulations.
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {data.standardsAndTech.standards.map((std, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: '0.775rem',
                    fontWeight: 700,
                    padding: '0.35rem 0.75rem',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    color: 'var(--brand-navy-950)'
                  }}
                >
                  {std}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06. RELATED SERVICES & INTERNAL LINKING FRAMEWORK */}
      <section className="section" style={{ backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.75rem' }}>
            <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              INTEGRATED CAPABILITY CROSS-LINKS
            </span>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--brand-navy-950)', margin: 0 }}>
              Frequently Combined Services
            </h3>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.25rem'
          }}>
            {data.relatedServices.map((rel, i) => (
              <a
                key={i}
                href={rel.slug}
                style={{
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-lg)',
                  backgroundColor: 'var(--bg-secondary)',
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
                  <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>
                    {rel.name}
                  </div>
                </div>
                <ChevronRight size={16} color="var(--brand-blue-600)" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 07. SERVICE FAQs */}
      {data.faqs.length > 0 && (
        <section className="section section-subtle">
          <div className="container" style={{ maxWidth: '860px' }}>
            <div className="section-header">
              <div className="badge-pill">
                <HelpCircle size={14} color="var(--brand-blue-600)" />
                <span>Frequently Asked Questions</span>
              </div>
              <h2 className="section-title">
                {data.title} Scoping & Delivery FAQs
              </h2>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {data.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: 'var(--radius-lg)',
                    padding: '1.5rem',
                    border: '1px solid var(--border-light)'
                  }}
                >
                  <h4 style={{ fontSize: '1.05rem', color: 'var(--brand-navy-950)', marginBottom: '0.5rem' }}>
                    {faq.question}
                  </h4>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 08. FINAL CONSULTATIVE SERVICE CTA */}
      <section className="section section-dark" style={{ backgroundColor: 'var(--brand-navy-950)', color: '#ffffff', textAlign: 'center' }}>
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="badge-pill dark" style={{ margin: '0 auto 1.5rem' }}>
            <Sparkles size={14} color="var(--brand-cyan-300)" />
            <span style={{ color: '#ffffff' }}>Accelerate Your Initiative</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: '#ffffff', marginBottom: '1.25rem', lineHeight: 1.2 }}>
            Ready to scope your {data.title} initiative?
          </h2>

          <p style={{ fontSize: '1.1rem', color: 'var(--text-inverse-muted)', lineHeight: 1.6, marginBottom: '2rem' }}>
            Schedule an executive scoping call with our practice leads. Guaranteed 24-hour response and no-obligation technical assessment.
          </p>

          <button
            onClick={() => onOpenConsultation(`${data.title} Strategic Consultation`)}
            className="btn btn-primary"
            style={{ padding: '0.95rem 2.25rem', fontSize: '1.05rem', margin: '0 auto' }}
          >
            <span>Talk to an Expert</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <style>{`
        @media (max-width: 900px) {
          .service-problem-grid, .service-process-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
