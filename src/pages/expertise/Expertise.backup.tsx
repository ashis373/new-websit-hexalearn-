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
  Cpu,
  Clock,
  Users,
  Award,
  Lock,
  Globe2,
  Server
} from 'lucide-react';
import { ExpertiseHeroEcosystem } from '../../components/ui/ExpertiseHeroEcosystem';
import { CapabilityFlowGraphic } from '../../components/ui/CapabilityFlowGraphic';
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
  const [activeLifecycleIdx, setActiveLifecycleIdx] = useState(0);

  useEffect(() => {
    document.title = 'Our Expertise | Integrated Enterprise Learning & Technology Capabilities | HexaLearn';
    Telemetry.trackPageView('/our-expertise');
  }, []);

  // 5 Core Expertise Practice Domains
  const expertiseDomains = [
    {
      number: '01',
      id: 'elearning',
      name: 'eLearning & learning experience design',
      shortTitle: 'eLearning & LXD',
      icon: GraduationCap,
      accentColor: 'var(--brand-primary, #3E8F2A)',
      tagline: 'Research-backed instructional pedagogy, microlearning and high-retention enterprise courseware.',
      summary: 'HexaLearn transforms complex workforce competencies into engaging, interactive digital learning programs engineered for SCORM 1.2/2004, xAPI (Tin Can), cmi5, and universal LMS deployment.',
      keyCapabilities: [
        'Adult learning pedagogy & cognitive LXD (Bloom’s taxonomy)',
        'Scenario-based branching simulations & decision trees',
        'WCAG 2.1 AA & Section 508 accessibility compliance',
        'Legacy flash & PDF modernization to responsive HTML5',
        'Multilingual translation & localization (40+ languages)',
        'Gamified learning paths & microlearning modules'
      ],
      slug: '/services/elearning'
    },
    {
      number: '02',
      id: 'software',
      name: 'Software & EdTech engineering',
      shortTitle: 'Software Engineering',
      icon: Code2,
      accentColor: 'var(--brand-primary, #3E8F2A)',
      tagline: 'Cloud-native web apps, bespoke LMS platforms, and secure enterprise integration pipelines.',
      summary: 'We architect and build robust digital platforms, custom SaaS architectures, multi-tenant learning management systems, and high-throughput REST/GraphQL APIs connecting directly to HR systems and enterprise SSO.',
      keyCapabilities: [
        'Custom cloud Web applications (React, TypeScript, Node.js)',
        'Multi-tenant LMS platform engineering (Moodle & bespoke)',
        'Enterprise AI assistants & retrieval-augmented generation (RAG)',
        'Secure HR systems, CRM & single sign-on (SAML 2.0/oauth2) Integration',
        'AWS cloud infrastructure & Terraform automated CI/CD',
        'Legacy monolith refactoring & microservices architecture'
      ],
      slug: '/services/software-engineering'
    },
    {
      number: '03',
      id: 'multimedia',
      name: 'Multimedia & 3D visual studio',
      shortTitle: 'Multimedia & 3D',
      icon: Palette,
      accentColor: 'var(--brand-primary, #3E8F2A)',
      tagline: 'High-precision 3D industrial animations, interactive simulations, and enterprise UI/UX design.',
      summary: 'High-impact visual communication combining Figma design systems, 2D/3D machinery animations, CAD decimation, motion graphics, and corporate video to explain complex products and workflows with absolute clarity.',
      keyCapabilities: [
        '3D industrial machinery & exploded assembly animations',
        'Interactive WebGL & HTML5 simulation engines',
        'Enterprise design systems & user experience (UI/UX)',
        'Kinetic typography, motion graphics & explainer videos',
        'Multilingual Studio voiceover & sound engineering',
        'Rapid visual interactive prototyping'
      ],
      slug: '/services/multimedia-creative'
    },
    {
      number: '04',
      id: 'growth',
      name: 'Digital marketing & growth strategy',
      shortTitle: 'Digital Growth',
      icon: TrendingUp,
      accentColor: 'var(--brand-primary, #3E8F2A)',
      tagline: 'Technical B2B search architecture, Generative Engine Optimization, and high-intent conversion UX.',
      summary: 'Strategic digital growth combining deep technical SEO architectures, AI-search authority mapping (GEO), B2B content marketing, and conversion UX that drive market visibility and qualified enterprise pipeline.',
      keyCapabilities: [
        'Enterprise technical SEO & schema graph architectures',
        'Generative engine optimization (GEO) For AI search engines',
        'B2B content strategy & high-authority thought leadership',
        'Conversion rate optimization (CRO) & User funnel auditing',
        'Performance analytics & multi-touch attribution dashboards',
        'Digital campaign strategy & lead acceleration'
      ],
      slug: '/services/digital-marketing'
    },
    {
      number: '05',
      id: 'qa',
      name: 'Quality assurance & accessibility engineering',
      shortTitle: 'QA & Governance',
      icon: ShieldCheck,
      accentColor: 'var(--brand-primary, #3E8F2A)',
      tagline: 'Automated test suites, WCAG 2.1 AA audits, and ISO 9001/27001 compliance sign-offs.',
      summary: 'End-to-end software and courseware verification ensuring functional reliability, multi-device and cross-browser stability, screen reader accessibility (VPAT 2.4), and ISO-audited information security.',
      keyCapabilities: [
        'Automated CI/CD end-to-end regression testing (Playwright/cypress)',
        'Full screen-reader accessibility (NVDA, JAWS, voiceover, VPAT 2.4)',
        'Cross-browser, OS & multi-device compatibility verification',
        'High-concurrency load, stress & performance profiling',
        'ISO 9001:2015 quality & ISO/IEC 27001:2022 security gates',
        'User acceptance testing (UAT) Co-piloting & LMS staging'
      ],
      slug: '/services/qa-engineering'
    }
  ];

  // Cross-Practice Synchronized Combinations
  const crossPracticeCombinations = [
    {
      id: 'combo-1',
      title: 'Enterprise Learning Modernization',
      practices: ['eLearning & LXD', 'Software Engineering', 'Multimedia & 3D', 'QA & Governance'],
      headline: 'Transforming Legacy Training Catalogs into Modern Scalable Ecosystems',
      description: 'We orchestrate instructional design, software development, HTML5 interactivity, and certified QA to convert complex course catalogs into modern, mobile-first microlearning without LMS migration downtime.',
      outcomes: ['60% faster onboarding velocity', '100% WCAG 2.1 AA accessibility', 'Zero legacy downtime']
    },
    {
      id: 'combo-2',
      title: 'Custom EdTech & Multi-Tenant LMS',
      practices: ['Software Engineering', 'eLearning & LXD', 'QA & Governance'],
      headline: 'Bespoke Learning Platforms with Deep Enterprise HR systems/SSO Integration',
      description: 'Engineering high-concurrency learning management systems with role-gated access, automated certification tracking, and seamless SAML 2.0/OAuth2 single sign-on synchronized across enterprise databases.',
      outcomes: ['150,000+ concurrent user scalability', 'Zero SaaS per-seat toll fees', '100% Client IP ownership']
    },
    {
      id: 'combo-3',
      title: 'Governed Enterprise AI & Knowledge RAG',
      practices: ['Software Engineering', 'eLearning & LXD', 'QA & Governance'],
      headline: 'Domain AI Assistants with Human-in-the-Loop Quality Review Gates',
      description: 'Deploying secure Retrieval-Augmented Generation (RAG) knowledge assistants and automated curriculum drafting pipelines governed by strict ISO review gates to prevent hallucinations and data leakage.',
      outcomes: ['3x content creation velocity', 'Zero proprietary data leaks', 'Human-in-the-Loop verified accuracy']
    },
    {
      id: 'combo-4',
      title: 'Technical Visualization & 3D Simulation',
      practices: ['Multimedia & 3D', 'Software Engineering', 'eLearning & LXD'],
      headline: 'High-Fidelity 3D Machinery & Interactive WebGL Simulation',
      description: 'Converting intricate CAD schematics into interactive 3D simulations, exploded mechanical animations, and responsive browser widgets that simplify complex industrial machinery and operations.',
      outcomes: ['Photorealistic interactive fidelity', 'WebGL zero-plugin browser playback', 'High stakeholder engagement']
    }
  ];

  // Governed 6-Stage Delivery Lifecycle
  const deliveryLifecycle = [
    {
      stage: '01. DISCOVER',
      headline: 'Requirements & Pedagogical Scoping',
      contributors: 'Solutions Architects · Lead LXDs · Domain SMEs',
      description: 'Deep-dive audits, competency mapping, technical dependency trees, and non-negotiable compliance matrices.'
    },
    {
      stage: '02. ARCHITECT',
      headline: 'System Topology & Interaction Wireframes',
      contributors: 'Principal Engineers · UI/UX Leads · Instructional Designers',
      description: 'Drafting modular pedagogical storyboards, OpenAPI contracts, relational schemas, and accessibility checkpoints.'
    },
    {
      stage: '03. BUILD',
      headline: 'Synchronized Multidisciplinary Execution',
      contributors: 'Full-Stack Developers · Content Authors · 3D Artists',
      description: 'Agile 2-week sprint cadences with type-safe codebases, interactive HTML5 simulations, and optimized media assets.'
    },
    {
      stage: '04. INTEGRATE',
      headline: 'Enterprise Cloud & Standards Telemetry',
      contributors: 'Cloud Engineers · LMS Specialists · API Integrators',
      description: 'Wiring secure REST/GraphQL endpoints, SAML 2.0 SSO, and SCORM 1.2/2004, xAPI, and cmi5 statement pipelines.'
    },
    {
      stage: '05. VALIDATE',
      headline: 'Automated Regression & ISO/WCAG Gates',
      contributors: 'QA Automation · Accessibility Auditors · Security Leads',
      description: 'Executing automated Playwright test harnesses, screen-reader validation (VPAT 2.4), and ISO 9001/27001 sign-offs.'
    },
    {
      stage: '06. TRANSFER',
      headline: '100% IP Handover & Continuous SLAs',
      contributors: 'Practice Directors · Delivery Managers · Support Pods',
      description: 'Complete source code and asset repository handover with comprehensive runbooks and optional continuous SLAs.'
    }
  ];

  // Industry List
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
      {/* 01. HERO SECTION (DARK NAVY #001238 WITH RADIAL GLOW & BALANCED 2-COL)     */}
      {/* ========================================================================= */}
      <section
        id="expertise-hero"
        style={{
          paddingTop: 'calc(var(--header-height, 88px) + 3.5rem)',
          paddingBottom: '5rem',
          backgroundColor: '#001238',
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(73, 164, 41, 0.15), transparent 60%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Circuit Blueprint Grid Overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.85,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.825rem',
              color: 'rgba(255, 255, 255, 0.6)'
            }}
          >
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
              }}
              style={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none', transition: 'color 0.15s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)')}
            >
              Home
            </a>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: 'var(--brand-accent-vibrant, #67C84A)', fontWeight: 700 }}>Our expertise</span>
          </nav>

          {/* Balanced 2-Column Hero Grid: Left Narrative + Right Radial Ecosystem Graphic */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '3.5rem',
              alignItems: 'center'
            }}
            className="expertise-hero-grid"
          >
            {/* Left Hero Narrative */}
            <div>
              {/* Eyebrow Pill */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(73, 164, 41, 0.15)',
                  border: '1px solid rgba(73, 164, 41, 0.35)',
                  marginBottom: '1.25rem'
                }}
              >
                <Compass size={14} color="var(--brand-accent-vibrant, #67C84A)" />
                <span
                  style={{
                    fontSize: '0.725rem',
                    fontWeight: 800,
                    color: 'var(--brand-accent-vibrant, #67C84A)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase'
                  }}
                >
                  UNIFIED DELIVERY ECOSYSTEM · FIVE INTEGRATED CAPABILITIES
                </span>
              </div>

              {/* Main Headline */}
              <h1
                style={{
                  fontSize: 'clamp(2.15rem, 3.8vw, 3.35rem)',
                  fontWeight: 900,
                  lineHeight: 1.14,
                  letterSpacing: '-0.025em',
                  color: '#ffffff',
                  marginBottom: '1.25rem'
                }}
              >
                Enterprise digital experiences & platforms engineered as{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #ffffff 0%, var(--brand-accent-vibrant, #67C84A) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >One accountable delivery partner.</span>
              </h1>

              {/* Subtitle/Description */}
              <p
                style={{
                  fontSize: 'clamp(1rem, 1.8vw, 1.15rem)',
                  color: 'rgba(255, 255, 255, 0.82)',
                  lineHeight: 1.65,
                  marginBottom: '2.25rem',
                  maxWidth: '640px'
                }}
              >HexaLearn coordinates instructional learning design, cloud software engineering, high-precision multimedia, digital growth, and ISO quality engineering into one synchronized delivery squad—Eliminating multi-vendor fragmentation across enterprise digital initiatives.</p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  onClick={() => onOpenConsultation('Comprehensive Capabilities Consultation')}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 2rem',
                    fontSize: '0.95rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <span>Scope your initiative</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => {
                    document.getElementById('capability-domains')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn btn-outline"
                  style={{
                    padding: '0.85rem 1.75rem',
                    fontSize: '0.95rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)'
                  }}
                >
                  <span>Explore practice domains</span>
                </button>
              </div>
            </div>

            {/* Right Hero Graphic: Bespoke Orbital Vector Ecosystem */}
            <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
              <ExpertiseHeroEcosystem
                onSelectNode={(nodeId) => {
                  const domainMapping: Record<string, number> = {
                    lms: 0,
                    software: 1,
                    multimedia: 2,
                    growth: 3,
                    quality: 4,
                    ai: 1
                  };
                  if (domainMapping[nodeId] !== undefined) {
                    setActiveDomainIndex(domainMapping[nodeId]);
                    document.getElementById('capability-domains')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 02. SECTION 02 — VERIFIED ENTERPRISE DELIVERY SCALE METRICS STRIP          */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--brand-navy-950, #000c22)',
          color: '#ffffff',
          padding: '2.5rem 0',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(5, 1fr)',
              gap: '2rem',
              alignItems: 'center'
            }}
            className="expertise-metrics-grid"
          >
            {/* Metric 1 */}
            <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1.5rem' }} className="exp-metric-cell">
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: 'clamp(2rem, 2.8vw, 2.75rem)', fontWeight: 900, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                  15+
                </span>
                <span style={{ color: 'var(--brand-accent-vibrant, #67C84A)', fontWeight: 700, fontSize: '1.05rem' }}>Years</span>
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>Proven track record</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>Continuous delivery since 2011</div>
            </div>

            {/* Metric 2 */}
            <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1.5rem' }} className="exp-metric-cell">
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: 'clamp(2rem, 2.8vw, 2.75rem)', fontWeight: 900, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                  120+
                </span>
                <span style={{ color: 'var(--brand-accent-vibrant, #67C84A)', fontWeight: 700, fontSize: '1.05rem' }}>Clients</span>
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>Across global sectors</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>Fortune 500 & institutions</div>
            </div>

            {/* Metric 3 */}
            <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1.5rem' }} className="exp-metric-cell">
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: 'clamp(2rem, 2.8vw, 2.75rem)', fontWeight: 900, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                  7,290+
                </span>
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>Projects delivered</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>100% on-time & in-scope</div>
            </div>

            {/* Metric 4 */}
            <div style={{ borderRight: '1px solid rgba(255, 255, 255, 0.12)', paddingRight: '1.5rem' }} className="exp-metric-cell">
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.25rem' }}>
                <span style={{ fontSize: 'clamp(2rem, 2.8vw, 2.75rem)', fontWeight: 900, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                  14,306+
                </span>
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>Elearning modules</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>Custom interactive courses</div>
            </div>

            {/* Metric 5 */}
            <div style={{ paddingLeft: '0.5rem' }} className="exp-metric-cell">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                <ShieldCheck size={26} color="var(--brand-accent-vibrant, #67C84A)" />
                <span style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--brand-accent-vibrant, #67C84A)', fontFamily: 'var(--font-heading)' }}>
                  ISO certified
                </span>
              </div>
              <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>ISO 9001 & ISO/IEC 27001</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)', marginTop: '0.2rem' }}>Quality & data governance</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. SECTION 03 — FIVE CORE PRACTICE DOMAINS (INTERACTIVE CONSOLE)          */}
      {/* ========================================================================= */}
      <section
        id="capability-domains"
        className="section"
        style={{
          backgroundColor: '#ffffff',
          padding: '5.5rem 0',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div className="section-header" style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
              <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>CORE PRACTICE DOMAINS</span>
            </div>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 1rem 0' }}>
              Five specialized practices. One synchronized capability.
            </h2>
            <p className="section-description" style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
              Select any capability below to inspect its engineered focus areas, canonical solutions, and specialized delivery methods.
            </p>
          </div>

          {/* Enterprise Connected Capability Architecture Graphic */}
          <div style={{ marginBottom: '2.5rem' }}>
            <CapabilityFlowGraphic
              activeDepartmentIndex={activeDomainIndex}
              onSelectDepartment={(idx) => setActiveDomainIndex(idx)}
              accentColor={expertiseDomains[activeDomainIndex]?.accentColor || 'var(--brand-primary, #3E8F2A)'}
            />
          </div>

          {/* Interactive Console Wrapper */}
          <div
            className="capability-console-container"
            style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: 'var(--radius-xl, 24px)',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            {/* Top Domain Selector Tabs */}
            <div
              role="tablist"
              aria-label="HexaLearn expertise practices"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                backgroundColor: 'var(--brand-navy-950, #000c22)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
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
                      padding: '1.15rem 1rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      backgroundColor: isSelected ? '#001a40' : 'transparent',
                      border: 'none',
                      borderBottom: `3px solid ${isSelected ? 'var(--brand-primary, #3E8F2A)' : 'transparent'}`,
                      cursor: 'pointer',
                      textAlign: 'left',
                      transition: 'all 0.25s ease',
                      boxSizing: 'border-box'
                    }}
                    className="domain-tab-btn"
                  >
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        backgroundColor: isSelected ? 'var(--brand-primary, #3E8F2A)' : 'rgba(255, 255, 255, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <IconComp size={18} color={isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.7)'} />
                    </div>
                    <div style={{ minWidth: 0, overflow: 'hidden' }}>
                      <div
                        style={{
                          fontSize: '0.675rem',
                          fontWeight: 800,
                          color: isSelected ? 'var(--brand-accent-vibrant, #67C84A)' : 'rgba(255, 255, 255, 0.5)',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase'
                        }}
                      >
                        PRACTICE {domain.number}
                      </div>
                      <div
                        style={{
                          fontSize: '0.88rem',
                          fontWeight: 700,
                          color: '#ffffff',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {domain.shortTitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Domain Detail Pane */}
            {(() => {
              const activeDomain = expertiseDomains[activeDomainIndex];
              const DomainIcon = activeDomain.icon;
              return (
                <div
                  role="tabpanel"
                  id={`domain-panel-${activeDomain.id}`}
                  aria-labelledby={`domain-tab-${activeDomain.id}`}
                  style={{ padding: 'clamp(1.75rem, 3.5vw, 3.5rem)' }}
                  className="domain-detail-pane"
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1.15fr 0.85fr',
                      gap: '3rem',
                      alignItems: 'center'
                    }}
                    className="domain-content-grid"
                  >
                    {/* Left Column: Domain Narrative & Action */}
                    <div>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem',
                          padding: '0.35rem 0.85rem',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: 'rgba(62, 143, 42, 0.1)',
                          color: 'var(--brand-primary, #3E8F2A)',
                          fontSize: '0.75rem',
                          fontWeight: 800,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          marginBottom: '1rem'
                        }}
                      >
                        <span>PRACTICE DOMAIN {activeDomain.number}</span>
                      </div>

                      <h3
                        style={{
                          fontSize: 'clamp(1.65rem, 2.5vw, 2.25rem)',
                          color: 'var(--brand-navy-950, #000c22)',
                          fontWeight: 800,
                          marginBottom: '0.75rem',
                          lineHeight: 1.25
                        }}
                      >
                        {activeDomain.name}
                      </h3>

                      <div
                        style={{
                          fontSize: '0.98rem',
                          fontWeight: 600,
                          color: 'var(--brand-blue-600, #004593)',
                          marginBottom: '1.25rem',
                          lineHeight: 1.4
                        }}
                      >
                        {activeDomain.tagline}
                      </div>

                      <p
                        style={{
                          fontSize: '1rem',
                          color: 'var(--text-secondary, #334155)',
                          lineHeight: 1.65,
                          marginBottom: '2rem'
                        }}
                      >
                        {activeDomain.summary}
                      </p>

                      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <button
                          onClick={() => onOpenConsultation(`${activeDomain.name} Initiative`)}
                          className="btn btn-primary"
                          style={{ padding: '0.85rem 1.85rem', fontSize: '0.92rem', fontWeight: 800 }}
                        >
                          <span>Consult {activeDomain.shortTitle}</span>
                          <ArrowRight size={15} />
                        </button>

                        <button
                          onClick={() => onNavigate(activeDomain.slug)}
                          className="btn btn-secondary"
                          style={{ padding: '0.85rem 1.65rem', fontSize: '0.92rem', fontWeight: 700 }}
                        >
                          <span>Explore practice page</span>
                        </button>
                      </div>
                    </div>

                    {/* Right Column: Key Capabilities Checklist Box */}
                    <div
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: 'var(--radius-xl, 20px)',
                        border: '1.5px solid var(--border-light, #e2e8f0)',
                        boxShadow: 'var(--shadow-sm)',
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          backgroundColor: 'var(--brand-navy-950, #000c22)',
                          padding: '1.15rem 1.5rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: 800,
                            color: '#ffffff',
                            letterSpacing: '0.06em',
                            textTransform: 'uppercase'
                          }}
                        >
                          Engineered capabilities
                        </span>
                        <DomainIcon size={18} color="var(--brand-accent-vibrant, #67C84A)" />
                      </div>

                      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                        {activeDomain.keyCapabilities.map((cap, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem' }}>
                            <div
                              style={{
                                width: '22px',
                                height: '22px',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(62, 143, 42, 0.12)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                marginTop: '2px'
                              }}
                            >
                              <Check size={13} color="var(--brand-primary, #3E8F2A)" />
                            </div>
                            <div
                              style={{
                                fontSize: '0.88rem',
                                fontWeight: 600,
                                color: 'var(--brand-navy-950, #000c22)',
                                lineHeight: 1.45
                              }}
                            >
                              {cap}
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
      {/* 04. SECTION 04 — CROSS-DISCIPLINARY CONVERGENCE & COMBINED SOLUTIONS       */}
      {/* ========================================================================= */}
      <section
        className="section"
        style={{
          backgroundColor: 'var(--brand-navy-950, #000c22)',
          color: '#ffffff',
          padding: '5.5rem 0',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <div className="container-wide">
          <div className="section-header" style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div className="badge-pill" style={{ backgroundColor: 'rgba(255, 255, 255, 0.08)', color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.2)' }}>
              <Workflow size={14} color="var(--brand-accent-vibrant, #67C84A)" />
              <span>Cross-practice CONVERGENCE</span>
            </div>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.75rem)', fontWeight: 800, color: '#ffffff', margin: '0 0 1rem 0' }}>
              How our disciplines combine into complete enterprise solutions
            </h2>
            <p className="section-description" style={{ fontSize: '1.05rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: 0 }}>
              Rather than managing disconnected vendor contracts, HexaLearn synchronizes instructional design, software development, creative media, and QA under one delivery lead.
            </p>
          </div>

          {/* Interactive Convergence Showcase */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '340px 1fr',
              gap: '2.5rem',
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: 'var(--radius-xl, 24px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)'
            }}
            className="synergy-matrix-container"
          >
            {/* Left Column: Solution Selector Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {crossPracticeCombinations.map((combo, idx) => {
                const isSelected = activeComboIndex === idx;
                return (
                  <button
                    key={combo.id}
                    onClick={() => setActiveComboIndex(idx)}
                    style={{
                      padding: '1.15rem 1.25rem',
                      borderRadius: '12px',
                      backgroundColor: isSelected ? 'var(--brand-primary, #3E8F2A)' : 'rgba(255, 255, 255, 0.04)',
                      border: `1.5px solid ${isSelected ? 'var(--brand-accent-vibrant, #67C84A)' : 'rgba(255, 255, 255, 0.08)'}`,
                      textAlign: 'left',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          color: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          marginBottom: '0.2rem'
                        }}
                      >
                        SOLUTION 0{idx + 1}
                      </div>
                      <div style={{ fontSize: '0.925rem', fontWeight: 700, color: '#ffffff' }}>
                        {combo.title}
                      </div>
                    </div>
                    <ChevronRight size={16} color={isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.4)'} />
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Solution Display */}
            {(() => {
              const activeCombo = crossPracticeCombinations[activeComboIndex];
              return (
                <div
                  style={{
                    backgroundColor: 'rgba(0, 18, 46, 0.65)',
                    borderRadius: '16px',
                    border: '1px solid rgba(255, 255, 255, 0.12)',
                    padding: 'clamp(1.75rem, 3vw, 2.75rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    {/* Practice Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
                      {activeCombo.practices.map((p, i) => (
                        <span
                          key={i}
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 700,
                            padding: '3px 10px',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: 'rgba(73, 164, 41, 0.18)',
                            color: 'var(--brand-accent-vibrant, #67C84A)',
                            border: '1px solid rgba(73, 164, 41, 0.35)'
                          }}
                        >
                          {p}
                        </span>
                      ))}
                    </div>

                    <h3
                      style={{
                        fontSize: 'clamp(1.4rem, 2.2vw, 1.85rem)',
                        color: '#ffffff',
                        fontWeight: 800,
                        marginBottom: '1rem',
                        lineHeight: 1.3
                      }}
                    >
                      {activeCombo.headline}
                    </h3>

                    <p
                      style={{
                        fontSize: '1rem',
                        color: 'var(--text-inverse-muted, #94a3b8)',
                        lineHeight: 1.65,
                        marginBottom: '2rem'
                      }}
                    >
                      {activeCombo.description}
                    </p>
                  </div>

                  <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '1.25rem' }}>
                    <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.75rem' }}>
                      Key delivery outcomes
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }} className="combo-outcomes-grid">
                      {activeCombo.outcomes.map((out, i) => (
                        <div
                          key={i}
                          style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            padding: '0.75rem 1rem',
                            borderRadius: '8px',
                            border: '1px solid rgba(255, 255, 255, 0.08)',
                            fontSize: '0.825rem',
                            color: '#ffffff',
                            fontWeight: 600,
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem'
                          }}
                        >
                          <CheckCircle2 size={15} color="var(--brand-accent-vibrant, #67C84A)" style={{ flexShrink: 0 }} />
                          <span>{out}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. SECTION 05 — GOVERNED 6-STAGE DELIVERY LIFECYCLE                       */}
      {/* ========================================================================= */}
      <section
        id="delivery-lifecycle"
        className="section"
        style={{
          backgroundColor: '#ffffff',
          padding: '5.5rem 0',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div className="section-header" style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.5rem auto' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
              <Workflow size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>THE GOVERNED EXECUTION LIFECYCLE</span>
            </div>
            <h2 className="section-title" style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 1rem 0' }}>
              A 6-stage delivery model engineered for clarity and scale
            </h2>
            <p className="section-description" style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>Standardized across enterprise engagements—Ensuring continuous visibility, predictable velocity, and complete IP protection.</p>
          </div>

          {/* 6-Stage Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(6, 1fr)',
              gap: '1.25rem'
            }}
            className="lifecycle-stepper-grid"
          >
            {deliveryLifecycle.map((stage, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--bg-secondary, #f8fafc)',
                  borderRadius: '16px',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  padding: '1.5rem 1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.25s ease'
                }}
                className="lifecycle-card-hover"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-4px)';
                  e.currentTarget.style.borderColor = 'var(--brand-primary, #3E8F2A)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                  e.currentTarget.style.backgroundColor = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.backgroundColor = 'var(--bg-secondary, #f8fafc)';
                }}
              >
                <div>
                  <div
                    style={{
                      width: '34px',
                      height: '34px',
                      borderRadius: '10px',
                      backgroundColor: 'var(--brand-primary, #3E8F2A)',
                      color: '#ffffff',
                      fontSize: '0.825rem',
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '1rem',
                      boxShadow: '0 2px 8px rgba(62, 143, 42, 0.3)'
                    }}
                  >
                    0{idx + 1}
                  </div>

                  <div
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: 'var(--brand-primary, #3E8F2A)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      marginBottom: '0.25rem'
                    }}
                  >
                    {stage.stage.split('.')[1] || stage.stage}
                  </div>

                  <h3 style={{ fontSize: '0.98rem', color: 'var(--brand-navy-950, #000c22)', fontWeight: 800, marginBottom: '0.5rem', lineHeight: 1.3 }}>
                    {stage.headline}
                  </h3>

                  <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55, margin: 0 }}>
                    {stage.description}
                  </p>
                </div>

                <div
                  style={{
                    marginTop: '1.25rem',
                    paddingTop: '0.75rem',
                    borderTop: '1px solid var(--border-light, #e2e8f0)',
                    fontSize: '0.7rem',
                    color: 'var(--brand-blue-600, #004593)',
                    fontWeight: 700
                  }}
                >
                  {stage.contributors}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. SECTION 06 — CROSS-INDUSTRY DOMAIN ADAPTATION                          */}
      {/* ========================================================================= */}
      <section
        className="section"
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          padding: '5.5rem 0',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3.5rem',
              alignItems: 'center'
            }}
            className="industry-adaptation-grid"
          >
            <div>
              <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
                <Building2 size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>SECTOR INTELLIGENCE</span>
              </div>
              <h2 style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 1rem 0' }}>
                Tailored to specific industry protocols and standards
              </h2>
              <p style={{ fontSize: '1.025rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, marginBottom: '2rem' }}>
                Every capability adapts directly to industry regulatory mandates, data security frameworks, and domain-specific operating workflows.
              </p>

              <button
                onClick={() => onNavigate('/industries')}
                className="btn btn-primary"
                style={{ padding: '0.85rem 1.85rem', fontSize: '0.92rem', fontWeight: 800 }}
              >
                <span>View all industry solutions</span>
                <ArrowRight size={15} />
              </button>
            </div>

            {/* Industry Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.85rem' }}>
              {industryList.slice(0, 8).map((ind, i) => (
                <button
                  key={i}
                  onClick={() => onNavigate(ind.slug)}
                  style={{
                    padding: '1rem 1.15rem',
                    borderRadius: '12px',
                    backgroundColor: '#ffffff',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    color: 'var(--brand-navy-950, #000c22)',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    textAlign: 'left',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    boxShadow: 'var(--shadow-sm)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--brand-primary, #3E8F2A)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-md)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                  }}
                >
                  <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{ind.name}</span>
                  <ChevronRight size={15} color="var(--brand-primary, #3E8F2A)" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 07. SECTION 07 — INSTITUTIONAL GOVERNANCE & FINAL EXECUTIVE CTA            */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--brand-navy-950, #000c22)',
          color: '#ffffff',
          padding: '5.5rem 0',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Institutional Governance Bar */}
          <div
            style={{
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              borderRadius: '20px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              padding: '2.25rem 2.5rem',
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '2rem',
              alignItems: 'center',
              marginBottom: '4rem'
            }}
            className="governance-proof-bar"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '12px', backgroundColor: 'rgba(62, 143, 42, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ShieldCheck size={24} color="var(--brand-accent-vibrant, #67C84A)" />
              </div>
              <div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#ffffff' }}>ISO 9001:2015</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>Process quality gates</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '12px', backgroundColor: 'rgba(0, 69, 147, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <ShieldCheck size={24} color="#38bdf8" />
              </div>
              <div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#ffffff' }}>ISO/IEC 27001:2022</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>Data security & isolation</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '12px', backgroundColor: 'rgba(62, 143, 42, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CheckCircle2 size={24} color="var(--brand-accent-vibrant, #67C84A)" />
              </div>
              <div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#ffffff' }}>WCAG 2.1 AA</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>Accessibility & VPAT 2.4</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <div style={{ width: '46px', height: '46px', borderRadius: '12px', backgroundColor: 'rgba(0, 210, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Lock size={24} color="#00d2d4" />
              </div>
              <div>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: '#ffffff' }}>100% Client IP</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted, #94a3b8)' }}>Full code & asset handover</div>
              </div>
            </div>
          </div>

          {/* Final Executive Conversion Banner */}
          <div
            style={{
              backgroundColor: 'rgba(62, 143, 42, 0.12)',
              borderRadius: '24px',
              border: '1.5px solid rgba(73, 164, 41, 0.35)',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '2rem'
            }}
            className="expertise-conversion-banner"
          >
            <div style={{ maxWidth: '640px' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.35rem' }}>
                DIRECT ENTERPRISE ENGAGEMENT
              </div>
              <h3 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.15rem)', fontWeight: 900, color: '#ffffff', margin: '0 0 0.5rem 0', lineHeight: 1.25 }}>
                Ready to scope your enterprise learning or software initiative?
              </h3>
              <p style={{ fontSize: '0.98rem', color: 'var(--text-inverse-muted, #94a3b8)', margin: 0, lineHeight: 1.6 }}>
                Direct access to practice directors, instructional architects, and senior engineering leadership.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => onOpenConsultation('Our Expertise Executive Action')}
                className="btn btn-primary"
                style={{
                  padding: '0.95rem 2.25rem',
                  fontSize: '0.98rem',
                  fontWeight: 800
                }}
              >
                <span>Start a conversation</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onNavigate('/why-hexalearn')}
                className="btn btn-outline"
                style={{
                  padding: '0.95rem 1.85rem',
                  fontSize: '0.98rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  borderColor: 'rgba(255, 255, 255, 0.25)',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)'
                }}
              >
                <span>Why HexaLearn</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 1024px) {
          .expertise-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .expertise-metrics-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
          }
          .exp-metric-cell {
            border-right: none !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            padding-bottom: 1rem;
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .domain-tabs-header {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .domain-content-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .synergy-matrix-container {
            grid-template-columns: 1fr !important;
          }
          .lifecycle-stepper-grid {
            grid-template-columns: repeat(3, 1fr) !important;
          }
          .industry-adaptation-grid {
            grid-template-columns: 1fr !important;
          }
          .governance-proof-bar {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }

        @media (max-width: 640px) {
          .expertise-metrics-grid {
            grid-template-columns: 1fr !important;
          }
          .domain-tabs-header {
            grid-template-columns: 1fr !important;
          }
          .lifecycle-stepper-grid {
            grid-template-columns: 1fr !important;
          }
          .combo-outcomes-grid {
            grid-template-columns: 1fr !important;
          }
          .governance-proof-bar {
            grid-template-columns: 1fr !important;
            padding: 1.5rem !important;
          }
          .expertise-conversion-banner {
            padding: 1.75rem !important;
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          .expertise-conversion-banner .btn {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
};
