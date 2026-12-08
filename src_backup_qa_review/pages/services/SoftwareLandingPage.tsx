import React from 'react';
import {
  Code2,
  Server,
  Layers,
  Cpu,
  Database,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Workflow,
  Sparkles,
  Layout,
  Network,
  Rocket,
  RefreshCw,
  Globe2,
  Lock,
  Boxes,
  Users,
  Terminal,
  Activity,
  Award,
  Clock,
  Compass,
  FileStack,
  CheckCircle,
  TrendingUp,
  MonitorSmartphone,
  ExternalLink,
  Laptop,
  ShieldAlert,
  GitFork,
  Brain,
  Monitor,
  Binary
} from 'lucide-react';
import { SoftwareHeroEcosystem } from '../../components/ui/SoftwareHeroEcosystem';
import { SoftwareLifecycleMatrix } from '../../components/ui/SoftwareLifecycleMatrix';
import { SoftwareArchitectureDiagram } from '../../components/ui/SoftwareArchitectureDiagram';
import { ConnectedDeliveryArchitecture } from '../../components/ui/ConnectedDeliveryArchitecture';

interface SoftwareLandingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation: (topic: string) => void;
}

export const SoftwareLandingPage: React.FC<SoftwareLandingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  // 8 Canonical Child Services Data
  const childServices = [
    {
      number: '01',
      id: 'custom-software',
      name: 'Custom Software Development',
      badge: 'Bespoke Logic',
      tagline: 'Purpose-built systems for proprietary operational requirements.',
      description: 'Full-stack software engineering tailored to your operational workflows, eliminating the friction, data silos, and licensing tolls of off-the-shelf software.',
      icon: Code2,
      slug: '/services/software/custom-software'
    },
    {
      number: '02',
      id: 'web-apps',
      name: 'Web Application Development',
      badge: 'React & TypeScript',
      tagline: 'Complex business logic rendered into high-speed web apps.',
      description: 'Enterprise web applications engineered around complex business workflows, multi-tier user permissions, asynchronous data streams, and responsive viewports.',
      icon: Layout,
      slug: '/services/software/web-applications'
    },
    {
      number: '03',
      id: 'enterprise-apps',
      name: 'Enterprise Application Engineering',
      badge: 'Mission-Critical',
      tagline: 'High-resilience systems built for complex organizational scale.',
      description: 'Enterprise platforms, dealer management software, role-based workflows, and centralized operations systems with zero-defect release governance.',
      icon: Server,
      slug: '/services/software/enterprise-applications'
    },
    {
      number: '04',
      id: 'saas-development',
      name: 'SaaS Architecture Development',
      badge: 'Multi-Tenant Scale',
      tagline: 'Scalable subscription platforms with isolated tenant data.',
      description: 'Multi-tenant cloud platforms featuring automated tenant provisioning, granular subscription billing, usage metering, and high-concurrency database isolation.',
      icon: Boxes,
      slug: '/services/software/saas-development'
    },
    {
      number: '05',
      id: 'apis-integration',
      name: 'API Development & Integration',
      badge: 'High Throughput',
      tagline: 'Secure REST/GraphQL connectors and enterprise data bridges.',
      description: 'Connecting distributed applications, ERP/CRM/HRIS databases, and external third-party platforms with token-authenticated, high-throughput integration layers.',
      icon: Network,
      slug: '/services/software/apis'
    },
    {
      number: '06',
      id: 'modernization',
      name: 'Legacy Software Modernization',
      badge: 'Strangler Fig Pattern',
      tagline: 'Upgrading legacy monoliths without operational disruption.',
      description: 'Systematically refactoring legacy PHP, .NET, Java monoliths into modern containerized microservices and responsive frontends while protecting core business logic.',
      icon: RefreshCw,
      slug: '/services/software/modernization'
    },
    {
      number: '07',
      id: 'aws-cloud',
      name: 'AWS Cloud Services & DevOps',
      badge: 'Zero-Downtime CI/CD',
      tagline: 'Automated CI/CD pipelines, container clusters, and cloud SLAs.',
      description: 'Production infrastructure provisioning via Terraform, Docker container orchestration on AWS ECS/EKS, blue/green deployment pipelines, and 24/7 telemetry monitoring.',
      icon: Cpu,
      slug: '/services/software/aws-cloud'
    },
    {
      number: '08',
      id: 'lms-development',
      name: 'LMS Development & Multi-Tenant',
      badge: 'Moodle & Bespoke',
      tagline: 'High-concurrency learning platforms & EdTech architectures.',
      description: 'Architecting proprietary LMS platforms, white-label multi-tenant EdTech SaaS, and custom learner analytics dashboards supporting 150,000+ concurrent users.',
      icon: Layers,
      slug: '/services/software/lms-development'
    }
  ];

  // 3 Verified Client Proof Case Studies
  const featuredCases = [
    {
      client: 'Automotive Technology Group',
      title: 'Dealer Management Software (DMS) UI/UX & Web Portal',
      slug: '/case-studies/automotive-dealer-management-software',
      sector: 'Automotive & DMS',
      summary: 'High-performance React single-page application with touch-optimized technician service boards and real-time parts lookup.',
      metricValue: '60%',
      metricLabel: 'Faster Check-In'
    },
    {
      client: 'Digital Health Solutions Provider',
      title: 'Mobile Health Digital Platform & Clinical Web Portal',
      slug: '/case-studies/healthcare-mobile-health-platform',
      sector: 'Healthcare & Pharma',
      summary: 'HIPAA-conscious cloud web portal integrating interactive clinical decision tools, medical dosage calculators, and sub-second caching.',
      metricValue: '100%',
      metricLabel: 'WCAG 2.1 AA Certified'
    },
    {
      client: 'Tier-1 Educational Publisher',
      title: 'Legacy Flash-to-HTML5 Engine & Moodle LMS Integration',
      slug: '/case-studies/edtech-publishing-legacy-modernization',
      sector: 'Education & EdTech',
      summary: 'Converting 7,400+ interactive curriculum simulations to HTML5 with Moodle LMS plugin bridges and zero logic loss.',
      metricValue: '7,400+',
      metricLabel: 'Modules Modernized'
    }
  ];

  return (
    <div className="software-landing-page-wrapper">
      {/* ========================================================================= */}
      {/* SECTION 01 — HERO (DARK NAVY #001238 WITH RADIAL ECOSYSTEM HUB)           */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: 'calc(var(--header-height) + 4.5rem)',
          paddingBottom: '5.5rem',
          backgroundColor: '#001238',
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(0, 210, 212, 0.15), transparent 60%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Circuit Grid Overlay */}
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
              marginBottom: '1.75rem',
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
                onNavigate?.('/');
              }}
              style={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none', transition: 'color 0.15s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = '#ffffff')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.6)')}
            >
              Home
            </a>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <a
              href="/our-expertise"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/our-expertise');
              }}
              style={{ color: 'rgba(255, 255, 255, 0.6)', textDecoration: 'none' }}
            >
              Services
            </a>
            <ChevronRight size={13} color="rgba(255, 255, 255, 0.4)" />
            <span style={{ color: '#00d2d4', fontWeight: 700 }}>Software Engineering</span>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '3.5rem',
              alignItems: 'center'
            }}
            className="software-hero-grid"
          >
            {/* Left Column: Hero Narrative */}
            <div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(0, 210, 212, 0.12)',
                  border: '1px solid rgba(0, 210, 212, 0.3)',
                  marginBottom: '1.25rem'
                }}
              >
                <Code2 size={13} color="#00d2d4" />
                <span style={{ fontSize: '0.725rem', fontWeight: 800, color: '#00d2d4', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  SOFTWARE ENGINEERING PRACTICE
                </span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)',
                  fontWeight: 900,
                  lineHeight: 1.12,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  marginBottom: '1.25rem'
                }}
              >
                Software systems engineered around{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #ffffff 0%, var(--brand-accent-vibrant, #67C84A) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  how your business actually operates.
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(1.1rem, 2vw, 1.25rem)',
                  color: 'rgba(255, 255, 255, 0.82)',
                  lineHeight: 1.65,
                  marginBottom: '2.25rem',
                  maxWidth: '660px'
                }}
              >
                HexaLearn designs, develops, integrates, modernizes, and validates enterprise software applications that support real business workflows, connected systems, and evolving operational needs.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  onClick={() => onOpenConsultation('Software Engineering Scope')}
                  className="btn btn-primary"
                  style={{
                    padding: '0.95rem 2.25rem',
                    fontSize: '1rem',
                    fontWeight: 800,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <span>Start a Conversation</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href="#software-capabilities-directory"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('software-capabilities-directory')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.95rem 2rem',
                    fontSize: '1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem'
                  }}
                >
                  <span>Explore Software Capabilities</span>
                </a>
              </div>
            </div>

            {/* Right Column: Interactive Vector Architecture Diagram */}
            <div>
              <SoftwareHeroEcosystem onSelectPractice={onNavigate} />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 02 — THE OPERATIONAL REALITY (EDITORIAL PROBLEM & SOLUTION POD)    */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1.15fr',
              gap: '4.5rem',
              alignItems: 'center'
            }}
            className="enterprise-problem-grid"
          >
            <div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--brand-blue-600, #004593)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.75rem'
                }}
              >
                THE OPERATIONAL REALITY
              </div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                  color: 'var(--brand-navy-950, #001238)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: '1.25rem'
                }}
              >
                Enterprise software is rarely just a coding problem.
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                The true complexity of business software does not lie in simply writing syntax. It lies in understanding the complex operational environment around the software—legacy dependencies, asynchronous user permissions, regulatory compliance, third-party data synchronization, and multi-decade maintainability.
              </p>

              {/* Highlighted Solution Showcase Card */}
              <div
                style={{
                  padding: '1.65rem',
                  borderRadius: '16px',
                  background: 'linear-gradient(145deg, #001238 0%, #002255 100%)',
                  border: '1.5px solid rgba(73, 164, 41, 0.45)',
                  boxShadow: '0 12px 35px rgba(0, 18, 56, 0.18), 0 0 25px rgba(73, 164, 41, 0.12)',
                  color: '#ffffff',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Top-Right Emerald Aurora Bloom */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-30px',
                    right: '-30px',
                    width: '130px',
                    height: '130px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(103, 200, 74, 0.35) 0%, rgba(73, 164, 41, 0.1) 50%, transparent 70%)',
                    filter: 'blur(20px)',
                    pointerEvents: 'none'
                  }}
                />

                {/* Subtle Grid Pattern Overlay */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                    pointerEvents: 'none'
                  }}
                />

                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div
                        style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '6px',
                          backgroundColor: 'rgba(73, 164, 41, 0.2)',
                          border: '1px solid rgba(103, 200, 74, 0.5)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <ShieldCheck size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                      </div>
                      <span
                        style={{
                          fontSize: '0.85rem',
                          fontWeight: 800,
                          color: '#ffffff',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase'
                        }}
                      >
                        The HexaLearn Solution
                      </span>
                    </div>

                    <span
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 800,
                        padding: '0.2rem 0.6rem',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'rgba(73, 164, 41, 0.2)',
                        border: '1px solid rgba(103, 200, 74, 0.4)',
                        color: 'var(--brand-accent-vibrant, #67C84A)'
                      }}
                    >
                      SYNCHRONIZED POD
                    </span>
                  </div>

                  <p style={{ fontSize: '0.925rem', color: 'rgba(255, 255, 255, 0.9)', lineHeight: 1.6, margin: '0 0 1rem' }}>
                    We bridge enterprise <strong>domain architecture</strong>, full-stack cloud engineering, and 
                    certified ISO 27001 security controls into a synchronized delivery model.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#38bdf8', fontWeight: 600 }}>
                      <CheckCircle2 size={13} color="var(--brand-accent-vibrant, #67C84A)" />
                      <span>Zero-Defect CI/CD Gates</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#38bdf8', fontWeight: 600 }}>
                      <CheckCircle2 size={13} color="var(--brand-accent-vibrant, #67C84A)" />
                      <span>100% Client IP Ownership</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Editorial Challenge Points */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '1.25rem'
              }}
              className="challenge-points-grid"
            >
              {[
                { title: 'Complex Workflows & SOPs', desc: 'Proprietary enterprise rules require custom state machines, not rigid off-the-shelf tools.', icon: Workflow, color: '#004593' },
                { title: 'Legacy Monoliths & Debt', desc: 'Aging architectures hinder feature velocity and create catastrophic regression risks.', icon: RefreshCw, color: '#00d2d4' },
                { title: 'Fragmented Data Silos', desc: 'Disjointed ERP, CRM, and HRIS systems lack real-time tokenized bidirectional sync.', icon: Network, color: '#ffcd26' },
                { title: 'Security & Compliance', desc: 'Enterprise apps demand verified ISO 27001 encryption, audit trails, and SOC2 readiness.', icon: Lock, color: '#38bdf8' },
                { title: 'Peak Concurrency Spikes', desc: 'Unoptimized databases and servers crash during mission-critical business load rushes.', icon: Cpu, color: '#10b981' },
                { title: 'Post-Launch Abandonment', desc: 'Agencies disappear after deployment, leaving teams with unmaintainable spaghetti code.', icon: GitFork, color: '#67C84A' }
              ].map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: 'var(--radius-lg, 12px)',
                      padding: '1.35rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                      e.currentTarget.style.transform = 'none';
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.65rem' }}>
                      <div
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '6px',
                          backgroundColor: '#ffffff',
                          border: '1px solid var(--border-light, #e2e8f0)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <ItemIcon size={16} color={item.color} />
                      </div>
                      <div style={{ fontSize: '0.925rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)' }}>
                        {item.title}
                      </div>
                    </div>
                    <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.5, margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 03 — HEXALEARN ENGINEERING APPROACH (8-STAGE MATRIX)               */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', marginBottom: '3rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--brand-blue-600, #004593)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}
            >
              ENGINEERING APPROACH
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: '1rem'
              }}
            >
              From business workflow to production ready software.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
              Our 8-stage software delivery lifecycle ensures every line of code is anchored to real operational requirements, validated under stringent quality gates, and deployed with zero downtime.
            </p>
          </div>

          <SoftwareLifecycleMatrix />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 04 — SOFTWARE CAPABILITIES DIRECTORY (CANONICAL 8-CARD GRID)       */}
      {/* ========================================================================= */}
      <section
        id="software-capabilities-directory"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div style={{ marginBottom: '3rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--brand-blue-600, #004593)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}
            >
              SPECIALIZED SOFTWARE SERVICES
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                margin: 0
              }}
            >
              Explore our core engineering disciplines.
            </h2>
          </div>

          {/* 8 Disciplines Grid matching Elearning directory standard */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem'
            }}
            className="services-directory-grid"
          >
            {childServices.map((srv) => {
              const IconComponent = srv.icon;
              return (
                <div
                  key={srv.id}
                  style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: 'var(--radius-xl, 16px)',
                    padding: '2.25rem',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                    e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 18, 56, 0.08)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  <div>
                    {/* Top Row: Service Number + Icon + Badge */}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '1.25rem'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)' }}>
                          {srv.number}
                        </span>
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '8px',
                            backgroundColor: '#ffffff',
                            border: '1px solid var(--border-light, #e2e8f0)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <IconComponent size={18} color="var(--brand-blue-600, #004593)" />
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: '0.7rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.6rem',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: '#ffffff',
                          border: '1px solid var(--border-light, #e2e8f0)',
                          color: 'var(--brand-navy-950, #001238)'
                        }}
                      >
                        {srv.badge}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: '1.25rem',
                        color: 'var(--brand-navy-950, #001238)',
                        fontWeight: 800,
                        marginBottom: '0.5rem',
                        lineHeight: 1.3
                      }}
                    >
                      {srv.name}
                    </h3>
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--brand-primary, #49A429)', marginBottom: '0.75rem' }}>
                      {srv.tagline}
                    </div>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.55, marginBottom: '1.75rem' }}>
                      {srv.description}
                    </p>
                  </div>

                  {/* Route Action Button */}
                  <a
                    href={srv.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(srv.slug);
                    }}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md, 8px)',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      color: 'var(--brand-navy-950, #001238)',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--brand-blue-600, #004593)';
                      e.currentTarget.style.color = '#ffffff';
                      e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                      e.currentTarget.style.color = 'var(--brand-navy-950, #001238)';
                      e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    }}
                  >
                    <span>Explore service</span>
                    <ChevronRight size={14} />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 05 — ARCHITECTURE PHILOSOPHY & LAYERED TOPOLOGY                    */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#f8fafc',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '4.5rem',
              alignItems: 'center'
            }}
            className="software-philosophy-grid"
          >
            <div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--brand-blue-600, #004593)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.75rem'
                }}
              >
                OUR ENGINEERING PHILOSOPHY
              </div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                  color: 'var(--brand-navy-950, #001238)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: '1.25rem'
                }}
              >
                Architect for the enterprise. Engineer for the human operator.
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                Good enterprise software is not simply functional code. It is an architecture designed around <strong>how professionals execute complex tasks under operational pressure</strong>.
              </p>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, marginBottom: '2rem' }}>
                We combine domain-driven microservices architecture with ergonomic component-driven UI design, ensuring applications process high concurrency with sub-second response times and zero data ambiguity.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                {[
                  { title: 'Zero Data Loss ACID', desc: 'Normalized relational schemas with automated point-in-time recovery.' },
                  { title: 'Sub-Second Latency', desc: 'In-memory Redis caching and edge CDN distribution for instant data access.' },
                  { title: 'Zero Vendor Lock-In', desc: '100% client source code ownership across repositories and CI/CD pipelines.' },
                  { title: 'Audited ISO Security', desc: 'ISO 27001 data isolation and WCAG 2.1 AA accessibility compliance.' }
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--brand-primary, #49A429)" style={{ flexShrink: 0, marginTop: '3px' }} />
                    <div>
                      <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.4 }}>
                        {item.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Interactive Layered Architecture Topology */}
            <div>
              <SoftwareArchitectureDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 06 — CROSS-PRACTICE SYNCHRONIZATION (FULL-WIDTH DARK 5-PRACTICE)  */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#001238',
          color: '#ffffff',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div
              className="badge-pill dark"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                marginBottom: '1rem'
              }}
            >
              <Layers size={14} color="var(--brand-cyan-300)" />
              <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em' }}>
                CROSS-PRACTICE SYNCHRONIZATION
              </span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.2,
                fontWeight: 800
              }}
            >
              Software engineering connected to the capabilities around it.
            </h2>
            <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6, margin: 0 }}>
              Software initiatives rarely succeed in isolation. When your application requires custom LMS plugins, high-fidelity 3D interactive assets, automated WCAG accessibility verification, or digital adoption growth pipelines, we deploy synchronized talent from our five core practices under unified governance.
            </p>
          </div>

          <ConnectedDeliveryArchitecture />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 07 — GOVERNANCE, FRAMEWORKS & SECURITY ECOSYSTEM                   */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '5rem',
          paddingBottom: '5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          style={{
            position: 'absolute',
            top: '20%',
            right: '-10%',
            width: '480px',
            height: '480px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 69, 147, 0.06) 0%, transparent 70%)',
            filter: 'blur(75px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: '24px',
              padding: 'clamp(2rem, 4vw, 3.5rem)',
              border: '1.5px solid rgba(0, 69, 147, 0.1)',
              boxShadow: '0 8px 32px rgba(0, 30, 80, 0.04)'
            }}
          >
            {/* Header with Badges */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '2.5rem' }}>
              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.45rem' }}>
                  <ShieldCheck size={14} color="var(--brand-primary, #49A429)" />
                  <span>ENGINEERING GOVERNANCE & STACK ECOSYSTEM</span>
                </div>
                <h3 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', color: 'var(--brand-navy-950, #001238)', fontWeight: 800, letterSpacing: '-0.02em', margin: 0, lineHeight: 1.25 }}>
                  Validated frameworks, cloud topologies & enterprise security standards.
                </h3>
              </div>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  backgroundColor: '#ffffff',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid rgba(0, 69, 147, 0.12)',
                  boxShadow: '0 2px 8px rgba(0, 45, 120, 0.04)',
                  fontSize: '0.78rem',
                  color: 'var(--brand-navy-950, #001238)',
                  fontWeight: 700
                }}
              >
                <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--brand-primary, #49A429)', boxShadow: '0 0 6px var(--brand-primary, #49A429)' }} />
                <span>Dual ISO 9001 & 27001 Audited</span>
              </div>
            </div>

            {/* 4 Cards Grid - Styled with Atmospheric Home Client Logo Visual Language */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem'
              }}
            >
              {[
                {
                  title: 'Frontend & UI Standards',
                  accent: '#004593',
                  badge: 'React & TypeScript',
                  icon: Layout,
                  items: [
                    'React 18 / Next.js Server Side',
                    'TypeScript Strict Type Safety',
                    'Tailwind & CSS Design Tokens',
                    'WCAG 2.1 Level AA Accessibility'
                  ]
                },
                {
                  title: 'Backend & Microservices',
                  accent: '#49A429',
                  badge: 'High Concurrency',
                  icon: Server,
                  items: [
                    'Node.js / Express API Pods',
                    'Python / Django Data Services',
                    'PHP / Laravel Enterprise Core',
                    'Kafka / RabbitMQ Event Queues'
                  ]
                },
                {
                  title: 'Cloud & DevOps Topologies',
                  accent: '#00d2d4',
                  badge: 'AWS & Kubernetes',
                  icon: Cpu,
                  items: [
                    'AWS ECS / EKS / Lambda Serverless',
                    'Terraform Infrastructure as Code',
                    'Docker Container Orchestration',
                    'Blue/Green Zero-Downtime CI/CD'
                  ]
                },
                {
                  title: 'Security & Quality Gates',
                  accent: '#ffcd26',
                  badge: 'Zero-Defect Standard',
                  icon: ShieldCheck,
                  items: [
                    'ISO 27001:2022 Data Privacy',
                    'ISO 9001:2015 Quality Factory',
                    'OWASP Top 10 Security Hardening',
                    'Automated Playwright Regression'
                  ]
                }
              ].map((grp, idx) => {
                const GroupIcon = grp.icon;
                const accentColor = grp.accent;

                return (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '16px',
                      padding: '1.75rem 1.35rem 1.5rem',
                      border: '1.5px solid rgba(0, 69, 147, 0.11)',
                      boxShadow: '0 4px 20px rgba(0, 45, 120, 0.04)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'all 0.25s ease'
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                        <div
                          style={{
                            width: '38px',
                            height: '38px',
                            borderRadius: '8px',
                            backgroundColor: '#ffffff',
                            border: `1.5px solid ${accentColor}33`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 2px 8px rgba(0, 45, 120, 0.04)'
                          }}
                        >
                          <GroupIcon size={18} color={accentColor} />
                        </div>
                        <span
                          style={{
                            fontSize: '0.7rem',
                            fontWeight: 800,
                            padding: '0.25rem 0.65rem',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: 'rgba(0, 69, 147, 0.04)',
                            color: 'var(--brand-navy-950, #001238)'
                          }}
                        >
                          {grp.badge}
                        </span>
                      </div>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', textTransform: 'uppercase', letterSpacing: '0.02em', margin: '0 0 1rem' }}>
                        {grp.title}
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                        {grp.items.map((it, i) => (
                          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', fontSize: '0.825rem', color: 'var(--text-secondary, #475569)', fontWeight: 500 }}>
                            <CheckCircle2 size={13} color={accentColor} style={{ flexShrink: 0 }} />
                            <span>{it}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 08 — VERIFIED TRANSFORMATION PROOF (REAL SOFTWARE CASE STUDIES)   */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#f8fafc',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
            <div>
              <div
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--brand-blue-600, #004593)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.5rem'
                }}
              >
                VERIFIED TRANSFORMATION PROOF
              </div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                  color: 'var(--brand-navy-950, #001238)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  margin: 0
                }}
              >
                Software engineering outcomes for enterprise leaders.
              </h2>
            </div>

            <a
              href="/case-studies"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/case-studies');
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.9rem',
                fontWeight: 700,
                color: 'var(--brand-blue-600, #004593)',
                textDecoration: 'none'
              }}
            >
              <span>View all enterprise case studies</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem'
            }}
            className="software-case-studies-grid"
          >
            {featuredCases.map((cs, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-xl, 16px)',
                  padding: '2.25rem',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0, 18, 56, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase' }}>
                      {cs.sector}
                    </span>
                    <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)' }}>
                      {cs.client}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', color: 'var(--brand-navy-950, #001238)', fontWeight: 800, marginBottom: '0.75rem', lineHeight: 1.35 }}>
                    {cs.title}
                  </h3>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.55, marginBottom: '1.5rem' }}>
                    {cs.summary}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      backgroundColor: 'var(--bg-secondary, #f8fafc)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '0.85rem 1rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      marginBottom: '1.25rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem'
                    }}
                  >
                    <div style={{ fontSize: '1.35rem', fontWeight: 900, color: 'var(--brand-primary, #49A429)', lineHeight: 1 }}>
                      {cs.metricValue}
                    </div>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--brand-navy-950, #001238)' }}>
                      {cs.metricLabel}
                    </div>
                  </div>

                  <a
                    href={cs.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(cs.slug);
                    }}
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      borderRadius: 'var(--radius-md, 8px)',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      color: 'var(--brand-navy-950, #001238)',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      transition: 'all 0.15s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--brand-blue-600, #004593)';
                      e.currentTarget.style.color = '#ffffff';
                      e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#ffffff';
                      e.currentTarget.style.color = 'var(--brand-navy-950, #001238)';
                      e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    }}
                  >
                    <span>Read Case Study</span>
                    <ChevronRight size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 09 — WHY HEXALEARN FOR SOFTWARE (EXECUTIVE ASSURANCE LEDGER)       */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          {/* Section Header */}
          <div style={{ maxWidth: '820px', marginBottom: '3.5rem' }}>
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--brand-blue-600, #004593)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.5rem'
              }}
            >
              ENTERPRISE ADVANTAGE & RISK REDUCTION
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.4vw, 2.85rem)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: '1rem'
              }}
            >
              Why enterprise leaders choose HexaLearn over generic dev agencies.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
              We eliminate the coordination friction, architectural technical debt, and proprietary lock-in that jeopardize complex digital transformation initiatives.
            </p>
          </div>

          {/* 4 Multi-Dimensional Pillars Ledger */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {[
              {
                num: '01',
                title: 'Business-First Domain Architecture',
                vendorRisk: 'Agencies writing syntax without understanding underlying operational rules or asynchronous business constraints.',
                hexalearnAssurance: 'We decompose workflows, state machines, and domain models before writing code, ensuring zero architectural misalignment.',
                icon: Workflow,
                highlight: 'Domain-Driven Design'
              },
              {
                num: '02',
                title: '100% Client IP & Source Code Ownership',
                vendorRisk: 'Proprietary platform lock-in, recurring licensing fees, or withheld repository access upon contract completion.',
                hexalearnAssurance: 'Complete, unencumbered handover of all GitHub/GitLab repositories, Docker files, Figma assets, and database schemas.',
                icon: Lock,
                highlight: 'Zero Vendor Lock-In'
              },
              {
                num: '03',
                title: 'Integrated Multi-Disciplinary Pods',
                vendorRisk: 'Coordinating separate software developers, UX artists, and QA testers across disconnected agencies.',
                hexalearnAssurance: 'Single synchronized pod combining full-stack engineers, UI/UX architects, and certified QA leads under one delivery manager.',
                icon: Users,
                highlight: 'Single-Point Accountability'
              },
              {
                num: '04',
                title: 'Long-Term Engineering Partnership',
                vendorRisk: 'Agencies that disappear after deployment, leaving client teams with unmaintainable legacy code and zero SLA support.',
                hexalearnAssurance: 'Dedicated sprint allocations for ongoing feature evolution, automated security patches, and guaranteed 99.9% uptime SLAs.',
                icon: Activity,
                highlight: 'Continuous Evolution'
              }
            ].map((pillar, pIdx) => {
              const PillarIcon = pillar.icon;

              return (
                <div
                  key={pIdx}
                  style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: 'var(--radius-xl, 16px)',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    padding: 'clamp(1.5rem, 2.5vw, 2rem) clamp(1.5rem, 3vw, 2.5rem)',
                    display: 'grid',
                    gridTemplateColumns: 'minmax(280px, 1.2fr) minmax(240px, 1fr) minmax(260px, 1.2fr)',
                    gap: '2rem',
                    alignItems: 'center',
                    transition: 'all 0.25s ease'
                  }}
                  className="advantage-ledger-row"
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--brand-blue-600, #004593)';
                    e.currentTarget.style.backgroundColor = '#ffffff';
                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 18, 56, 0.06)';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.backgroundColor = 'var(--bg-secondary, #f8fafc)';
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'none';
                  }}
                >
                  {/* Left: Pillar Identity */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.15rem' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        backgroundColor: '#ffffff',
                        border: '1.5px solid var(--border-light, #e2e8f0)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.03)'
                      }}
                    >
                      <PillarIcon size={20} color="var(--brand-blue-600, #004593)" />
                    </div>
                    <div>
                      <span style={{ fontSize: '0.725rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        PILLAR {pillar.num}
                      </span>
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', margin: '0.2rem 0 0.45rem', lineHeight: 1.3 }}>
                        {pillar.title}
                      </h3>
                      <span
                        style={{
                          display: 'inline-block',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.55rem',
                          borderRadius: 'var(--radius-full)',
                          backgroundColor: 'rgba(73, 164, 41, 0.1)',
                          color: 'var(--brand-primary, #49A429)',
                          border: '1px solid rgba(73, 164, 41, 0.25)'
                        }}
                      >
                        {pillar.highlight}
                      </span>
                    </div>
                  </div>

                  {/* Middle: Conventional Risk */}
                  <div
                    style={{
                      backgroundColor: 'rgba(239, 68, 68, 0.04)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '1rem 1.15rem',
                      border: '1px solid rgba(239, 68, 68, 0.18)'
                    }}
                  >
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.25rem' }}>
                      Conventional Agency Risk:
                    </div>
                    <p style={{ fontSize: '0.825rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>
                      {pillar.vendorRisk}
                    </p>
                  </div>

                  {/* Right: HexaLearn Assurance */}
                  <div
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '1rem 1.25rem',
                      border: '1.5px solid rgba(73, 164, 41, 0.35)',
                      boxShadow: '0 4px 12px rgba(73, 164, 41, 0.05)'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-primary, #49A429)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.25rem' }}>
                      <CheckCircle2 size={13} color="var(--brand-primary, #49A429)" />
                      <span>HexaLearn Delivery Assurance:</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--brand-navy-950, #001238)', fontWeight: 600, margin: 0, lineHeight: 1.45 }}>
                      {pillar.hexalearnAssurance}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 10 — FINAL CONSULTATION CTA (DEEP NAVY BOOKEND)                    */}
      {/* ========================================================================= */}
      <section
        className="section section-dark"
        style={{
          backgroundColor: '#001238',
          backgroundImage: 'radial-gradient(ellipse 60% 50% at 50% 120%, rgba(0, 210, 212, 0.2), transparent 70%)',
          color: '#ffffff',
          textAlign: 'center',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
          position: 'relative'
        }}
      >
        <div className="container" style={{ maxWidth: '780px' }}>
          <div
            className="badge-pill dark"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '1.25rem'
            }}
          >
            <Sparkles size={14} color="#00d2d4" />
            <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.08em' }}>
              READY TO BUILD OR MODERNIZE?
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2.15rem, 3.8vw, 3.25rem)',
              fontWeight: 900,
              lineHeight: 1.15,
              color: '#ffffff',
              marginBottom: '1.25rem',
              letterSpacing: '-0.02em'
            }}
          >
            Let's engineer the system your business actually needs.
          </h2>

          <p
            style={{
              fontSize: '1.15rem',
              color: 'rgba(255, 255, 255, 0.8)',
              lineHeight: 1.6,
              marginBottom: '2.5rem',
              maxWidth: '640px',
              marginLeft: 'auto',
              marginRight: 'auto'
            }}
          >
            Tell us what you are trying to build, replace, integrate, or improve. We can help define the right architecture, technical roadmap, and delivery sprint model.
          </p>

          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              onClick={() => onOpenConsultation('Software Engineering Direct Brief')}
              className="btn btn-primary"
              style={{
                padding: '0.95rem 2.25rem',
                fontSize: '1rem',
                fontWeight: 800,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
            >
              <span>Start a Conversation</span>
              <ArrowRight size={16} />
            </button>

            <a
              href="/our-expertise"
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.('/our-expertise');
              }}
              className="btn btn-secondary"
              style={{
                padding: '0.95rem 2rem',
                fontSize: '1rem',
                fontWeight: 700,
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                color: '#ffffff',
                border: '1.5px solid rgba(255, 255, 255, 0.2)',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem'
              }}
            >
              <span>Explore Our Expertise</span>
              <ChevronRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Scoped CSS for Responsive Grid Adjustments */}
      <style>{`
        @media (max-width: 992px) {
          .software-hero-grid,
          .enterprise-problem-grid,
          .software-philosophy-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .challenge-points-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 960px) {
          .advantage-ledger-row {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
        }
      `}</style>
    </div>
  );
};
