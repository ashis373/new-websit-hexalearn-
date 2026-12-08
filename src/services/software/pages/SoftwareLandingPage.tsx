import React, { useState } from 'react';
import {
  Code2,
  Server,
  Layers,
  Cpu,
  Database,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Workflow,
  Terminal,
  Layout,
  Network,
  RefreshCw,
  Lock,
  Boxes,
  Users,
  Award,
  Compass,
  TrendingUp,
  ArrowUpRight,
  Search,
  Check,
  Zap,
  Globe2,
  Activity,
  AlertCircle,
  Smartphone,
  Settings
} from 'lucide-react';
import { SoftwareHeroEcosystem } from '../components/SoftwareHeroEcosystem';
import { InteractiveSolutionBlueprint } from '../../../components/ui/InteractiveSolutionBlueprint';
import { ConnectedDeliveryArchitecture } from '../../../components/ui/ConnectedDeliveryArchitecture';
import { EngineeringDepthGraphic } from '../components/EngineeringDepthGraphic';
import { getAppUrl } from '../../../services/urlHelper';
import { useBusinessFact } from '../../../services/businessFacts';

interface SoftwareLandingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation: (topic: string) => void;
}

export const SoftwareLandingPage: React.FC<SoftwareLandingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  const [activeProblemIdx, setActiveProblemIdx] = useState<number>(0);
  const [activeLifecycleIdx, setActiveLifecycleIdx] = useState<number>(0);
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  // 5 Recognizable Business Friction Situations for Section 02
  const businessProblems = [
    {
      id: 'duplicate-data',
      num: '01',
      title: 'Teams enter the same information more than once',
      description: 'Data lives across different systems, creating duplication, rework, and avoidable errors.',
      tag: 'Disconnected data'
    },
    {
      id: 'slow-approvals',
      num: '02',
      title: 'Approvals take too long',
      description: 'Important work gets stuck between people, teams, and disconnected processes.',
      tag: 'Workflow bottlenecks'
    },
    {
      id: 'software-mismatch',
      num: '03',
      title: "Existing software doesn't fit the way you work",
      description: 'Teams create manual workarounds because standard software cannot support how the business actually operates.',
      tag: 'Rigid systems'
    },
    {
      id: 'tool-switching',
      num: '04',
      title: 'People switch between too many systems',
      description: 'Employees, managers, partners, or customers need different tools to complete what should feel like one process.',
      tag: 'User friction'
    },
    {
      id: 'legacy-blockers',
      num: '05',
      title: 'Older systems hold new initiatives back',
      description: 'Critical applications become harder to change, integrate, and scale as the business evolves.',
      tag: 'Legacy constraints'
    }
  ];

  // 8 Canonical Child Services for Section 06
  const canonicalServices = [
    {
      number: '01',
      id: 'custom-software',
      name: 'Custom software development',
      badge: 'Bespoke Logic',
      desc: 'Bespoke business platforms and operations engines engineered to eliminate SaaS toll fees.',
      slug: '/services/software/custom-software'
    },
    {
      number: '02',
      id: 'web-apps',
      name: 'Web application development',
      badge: 'React & TypeScript',
      desc: 'High-speed single-page web applications with optimistic UI updates and sub-second states.',
      slug: '/services/software/web-applications'
    },
    {
      number: '03',
      id: 'enterprise-apps',
      name: 'Enterprise application engineering',
      badge: 'Mission-Critical',
      desc: 'Dealer management portals, role-gated systems, and multi-tier operational workspaces.',
      slug: '/services/software/enterprise-applications'
    },
    {
      number: '04',
      id: 'saas-development',
      name: 'Saas architecture development',
      badge: 'Multi-Tenant Scale',
      desc: 'Subscription platforms with automated workspace provisioning and PostgreSQL row-level security.',
      slug: '/services/software/saas-development'
    },
    {
      number: '05',
      id: 'apis-integration',
      name: 'API development & integration',
      badge: 'High Throughput',
      desc: 'Token-authenticated REST & GraphQL connectors linking ERP, CRM, and HR systems databases.',
      slug: '/services/software/apis'
    },
    {
      number: '06',
      id: 'modernization',
      name: 'Legacy software modernization',
      badge: 'Strangler Fig Pattern',
      desc: 'Systematically refactoring aging PHP/.NET monoliths into containerized microservices.',
      slug: '/services/software/modernization'
    },
    {
      number: '07',
      id: 'aws-cloud',
      name: 'AWS cloud services & DevOps',
      badge: 'Zero-Downtime CI/CD',
      desc: 'Terraform infrastructure provisioning, Docker orchestration, and 24/7 telemetry monitoring.',
      slug: '/services/software/aws-cloud'
    },
    {
      number: '08',
      id: 'lms-development',
      name: 'LMS development & multi-tenant',
      badge: 'Moodle & Bespoke',
      desc: 'Proprietary LMS platforms and assessment dashboards supporting 150,000+ concurrent users.',
      slug: '/services/software/lms-development'
    }
  ];

  // 5-Stage Governed Delivery Lifecycle for Section 06
  const lifecycleSteps = [
    {
      num: '01',
      phase: 'Discover',
      title: 'Scoping & constraints',
      desc: 'Audit requirements, map legacy dependencies, and establish non-negotiable performance criteria.',
      deliverables: ['Architecture feasibility audit', 'Data dependency map', 'Security & SLA matrix'],
      color: '#004593',
      icon: Search
    },
    {
      num: '02',
      phase: 'Architect',
      title: 'System & topology design',
      desc: 'Domain microservices, relational schemas, OpenAPI 3.0 contracts, and zero-trust perimeters.',
      deliverables: ['Relational schema specs', 'API interface contracts', 'Terraform cloud blueprints'],
      color: '#00b4b8',
      icon: Compass
    },
    {
      num: '03',
      phase: 'Build',
      title: 'Synchronized execution',
      desc: 'Type-safe React/Node pods with automated unit test harnesses, peer RFC reviews, and Docker builds.',
      deliverables: ['Two-week sprint demos', 'Automated CI/CD pipelines', 'Strict TypeScript monorepo'],
      color: '#3E8F2A',
      icon: Users
    },
    {
      num: '04',
      phase: 'Validate',
      title: 'Quality & security gates',
      desc: 'Automated Playwright regression testing, OWASP ZAP penetration scans, and WCAG, ADA, and 508 compliance audits.',
      deliverables: ['Automated test suite', `${iso27001Label} security audit`, 'Multi-browser verification'],
      color: '#67C84A',
      icon: ShieldCheck
    },
    {
      num: '05',
      phase: 'Transfer & Evolve',
      title: '100% IP handover & SLAs',
      desc: 'Full Git repository handover with clean documentation and continuous 99.9% production SLAs.',
      deliverables: ['Full source code handover', 'Terraform runbooks', 'Continuous 99.9% SLAs'],
      color: '#002d72',
      icon: CheckCircle2
    }
  ];

  return (
    <div className="software-landing-page-root" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)' }}>
      {/* ========================================================================= */}
      {/* SECTION 01 — HERO (DARK AUTHORITY #001238)                                */}
      {/* Visual: Radial Node Ecosystem (SoftwareHeroEcosystem)                     */}
      {/* ========================================================================= */}
      <section
        id="section-hero"
        style={{
          paddingTop: 'calc(var(--header-height) + 3.5rem)',
          paddingBottom: '4.5rem',
          backgroundColor: '#001238',
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(0, 210, 212, 0.15), transparent 60%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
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
          {/* Standard Authority Breadcrumb Navigation (Exact Pattern Matching IndustryHero) */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '2.5rem',
              position: 'relative',
              zIndex: 5
            }}
          >
            <ol
              style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                listStyle: 'none',
                padding: 0,
                margin: 0,
                gap: '0.5rem 0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1.45
              }}
            >
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/');
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 10.5L12 3L21 10.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M5.5 9.5V20H18.5V9.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9.5 20V14H14.5V20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Home</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'rgba(255, 255, 255, 0.72)',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    cursor: 'default'
                  }}
                >
                  <span>Services</span>
                </span>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'flex-start',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none'
                ,
                  maxWidth: '100%'
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    flexShrink: 0,
                    marginTop: '0.45em',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                  }}
                />
                <span>Software Engineering</span>
              </li>
            </ol>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '3rem',
              alignItems: 'center'
            }}
            className="software-hero-grid"
          >
            <div>
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.5vw, 42.4px)',
                  fontWeight: 800,
                  lineHeight: 1.18,
                  letterSpacing: '-0.025em',
                  color: '#ffffff',
                  marginBottom: '1.25rem',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Digital platforms & enterprise applications engineered around{' '}<br></br>
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'inline'
                  }}
                >
                  How your organization actually operates
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(1rem, 1.2vw, 19.2px)',
                  color: 'rgba(255, 255, 255, 0.82)',
                  lineHeight: 1.65,
                  marginBottom: '2rem',
                  maxWidth: '65ch',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                HexaLearn architects, builds, modernizes, and integrates mission-critical digital systems, spanning multi-tenant learning platforms, operational portals, and legacy microservices refactoring, backed by full source code ownership and ISO-Certified quality governance.
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  onClick={() => onOpenConsultation('Software Engineering Scope')}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 1.85rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: '9999px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  <span>Discuss your engineering need</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href="#section-complexity-response"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('section-complexity-response')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                    color: '#ffffff',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <span>Explore what we engineer</span>
                </a>
              </div>
            </div>

            <div>
              <SoftwareHeroEcosystem onSelectPractice={onNavigate} />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 02 — THE BUSINESS PROBLEM & OUR THREE ENGINEERING PATHS (LIGHT)   */}
      {/* Visual: Line-Driven Narrative Schematic (Problems → Engineering → Paths)  */}
      {/* ========================================================================= */}
      <section
        id="section-complexity-response"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '4.5rem',
          paddingBottom: '4.5rem',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          {/* 1. Header: Plain-English Business Reality (Centered) */}
          <div style={{ maxWidth: '820px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
              <AlertCircle size={14} color="var(--brand-blue-600, #004593)" />
              <span>THE BUSINESS PROBLEM</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: 'var(--brand-navy-950, #000c22)',
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: '0.85rem',
                letterSpacing: '-0.025em',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              When systems don't work together, work slows down
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: '0 auto', maxWidth: '780px', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
              Your people shouldn't have to work around your software. When business processes span multiple systems, teams, locations, or user roles, small operational gaps compound into delays, errors, and lost momentum.
            </p>
          </div>

          {/* 2. Line-Driven Narrative Architecture: 5 Business Friction Points Converging to 3 Engineering Paths */}
          <div
            style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: '20px',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              marginBottom: '2.5rem',
              position: 'relative'
            }}
          >
            {/* Step A: 5 Business Friction Statements (Cohesive Brand Palette) */}
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: 'var(--brand-blue-600, #004593)' }} />
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    RECOGNIZABLE OPERATIONAL CONSTRAINTS
                  </span>
                </div>
                <span style={{ fontSize: '0.72rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 700, backgroundColor: 'rgba(0, 69, 147, 0.08)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-full)', border: '1px solid rgba(0, 69, 147, 0.2)' }}>Operational pain points</span>
              </div>

              {/* Connected Line Stepper of 5 Business Situations (Corporate Brand System) */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(5, 1fr)',
                  gap: '0.75rem'
                }}
                className="business-problems-stepper"
              >
                {businessProblems.map((prob, pIdx) => {
                  const isActive = activeProblemIdx === pIdx;
                  return (
                    <div
                      key={prob.id}
                      onClick={() => setActiveProblemIdx(pIdx)}
                      style={{
                        padding: '1.1rem 1rem',
                        borderRadius: '12px',
                        backgroundColor: isActive ? 'rgba(0, 69, 147, 0.05)' : '#ffffff',
                        border: '1.5px solid',
                        borderColor: isActive ? 'var(--brand-blue-600, #004593)' : 'var(--border-light, #e2e8f0)',
                        cursor: 'default',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        minHeight: '135px',
                        transition: 'all 0.2s ease',
                        boxShadow: isActive ? '0 8px 24px rgba(0, 69, 147, 0.12)' : '0 2px 8px rgba(0, 18, 56, 0.04)',
                        position: 'relative'
                      }}
                      onMouseEnter={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.35)';
                          e.currentTarget.style.backgroundColor = '#f8fafc';
                          e.currentTarget.style.transform = 'translateY(-2px)';
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isActive) {
                          e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                          e.currentTarget.style.backgroundColor = '#ffffff';
                          e.currentTarget.style.transform = 'none';
                        }
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.45rem' }}>
                          <span style={{ fontSize: '0.72rem', fontWeight: 900, color: 'var(--brand-blue-600, #004593)', fontFamily: 'monospace' }}>
                            {prob.num}
                          </span>
                          <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: '4px', backgroundColor: 'rgba(0, 69, 147, 0.08)', color: 'var(--brand-blue-600, #004593)', border: '1px solid rgba(0, 69, 147, 0.15)' }}>
                            {prob.tag}
                          </span>
                        </div>
                        <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.3, marginBottom: '0.35rem' }}>
                          {prob.title}
                        </div>
                      </div>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.4, margin: 0 }}>
                        {prob.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Central Convergence Line (SVG Vector Flow from Blue Problem Core into Green Engineering Core) */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '1.75rem 0', position: 'relative' }} aria-hidden="true">
              <svg viewBox="0 0 800 40" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '720px', height: '36px' }}>
                <path d="M40 10C160 10 280 20 400 20C520 20 640 10 760 10" stroke="url(#problemLineGrad)" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="400" cy="20" r="6" fill="var(--brand-primary, #3E8F2A)" />
                <circle cx="400" cy="20" r="12" stroke="var(--brand-primary, #3E8F2A)" strokeWidth="1.5" strokeOpacity="0.5" />
                <circle cx="400" cy="20" r="2.5" fill="#ffffff" />
                <defs>
                  <linearGradient id="problemLineGrad" x1="40" y1="20" x2="760" y2="20" gradientUnits="userSpaceOnUse">
                    <stop stopColor="var(--brand-blue-600, #004593)" />
                    <stop offset="0.5" stopColor="var(--brand-primary, #3E8F2A)" />
                    <stop offset="1" stopColor="var(--brand-cyan-300, #00d2d4)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Step B: The Engineering Response — 3 Strongly Highlighted Paths (BUILD · CONNECT · MODERNIZE) */}
            <div>
              <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.25rem 0.85rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'rgba(62, 143, 42, 0.12)',
                    border: '1px solid rgba(62, 143, 42, 0.3)',
                    marginBottom: '0.5rem'
                  }}
                >
                  <CheckCircle2 size={13} color="var(--brand-primary, #3E8F2A)" />
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    THE ENGINEERING RESPONSE
                  </span>
                </div>
                <h3 style={{ fontSize: 'clamp(1.35rem, 2.2vw, 1.65rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: 0, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                  We turn those operational constraints into three engineered paths
                </h3>
              </div>

              {/* 3 Solution Territories Highlighted Cards */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, 1fr)',
                  gap: '1.35rem'
                }}
                className="three-paths-grid"
              >
                {/* Branch 01: BUILD (Highlighted Navy/Blue System) */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '2px solid #004593',
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s ease',
                    boxShadow: '0 12px 30px rgba(0, 69, 147, 0.12)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 18px 40px rgba(0, 69, 147, 0.2)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 69, 147, 0.12)';
                  }}
                >
                  {/* Subtle Top Accent Strip */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', backgroundColor: '#004593' }} />

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#004593', letterSpacing: '0.08em', backgroundColor: 'rgba(0, 69, 147, 0.08)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                           PATH 01
                        </span>
                        <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#004593' }}>BUILD</span>
                      </div>
                      <div style={{ width: '28px', height: '28px', borderRadius: '6px', backgroundColor: 'rgba(0, 69, 147, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#004593' }}>
                        <Boxes size={16} />
                      </div>
                    </div>

                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.3, marginBottom: '0.65rem', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                      Software that fits the way your business actually operates
                    </h4>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.55, marginBottom: '1.5rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>Enterprise applications, portals, custom SaaS platforms, and proprietary learning technology engineered from first principles.</p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                    {[
                      { name: 'Custom software', slug: '/services/software/custom-software' },
                      { name: 'Web applications', slug: '/services/software/web-applications' },
                      { name: 'Enterprise apps', slug: '/services/software/enterprise-applications' },
                      { name: 'SaaS development', slug: '/services/software/saas-development' }
                    ].map((item, idx) => (
                      <a
                        key={idx}
                        href={getAppUrl(item.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate?.(item.slug);
                        }}
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: '#004593',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: '0.3rem 0.6rem',
                          borderRadius: '6px',
                          backgroundColor: 'rgba(0, 69, 147, 0.06)',
                          border: '1px solid rgba(0, 69, 147, 0.15)',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight size={11} />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Branch 02: CONNECT (Highlighted Cyan/Teal Mesh) */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '2px solid #00b4b8',
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s ease',
                    boxShadow: '0 12px 30px rgba(0, 180, 184, 0.15)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 18px 40px rgba(0, 180, 184, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 180, 184, 0.15)';
                  }}
                >
                  {/* Subtle Top Accent Strip */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', backgroundColor: '#00b4b8' }} />

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 900, color: '#00b4b8', letterSpacing: '0.08em', backgroundColor: 'rgba(0, 180, 184, 0.08)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                          PATH 02
                        </span>
                        <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#00b4b8' }}>CONNECT</span>
                      </div>
                      <div style={{ width: '28px', height: '28px', borderRadius: '6px', backgroundColor: 'rgba(0, 180, 184, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00b4b8' }}>
                        <Network size={16} />
                      </div>
                    </div>

                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.3, marginBottom: '0.65rem', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                      Systems that work together instead of creating more work
                    </h4>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.55, marginBottom: '1.5rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                      Secure data integrations, API gateways, single sign-on federation, and automated synchronization across business tools.
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                    {[
                      { name: 'API development & integration', slug: '/services/software/apis' },
                      { name: 'LMS development & integrations', slug: '/services/software/lms-development' }
                    ].map((item, idx) => (
                      <a
                        key={idx}
                        href={getAppUrl(item.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate?.(item.slug);
                        }}
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: '#00b4b8',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: '0.3rem 0.6rem',
                          borderRadius: '6px',
                          backgroundColor: 'rgba(0, 180, 184, 0.06)',
                          border: '1px solid rgba(0, 180, 184, 0.18)',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight size={11} />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Branch 03: MODERNIZE (Highlighted Vibrant Green System) */}
                <div
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '2px solid var(--brand-primary, #3E8F2A)',
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.25s ease',
                    boxShadow: '0 12px 30px rgba(62, 143, 42, 0.15)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.boxShadow = '0 18px 40px rgba(62, 143, 42, 0.25)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.boxShadow = '0 12px 30px rgba(62, 143, 42, 0.15)';
                  }}
                >
                  {/* Subtle Top Accent Strip */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', backgroundColor: 'var(--brand-primary, #3E8F2A)' }} />

                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                        <span style={{ fontSize: '0.72rem', fontWeight: 900, color: 'var(--brand-primary, #3E8F2A)', letterSpacing: '0.08em', backgroundColor: 'rgba(62, 143, 42, 0.08)', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                          PATH 03
                        </span>
                        <span style={{ fontSize: '1.1rem', fontWeight: 900, color: 'var(--brand-primary, #3E8F2A)' }}>MODERNIZE</span>
                      </div>
                      <div style={{ width: '28px', height: '28px', borderRadius: '6px', backgroundColor: 'rgba(62, 143, 42, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--brand-primary, #3E8F2A)' }}>
                        <RefreshCw size={16} />
                      </div>
                    </div>

                    <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.3, marginBottom: '0.65rem', fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                      Existing technology that can evolve without disruption
                    </h4>

                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.55, marginBottom: '1.5rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                      Legacy database transformation, monolithic application refactoring, and automated cloud infrastructure migration.
                    </p>
                  </div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                    {[
                      { name: 'Legacy software modernization', slug: '/services/software/modernization' },
                      { name: 'AWS cloud services & DevOps', slug: '/services/software/aws-cloud' }
                    ].map((item, idx) => (
                      <a
                        key={idx}
                        href={getAppUrl(item.slug)}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate?.(item.slug);
                        }}
                        style={{
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'var(--brand-primary, #3E8F2A)',
                          textDecoration: 'none',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          padding: '0.3rem 0.6rem',
                          borderRadius: '6px',
                          backgroundColor: 'rgba(62, 143, 42, 0.06)',
                          border: '1px solid rgba(62, 143, 42, 0.18)',
                          transition: 'all 0.15s ease'
                        }}
                      >
                        <span>{item.name}</span>
                        <ArrowUpRight size={11} />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 03 — HOW WE ENGINEER THE WHOLE SYSTEM (LIGHT ARCHITECTURAL #f8fafc) */}
      {/* Visual: Interactive 5-Tier Architecture Topology Blueprint                 */}
      {/* ========================================================================= */}
      <section
        id="section-interactive-blueprint"
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
              <Workflow size={14} color="var(--brand-blue-600, #004593)" />
              <span>WHOLE-SYSTEM TOPOLOGY</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: 'var(--brand-navy-950, #000c22)',
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: '0.85rem',
                letterSpacing: '-0.025em',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              How complex systems become one working platform
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: '0 auto', maxWidth: '780px', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
              We build complete, reliable digital platforms from front-end screens to automated workflows, API connectors, and private databases. Click any layer to see what we deliver:
            </p>
          </div>

          {/* Interactive Whole-System Blueprint Component */}
          <InteractiveSolutionBlueprint />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 04 — ENGINEERING THAT CREATES OUTCOMES (DARK BLUEPRINT #000c22)   */}
      {/* Visual: EngineeringDepthGraphic + Large-Statistic Proof Anchors           */}
      {/* ========================================================================= */}
      <section
        id="section-proof"
        className="section section-dark"
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#000c22',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        {/* Ambient Radial Energy Accents (Matching Home Page) */}
        <div
          className="ambient-glow-1"
          style={{
            position: 'absolute',
            top: '-10%',
            left: '10%',
            width: '650px',
            height: '650px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, var(--brand-accent, #49A429) 0%, rgba(73, 164, 41, 0.18) 45%, transparent 70%)',
            filter: 'blur(80px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />
        <div
          className="ambient-glow-2"
          style={{
            position: 'absolute',
            bottom: '-10%',
            right: '5%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 69, 147, 0.4) 0%, transparent 70%)',
            filter: 'blur(80px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        {/* Precision Structural Vector Grid (Isometric/Orthogonal Blueprint Aesthetic) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            opacity: 0.35,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        {/* Proprietary IP Engineering Schematic / Architecture Trace Graphic */}
        <EngineeringDepthGraphic />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.05fr 0.95fr',
              gap: '3.5rem',
              alignItems: 'center'
            }}
            className="proof-statement-grid"
          >
            {/* Left: Engineering Discipline & Context */}
            <div>
              <div
                className="badge-pill dark"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  marginBottom: '0.85rem'
                }}
              >
                <Cpu size={14} color="var(--brand-cyan-300, #00d2d4)" style={{ flexShrink: 0 }} />
                <span style={{ color: '#ffffff', fontWeight: 800, letterSpacing: '0.08em' }}>
                  MEASURABLE PRODUCTION EVIDENCE
                </span>
              </div>

              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  color: '#ffffff',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: '0.85rem',
                  letterSpacing: '-0.025em',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Software built to run reliably every day
              </h2>
              <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.65, marginBottom: '1.75rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                We build systems that last. Every technical decision - from clean database design to fast response caching - is tested against real daily traffic and proven business results.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {[
                  'Clear business logic built without expensive vendor licenses',
                  'Fast, smooth screens during your busiest business hours',
                  '100% full ownership of your source code and data'
                ].map((point, pIdx) => (
                  <div key={pIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--brand-accent-vibrant, #67C84A)" style={{ flexShrink: 0 }} />
                    <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#ffffff' }}>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Large-Statistic Proof Panels */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Proof 01: Multi-Language SCORM Wrapper Architecture */}
              <div
                className="proof-panel-card"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '16px',
                  border: '1.5px solid rgba(0, 210, 212, 0.25)',
                  padding: '1.75rem',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
                  backdropFilter: 'blur(8px)',
                  display: 'grid',
                  gridTemplateColumns: '0.4fr 1fr',
                  gap: '1.5rem',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: 'clamp(2.5rem, 4vw, 3.25rem)', fontWeight: 900, color: 'var(--brand-accent-vibrant, #67C84A)', lineHeight: 1 }}>
                    Up to 60%
                  </div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: '#00d2d4', textTransform: 'uppercase', marginTop: '0.25rem' }}>File size reduction</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.68rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>GLOBAL ENTERPRISE LEARNING ARCHITECTURE</div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.35rem' }}>Multi-language SCORM wrapper & consolidated packaging engine</h4>
                  <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.45, margin: '0 0 0.5rem' }}>
                    Open-source SCORM wrapper architecture consolidated multi-language packages, deduplicated shared media assets, and bridged cross-standard LMS communication.
                  </p>
                  <a
                    href={getAppUrl('/case-studies/multi-language-scorm-wrapper-architecture')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.('/case-studies/multi-language-scorm-wrapper-architecture');
                    }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', fontWeight: 700, color: '#00d2d4', textDecoration: 'none' }}
                  >
                    <span>Read case study</span>
                    <ArrowRight size={12} />
                  </a>
                </div>
              </div>

              {/* Proof 02: Enterprise Workflow Platform */}
              <div
                className="proof-panel-card"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '16px',
                  border: '1.5px solid rgba(73, 164, 41, 0.3)',
                  padding: '1.75rem',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.25)',
                  backdropFilter: 'blur(8px)',
                  display: 'grid',
                  gridTemplateColumns: '0.4fr 1fr',
                  gap: '1.5rem',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontSize: 'clamp(2.15rem, 3.5vw, 2.75rem)', fontWeight: 900, color: '#00d2d4', lineHeight: 1 }}>
                    100%
                  </div>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', textTransform: 'uppercase', marginTop: '0.25rem' }}>Unified platform</div>
                </div>
                <div>
                  <div style={{ fontSize: '0.68rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', marginBottom: '0.2rem' }}>GLOBAL ENTERPRISE ORGANIZATION</div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.35rem' }}>Scalable web application for complex business workflows</h4>
                  <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.45, margin: '0 0 0.5rem' }}>
                    Custom web application consolidated fragmented multi-step business operations, centralized critical data, and established granular role-based governance.
                  </p>
                  <a
                    href={getAppUrl('/case-studies/enterprise-workflow-platform')}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.('/case-studies/enterprise-workflow-platform');
                    }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-accent-vibrant, #67C84A)', textDecoration: 'none' }}
                  >
                    <span>Read case study</span>
                    <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 05 — SPECIALIST PRACTICE DISCIPLINES (LIGHT COMPACT #f8fafc)       */}
      {/* Visual: High-Precision 4x2 Interactive Capability Matrix                   */}
      {/* ========================================================================= */}
      <section
        id="section-specialist-disciplines"
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ maxWidth: '720px' }}>
              <div className="badge-pill">
                <Cpu size={14} color="var(--brand-blue-600, #004593)" />
                <span>SPECIALIST PRACTICE DISCIPLINES</span>
              </div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  color: 'var(--brand-navy-950, #000c22)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  margin: 0,
                  letterSpacing: '-0.025em',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                13 core software engineering capabilities
              </h2>
            </div>
            <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #475569)', fontWeight: 600 }}>
              Direct access to dedicated engineering practices & case studies
            </div>
          </div>

          {/* Elevated Interactive Matrix */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: '1.25rem'
            }}
            className="specialist-services-matrix"
          >
            {[
              {
                number: '01',
                name: 'Custom software development',
                badge: 'Bespoke logic',
                desc: 'Purpose-built enterprise platforms engineered from first principles to eliminate vendor licensing tolls.',
                features: ['Role-based dashboards', 'Custom business rules', '100% IP handover'],
                icon: Code2,
                slug: '/services/software/custom-software',
                accentColor: '#004593'
              },
              {
                number: '02',
                name: 'Web applications',
                badge: 'React & Node.js',
                desc: 'High-speed, responsive single-page web applications with sub-second states and WCAG, ADA, and 508 compliance.',
                features: ['Sub-second UI state', 'Optimistic caching', 'Mobile touch views'],
                icon: Layout,
                slug: '/services/software/web-applications',
                accentColor: '#00b4b8'
              },
              {
                number: '03',
                name: 'Website design & development',
                badge: 'UI/UX & CMS',
                desc: 'Responsive corporate sites, React/Next.js builds, CMS platforms, Shopify eCommerce, and Core Web Vitals tuning.',
                features: ['Design systems & Figma', 'WordPress/Strapi/Shopify', 'Technical SEO & speed'],
                icon: Globe2,
                slug: '/services/software/website-design-development',
                accentColor: 'var(--brand-primary, #3E8F2A)'
              },
              {
                number: '04',
                name: 'Enterprise applications',
                badge: 'Mission-critical',
                desc: 'Dealer management portals, multi-tier operational workspaces, and role-governed ERP sync engines.',
                features: ['High-throughput queue', 'Granular RBAC security', 'Audit logging trail'],
                icon: Boxes,
                slug: '/services/software/enterprise-applications',
                accentColor: 'var(--brand-primary, #3E8F2A)'
              },
              {
                number: '05',
                name: 'SaaS platform development',
                badge: 'Multi-tenant scale',
                desc: 'Scalable subscription platforms with automated tenant provisioning and PostgreSQL row-level security.',
                features: ['Isolated tenant schemas', 'Usage-based metering', 'Stripe/Chargebee sync'],
                icon: Server,
                slug: '/services/software/saas-development',
                accentColor: '#004593'
              },
              {
                number: '06',
                name: 'API development & integration',
                badge: 'Secure mesh',
                desc: 'High-throughput REST and GraphQL data connectors linking ERP, CRM, HR systems, and legacy databases.',
                features: ['OpenAPI 3.0 specs', 'Token authentication', 'Bi-directional sync'],
                icon: Network,
                slug: '/services/software/apis',
                accentColor: '#00b4b8'
              },
              {
                number: '07',
                name: 'Legacy modernization',
                badge: 'Strangler fig',
                desc: 'Systematically decomposing legacy .NET/PHP monoliths into containerized microservices without downtime.',
                features: ['Zero-downtime cutover', 'Database decoupling', 'Flash-to-HTML5 engines'],
                icon: RefreshCw,
                slug: '/services/software/modernization',
                accentColor: 'var(--brand-primary, #3E8F2A)'
              },
              {
                number: '08',
                name: 'AWS cloud & DevOps',
                badge: 'Infrastructure as code',
                desc: 'Terraform infrastructure provisioning, automated CI/CD deployment pipelines, and 24/7 telemetry monitoring.',
                features: ['Zero-downtime blue/green', 'Automated VPC setups', '24/7 Prometheus metrics'],
                icon: Zap,
                slug: '/services/software/aws-cloud',
                accentColor: '#004593'
              },
              {
                number: '09',
                name: 'LMS platforms & EdTech',
                badge: '150k+ concurrency',
                desc: 'Proprietary multi-tenant learning platforms, custom assessment players, and SCORM/xAPI conformance.',
                features: ['Moodle core customization', 'xAPI behavioral tracking', 'High concurrency scale'],
                icon: Award,
                slug: '/services/software/lms-development',
                accentColor: '#00b4b8'
              },
              {
                number: '10',
                name: 'Mobile application development',
                badge: 'iOS & Android',
                desc: 'Cross-platform React Native and native mobile applications with offline-first synchronization and biometric security.',
                features: ['Offline-first sync', 'Native device APIs', 'Enterprise MDM readiness'],
                icon: Smartphone,
                slug: '/services/software/mobile-apps',
                accentColor: 'var(--brand-primary, #3E8F2A)'
              },
              {
                number: '11',
                name: 'AI application & RAG development',
                badge: 'Applied AI',
                desc: 'Private retrieval-augmented generation pipelines, vector search engines, and automated workflow agents.',
                features: ['Enterprise vector RAG', 'Private model sandboxes', 'Automated agent pipelines'],
                icon: Cpu,
                slug: '/services/software/ai-applications',
                accentColor: '#004593'
              },
              {
                number: '12',
                name: 'Learning technology development',
                badge: 'SCORM/xAPI/cmi5',
                desc: 'Custom SCORM/xAPI conformance engines, assessment players, and micro-learning runtime wrapper bridges.',
                features: ['xAPI LRS dispatch', 'cmi5 compliance', 'Custom course runtimes'],
                icon: Terminal,
                slug: '/services/software/learning-technology',
                accentColor: '#00b4b8'
              },
              {
                number: '13',
                name: 'Moodle LMS customization & plugins',
                badge: 'Moodle core',
                desc: 'Core architecture extensions, custom theme development, and high-concurrency database optimizations for Moodle.',
                features: ['Custom plugin bridges', 'Responsive brand themes', 'Database scaling audits'],
                icon: Settings,
                slug: '/services/software/moodle',
                accentColor: 'var(--brand-primary, #3E8F2A)'
              }
            ].map((srv) => {
              const IconComponent = srv.icon;
              return (
                <a
                  key={srv.number}
                  href={getAppUrl(srv.slug)}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.(srv.slug);
                  }}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    padding: '1.65rem 1.5rem',
                    border: '1.5px solid rgba(0, 69, 147, 0.12)',
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 4px 20px rgba(0, 45, 120, 0.04)',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-6px)';
                    e.currentTarget.style.borderColor = srv.accentColor;
                    e.currentTarget.style.boxShadow = `0 16px 36px rgba(0, 45, 120, 0.1), 0 0 28px ${srv.accentColor}28`;
                    const flare = e.currentTarget.querySelector('.corner-aurora-flare') as HTMLElement;
                    if (flare) {
                      flare.style.opacity = '0.9';
                      flare.style.transform = 'scale(1.25)';
                    }
                    const lightBar = e.currentTarget.querySelector('.corner-light-bar') as HTMLElement;
                    if (lightBar) {
                      lightBar.style.opacity = '1';
                      lightBar.style.transform = 'scaleX(1)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.12)';
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 45, 120, 0.04)';
                    const flare = e.currentTarget.querySelector('.corner-aurora-flare') as HTMLElement;
                    if (flare) {
                      flare.style.opacity = '0.4';
                      flare.style.transform = 'scale(1)';
                    }
                    const lightBar = e.currentTarget.querySelector('.corner-light-bar') as HTMLElement;
                    if (lightBar) {
                      lightBar.style.opacity = '0.35';
                      lightBar.style.transform = 'scaleX(0.7)';
                    }
                  }}
                >
                  {/* Atmospheric Top-Right Aurora Spread Glow (Home Page Trusted Style) */}
                  <div
                    className="corner-aurora-flare"
                    style={{
                      position: 'absolute',
                      top: '-25px',
                      right: '-25px',
                      width: '120px',
                      height: '120px',
                      borderRadius: '50%',
                      background: `radial-gradient(circle, ${srv.accentColor} 0%, ${srv.accentColor}33 45%, transparent 70%)`,
                      filter: 'blur(16px)',
                      opacity: 0.4,
                      transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                      pointerEvents: 'none',
                      zIndex: 0
                    }}
                  />

                  {/* Diagonal Prismatic Light Blade */}
                  <div
                    className="corner-light-bar"
                    style={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: '48px',
                      height: '3px',
                      background: `linear-gradient(to left, ${srv.accentColor}, transparent)`,
                      borderRadius: '0 14px 0 0',
                      opacity: 0.35,
                      transform: 'scaleX(0.7)',
                      transformOrigin: 'right',
                      transition: 'all 0.3s ease',
                      pointerEvents: 'none',
                      zIndex: 1
                    }}
                  />

                  {/* Subtle Engineering Matrix Background Grid */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage: `
                        linear-gradient(to right, rgba(0, 69, 147, 0.035) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(0, 69, 147, 0.035) 1px, transparent 1px)
                      `,
                      backgroundSize: '16px 16px',
                      pointerEvents: 'none',
                      zIndex: 0
                    }}
                  />

                  <div style={{ position: 'relative', zIndex: 1 }}>
                    {/* Header Line: Number + Icon + Badge */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <span
                          style={{
                            fontSize: '0.85rem',
                            fontWeight: 900,
                            color: srv.accentColor,
                            fontFamily: 'monospace'
                          }}
                        >
                          {srv.number}
                        </span>
                        <div
                          style={{
                            width: '32px',
                            height: '32px',
                            borderRadius: '8px',
                            backgroundColor: `${srv.accentColor}12`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: srv.accentColor
                          }}
                        >
                          <IconComponent size={17} />
                        </div>
                      </div>

                      <span
                        style={{
                          fontSize: '0.65rem',
                          fontWeight: 800,
                          padding: '0.15rem 0.5rem',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(255, 255, 255, 0.9)',
                          color: 'var(--brand-navy-950, #000c22)',
                          border: '1px solid rgba(0, 69, 147, 0.12)'
                        }}
                      >
                        {srv.badge}
                      </span>
                    </div>

                    {/* Service Title */}
                    <h3
                      style={{
                        fontSize: '1.05rem',
                        fontWeight: 800,
                        color: 'var(--brand-navy-950, #000c22)',
                        lineHeight: 1.3,
                        marginBottom: '0.65rem',
                        fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                      }}
                    >
                      {srv.name}
                    </h3>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '0.8rem',
                        color: 'var(--text-secondary, #475569)',
                        lineHeight: 1.5,
                        marginBottom: '1.25rem',
                        fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                      }}
                    >
                      {srv.desc}
                    </p>

                    {/* 3 Core Capability Deliverable Bullets */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
                      {srv.features.map((feat, fIdx) => (
                        <div key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                          <div style={{ width: '4px', height: '4px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: srv.accentColor }} />
                          <span style={{ fontSize: '0.72rem', fontWeight: 600, color: 'var(--text-secondary, #334155)', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                            {feat}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Action Line */}
                  <div
                    style={{
                      paddingTop: '0.85rem',
                      borderTop: '1px solid rgba(0, 69, 147, 0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      position: 'relative',
                      zIndex: 1
                    }}
                  >
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: srv.accentColor }}>
                      Explore capability
                    </span>
                    <div
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        backgroundColor: `${srv.accentColor}15`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: srv.accentColor
                      }}
                    >
                      <ArrowUpRight size={13} />
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 06 — THE HEXALEARN DIFFERENCE (LIGHT DISTINCTIVE #ffffff)          */}
      {/* Visual: Cross-Practice Network / Multi-Discipline Convergence Architecture */}
      {/* ========================================================================= */}
      <section
        id="section-ecosystem"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
              <Layers size={14} color="var(--brand-blue-600, #004593)" />
              <span>THE HEXALEARN DIFFERENTIATOR</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: 'var(--brand-navy-950, #000c22)',
                marginBottom: '0.85rem',
                lineHeight: 1.2,
                fontWeight: 800,
                letterSpacing: '-0.025em',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Why software engineering is stronger with our connected ecosystem
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: '0 auto', maxWidth: '780px', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
              Software initiatives fail when technology is built in isolation from learning experience design, creative multimedia, and verified quality assurance. At HexaLearn, full-stack engineers collaborate directly with LXD architects, 3D artists, and QA leads under one unified delivery contract.
            </p>
          </div>

          <ConnectedDeliveryArchitecture />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 07 — GOVERNED EXECUTION & TRUST LEDGER (LIGHT COMPACT)             */}
      {/* ========================================================================= */}
      <section
        id="section-capabilities-delivery"
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          {/* Section 07 Header (Centered) */}
          <div style={{ maxWidth: '820px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
              <ShieldCheck size={14} color="var(--brand-blue-600, #004593)" />
              <span>GOVERNED EXECUTION & TRUST LEDGER</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: 'var(--brand-navy-950, #000c22)',
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: '0.85rem',
                letterSpacing: '-0.025em',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              How we govern software delivery from concept to production
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #334155)',
                lineHeight: 1.65,
                margin: '0 auto',
                maxWidth: '780px',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Every engineering engagement is structured through five verified checkpoints, providing predictable timelines, audited quality gates, and guaranteed intellectual property handover.
            </p>
          </div>

          {/* Part A: 5-Stage Governed Execution Track (Interactive Animated Lifecycle Presentation) */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-xl, 24px)',
              border: '1.5px solid var(--border-light, #e2e8f0)',
              padding: 'clamp(1.75rem, 3vw, 2.5rem)',
              marginBottom: '2.5rem',
              boxShadow: 'var(--shadow-md, 0 10px 30px rgba(0, 23, 56, 0.05))',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {/* Header with Live Active Phase Telemetry Indicator */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid var(--border-light, #e2e8f0)',
                paddingBottom: '1.25rem',
                marginBottom: '2rem',
                flexWrap: 'wrap',
                gap: '0.85rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <div
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '50%',
                    backgroundColor: lifecycleSteps[activeLifecycleIdx].color,
                    boxShadow: `0 0 10px ${lifecycleSteps[activeLifecycleIdx].color}`
                  }}
                  className="pulse-node-dot"
                />
                <span
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase'
                  }}
                >
                  THE GOVERNED EXECUTION LIFECYCLE
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted, #64748b)', fontWeight: 600 }}>Active phase:</span>
                <span
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: lifecycleSteps[activeLifecycleIdx].color,
                    backgroundColor: `${lifecycleSteps[activeLifecycleIdx].color}15`,
                    padding: '0.2rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    border: `1px solid ${lifecycleSteps[activeLifecycleIdx].color}30`
                  }}
                >
                  {lifecycleSteps[activeLifecycleIdx].num} · {lifecycleSteps[activeLifecycleIdx].phase.toUpperCase()}
                </span>
              </div>
            </div>

            {/* 5-Step Process Stepper with Smooth Interaction Transitions (Item 43 & 44) */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(5, 1fr)',
                gap: '1rem',
                marginBottom: '1.75rem'
              }}
              className="lifecycle-5-track"
            >
              {lifecycleSteps.map((step, idx) => {
                const Icon = step.icon;
                const isCurrent = activeLifecycleIdx === idx;
                const isPassed = idx < activeLifecycleIdx;

                return (
                  <div
                    key={idx}
                    onClick={() => setActiveLifecycleIdx(idx)}
                    style={{
                      position: 'relative',
                      padding: '1.15rem 1rem',
                      borderRadius: '14px',
                      backgroundColor: isCurrent ? `${step.color}0a` : '#ffffff',
                      border: '1.5px solid',
                      borderColor: isCurrent ? step.color : isPassed ? `${step.color}45` : 'var(--border-light, #e2e8f0)',
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'border-color 0.25s ease, background-color 0.25s ease, box-shadow 0.25s ease, transform 0.25s ease',
                      boxShadow: isCurrent ? `0 10px 25px ${step.color}20, 0 0 0 1px ${step.color}` : 'none',
                      transform: isCurrent ? 'translateY(-3px)' : 'none'
                    }}
                  >
                    {/* Top Step Pill & Connector Line */}
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem' }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: isCurrent ? step.color : '#ffffff',
                          border: `1.5px solid ${step.color}`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: isCurrent ? '#ffffff' : step.color,
                          fontWeight: 900,
                          fontSize: '0.78rem',
                          boxShadow: isCurrent ? `0 4px 12px ${step.color}40` : 'none',
                          transition: 'all 0.25s ease'
                        }}
                      >
                        <Icon size={16} />
                      </div>

                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          color: step.color,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em'
                        }}
                      >
                        PHASE {step.num}
                      </span>
                    </div>

                    <div>
                      <div
                        style={{
                          fontSize: '0.925rem',
                          fontWeight: 800,
                          color: 'var(--brand-navy-950, #000c22)',
                          lineHeight: 1.3,
                          marginBottom: 0
                        }}
                      >
                        {step.title}
                      </div>
                    </div>

                    {/* Active Bottom Progress Bar */}
                    {isCurrent && (
                      <div
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: '12px',
                          right: '12px',
                          height: '3px',
                          borderRadius: '3px 3px 0 0',
                          backgroundColor: step.color
                        }}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Active Stage Detailed Spotlight Banner with Fixed Min-Height (Item 43 & 44) */}
            <div
              style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderRadius: '16px',
                border: `1.5px solid ${lifecycleSteps[activeLifecycleIdx].color}30`,
                padding: '1.35rem 1.75rem',
                display: 'grid',
                gridTemplateColumns: '1.2fr 1.8fr',
                gap: '2rem',
                alignItems: 'center',
                minHeight: '145px',
                transition: 'border-color 0.25s ease, background-color 0.25s ease'
              }}
              className="lifecycle-spotlight-banner"
            >
              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: lifecycleSteps[activeLifecycleIdx].color, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.2rem' }}>
                  PHASE {lifecycleSteps[activeLifecycleIdx].num} STAGE FOCUS
                </div>
                <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.35rem' }}>
                  {lifecycleSteps[activeLifecycleIdx].phase}: {lifecycleSteps[activeLifecycleIdx].title}
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.5, margin: 0 }}>
                  {lifecycleSteps[activeLifecycleIdx].desc}
                </p>
              </div>

              <div>
                <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-muted, #64748b)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.65rem' }}>
                  VERIFIED STAGE DELIVERABLES & GOVERNANCE
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {lifecycleSteps[activeLifecycleIdx].deliverables.map((del, dIdx) => (
                    <div
                      key={dIdx}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.35rem 0.75rem',
                        borderRadius: '6px',
                        backgroundColor: '#ffffff',
                        border: '1px solid var(--border-light, #e2e8f0)',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: 'var(--brand-navy-950, #000c22)',
                        boxShadow: '0 2px 6px rgba(0, 23, 56, 0.03)'
                      }}
                    >
                      <CheckCircle2 size={13} color={lifecycleSteps[activeLifecycleIdx].color} />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Part B: Trust Ledger & Guaranteed IP Governance Strip (Item 45: Calibrated legible font sizes) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              gap: '1rem'
            }}
            className="trust-ledger-strip"
          >
            {[
              { label: '100% client code ownership', badge: 'Zero lock-in', detail: 'Complete handover of all source code repositories, setup scripts, and database models.' },
              { label: `${iso9001Label} & ${iso27001Label} security`, badge: 'Certified compliance', detail: 'Enterprise-grade encryption for all data in transit and at rest with isolated environments.' },
              { label: 'Verified quality governance', badge: 'Audited delivery', detail: 'Thorough peer reviews, automated quality tests, and dedicated QA verification on every release.' },
              { label: 'Guaranteed 99.9% uptime', badge: 'Production SLAs', detail: 'Proactive system monitoring, fast response support, and regular performance tuning.' }
            ].map((item, iIdx) => (
              <div
                key={iIdx}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '12px',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  padding: '1.25rem 1.15rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 2px 10px rgba(0, 18, 56, 0.04)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.5rem', marginBottom: '0.65rem' }}>
                  <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.35, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>{item.label}</span>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', backgroundColor: 'rgba(62, 143, 42, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px', whiteSpace: 'nowrap' }}>{item.badge}</span>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.55, margin: 0, fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 08 — ARCHITECTURE BEFORE SOLUTION (DARK AUTHORITY CTA #001238)    */}
      {/* Visual: Metaphor SVG Linear Solution Resolution                           */}
      {/* ========================================================================= */}
      <section
        id="section-cta"
        style={{
          backgroundColor: '#001238',
          backgroundImage: 'radial-gradient(ellipse 60% 50% at 50% 120%, rgba(0, 210, 212, 0.2), transparent 70%)',
          color: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '740px', margin: '0 auto', textAlign: 'center' }}>
            <div
              className="badge-pill dark"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                marginBottom: '1rem'
              }}
            >
              <span style={{ color: '#ffffff', fontWeight: 800, letterSpacing: '0.08em' }}>HAVE A COMPLEX SYSTEM TO BUILD, MODERNIZE OR CONNECT</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#ffffff',
                marginBottom: '1rem',
                letterSpacing: '-0.025em',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Let's map the architecture before we write the solution
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'rgba(255, 255, 255, 0.82)',
                lineHeight: 1.65,
                marginBottom: '2rem',
                maxWidth: '65ch',
                marginLeft: 'auto',
                marginRight: 'auto',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Tell us about your operational workflows, legacy dependencies, or platform requirements. Our domain architects will help define the right system roadmap and delivery squad structure.
            </p>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button
                onClick={() => onOpenConsultation('Software Engineering Technical Scope')}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: '9999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                <span>Discuss your engineering need</span>
                <ArrowRight size={16} />
              </button>

              <a
                href="#section-specialist-disciplines"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('section-specialist-disciplines')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn btn-secondary"
                style={{
                  padding: '0.85rem 1.75rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  color: '#ffffff',
                  border: '1.5px solid rgba(255, 255, 255, 0.2)',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                <span>Explore engineering capabilities</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Scoped Responsive CSS */}
      <style>{`
        @media (max-width: 1200px) {
          .specialist-services-matrix {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 992px) {
          .software-hero-grid,
          .proof-statement-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .business-problems-stepper {
            grid-template-columns: repeat(2, 1fr) !important;
          }
          .three-paths-grid,
          .specialist-services-matrix,
          .trust-ledger-strip {
            grid-template-columns: 1fr !important;
          }
          .lifecycle-5-track {
            grid-template-columns: 1fr !important;
          }
          .lifecycle-spotlight-banner {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
        }
        @media (max-width: 640px) {
          .proof-panel-card {
            grid-template-columns: 1fr !important;
            gap: 1rem !important;
          }
          .business-problems-stepper {
            grid-template-columns: 1fr !important;
          }
          .specialist-services-matrix,
          .trust-ledger-strip {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
