import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Smartphone,
  Gauge,
  Eye,
  FileCheck,
  Award,
  Terminal,
  Activity,
  Layers,
  Monitor,
  Check,
  ChevronRight,
  HelpCircle,
  Network,
  Workflow
} from 'lucide-react';
import { QaMainHeroGraphic } from '../components/QaMainHeroGraphic';
import { useBusinessFact } from '../../../services/businessFacts';

interface QaLandingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation: (topic: string) => void;
}

export const QaLandingPage: React.FC<QaLandingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  const [activeQualityGate, setActiveQualityGate] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  // Quality Inspection Gates (Referencing Expertise.tsx interactive console)
  const qualityInspectionGates = [
    {
      gate: '01',
      title: 'Functional & automated verification',
      shortTitle: 'Functional & Automation',
      icon: CheckCircle2,
      accent: '#49A429',
      subtitle: 'Core logic, regression & CI/CD',
      focus: 'Requirements validation, multi-user role workflows, transactional state integrity, and automated regression suites executed across every pull request.',
      criteria: [
        'Full acceptance criteria and boundary validation',
        'Playwright and Cypress CI/CD regression suites passed',
        'Zero critical business-logic or data-flow defects'
      ],
      stats: '100% acceptance criteria coverage'
    },
    {
      gate: '02',
      title: 'Device, browser & performance matrix',
      shortTitle: 'Device & Performance',
      icon: Monitor,
      accent: '#0284c7',
      subtitle: 'Multi-screen responsiveness & load',
      focus: 'Cross-browser rendering across Chrome, Safari, Firefox, Edge, dynamic viewport scaling from 360px mobile to 4K desktop, and stress testing under peak concurrent user loads.',
      criteria: [
        'Mobile 360px to 4K desktop viewport parity',
        'Real-device iOS and Android gesture validation',
        'P95 latency under 200ms at peak load'
      ],
      stats: '360px to 4K real-device parity'
    },
    {
      gate: '03',
      title: 'Accessibility & universal design',
      shortTitle: 'Accessibility & ISO',
      icon: ShieldCheck,
      accent: '#f59e0b',
      subtitle: 'WCAG, ADA, and 508 compliance',
      focus: `Auditing digital experiences for WCAG, ADA, and 508 compliance validation, full keyboard navigation, screen reader testing, and ${iso9001Label} & ${iso27001Label} release governance.`,
      criteria: [
        'Screen reader compatibility (NVDA/JAWS)',
        'Full keyboard navigation and focus trapping',
        'VPAT 2.4/ACR documentation & ISO sign-off'
      ],
      stats: 'WCAG, ADA, and 508 compliance'
    }
  ];

  // All 8 Core QA Services
  const qaServices = [
    {
      num: '01',
      title: 'Automated regression testing',
      slug: '/services/qa/test-automation',
      icon: Terminal,
      color: '#0284c7',
      desc: 'Build maintainable, self-healing test automation frameworks that execute continuously within CI/CD pipelines to eliminate release regression risks.',
      deliverables: [
        'Playwright, Cypress, & Selenium suites',
        'CI/CD pipeline triggers (GitHub, GitLab, Jenkins)',
        'Parallel cloud execution grids',
        'Automated regression telemetry reports'
      ]
    },
    {
      num: '02',
      title: 'Functional & exploratory testing',
      slug: '/services/qa/functional-testing',
      icon: CheckCircle2,
      color: '#49A429',
      desc: 'Validate complete user journeys and business logic across complex multi-role workflows before end users encounter defects.',
      deliverables: [
        'End-to-end user journey mapping',
        'Boundary value & negative path testing',
        'Multi-user transactional state audits',
        'Time-boxed exploratory testing charters'
      ]
    },
    {
      num: '03',
      title: 'Mobile & web application testing',
      slug: '/services/qa/app-testing',
      icon: Smartphone,
      color: '#0d9488',
      desc: 'Deliver consistent, responsive experiences across iOS, Android, and web platforms validated on physical real-device matrices.',
      deliverables: [
        'Real-device iOS & Android test labs',
        'Cross-browser parity (Chrome, Safari, Edge)',
        'Touch, biometric, & offline network states',
        'Screen density & orientation scaling'
      ]
    },
    {
      num: '04',
      title: 'AI model & RAG output testing',
      slug: '/services/qa/ai-testing',
      icon: Cpu,
      color: '#f59e0b',
      desc: 'Rigorously evaluate probabilistic generative AI outputs, context retrieval fidelity, hallucination boundaries, and prompt safety guardrails.',
      deliverables: [
        'RAG retrieval precision & factual recall',
        'Hallucination & toxicity evaluation suites',
        'Prompt regression & jailbreak defense',
        'Domain SME benchmark validation'
      ]
    },
    {
      num: '05',
      title: 'Performance & high-load testing',
      slug: '/services/qa/performance-testing',
      icon: Gauge,
      color: '#8b5cf6',
      desc: 'Simulate peak concurrent user loads, measure latency thresholds, and pinpoint infrastructure bottlenecks before traffic surges.',
      deliverables: [
        'k6 & JMeter peak load simulations',
        'P95 & P99 latency threshold profiling',
        'Database connection pool stress audits',
        'Cloud auto-scaling recovery verification'
      ]
    },
    {
      num: '06',
      title: 'UI/UX usability & pixel audits',
      slug: '/services/qa/ui-ux-testing',
      icon: Eye,
      color: '#ec4899',
      desc: 'Inspect implemented frontends against approved Figma design tokens to resolve micro-interaction defects and visual regressions.',
      deliverables: [
        'Automated visual regression diffs',
        'Design token & typographic fidelity',
        'Micro-interaction & transition checks',
        'Cognitive walkthroughs & usability audits'
      ]
    },
    {
      num: '07',
      title: 'Accessibility & WCAG auditing',
      slug: '/services/qa/accessibility-testing',
      icon: ShieldCheck,
      color: '#10b981',
      desc: 'Assure digital products achieve universal inclusion with thorough audits for WCAG, ADA, and 508 compliance.',
      deliverables: [
        'WCAG, ADA, and 508 compliance validation',
        'NVDA & JAWS screen reader evaluation',
        'Full keyboard navigation & focus orders',
        'VPAT 2.4/ACR audit documentation'
      ]
    },
    {
      num: '08',
      title: 'UAT & ISO release governance',
      slug: '/services/qa/uat-governance',
      icon: Award,
      color: '#004593',
      desc: `Govern production releases with clear acceptance criteria aligned with ${iso9001Label} & ${iso27001Label} standards.`,
      deliverables: [
        `${iso9001Label} & ${iso27001Label} sign-off`,
        'End-to-end requirement traceability matrices',
        'Audit-ready release evidence packages',
        'Stakeholder UAT orchestration'
      ]
    }
  ];

  // 5-Stage Quality Engineering Lifecycle
  const processSteps = [
    {
      num: '01',
      title: 'Discovery & risk modeling',
      desc: 'Analyze software architecture, user personas, and regulatory requirements to identify business-critical risk paths and define tooling strategy.'
    },
    {
      num: '02',
      title: 'Framework build & test design',
      desc: 'Establish multi-device test matrices, engineer modular automation frameworks with Playwright and TypeScript, and curate test datasets.'
    },
    {
      num: '03',
      title: 'Multi-track execution & inspection',
      desc: 'Run continuous automated regression suites in CI/CD, conduct manual exploratory sessions, execute load spikes, and run accessibility scans.'
    },
    {
      num: '04',
      title: 'Defect triage & rapid remediation',
      desc: 'Document defects with reproducible evidence, collaborate directly in sprint standups for immediate developer fixes, and verify patches.'
    },
    {
      num: '05',
      title: 'Release governance & certification',
      desc: `Generate audit-ready test reports, release readiness metrics, and ${iso9001Label} & ${iso27001Label} sign-offs.`
    }
  ];

  // FAQs
  const faqs = [
    {
      q: 'What quality engineering services does HexaLearn provide?',
      a: 'HexaLearn provides end-to-end quality assurance across 8 core disciplines: automated regression testing, functional and exploratory testing, mobile and web application testing, AI model and RAG output evaluation, performance and load testing, UI/UX pixel audits, WCAG, ADA, and 508 compliance audits, and UAT and ISO release governance.'
    },
    {
      q: 'How does your QA team integrate with our internal development squads?',
      a: 'Our quality engineers integrate directly into your agile sprints, CI/CD pipelines (GitHub Actions, GitLab, Jenkins), Jira ticketing systems, and daily standups, providing shift-left defect discovery within 48 to 72 hours of onboarding.'
    },
    {
      q: 'Can you build maintainable test automation frameworks that our team can own?',
      a: 'Yes. We engineer modular, maintainable frameworks using industry standards like Playwright, Cypress, Selenium, and TypeScript, backed by comprehensive documentation, architecture blueprints, and handover sessions.'
    },
    {
      q: 'How do you test generative AI and RAG applications?',
      a: 'We evaluate retrieval precision, context recall, factual faithfulness, answer relevance, prompt injection resistance, and hallucination rates using automated evaluation suites combined with expert domain review.'
    },
    {
      q: 'Do you provide formal documentation for accessibility and release audits?',
      a: `Yes. We deliver VPAT 2.4/ACR reports for WCAG, ADA, and 508 compliance, as well as formal traceability matrices and release evidence compliant with ${iso9001Label} & ${iso27001Label} standards.`
    }
  ];

  return (
    <div
      className="qa-landing-page-root"
      style={{
        backgroundColor: '#ffffff',
        color: '#001738',
        fontFamily: 'var(--font-sans, "Inter", -apple-system, sans-serif)'
      }}
    >
      {/* =========================================================================
          SECTION 01: HERO SECTION
      ========================================================================= */}
      <section
        style={{
          position: 'relative',
          paddingTop: 'calc(118px + clamp(1.25rem, 2.5vw, 2.5rem))',
          paddingBottom: 'clamp(3.5rem, 5vw, 5rem)',
          backgroundColor: '#000c22',
          backgroundImage: 'radial-gradient(circle at 85% 15%, rgba(103, 200, 74, 0.15) 0%, transparent 60%)',
          color: '#ffffff',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
        aria-label="HexaLearn QA & Quality Engineering Hero"
      >
        {/* Subtle Ambient Radial Lighting */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-5%',
            width: '650px',
            height: '650px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 69, 147, 0.35) 0%, rgba(103, 200, 74, 0.12) 45%, transparent 70%)',
            opacity: 0.35,
            filter: 'blur(75px)',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        {/* Decorative Grid Backdrop */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        <div
          className="container-wide"
          style={{
            maxWidth: 'var(--container-wide, 1440px)',
            margin: '0 auto',
            padding: '0 1.5rem',
            position: 'relative',
            zIndex: 1,
            boxSizing: 'border-box'
          }}
        >
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '1.6rem',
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
                fontFamily: 'var(--font-sans, "Inter", sans-serif)',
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
                    color: 'rgba(255,255,255,0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <path d="M3 10.5L12 3L21 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M5.5 9.5V20H18.5V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.5 20V14H14.5V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span>Home</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services');
                  }}
                  style={{
                    color: 'rgba(255,255,255,0.72)',
                    textDecoration: 'none',
                    fontWeight: 600,
                    letterSpacing: '0.02em',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.72)';
                  }}
                >
                  <span>Services</span>
                </a>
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
                  letterSpacing: '0.02em'
                ,
                  maxWidth: '100%'
                }}
              >
                <span
                  style={{
                    width: '5px',
                    height: '5px',
                    flexShrink: 0,
                    marginTop: '0.45em',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.12)'
                  }}
                />
                <span>Quality Assurance</span>
              </li>
            </ol>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.08fr)',
              gap: 'clamp(2rem, 3.5vw, 3.5rem)',
              alignItems: 'center'
            }}
            className="qa-hero-grid"
          >
            {/* Left Column: Hero Narrative */}
            <div>
              {/* Standard Dark Pill Eyebrow Badge */}


              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  lineHeight: 1.18,
                  letterSpacing: '-0.025em',
                  margin: '0 0 1.25rem 0',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Quality engineering that delivers{' '}
                <span
                  style={{
                    display: 'inline',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Defect-free release confidence
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  fontWeight: 400,
                  color: '#94a3b8',
                  lineHeight: 1.65,
                  margin: '0 0 2rem 0',
                  maxWidth: '65ch',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                Deliver robust software, responsive mobile experiences, accessible digital products, and governed AI applications. HexaLearn combines automated testing frameworks, real-device labs, performance stress testing, and accessibility auditing to ensure enterprise release readiness.
              </p>

              <div
                style={{
                  display: 'flex',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  alignItems: 'center'
                }}
              >
                <button
                  onClick={() => onOpenConsultation('QA Practice Strategy Consultation')}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 2.25rem',
                    gap: '0.65rem',
                    display: 'inline-flex',
                    alignItems: 'center'
                  }}
                >
                  <span>Schedule a QA consultation</span>
                  <ArrowRight size={16} color="#ffffff" strokeWidth={2.2} />
                </button>

                <button
                  onClick={() => {
                    const el = document.getElementById('qa-capabilities-matrix');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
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
                  <span>Explore QA capabilities</span>
                </button>
              </div>
            </div>

            {/* Right Column: Hero Graphic */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <QaMainHeroGraphic onSelectTrack={(slug) => onNavigate?.(`/services/qa/${slug}`)} />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 02: INTERACTIVE QUALITY VERIFICATION CONSOLE & GATE INSPECTOR
          (Referencing Expertise.tsx Quality Verification Engine)
      ========================================================================= */}

      <section
        style={{
          padding: 'clamp(4.5rem, 8vw, 5rem) clamp(1rem, 4vw, 3rem)',
          backgroundColor: '#ffffff',
          color: '#0a152d',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: '1px solid #e5eaf0'
        }}
        aria-label="Quality Engineering Console"
      >
        {/* Ambient Background Lighting */}
        <div
          style={{
            position: 'absolute',
            top: '5%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '900px',
            height: '400px',
            background:
              'radial-gradient(circle, rgba(103, 200, 74, 0.09) 0%, rgba(255,255,255,0) 70%)',
            pointerEvents: 'none'
          }}
        />

        <div
          style={{
            position: 'absolute',
            right: '-100px',
            bottom: '0',
            width: '350px',
            height: '350px',
            background:
              'radial-gradient(circle, rgba(0, 210, 212, 0.06), transparent 70%)',
            pointerEvents: 'none'
          }}
        />

        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            position: 'relative',
            zIndex: 1
          }}
        >
          {/* Section Header */}
          <div
            style={{
              textAlign: 'center',
              maxWidth: '800px',
              margin: '0 auto clamp(2.5rem, 4vw, 3.5rem)'
            }}
          >
            <div className="badge-pill" style={{ marginBottom: '1rem' }}>
              <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>AUTOMATED QUALITY VERIFICATION ENGINE</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#001238',
                marginBottom: '1rem',
                letterSpacing: '-0.02em'
              }}
            >
              Quality engineered into the digital experience
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#536176',
                margin: 0,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Quality is not limited to a final inspection. HexaLearn applies
              structured validation across digital learning, software platforms,
              mobile applications, AI workflows, and cloud integrations.
            </p>
          </div>

          {/* Interactive Quality Console */}
          <div
            style={{
              backgroundColor: '#f8fafc',
              borderRadius: '20px',
              padding: 'clamp(1.25rem, 3vw, 2.25rem)',
              border: '1px solid #dce5ed',
              boxShadow:
                '0 18px 45px rgba(0, 18, 56, 0.07), inset 0 1px 0 #ffffff',
              marginBottom: '3.5rem'
            }}
          >
            {/* Console Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                paddingBottom: '1.25rem',
                borderBottom: '1px solid #e2e8f0',
                marginBottom: '1.75rem'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}
              >
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '11px',
                    backgroundColor: '#edf7e9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #d5e9cc'
                  }}
                >
                  <ShieldCheck size={21} color="#3e8f2a" />
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '0.88rem',
                      fontWeight: 800,
                      color: '#001238',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase'
                    }}
                  >
                    Automated Quality Verification Engine
                  </div>

                  <div
                    style={{
                      fontSize: '0.74rem',
                      color: '#64748b',
                      marginTop: '3px'
                    }}
                  >
                    Multi-tier inspection pipeline & real-time criteria verification
                  </div>
                </div>
              </div>

              {/* Active Status */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.45rem 0.9rem',
                  borderRadius: '999px',
                  backgroundColor: '#eff8eb',
                  border: '1px solid #cce6c1'
                }}
              >
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                        flexShrink: 0,
                    backgroundColor: '#4b9c34',
                    boxShadow: '0 0 8px rgba(75,156,52,0.4)'
                  }}
                />

                <span
                  style={{
                    fontSize: '0.74rem',
                    fontWeight: 800,
                    color: '#367c27',
                    letterSpacing: '0.04em'
                  }}
                >
                  GATE {qualityInspectionGates[activeQualityGate].gate}/03 ACTIVE
                </span>
              </div>
            </div>

            {/* Step Selection Rail */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
                gap: '0.85rem',
                marginBottom: '1.75rem'
              }}
            >
              {qualityInspectionGates.map((gate, idx) => {
                const isSelected = activeQualityGate === idx;
                const GateIcon = gate.icon;

                return (
                  <button
                    key={gate.title}
                    onClick={() => setActiveQualityGate(idx)}
                    aria-pressed={isSelected}
                    style={{
                      backgroundColor: isSelected ? '#f0f8ec' : '#ffffff',
                      border: isSelected
                        ? `1.5px solid ${gate.accent}`
                        : '1px solid #dce5ed',
                      borderRadius: '12px',
                      padding: '1rem 1.1rem',
                      color: '#001238',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.25s ease',
                      position: 'relative',
                      boxShadow: isSelected
                        ? `0 4px 16px ${gate.accent}20`
                        : '0 2px 6px rgba(0,18,56,0.025)'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '0.5rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          color: isSelected ? gate.accent : '#8491a3',
                          letterSpacing: '0.06em'
                        }}
                      >
                        GATE {gate.gate}
                      </span>

                      <GateIcon
                        size={17}
                        color={isSelected ? gate.accent : '#8190a3'}
                      />
                    </div>

                    <div
                      style={{
                        fontSize: '0.95rem',
                        fontWeight: 800,
                        color: '#001238',
                        marginBottom: '0.25rem'
                      }}
                    >
                      {gate.shortTitle}
                    </div>

                    <div
                      style={{
                        fontSize: '0.74rem',
                        color: '#64748b',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis'
                      }}
                    >
                      {gate.subtitle}
                    </div>

                    {isSelected && (
                      <div
                        style={{
                          position: 'absolute',
                          bottom: 0,
                          left: '12px',
                          right: '12px',
                          height: '3px',
                          backgroundColor: gate.accent,
                          borderRadius: '3px 3px 0 0'
                        }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Gate Inspection Panel */}
            <div
              style={{
                backgroundColor: '#ffffff',
                borderRadius: '14px',
                border: '1px solid #dce5ed',
                padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                position: 'relative',
                boxShadow: '0 5px 18px rgba(0,18,56,0.035)'
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(min(100%, 280px), 1.4fr) minmax(min(100%, 240px), 1fr)',
                  gap: '1.5rem',
                  alignItems: 'center'
                }}
                className="quality-gate-inspector-grid"
              >
                {/* Scope and Narrative */}
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.6rem',
                      marginBottom: '0.8rem',
                      flexWrap: 'wrap'
                    }}
                  >
                    <div
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px',
                        backgroundColor: `${qualityInspectionGates[activeQualityGate].accent}12`,
                        border: `1px solid ${qualityInspectionGates[activeQualityGate].accent}45`,
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: qualityInspectionGates[activeQualityGate].accent,
                        letterSpacing: '0.04em'
                      }}
                    >
                      GATE {qualityInspectionGates[activeQualityGate].gate}
                    </div>

                    <h3
                      style={{
                        fontSize: '1.2rem',
                        fontWeight: 800,
                        color: '#001238',
                        margin: 0,
                        fontFamily:
                          'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                      }}
                    >
                      {qualityInspectionGates[activeQualityGate].title}
                    </h3>
                  </div>

                  <p
                    style={{
                      fontSize: '0.92rem',
                      lineHeight: 1.7,
                      color: '#536176',
                      marginBottom: '1.1rem'
                    }}
                  >
                    {qualityInspectionGates[activeQualityGate].focus}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.7rem 0.85rem',
                      backgroundColor: '#f5f8fb',
                      borderRadius: '8px',
                      borderLeft: `3px solid ${qualityInspectionGates[activeQualityGate].accent}`
                    }}
                  >
                    <Activity
                      size={16}
                      color={qualityInspectionGates[activeQualityGate].accent}
                    />

                    <span
                      style={{
                        fontSize: '0.8rem',
                        fontWeight: 700,
                        color: '#334155'
                      }}
                    >
                      Operational Benchmark:{' '}
                      {qualityInspectionGates[activeQualityGate].stats}
                    </span>
                  </div>
                </div>

                {/* Mandatory Exit Criteria */}
                <div
                  style={{
                    backgroundColor: '#f8fafc',
                    borderRadius: '10px',
                    padding: '1.1rem',
                    border: '1px solid #e5eaf0'
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: '#64748b',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginBottom: '0.85rem'
                    }}
                  >
                    Mandatory Exit Criteria
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.55rem'
                    }}
                  >
                    {qualityInspectionGates[activeQualityGate].criteria.map((cr) => (
                      <div
                        key={cr}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.65rem',
                          backgroundColor: '#ffffff',
                          padding: '0.55rem 0.75rem',
                          borderRadius: '7px',
                          border: '1px solid #e5eaf0'
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          color="#4b9c34"
                          style={{ flexShrink: 0 }}
                        />

                        <span
                          style={{
                            fontSize: '0.82rem',
                            color: '#334155',
                            lineHeight: 1.45
                          }}
                        >
                          {cr}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Responsive Layout */}
        <style>{`
    @media (max-width: 760px) {
      .quality-gate-inspector-grid {
        grid-template-columns: 1fr !important;
      }
    }
  `}</style>
      </section>


      {/* =========================================================================
          SECTION 03: 8 CORE QUALITY ENGINEERING DISCIPLINES MATRIX
      ========================================================================= */}
      <section
        id="qa-capabilities-matrix"
        style={{
          backgroundColor: '#ffffff',
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          position: 'relative'
        }}
      >
        <div
          className="container-wide"
          style={{
            maxWidth: 'var(--container-wide, 1440px)',
            margin: '0 auto',
            padding: '0 1.5rem',
            boxSizing: 'border-box'
          }}
        >
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto clamp(2.5rem, 4vw, 3.5rem)' }}>
            <div className="badge-pill" style={{ marginBottom: '1rem' }}>
              <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>SPECIALIZED QE DISCIPLINES</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--text-primary, #001738)',
                lineHeight: 1.2,
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                margin: '0 0 1rem 0'
              }}
            >
              Engineered quality capabilities across modern digital stacks
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475467)',
                lineHeight: 1.65,
                margin: 0,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              Explore our 8 specialized quality engineering disciplines, built to validate functionality, stress test performance, secure AI workflows, and assure ISO compliance.
            </p>
          </div>

          {/* 8 Capability Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '1.5rem'
            }}
          >
            {qaServices.map((svc) => {
              const SvcIcon = svc.icon;

              return (
                <div
                  key={svc.slug}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1.5px solid #e2e8f0',
                    borderRadius: '16px',
                    padding: '1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 16px rgba(0, 12, 34, 0.04)',
                    transition: 'all 0.25s ease'
                  }}
                  className="qa-service-card"
                >
                  <div>
                    {/* Card Header */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '1.25rem'
                      }}
                    >
                      <div
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '12px',
                          backgroundColor: `${svc.color}15`,
                          border: `1px solid ${svc.color}35`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <SvcIcon size={22} color={svc.color} />
                      </div>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: svc.color,
                          letterSpacing: '0.08em',
                          textTransform: 'uppercase',
                          backgroundColor: `${svc.color}10`,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '6px'
                        }}
                      >
                        STAGE {svc.num}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: 'clamp(1.2rem, 1.8vw, 1.35rem)',
                        fontWeight: 800,
                        color: 'var(--text-primary, #001738)',
                        margin: '0 0 0.5rem 0',
                        fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                      }}
                    >
                      {svc.title}
                    </h3>

                    <p
                      style={{
                        fontSize: '0.9rem',
                        color: 'var(--text-secondary, #475467)',
                        lineHeight: 1.6,
                        margin: '0 0 1.25rem 0'
                      }}
                    >
                      {svc.desc}
                    </p>

                    {/* Deliverables List */}
                    <div
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.5rem',
                        marginBottom: '1.5rem',
                        borderTop: '1px solid #eef2f6',
                        paddingTop: '1rem'
                      }}
                    >
                      <div
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: '#64748b',
                          letterSpacing: '0.06em',
                          textTransform: 'uppercase',
                          marginBottom: '0.25rem'
                        }}
                      >
                        CORE DELIVERABLES:
                      </div>
                      {svc.deliverables.map((deliv, idx) => (
                        <div
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            fontSize: '0.825rem',
                            color: '#334155',
                            lineHeight: 1.45
                          }}
                        >
                          <CheckCircle2 size={13} color="#67C84A" style={{ flexShrink: 0 }} />
                          <span>{deliv}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Route Button */}
                  <a
                    href={svc.slug}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(svc.slug);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      padding: '0.65rem 0.95rem',
                      borderRadius: '8px',
                      backgroundColor: 'rgba(103, 200, 74, 0.08)',
                      border: '1px solid rgba(103, 200, 74, 0.25)',
                      color: '#2d7a1e',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                      boxSizing: 'border-box'
                    }}
                  >
                    <span>Explore {svc.title.toLowerCase()}</span>
                    <ArrowUpRight size={15} color="#2d7a1e" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 04: 5-STAGE QUALITY ENGINEERING LIFECYCLE
      ========================================================================= */}
      <section
        style={{
          backgroundColor: '#000c22',
          color: '#ffffff',
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          position: 'relative',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
        }}
      >
        <div
          className="container-wide"
          style={{
            maxWidth: 'var(--container-wide, 1440px)',
            margin: '0 auto',
            padding: '0 1.5rem',
            boxSizing: 'border-box'
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto clamp(2.5rem, 4vw, 3.5rem)' }}>
            <div className="badge-pill dark" style={{ marginBottom: '1rem' }}>
              <Workflow size={14} color="var(--brand-accent, #49A429)" />
              <span>ENGINEERING METHODOLOGY</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: '#ffffff',
                lineHeight: 1.2,
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                margin: '0 0 1rem 0'
              }}
            >
              A five-stage quality engineering lifecycle
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: '#94a3b8',
                lineHeight: 1.65,
                margin: 0,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              From initial risk modeling to verifiable release certification, our disciplined engineering pipeline guarantees quality at scale.
            </p>
          </div>

          {/* 5 Stages Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {processSteps.map((s, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: '16px',
                  padding: '1.75rem 1.5rem',
                  position: 'relative'
                }}
              >
                <div
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    color: '#67C84A',
                    marginBottom: '0.85rem',
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                  }}
                >
                  {s.num}
                </div>
                <h3
                  style={{
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    margin: '0 0 0.5rem 0',
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                  }}
                >
                  {s.title}
                </h3>
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: '#94a3b8',
                    lineHeight: 1.6,
                    margin: 0
                  }}
                >
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 05: FREQUENTLY ASKED QUESTIONS
          (Strictly adhering to AiTestingFaq.tsx standard)
      ========================================================================= */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          background: '#ffffff',
          padding: '75px 24px 80px',
          borderTop: '1px solid #edf1f5'
        }}
      >
        {/* Subtle Background Grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            opacity: 0.35,
            backgroundImage:
              'linear-gradient(rgba(15,23,42,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.035) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: 'linear-gradient(to bottom, black, transparent 85%)',
            WebkitMaskImage: 'linear-gradient(to bottom, black, transparent 85%)'
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: 'var(--container-wide, 1440px)',
            margin: '0 auto'
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '0.75fr 1.25fr',
              gap: '70px',
              alignItems: 'end',
              marginBottom: '48px'
            }}
            className="faq-header"
          >
            <div>
              <div className="badge-pill" style={{ marginBottom: '15px' }}>
                <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>FREQUENTLY ASKED QUESTIONS</span>
              </div>

              <h2
                style={{
                  margin: 0,
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  lineHeight: 1.18,
                  letterSpacing: '-0.025em',
                  fontWeight: 800,
                  color: 'var(--brand-navy-950, #000c22)',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Questions
                <br />
                before engineering
                <br />
                quality
              </h2>
            </div>

            <div
              style={{
                maxWidth: '570px',
                paddingBottom: '4px'
              }}
            >
              <p
                style={{
                  margin: 0,
                  color: 'var(--text-secondary, #334155)',
                  fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                  lineHeight: 1.65,
                  fontWeight: 400,
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                Essential answers regarding sprint integration, automation framework ownership, GenAI evaluation rigor, and {iso9001Label} &amp; {iso27001Label} release governance.
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginTop: '18px'
                }}
              >
                <span
                  style={{
                    width: '7px',
                    height: '7px',
                    borderRadius: '50%',
                        flexShrink: 0,
                    background: '#22c55e',
                    boxShadow: '0 0 0 5px rgba(34,197,94,0.10)'
                  }}
                />

                <span
                  style={{
                    fontSize: '13px',
                    fontWeight: 800,
                    letterSpacing: '0.12em',
                    color: '#000000',
                    textTransform: 'uppercase',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  ENTERPRISE QUALITY ASSURANCE
                </span>
              </div>
            </div>
          </div>

          {/* FAQ List */}
          <div
            style={{
              borderTop: '1px solid #dfe6ec'
            }}
          >
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;

              return (
                <div
                  key={idx}
                  className={`faq-row ${isOpen ? 'faq-row-active' : ''}`}
                  style={{
                    position: 'relative',
                    borderBottom: '1px solid #dfe6ec',
                    transition: 'background 0.25s ease'
                  }}
                >
                  {isOpen && (
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: '14px',
                        bottom: '14px',
                        width: '3px',
                        borderRadius: '0 4px 4px 0',
                        background: 'linear-gradient(to bottom, #22c55e, #15803d)',
                        boxShadow: '0 0 12px rgba(34,197,94,0.22)'
                      }}
                    />
                  )}

                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      border: 'none',
                      background: 'transparent',
                      cursor: 'pointer',
                      display: 'grid',
                      gridTemplateColumns: '48px 1fr 42px',
                      alignItems: 'center',
                      textAlign: 'left',
                      padding: '20px 8px 20px 20px',
                      gap: '16px'
                    }}
                  >
                    <span
                      style={{
                        fontSize: '12.5px',
                        fontWeight: 800,
                        color: isOpen ? '#16a34a' : '#94a3b8',
                        letterSpacing: '0.08em'
                      }}
                    >
                      0{idx + 1}
                    </span>

                    <span
                      style={{
                        fontSize: '15.5px',
                        lineHeight: 1.45,
                        fontWeight: 700,
                        color: isOpen ? '#071426' : '#1e293b',
                        paddingRight: '10px',
                        fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                      }}
                    >
                      {faq.q}
                    </span>

                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        border: isOpen ? '1px solid #22c55e' : '1px solid #d5dee7',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isOpen ? '#15803d' : '#64748b',
                        fontSize: '17px',
                        fontWeight: 400,
                        background: isOpen ? 'rgba(34,197,94,0.06)' : '#ffffff',
                        transition: 'all 0.25s ease'
                      }}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: '48px 1fr 42px',
                        gap: '16px',
                        padding: '0 50px 22px 20px'
                      }}
                      className="faq-answer"
                    >
                      <div />

                      <div
                        style={{
                          borderLeft: '1px solid #dce5df',
                          paddingLeft: '20px',
                          maxWidth: '780px'
                        }}
                      >
                        <div
                          style={{
                            width: '28px',
                            height: '2px',
                            background: '#22c55e',
                            marginBottom: '11px'
                          }}
                        />

                        <p
                          style={{
                            margin: 0,
                            fontSize: '0.925rem',
                            lineHeight: 1.7,
                            fontWeight: 400,
                            color: 'var(--text-secondary, #475569)',
                            fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                          }}
                        >
                          {faq.a}
                        </p>
                      </div>

                      <div />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Signal */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: '28px',
              paddingTop: '4px'
            }}
            className="faq-bottom"
          >
            <span
              style={{
                fontSize: '13px',
                fontWeight: 800,
                color: '#000000',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              CLEAR ANSWERS. BETTER DECISIONS.
            </span>

            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                fontSize: '13px',
                fontWeight: 800,
                color: '#000000',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              <span
                style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                        flexShrink: 0,
                  background: '#22c55e'
                }}
              />
              READY TO ASSURE
            </span>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 06: FINAL PRACTICE CTA
      ========================================================================= */}
      <section
        style={{
          padding: 'clamp(4rem, 6vw, 5.5rem) 1.5rem',
          backgroundColor: '#000c22',
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(103, 200, 74, 0.16) 0%, transparent 70%)',
          color: '#ffffff',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ maxWidth: '820px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div className="badge-pill dark" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>DIRECT PRACTICE ALIGNMENT</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Accelerate your releases with zero defect compromise
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: '#94a3b8',
              marginTop: '1.25rem',
              lineHeight: 1.65,
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Partner with HexaLearn's certified quality engineers to build scalable test automation, validate real-device performance, and assure {iso9001Label} &amp; {iso27001Label} release governance.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '2.5rem',
              flexWrap: 'wrap'
            }}
          >
            <button
              onClick={() => onOpenConsultation('Executive QA Strategy Consultation')}
              className="btn btn-primary"
              style={{
                padding: '0.85rem 2.25rem',
                gap: '0.65rem',
                display: 'inline-flex',
                alignItems: 'center'
              }}
            >
              <span>Schedule a QA consultation</span>
              <ArrowRight size={18} color="#ffffff" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </section>

      {/* Scoped Responsive CSS */}
      <style>{`
        @media (max-width: 1024px) {
          .qa-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .quality-gate-inspector-grid {
            grid-template-columns: 1fr !important;
          }
        }

        @media (max-width: 800px) {
          .faq-header {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
            margin-bottom: 38px !important;
          }
        }

        @media (max-width: 600px) {
          .faq-header h2 {
            font-size: clamp(1.75rem, 6vw, 2.25rem) !important;
          }

          .faq-row button {
            grid-template-columns: 32px 1fr 34px !important;
            gap: 10px !important;
            padding: 18px 4px 18px 16px !important;
          }

          .faq-answer {
            grid-template-columns: 32px 1fr !important;
            gap: 10px !important;
            padding: 0 20px 20px 16px !important;
          }

          /* Fixed: preserved answer on mobile/tablet */

          .faq-answer > div:nth-child(2) {
            padding-left: 15px !important;
          }

          .faq-row button > span:nth-child(2) {
            font-size: 14px !important;
          }

          .faq-bottom {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
          }
        }
      `}</style>
    </div>
  );
};
