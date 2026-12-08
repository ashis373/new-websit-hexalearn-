import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  ChevronRight, 
  GraduationCap, 
  Code2, 
  Palette, 
  TrendingUp, 
  ShieldCheck, 
  Layers, 
  Workflow, 
  CheckCircle2, 
  Sparkles, 
  Building2, 
  Compass, 
  Check, 
  ExternalLink,
  Cpu
} from 'lucide-react';
import { CapabilityNetworkLines } from '../../components/ui/CapabilityNetworkLines';
import { Telemetry } from '../../services/telemetry';

interface ExpertisePageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

export const ExpertisePage: React.FC<ExpertisePageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [activeDomainIndex, setActiveDomainIndex] = useState(0);
  const [activeComboIndex, setActiveComboIndex] = useState(0);

  useEffect(() => {
    document.title = 'Our Expertise | Integrated Enterprise Learning & Technology Capabilities | HexaLearn';
    Telemetry.trackPageView('/our-expertise');
  }, []);

  // 5 Core Expertise Domains
  const expertiseDomains = [
    {
      number: '01',
      id: 'elearning',
      name: 'eLearning & Learning Experience Design',
      shortTitle: 'eLearning & LXD',
      icon: GraduationCap,
      accentColor: 'var(--brand-cyan-300, #00d2d4)',
      summary: 'Human-centered pedagogical architecture, branching scenario simulations, WCAG 2.1 AA accessibility, and enterprise LMS telemetry.',
      keyCapabilities: [
        'Adult Learning Pedagogy & LXD',
        'Scenario-Based Branching Simulations',
        'WCAG 2.1 AA & Section 508 Accessibility',
        'SCORM 1.2/2004, xAPI & cmi5 Standards'
      ]
    },
    {
      number: '02',
      id: 'software',
      name: 'Software & EdTech Engineering',
      shortTitle: 'Software Engineering',
      icon: Code2,
      accentColor: 'var(--brand-blue-600, #004593)',
      summary: 'Cloud-native web applications, bespoke multi-tenant LMS portals, secure domain AI/RAG architectures, and deep HRIS API pipelines.',
      keyCapabilities: [
        'Custom Cloud Web Applications (React/Node)',
        'Multi-Tenant LMS Platform Engineering',
        'Enterprise AI & Domain RAG Workflows',
        'REST/GraphQL APIs & HRIS/LTI Integration'
      ]
    },
    {
      number: '03',
      id: 'multimedia',
      name: 'Multimedia & 3D Industrial Studio',
      shortTitle: 'Multimedia & 3D',
      icon: Palette,
      accentColor: 'var(--brand-cyan-400, #04d1d6)',
      summary: 'Photorealistic 3D machinery visualization, exploded mechanical animations, interactive WebGL interfaces, and high-impact motion graphics.',
      keyCapabilities: [
        '3D Industrial & Machinery Simulation',
        'CAD Decimation & WebGL Canvas Integration',
        'Enterprise UI/UX Design Systems (Figma)',
        'Kinetic Typography & Motion Graphics'
      ]
    },
    {
      number: '04',
      id: 'growth',
      name: 'Digital Marketing & Growth Strategy',
      shortTitle: 'Digital Growth',
      icon: TrendingUp,
      accentColor: 'var(--brand-gold-400, #ffcd26)',
      summary: 'Technical B2B search architecture, Generative Engine Optimization (GEO), content authority strategy, and full-funnel conversion analysis.',
      keyCapabilities: [
        'Enterprise Technical SEO & Schema Graphs',
        'Generative Engine Optimization (GEO)',
        'B2B Content Authority & Thought Leadership',
        'Account-Based Performance & Conversion UX'
      ]
    },
    {
      number: '05',
      id: 'qa',
      name: 'QA & Quality Engineering',
      shortTitle: 'QA & Governance',
      icon: ShieldCheck,
      accentColor: 'var(--brand-cyan-300, #00d2d4)',
      summary: 'Automated Playwright regression suites, high-concurrency performance profiling, AI model governance, and ISO 9001/27001 release sign-offs.',
      keyCapabilities: [
        'Automated CI/CD End-to-End Test Suites',
        'Screen-Reader Accessibility (VPAT 2.4)',
        'AI Prompt-Injection & Groundedness QA',
        'Distributed High-Load & Performance Profiling'
      ]
    }
  ];

  // Cross-Practice Synchronized Combinations
  const crossPracticeCombinations = [
    {
      title: 'Learning + Technology',
      headline: 'Pedagogical design meets cloud-native engineering',
      description: 'Custom learning journeys are built directly into responsive cloud portals, scalable LMS architectures, and secure HRIS telemetry pipelines with zero third-party friction.'
    },
    {
      title: 'Technology + Quality',
      headline: 'Software engineered alongside automated testing & governance',
      description: 'Applications are built within continuous CI/CD pipelines incorporating automated regression suites, ISO 27001 data isolation, and VPAT 2.4 accessibility audits.'
    },
    {
      title: 'Learning + Multimedia',
      headline: 'Instructional blueprints elevated by 3D simulation',
      description: 'Abstract procedures and high-hazard operations are transformed into interactive 3D WebGL models, exploded mechanical animations, and realistic decision branching.'
    },
    {
      title: 'Technology + AI',
      headline: 'Enterprise systems augmented by governed domain intelligence',
      description: 'Private VPC embeddings, enterprise RAG agents, and automated hallucination testing ensure internal standard operating procedures are searchable with complete data privacy.'
    },
    {
      title: 'Creative + Growth',
      headline: 'User experiences architected for discoverability and retention',
      description: 'Digital touchpoints are designed with accessible Figma design systems, crawlable schema graphs, and high-conversion interaction flows.'
    }
  ];

  // Enterprise Outcomes
  const enterpriseOutcomes = [
    {
      label: 'BUILD',
      title: 'Custom Platforms & Ecosystems',
      description: 'Architecting bespoke, cloud-native learning management systems, custom authoring suites, and enterprise applications tailored to proprietary operational workflows.'
    },
    {
      label: 'TRANSFORM',
      title: 'Modernize Legacy Assets & Systems',
      description: 'Refactoring monolithic software, migrating inaccessible courseware into responsive HTML5, and unifying fragmented digital touchpoints under modern design systems.'
    },
    {
      label: 'ENGAGE',
      title: 'High-Retention Learner Journeys',
      description: 'Designing interactive scenario simulations, 3D industrial visualizations, and microlearning modules that reduce cognitive fatigue and improve job performance.'
    },
    {
      label: 'SCALE',
      title: 'Global High-Concurrency Delivery',
      description: 'Engineering resilient cloud architectures and multi-lingual asset pipelines capable of supporting distributed enterprise teams across global operating markets.'
    },
    {
      label: 'ASSURE',
      title: 'Embedded Quality & Compliance',
      description: 'Guaranteeing ISO 9001/27001 process rigor, automated regression testing, WCAG 2.1 AA accessibility, and full SCORM/xAPI standard conformance.'
    }
  ];

  // Delivery Lifecycle
  const deliveryLifecycle = [
    {
      stage: '01. DISCOVER',
      headline: 'Domain & Capability Scoping',
      contributors: 'Strategy · LXD · UX Architecture',
      description: 'Deconstructing operational requirements, learner personas, and technical constraints into actionable architecture blueprints.'
    },
    {
      stage: '02. DESIGN',
      headline: 'Pedagogy & Interaction Modeling',
      contributors: 'Instructional Design · UI/UX · System Architects',
      description: 'Creating modular storyboards, scenario decision trees, and interactive wireframes validated against user objectives.'
    },
    {
      stage: '03. BUILD',
      headline: 'Co-Development & Creative Production',
      contributors: 'Software Engineers · eLearning Authors · 3D Artists',
      description: 'Parallel execution across code repositories, responsive HTML5 frameworks, and optimized 3D vector graphics.'
    },
    {
      stage: '04. INTEGRATE',
      headline: 'Enterprise Cloud & Standards Sync',
      contributors: 'Cloud Architects · API Leads · LMS Specialists',
      description: 'Connecting secure REST/GraphQL endpoints, single sign-on (SSO), and standard SCORM/xAPI statement pipelines.'
    },
    {
      stage: '05. TEST',
      headline: 'Rigorous Verification & ISO Sign-off',
      contributors: 'QA Automation · Accessibility Leads · Security Auditing',
      description: 'Executing automated Playwright regression, screen-reader validation (VPAT 2.4), and distributed load testing.'
    },
    {
      stage: '06. OPTIMIZE',
      headline: 'Continuous Analytics & Evolution',
      contributors: 'Analytics Leads · Growth Strategists · Support Pods',
      description: 'Monitoring xAPI telemetry, performance telemetry, and search discoverability to drive ongoing iterative gains.'
    }
  ];

  // Industry Navigation Links
  const industryList = [
    { name: 'BFSI & Banking', slug: '/industries/bfsi' },
    { name: 'Healthcare & Life Sciences', slug: '/industries/healthcare-life-sciences' },
    { name: 'Pharmaceuticals', slug: '/industries/pharmaceuticals' },
    { name: 'Automotive & Manufacturing', slug: '/industries/automotive-manufacturing' },
    { name: 'Technology & Software', slug: '/industries/technology-software' },
    { name: 'Education & EdTech', slug: '/industries/education-edtech' },
    { name: 'Retail & Consumer Goods', slug: '/industries/retail-consumer' },
    { name: 'Logistics & Supply Chain', slug: '/industries/logistics-supply-chain' },
    { name: 'Energy & Utilities', slug: '/industries/energy-utilities' },
    { name: 'Professional Services', slug: '/industries/professional-services' }
  ];

  return (
    <div className="expertise-page-root" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>
      {/* ========================================================================= */}
      {/* 01. BRAND AUTHORITY HERO WITH SIGNATURE CAPABILITY NETWORK SVG            */}
      {/* ========================================================================= */}
      <section style={{
        background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
        color: '#ffffff',
        paddingTop: 'calc(var(--header-height, 88px) + 3.75rem)',
        paddingBottom: '5.25rem',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(0, 210, 212, 0.2)'
      }}>
        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Signature Capability Network SVG Line Art - Placed inside Content Container at Full Size */}
          <CapabilityNetworkLines scale={1.0} />

          {/* Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)', marginBottom: '1.5rem' }}>
            <button
              onClick={() => onNavigate('/')}
              style={{ background: 'none', border: 'none', padding: 0, color: 'var(--text-inverse-muted, #94a3b8)', cursor: 'pointer', fontSize: 'inherit' }}
            >
              Home
            </button>
            <ChevronRight size={12} color="rgba(255,255,255,0.4)" />
            <span style={{ color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>
              Our Expertise
            </span>
          </nav>

          <div style={{ maxWidth: '820px' }}>
            {/* Eyebrow Pill */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '1.25rem',
              backgroundColor: 'rgba(0, 210, 212, 0.12)',
              color: 'var(--brand-cyan-300, #00d2d4)',
              border: '1px solid rgba(0, 210, 212, 0.3)'
            }}>
              <Compass size={14} color="var(--brand-cyan-300, #00d2d4)" />
              <span>MULTIDISCIPLINARY CAPABILITY ARCHITECTURE</span>
            </div>

            {/* Headline */}
            <h1 style={{
              fontSize: 'clamp(2.3rem, 4.2vw, 3.4rem)',
              fontWeight: 800,
              lineHeight: 1.16,
              letterSpacing: '-0.025em',
              marginBottom: '1.35rem',
              color: '#ffffff'
            }}>
              Five disciplines. One integrated enterprise capability.
            </h1>

            {/* Sub-headline / Narrative */}
            <p style={{
              fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
              lineHeight: 1.65,
              color: 'var(--text-inverse-muted, #94a3b8)',
              marginBottom: '2.5rem',
              maxWidth: '740px'
            }}>
              HexaLearn synchronizes adult learning architecture, cloud software engineering, 3D multimedia, digital growth, and ISO-certified QA into one cohesive delivery ecosystem engineered for complex enterprise initiatives.
            </p>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  document.getElementById('capability-domains')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-primary"
                style={{ padding: '0.9rem 2rem', fontSize: '0.98rem', fontWeight: 700 }}
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onNavigate('/company/how-we-work')}
                className="btn btn-secondary"
                style={{ padding: '0.9rem 1.85rem', fontSize: '0.98rem', fontWeight: 700, backgroundColor: 'rgba(255, 255, 255, 0.08)', color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.2)' }}
              >
                <span>See How We Work</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 02. SECTION 02 — THE HEXALEARN CAPABILITY MODEL (INTERACTIVE ARCHITECTURE) */}
      {/* ========================================================================= */}
      <section id="capability-domains" className="section" style={{ backgroundColor: '#ffffff', padding: '5.5rem 0', borderBottom: '1px solid var(--border-light, #e2e8f0)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '720px', marginBottom: '3rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              CAPABILITY MODEL
            </div>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>
              Five Specialized Capability Domains
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Explore each domain's foundational depth and core enterprise focus areas.
            </p>
          </div>

          {/* Interactive Master-Detail Console Layout */}
          <div className="capability-console-container" style={{
            backgroundColor: 'var(--bg-secondary, #f8fafc)',
            borderRadius: '16px',
            border: '1px solid var(--border-light, #e2e8f0)',
            overflow: 'hidden',
            boxShadow: '0 12px 35px rgba(0, 18, 56, 0.04)'
          }}>
            {/* Top Domain Selector Tabs */}
            <div 
              role="tablist"
              aria-label="Expertise Capability Domains"
              style={{
                display: 'flex',
                backgroundColor: 'var(--brand-navy-950, #000c22)',
                overflowX: 'auto',
                borderBottom: '1px solid rgba(0, 210, 212, 0.2)'
              }} 
              className="domain-tabs-header"
            >
              {expertiseDomains.map((domain, index) => {
                const IconComp = domain.icon;
                const isSelected = activeDomainIndex === index;
                return (
                  <button
                    key={domain.id}
                    role="tab"
                    id={`domain-tab-${domain.id}`}
                    aria-selected={isSelected}
                    aria-controls={`domain-panel-${domain.id}`}
                    onClick={() => setActiveDomainIndex(index)}
                    style={{
                      flex: '1 0 auto',
                      minWidth: '200px',
                      padding: '1.25rem 1.5rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      backgroundColor: isSelected ? 'rgba(0, 210, 212, 0.12)' : 'transparent',
                      border: 'none',
                      borderBottom: `3px solid ${isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'transparent'}`,
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '8px',
                      backgroundColor: isSelected ? 'var(--brand-blue-600, #004593)' : 'rgba(255, 255, 255, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0
                    }}>
                      <IconComp size={18} color={isSelected ? '#ffffff' : 'var(--brand-cyan-300, #00d2d4)'} />
                    </div>
                    <div>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'rgba(255,255,255,0.5)', letterSpacing: '0.05em' }}>
                        DOMAIN {domain.number}
                      </div>
                      <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>
                        {domain.shortTitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Domain Detailed Console View */}
            {(() => {
              const activeDomain = expertiseDomains[activeDomainIndex];
              const DomainIcon = activeDomain.icon;
              return (
                <div 
                  role="tabpanel"
                  id={`domain-panel-${activeDomain.id}`}
                  aria-labelledby={`domain-tab-${activeDomain.id}`}
                  style={{ padding: '3.5rem' }} 
                  className="domain-detail-pane"
                >
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1.1fr 1fr',
                    gap: '3.5rem',
                    alignItems: 'center'
                  }} className="domain-content-grid">
                    <div>
                      <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.35rem 0.85rem',
                        borderRadius: '4px',
                        backgroundColor: 'rgba(0, 69, 147, 0.08)',
                        color: 'var(--brand-blue-600, #004593)',
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '1rem'
                      }}>
                        <span>PRACTICE DOMAIN {activeDomain.number}</span>
                      </div>

                      <h3 style={{ fontSize: 'clamp(1.7rem, 2.5vw, 2.2rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, marginBottom: '1rem', lineHeight: 1.25 }}>
                        {activeDomain.name}
                      </h3>

                      <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, marginBottom: '2rem' }}>
                        {activeDomain.summary}
                      </p>

                      <button
                        onClick={() => onOpenConsultation(`${activeDomain.name} Capability`)}
                        className="btn btn-primary"
                        style={{ padding: '0.85rem 1.85rem', fontSize: '0.92rem', fontWeight: 700 }}
                      >
                        <span>Scope {activeDomain.shortTitle} Pod</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>

                    {/* Capability Checklist Card with Navy Accent Header */}
                    <div style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '12px',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      boxShadow: '0 8px 24px rgba(0, 18, 56, 0.05)',
                      overflow: 'hidden'
                    }}>
                      <div style={{
                        backgroundColor: 'var(--brand-navy-950, #000c22)',
                        padding: '1.25rem 1.75rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between'
                      }}>
                        <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                          Core Practice Capabilities
                        </span>
                        <DomainIcon size={18} color="var(--brand-cyan-300, #00d2d4)" />
                      </div>

                      <div style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {activeDomain.keyCapabilities.map((cap, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                            <div style={{
                              width: '24px',
                              height: '24px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(0, 69, 147, 0.08)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                              marginTop: '2px'
                            }}>
                              <Check size={14} color="var(--brand-blue-600, #004593)" />
                            </div>
                            <div>
                              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
                                {cap}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. SECTION 03 — HOW THE EXPERTISE CONNECTS (INTERACTIVE MATRIX)           */}
      {/* ========================================================================= */}
      <section className="section" style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: '5.5rem 0', borderBottom: '1px solid rgba(0, 210, 212, 0.2)' }}>
        <div className="container-wide">
          <div style={{ maxWidth: '720px', marginBottom: '3.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
              CROSS-DISCIPLINE CONVERGENCE
            </div>
            <h2 style={{ fontSize: 'clamp(1.85rem, 3vw, 2.5rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.65rem 0', letterSpacing: '-0.02em' }}>
              How our disciplines connect to create enterprise value
            </h2>
            <p style={{ fontSize: '1rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              Click each combination to inspect how multidisciplinary teams collaborate in synchronized pods.
            </p>
          </div>

          {/* Interactive Synergy Matrix Display */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '340px 1fr',
            gap: '2.5rem',
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            padding: '2.5rem'
          }} className="synergy-matrix-container">
            {/* Left Nav Pill Selector */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {crossPracticeCombinations.map((combo, idx) => {
                const isSelected = activeComboIndex === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveComboIndex(idx)}
                    style={{
                      padding: '1.15rem 1.25rem',
                      borderRadius: '10px',
                      backgroundColor: isSelected ? 'var(--brand-blue-600, #004593)' : 'rgba(255, 255, 255, 0.05)',
                      border: `1px solid ${isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'rgba(255, 255, 255, 0.08)'}`,
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '0.72rem', fontWeight: 800, color: isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'rgba(255,255,255,0.6)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>
                        SYNTHESIS 0{idx + 1}
                      </div>
                      <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff' }}>
                        {combo.title}
                      </div>
                    </div>
                    <ChevronRight size={16} color={isSelected ? 'var(--brand-cyan-300, #00d2d4)' : 'rgba(255,255,255,0.4)'} />
                  </button>
                );
              })}
            </div>

            {/* Right Showcase Box */}
            {(() => {
              const activeCombo = crossPracticeCombinations[activeComboIndex];
              return (
                <div style={{
                  backgroundColor: 'rgba(0, 0, 0, 0.35)',
                  borderRadius: '12px',
                  border: '1px solid rgba(0, 210, 212, 0.2)',
                  padding: '3rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center'
                }}>
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.35rem 0.85rem',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(0, 210, 212, 0.15)',
                    color: 'var(--brand-cyan-300, #00d2d4)',
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    marginBottom: '1.5rem',
                    width: 'fit-content'
                  }}>
                    <Sparkles size={14} color="var(--brand-cyan-300, #00d2d4)" />
                    <span>SYNCHRONIZED CO-DELIVERY</span>
                  </div>

                  <h3 style={{ fontSize: 'clamp(1.5rem, 2.2vw, 1.95rem)', color: '#ffffff', fontWeight: 800, marginBottom: '1.25rem', lineHeight: 1.3 }}>
                    {activeCombo.headline}
                  </h3>

                  <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.7, marginBottom: '2rem' }}>
                    {activeCombo.description}
                  </p>

                  <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                    <div style={{ padding: '0.75rem 1.25rem', borderRadius: '6px', backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.85rem', color: '#ffffff' }}>
                      ⚡ Zero Handoff Friction
                    </div>
                    <div style={{ padding: '0.75rem 1.25rem', borderRadius: '6px', backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.85rem', color: '#ffffff' }}>
                      🛡️ Built-in Quality Gates
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. NEW PREMIER SECTION: ENTERPRISE TRANSFORMATION ENGINE & SECTOR ADAPTATION */}
      {/* ========================================================================= */}
      <section className="section" style={{ 
        backgroundColor: 'var(--bg-secondary, #f8fafc)', 
        padding: '6rem 0', 
        borderBottom: '1px solid var(--border-light, #e2e8f0)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container-wide">
          <div style={{ maxWidth: '780px', marginBottom: '3.5rem' }}>
            <div style={{ 
              fontSize: '0.75rem', 
              fontWeight: 800, 
              color: 'var(--brand-accent, #49A429)', 
              textTransform: 'uppercase', 
              letterSpacing: '0.08em', 
              marginBottom: '0.4rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}>
              <Sparkles size={14} color="var(--brand-accent, #49A429)" />
              <span>STRATEGIC IMPACT ENGINE</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.2vw, 2.75rem)', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, margin: '0 0 0.75rem 0', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              From Core Capabilities to Measurable Enterprise Transformation
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              How HexaLearn's unified capability model drives tangible business outcomes across complex global industries with guaranteed 100% intellectual property ownership.
            </p>
          </div>

          {/* Interactive Split Grid: Left Transformation Flow + Right Live Sector Adapter */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 0.85fr',
            gap: '3rem',
            alignItems: 'start'
          }} className="transformation-engine-grid">
            
            {/* Left: 5 Enterprise Transformation Cards with Custom SVG Flow Spine */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', position: 'relative' }}>
              
              {enterpriseOutcomes.map((outcome, idx) => {
                const colors = [
                  { accent: 'var(--brand-accent, #49A429)', bg: 'rgba(73, 164, 41, 0.08)' },
                  { accent: 'var(--brand-blue-600, #004593)', bg: 'rgba(0, 69, 147, 0.08)' },
                  { accent: 'var(--brand-cyan-400, #04d1d6)', bg: 'rgba(4, 209, 214, 0.08)' },
                  { accent: '#ff9800', bg: 'rgba(255, 152, 0, 0.08)' },
                  { accent: '#10b981', bg: 'rgba(16, 185, 129, 0.08)' }
                ];
                const c = colors[idx % colors.length];

                return (
                  <div 
                    key={idx}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '14px',
                      padding: '1.75rem 2rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      boxShadow: '0 4px 20px rgba(0, 18, 56, 0.04)',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '1.5rem',
                      transition: 'all 0.25s ease',
                      position: 'relative',
                      overflow: 'hidden'
                    }}
                    className="outcome-card-hover"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px)';
                      e.currentTarget.style.borderColor = c.accent;
                      e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 18, 56, 0.08)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 18, 56, 0.04)';
                    }}
                  >
                    {/* Left Icon Pill */}
                    <div style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '12px',
                      backgroundColor: c.bg,
                      color: c.accent,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.82rem',
                      fontWeight: 900,
                      flexShrink: 0,
                      border: `1px solid ${c.accent}33`
                    }}>
                      0{idx + 1}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
                        <span style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: c.accent,
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase'
                        }}>
                          {outcome.label}
                        </span>
                        <span style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#cbd5e1' }} />
                        <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-secondary, #64748b)' }}>Strategic Pillar</span>
                      </div>

                      <h4 style={{ fontSize: '1.18rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 0.45rem 0', lineHeight: 1.3 }}>
                        {outcome.title}
                      </h4>

                      <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.6, margin: 0 }}>
                        {outcome.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Bespoke Architectural Vector Card + Sector Adaptability Engine */}
            <div style={{
              backgroundColor: 'var(--brand-navy-950, #000c22)',
              borderRadius: '20px',
              border: '1px solid rgba(0, 210, 212, 0.25)',
              padding: '2.5rem',
              color: '#ffffff',
              boxShadow: '0 20px 45px rgba(0, 12, 34, 0.3)',
              position: 'sticky',
              top: '110px'
            }}>
              {/* Header */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
                <div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    SECTOR INTELLIGENCE
                  </div>
                  <div style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', marginTop: '0.2rem' }}>
                    Industry Adaptation Matrix
                  </div>
                </div>
                <Building2 size={24} color="var(--brand-cyan-300, #00d2d4)" />
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, marginBottom: '1.75rem' }}>
                Every discipline adapts directly to industry regulatory mandates, technical standards, and domain protocols.
              </p>

              {/* Bespoke Concentric Sector Constellation SVG */}
              <div style={{
                position: 'relative',
                width: '100%',
                height: '190px',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.03)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                marginBottom: '1.75rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'hidden'
              }}>
                <svg width="100%" height="100%" viewBox="0 0 400 190" fill="none" xmlns="http://www.w3.org/2000/svg">
                  {/* Concentric Rings */}
                  <circle cx="200" cy="95" r="80" stroke="var(--brand-accent, #49A429)" strokeWidth="1" strokeDasharray="4 4" opacity="0.4" />
                  <circle cx="200" cy="95" r="50" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.2" opacity="0.6" />
                  <circle cx="200" cy="95" r="22" fill="var(--brand-accent, #49A429)" fillOpacity="0.2" stroke="var(--brand-accent, #49A429)" strokeWidth="1.5" />
                  
                  {/* Hexa Core Center */}
                  <circle cx="200" cy="95" r="6" fill="#ffffff" />
                  
                  {/* Radial Rays & Nodes */}
                  <line x1="200" y1="95" x2="70" y2="40" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
                  <circle cx="70" cy="40" r="5" fill="var(--brand-cyan-300, #00d2d4)" />
                  <text x="70" y="28" fill="#ffffff" fontSize="9" fontWeight="700" textAnchor="middle">BFSI / FINTECH</text>

                  <line x1="200" y1="95" x2="330" y2="40" stroke="var(--brand-accent, #49A429)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
                  <circle cx="330" cy="40" r="5" fill="var(--brand-accent, #49A429)" />
                  <text x="330" y="28" fill="#ffffff" fontSize="9" fontWeight="700" textAnchor="middle">HEALTHCARE / PHARMA</text>

                  <line x1="200" y1="95" x2="60" y2="150" stroke="var(--brand-accent, #49A429)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
                  <circle cx="60" cy="150" r="5" fill="var(--brand-accent, #49A429)" />
                  <text x="60" y="168" fill="#ffffff" fontSize="9" fontWeight="700" textAnchor="middle">EDTECH & HIGHER ED</text>

                  <line x1="200" y1="95" x2="340" y2="150" stroke="var(--brand-cyan-300, #00d2d4)" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
                  <circle cx="340" cy="150" r="5" fill="var(--brand-cyan-300, #00d2d4)" />
                  <text x="340" y="168" fill="#ffffff" fontSize="9" fontWeight="700" textAnchor="middle">ENERGY & AUTOMOTIVE</text>
                </svg>
              </div>

              {/* Interactive Industry Links */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.6rem', marginBottom: '1.75rem' }}>
                {industryList.slice(0, 6).map((ind, i) => (
                  <button
                    key={i}
                    onClick={() => onNavigate(ind.slug)}
                    style={{
                      padding: '0.75rem 0.9rem',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(255, 255, 255, 0.05)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      textAlign: 'left',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(73, 164, 41, 0.18)';
                      e.currentTarget.style.borderColor = 'var(--brand-accent, #49A429)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    }}
                  >
                    <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ind.name}</span>
                    <ChevronRight size={13} color="var(--brand-accent, #49A429)" />
                  </button>
                ))}
              </div>

              {/* Action */}
              <button
                onClick={() => onNavigate('/industries')}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '0.85rem 1.5rem',
                  fontSize: '0.9rem',
                  fontWeight: 800,
                  backgroundColor: 'var(--brand-accent, #49A429)',
                  borderColor: 'var(--brand-accent, #49A429)',
                  justifyContent: 'center'
                }}
              >
                <span>View All Industry Solutions</span>
                <ArrowRight size={15} />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. NEW PREMIER SECTION: FULL-LIFECYCLE MASTERY & ENTERPRISE GOVERNANCE     */}
      {/* ========================================================================= */}
      <section className="section" style={{
        background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
        color: '#ffffff',
        padding: '6.5rem 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Ambient background glow */}
        <div style={{
          position: 'absolute',
          bottom: '-15%',
          left: '5%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(73, 164, 41, 0.12) 0%, transparent 70%)',
          filter: 'blur(90px)',
          pointerEvents: 'none'
        }} aria-hidden="true" />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          
          {/* Header */}
          <div style={{ maxWidth: '820px', marginBottom: '4rem' }}>
            <div style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--brand-cyan-300, #00d2d4)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '0.4rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem'
            }}>
              <ShieldCheck size={15} color="var(--brand-cyan-300, #00d2d4)" />
              <span>END-TO-END DELIVERY SPINE & GOVERNANCE</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.85rem)', color: '#ffffff', fontWeight: 800, margin: '0 0 0.85rem 0', letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Unified 6-Stage Delivery Rigor with Built-In ISO Assurance
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              From initial pedagogical discovery through cloud telemetry optimization, multidisciplinary teams operate under strict ISO 9001 quality management, ISO 27001 data isolation, and WCAG 2.1 AA accessibility governance.
            </p>
          </div>

          {/* 6-Stage Interactive Stepper Flow with Horizontal Connected SVG Rail */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(6, 1fr)',
            gap: '1.25rem',
            marginBottom: '4.5rem'
          }} className="lifecycle-stepper-grid">
            {deliveryLifecycle.map((stage, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '14px',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '1.75rem 1.35rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                  transition: 'all 0.25s ease'
                }}
                className="lifecycle-card-hover"
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.borderColor = 'var(--brand-cyan-300, #00d2d4)';
                  e.currentTarget.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  {/* Step Number with glowing border */}
                  <div style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 210, 212, 0.12)',
                    border: '1px solid var(--brand-cyan-300, #00d2d4)',
                    color: 'var(--brand-cyan-300, #00d2d4)',
                    fontSize: '0.82rem',
                    fontWeight: 900,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '1.25rem'
                  }}>
                    0{idx + 1}
                  </div>

                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.35rem' }}>
                    {stage.stage.split('.')[1] || stage.stage}
                  </div>

                  <h3 style={{ fontSize: '1.05rem', color: '#ffffff', fontWeight: 800, marginBottom: '0.65rem', lineHeight: 1.3 }}>
                    {stage.headline}
                  </h3>

                  <p style={{ fontSize: '0.82rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.55, margin: 0 }}>
                    {stage.description}
                  </p>
                </div>

                <div style={{
                  marginTop: '1.5rem',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  fontSize: '0.72rem',
                  color: '#ffffff',
                  fontWeight: 700
                }}>
                  {stage.contributors}
                </div>
              </div>
            ))}
          </div>

          {/* Institutional Governance & IP Assurance Bar */}
          <div style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            borderRadius: '16px',
            border: '1px solid rgba(73, 164, 41, 0.3)',
            padding: '2.5rem 3rem',
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
            alignItems: 'center',
            marginBottom: '4.5rem'
          }} className="governance-proof-bar">
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(73, 164, 41, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ShieldCheck size={26} color="var(--brand-accent, #49A429)" />
              </div>
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>ISO 9001:2015</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>Process & Quality Gates</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(0, 69, 147, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ShieldCheck size={26} color="var(--brand-cyan-300, #00d2d4)" />
              </div>
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>ISO 27001:2022</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>Data Security & Isolation</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(73, 164, 41, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CheckCircle2 size={26} color="var(--brand-accent, #49A429)" />
              </div>
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>WCAG 2.1 AA</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>Accessibility & VPAT 2.4</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(0, 210, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Layers size={26} color="var(--brand-cyan-300, #00d2d4)" />
              </div>
              <div>
                <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff' }}>100% Client IP</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>Full Code & Asset Handover</div>
              </div>
            </div>

          </div>

          {/* Executive Conversion Action Banner */}
          <div style={{
            backgroundColor: 'rgba(73, 164, 41, 0.1)',
            borderRadius: '16px',
            border: '1px solid rgba(73, 164, 41, 0.35)',
            padding: '3rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '2rem'
          }} className="expertise-conversion-banner">
            <div style={{ maxWidth: '640px' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent, #49A429)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
                ASSEMBLE YOUR MULTIDISCIPLINARY POD
              </div>
              <h3 style={{ fontSize: '1.65rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.5rem 0' }}>
                Ready to scope your enterprise learning or software initiative?
              </h3>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-inverse-muted, #94a3b8)', margin: 0 }}>
                Direct access to practice directors, instructional architects, and senior engineering leadership.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => onOpenConsultation('Our Expertise Final Action')}
                className="btn btn-primary"
                style={{
                  padding: '0.95rem 2.25rem',
                  fontSize: '0.98rem',
                  fontWeight: 800,
                  backgroundColor: 'var(--brand-accent, #49A429)',
                  borderColor: 'var(--brand-accent, #49A429)'
                }}
              >
                <span>Talk to HexaLearn</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onNavigate('/why-hexalearn')}
                className="btn btn-secondary"
                style={{
                  padding: '0.95rem 1.85rem',
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  borderColor: 'rgba(255, 255, 255, 0.25)'
                }}
              >
                <span>Why HexaLearn</span>
              </button>
            </div>
          </div>

        </div>
      </section>

      <style>{`
        /* Interactive Console Tabs & Content */
        .domain-tabs-header::-webkit-scrollbar {
          height: 4px;
        }
        .domain-tabs-header::-webkit-scrollbar-thumb {
          background-color: rgba(0, 210, 212, 0.4);
          border-radius: 2px;
        }

        @media (max-width: 1100px) {
          .transformation-engine-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .governance-proof-bar {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
          }
        }

        @media (max-width: 1024px) {
          .lifecycle-stepper-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .domain-content-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .domain-detail-pane {
            padding: 2rem !important;
          }
          .synergy-matrix-container {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 768px) {
          .governance-proof-bar {
            grid-template-columns: 1fr !important;
            padding: 1.5rem !important;
          }
          .expertise-conversion-banner {
            padding: 1.75rem !important;
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }

        @media (max-width: 640px) {
          .lifecycle-stepper-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
