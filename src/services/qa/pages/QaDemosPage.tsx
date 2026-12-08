import React, { useState, useMemo } from 'react';
import { 
  Search, 
  ArrowRight, 
  Play, 
  Layers, 
  ShieldCheck, 
  Award,
  ChevronRight,
  Mail,
  Phone,
  CheckCircle2,
  Activity,
  Smartphone,
  Zap,
  Check,
  X,
  Terminal,
  Bug,
  Shield,
  FileCheck,
  MousePointer,
  GraduationCap,
  Globe,
  Cpu,
  Workflow,
  ExternalLink
} from 'lucide-react';
import { 
  QA_DEMOS_DATA, 
  QA_DEMO_CATEGORIES, 
  QaDemoItem,
  FEATURED_QA_DEMOS 
} from '../data/qaDemos';
import { QaProcessCycleGraphic } from '../components/QaProcessCycleGraphic';
import { useBusinessFact } from '../../../services/businessFacts';
import { getAssetUrl, getAppUrl } from '../../urlHelper';

interface QaDemosPageProps {
  onOpenConsultation?: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

export const QaDemosPage: React.FC<QaDemosPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const qaDemoImg = getAssetUrl('/images/qa/QAdemo.png');

  const [selectedCategory, setSelectedCategory] = useState<string>('All QA Suites');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeTestRunnerIndex, setActiveTestRunnerIndex] = useState<number>(0);
  const [selectedTestModal, setSelectedTestModal] = useState<QaDemoItem | null>(null);
  const [isRunningSim, setIsRunningSim] = useState<boolean>(false);
  const [simCompleted, setSimCompleted] = useState<boolean>(false);
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  // Filtered Demos Calculation
  const filteredDemos = useMemo(() => {
    return QA_DEMOS_DATA.filter((demo) => {
      const matchesCategory = 
        selectedCategory === 'All QA Suites' || demo.category === selectedCategory;
      const matchesSearch = 
        searchQuery.trim() === '' ||
        demo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        demo.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        demo.testTools.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        demo.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  // Test Runner Simulations for Section 1
  const testSuites = [
    {
      id: 'e2e-playwright',
      name: 'Playwright E2E parallel regression suite',
      category: 'End-to-End Regression',
      assertions: '1,420 Assertions',
      duration: '3.8 Minutes',
      status: 'PASSED (100%)',
      tools: ['Playwright', 'TypeScript', 'Chromium/WebKit/Firefox', 'Allure'],
      logLines: [
        '[Playwright] Launching 32 distributed workers across Chromium, Firefox, WebKit...',
        '[Auth Flow] User authentication token exchange verified: 120ms',
        '[Checkout Flow] Multi-currency card transaction verified with 3D Secure: 340ms',
        '[Data Table Flow] Virtual scrolling across 10,000 rows verified: 0 layout shifts',
        '[Assertion Result] 1,420 tests passed, 0 failures, 0 flaky tests quarantined.'
      ]
    },
    {
      id: 'wcag-accessibility',
      name: 'WCAG, ADA, and 508 compliance automated audit',
      category: 'Accessibility Verification',
      assertions: '380 Checkpoints',
      duration: '45 Seconds',
      status: 'ZERO VIOLATIONS',
      tools: ['axe-core', 'Pa11y', 'NVDA Screen Reader', 'Color Contrast Analyzer'],
      logLines: [
        '[axe-core] Scanning DOM trees against WCAG, ADA, and 508 compliance checkpoints...',
        '[Color Contrast] 100% of text elements meet 4.5:1 contrast ratio: PASSED',
        '[Keyboard Traversal] Modal focus trap and skip-to-content anchors: PASSED',
        '[Screen Reader ARIA] Roles, landmarks, and aria-live status regions: PASSED',
        '[VPAT 2.4/ACR] Zero critical accessibility barriers detected.'
      ]
    },
    {
      id: 'load-stress-k6',
      name: 'Distributed 50,000 concurrent user load stress lab',
      category: 'Performance & Scalability',
      assertions: '50k Virtual Users',
      duration: '10.0 Minutes',
      status: 'SUB-800MS P99',
      tools: ['k6 Cloud', 'AWS Fargate', 'Grafana', 'Prometheus'],
      logLines: [
        '[k6 Engine] Ramp-up from 0 to 50,000 concurrent virtual users over 3 minutes...',
        '[Throughput Peak] Processing 28,400 requests/sec with 0% error rate',
        '[P99 Latency] Microservices cluster sustained 420ms response time under peak load',
        '[Auto-Scaler] Kubernetes HPA scaled pods from 6 to 34 instances automatically',
        '[Result] Database connection pool remained healthy with zero dropped packets.'
      ]
    },
    {
      id: 'security-owasp',
      name: 'Continuous OWASP Top 10 & DAST security scanner',
      category: 'Security & Vulnerability',
      assertions: '650 Vulnerability Tests',
      duration: '5.2 Minutes',
      status: 'CLEAN SCAN',
      tools: ['OWASP ZAP', 'Snyk', 'Trivy', 'SonarQube'],
      logLines: [
        '[OWASP ZAP] Dispatching automated fuzzing attack vectors against REST endpoints...',
        '[SQL Injection] Parameterized query verification: ZERO vulnerabilities detected',
        '[Cross-Site Scripting] Content-Security-Policy header headers verified: PASSED',
        '[Secret Scanning] Zero API keys or private credentials discovered in git tree',
        `[${iso27001Label}] System adheres strictly to enterprise governance policies.`
      ]
    }
  ];

  const activeSuite = testSuites[activeTestRunnerIndex];

  const handleRunSimulation = () => {
    setIsRunningSim(true);
    setSimCompleted(false);
    setTimeout(() => {
      setIsRunningSim(false);
      setSimCompleted(true);
    }, 1200);
  };

  // 4-Pillar QA Protocol
  const governancePillars = [
    {
      number: '01',
      title: 'Static code & security analysis',
      desc: 'SonarQube and secret scanning automated into every GitHub pull request prior to peer review.',
      tag: 'Zero code smell'
    },
    {
      number: '02',
      title: 'Parallelized CI/CD regression suites',
      desc: 'Dockerized Playwright test harnesses executing hundreds of user journeys concurrently in minutes.',
      tag: 'Fast build feedback'
    },
    {
      number: '03',
      title: 'WCAG, ADA, and 508 compliance audits',
      desc: 'Dual automated axe-core scans and manual screen reader validation with certified testers.',
      tag: 'VPAT 2.4/ACR ready'
    },
    {
      number: '04',
      title: 'UAT governance & release sign-off',
      desc: 'Formal stakeholder acceptance testing gates with verifiable sign-off audit trails.',
      tag: 'Zero defect release'
    }
  ];

  // 6 Testing Capabilities with Production Banner Images & Direct Video URLs
  const testingCapabilities = [
    {
      id: 'content-testing',
      eyebrow: 'CONTENT & LEARNING ACCURACY',
      title: 'Content Testing',
      description: 'Review digital content for accuracy, consistency, readability, media integrity, instructional flow, and localization readiness.',
      icon: <FileCheck size={22} color="var(--brand-primary, #3E8F2A)" />,
      tags: ['Proofreading', 'Media checks', 'Localization'],
      imageUrl: '/images/qa/demo/Content-Testing.png',
      videoUrl: 'https://hexalearn.com/democourses/qa/ContentTesting.mp4',
      exploreText: 'Launch Demo'
    },
    {
      id: 'interaction-testing',
      eyebrow: 'FUNCTIONAL VALIDATION',
      title: 'Interaction Testing',
      description: 'Validate buttons, forms, navigation, workflows, user actions, and interactive components to ensure every feature behaves as intended.',
      icon: <MousePointer size={22} color="var(--brand-primary, #3E8F2A)" />,
      tags: ['Forms', 'Navigation', 'UI controls'],
      imageUrl: '/images/qa/demo/Interaction-Testing.png',
      videoUrl: 'https://hexalearn.com/democourses/qa/InteractionTesting.mp4',
      exploreText: 'Launch Demo'
    },
    {
      id: 'automation-testing',
      eyebrow: 'AUTOMATED APPLICATION VALIDATION',
      title: 'Web App Automation Testing',
      description: 'Automate end-to-end application journeys, regression suites, API interactions, and release validation through repeatable test pipelines.',
      icon: <Cpu size={22} color="var(--brand-primary, #3E8F2A)" />,
      tags: ['Playwright', 'Selenium', 'API testing', 'CI/CD'],
      imageUrl: '/images/qa/demo/Web App Automation Testing.png',
      videoUrl: 'https://hexalearn.com/democourses/qa/Automation%20Testing%20Demo.mp4',
      exploreText: 'Launch Demo'
    },
    {
      id: 'browser-testing',
      eyebrow: 'CROSS ENVIRONMENT VALIDATION',
      title: 'Browser Testing',
      description: 'Verify functional consistency, rendering, navigation, and interactive behaviour across modern browsers and browser versions.',
      icon: <Globe size={22} color="var(--brand-primary, #3E8F2A)" />,
      tags: ['Chrome', 'Firefox', 'Safari', 'Edge'],
      imageUrl: '/images/qa/demo/Browser Testing.png',
      videoUrl: 'https://hexalearn.com/democourses/qa/Cross-browser%20Testing%20Demo.mp4',
      exploreText: 'Launch Demo'
    },
    {
      id: 'responsive-testing',
      eyebrow: 'MULTI-DEVICE EXPERIENCE',
      title: 'Responsive Testing',
      description: 'Validate layouts, typography, navigation, and media behaviour across desktop, tablet, and mobile screen sizes and orientations.',
      icon: <Smartphone size={22} color="var(--brand-primary, #3E8F2A)" />,
      tags: ['Desktop', 'Tablet', 'Mobile', 'Orientation'],
      imageUrl: '/images/qa/demo/Responsive-Testing.jpg',
      videoUrl: 'https://hexalearn.com/democourses/qa/Responsive%20Testing%20Demo.mp4',
      exploreText: 'Launch Demo'
    },
    {
      id: 'lms-testing',
      eyebrow: 'LEARNING PLATFORM VALIDATION',
      title: 'LMS Testing',
      description: 'Test course delivery, learner progression, assessments, tracking, reporting, and LMS integrations across SCORM and xAPI environments.',
      icon: <GraduationCap size={22} color="var(--brand-primary, #3E8F2A)" />,
      tags: ['SCORM', 'xAPI', 'Assessments', 'LRS'],
      imageUrl: '/images/qa/demo/LMS Testing.png',
      videoUrl: 'https://hexalearn.com/democourses/qa/LMS%20TestingDemo.mp4',
      exploreText: 'Launch Demo'
    }
  ];

  // 4-Phase Quality Engineering Process matching the user's reference design
  const qualityEngineeringProcess = [
    {
      step: '01',
      phase: 'DEFINE',
      color: '#3E8F2A',
      title: 'Scope & test planning',
      description: 'Understand product requirements, acceptance criteria, risk areas, and testing coverage.'
    },
    {
      step: '02',
      phase: 'VALIDATE',
      color: '#008b8d',
      title: 'Test design & execution',
      description: 'Build functional, compatibility, and automation test scenarios across target environments.'
    },
    {
      step: '03',
      phase: 'OPTIMIZE',
      color: '#246B45',
      title: 'Defect analysis & retesting',
      description: 'Document defects, verify fixes, assess regression risk, and maintain traceability.'
    },
    {
      step: '04',
      phase: 'RELEASE',
      color: '#004593',
      title: 'Quality reporting & sign-off',
      description: 'Consolidate results, validate acceptance criteria, and provide release-readiness evidence.'
    }
  ];

  return (
    <div className="qa-demos-page" style={{ backgroundColor: '#ffffff', minHeight: '100vh', overflowX: 'hidden' }}>
      {/* ========================================================================= */}
      {/* 01. HERO SHOWCASE HEADER                                                  */}
      {/* ========================================================================= */}
      <section
        id="hero"
        style={{
          backgroundColor: '#030a1c',
          backgroundImage: `
            radial-gradient(circle at 85% 15%, rgba(6, 182, 212, 0.22) 0%, transparent 55%),
            radial-gradient(circle at 15% 85%, rgba(73, 164, 41, 0.15) 0%, transparent 50%),
            linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '100% 100%, 100% 100%, 32px 32px, 32px 32px',
          color: '#ffffff',
          paddingTop: 'calc(100px + clamp(1.5rem, 3vw, 2.5rem))',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="container-wide">
          {/* Breadcrumb Navigation */}
          <nav
            aria-label="Breadcrumb"
            style={{
              marginBottom: '2rem',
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
                    e.currentTarget.style.color = '#06b6d4';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <ShieldCheck size={13} />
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
                    e.currentTarget.style.color = '#06b6d4';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Services</span>
                </a>
              </li>

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />

              <li>
                <a
                  href="/services/qa"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services/qa');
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
                    e.currentTarget.style.color = '#06b6d4';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Quality Assurance</span>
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
                     background: 'var(--brand-accent-vibrant, #67C84A)',
                    display: 'inline-block',
                    boxShadow: '0 0 8px rgba(103, 200, 74, 0.7)'
                  }}
                />
                <span>Interactive demos</span>
              </li>
            </ol>
          </nav>

          {/* Hero 2-Column Split Architecture */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
              gap: 'clamp(2rem, 4vw, 3.5rem)',
              alignItems: 'center'
            }}
          >
            {/* Left Narrative Column */}
            <div>
              {/* Hero H1 */}
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  fontWeight: 800,
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                  margin: '0 0 1.25rem'
                }}
              >
                Zero-defect software quality<br />
                <span
                  style={{
                    display: 'inline',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Engineered for mission-critical reliability
                </span>
              </h1>

              {/* Hero Description */}
              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.85)',
                  lineHeight: 1.65,
                  maxWidth: '65ch',
                  margin: '0 0 2rem'
                }}
              >
                Experience comprehensive regression testing, WCAG accessibility compliance assessments, distributed performance and load testing, and security validation through integrated quality engineering workflows.
              </p>

              {/* Authority Metrics Bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  flexWrap: 'wrap',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                  fontSize: '0.85rem',
                  color: 'rgba(255, 255, 255, 0.85)'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <ShieldCheck size={16} color="#22d3ee" />
                  <span>{iso9001Label} &amp; {iso27001Label}</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Award size={16} color="var(--brand-accent-vibrant, #67C84A)" />
                  <span>WCAG, ADA, and 508 compliance validation</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Layers size={16} color="#38bdf8" />
                  <span>Zero regression release guarantee</span>
                </span>
              </div>
            </div>

            {/* Right QA Demo Graphic with Futuristic Cyber Telemetry Lines */}
            <div style={{ display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: '560px',
                  position: 'relative',
                  borderRadius: '24px',
                  background: 'radial-gradient(ellipse at 50% 50%, rgba(0, 210, 212, 0.12) 0%, rgba(103, 200, 74, 0.08) 50%, rgba(2, 11, 30, 0.90) 100%)',
                  border: '1px solid rgba(0, 210, 212, 0.35)',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65), 0 0 45px rgba(0, 210, 212, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
                  padding: '1.25rem',
                  overflow: 'hidden'
                }}
              >
                {/* Ambient Glows */}
                <div
                  style={{
                    position: 'absolute',
                    top: '-20%',
                    right: '-10%',
                    width: '260px',
                    height: '260px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(103, 200, 74, 0.22) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                    pointerEvents: 'none'
                  }}
                  aria-hidden="true"
                />
                <div
                  style={{
                    position: 'absolute',
                    bottom: '-20%',
                    left: '-10%',
                    width: '260px',
                    height: '260px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(0, 210, 212, 0.20) 0%, transparent 70%)',
                    filter: 'blur(40px)',
                    pointerEvents: 'none'
                  }}
                  aria-hidden="true"
                />

                {/* Top Cockpit Header Bar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    paddingBottom: '0.75rem',
                    marginBottom: '0.85rem',
                    borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                    position: 'relative',
                    zIndex: 2
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ width: '8px', height: '8px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#67C84A', boxShadow: '0 0 10px #67C84A' }} />
                    <span style={{ fontSize: '0.74rem', fontFamily: 'monospace', fontWeight: 700, color: '#e2e8f0', letterSpacing: '0.04em' }}>
                      QA_AUTOMATION_LAB :: AUDIT ENGINE
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontFamily: 'monospace',
                      fontWeight: 800,
                      padding: '0.22rem 0.65rem',
                      borderRadius: 'var(--radius-full, 9999px)',
                      backgroundColor: 'rgba(0, 210, 212, 0.15)',
                      color: '#00d2d4',
                      border: '1px solid rgba(0, 210, 212, 0.4)',
                      letterSpacing: '0.05em'
                    }}
                  >
                    100% VERIFIED
                  </span>
                </div>

                {/* Image Container with Non-Draggable QAdemo.png & Cyber Lines Overlay */}
                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    backgroundColor: '#010918',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    userSelect: 'none'
                  }}
                >
                  <img
                    src={qaDemoImg}
                    alt="QA Automated Testing Suite &amp; Compliance Lab - HexaLearn"
                    className="qa-hero-img"
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                    style={{
                      width: '100%',
                      height: 'auto',
                      maxHeight: '380px',
                      display: 'block',
                      objectFit: 'contain',
                      userSelect: 'none',
                      pointerEvents: 'none'
                    }}
                  />

                  {/* 1. Animated Glowing Horizontal Scanline */}
                  <div
                    className="qa-hero-scanline"
                    style={{
                      position: 'absolute',
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: 'linear-gradient(90deg, transparent 0%, rgba(0, 210, 212, 0.8) 50%, transparent 100%)',
                      boxShadow: '0 0 12px #00d2d4, 0 0 24px rgba(103, 200, 74, 0.6)',
                      pointerEvents: 'none',
                      zIndex: 3
                    }}
                  />

                  {/* 2. Precision Corner HUD Brackets */}
                  <div style={{ position: 'absolute', top: '10px', left: '10px', width: '16px', height: '16px', borderTop: '2px solid #00d2d4', borderLeft: '2px solid #00d2d4', pointerEvents: 'none', zIndex: 2 }} />
                  <div style={{ position: 'absolute', top: '10px', right: '10px', width: '16px', height: '16px', borderTop: '2px solid #67C84A', borderRight: '2px solid #67C84A', pointerEvents: 'none', zIndex: 2 }} />
                  <div style={{ position: 'absolute', bottom: '10px', left: '10px', width: '16px', height: '16px', borderBottom: '2px solid #67C84A', borderLeft: '2px solid #67C84A', pointerEvents: 'none', zIndex: 2 }} />
                  <div style={{ position: 'absolute', bottom: '10px', right: '10px', width: '16px', height: '16px', borderBottom: '2px solid #00d2d4', borderRight: '2px solid #00d2d4', pointerEvents: 'none', zIndex: 2 }} />

                  {/* 3. Subtle Cyber Telemetry Grid Lines */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundImage: `
                        linear-gradient(to right, rgba(0, 210, 212, 0.05) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(103, 200, 74, 0.05) 1px, transparent 1px)
                      `,
                      backgroundSize: '24px 24px',
                      pointerEvents: 'none',
                      zIndex: 2
                    }}
                  />
                </div>

                {/* Bottom Telemetry Metrics Strip */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '0.65rem',
                    marginTop: '0.85rem',
                    position: 'relative',
                    zIndex: 2
                  }}
                >
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', padding: '0.55rem 0.65rem', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                    <div style={{ fontSize: '0.62rem', color: '#94a3b8', fontFamily: 'monospace' }}>COVERAGE</div>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: '#34d399', fontFamily: 'monospace' }}>100%</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', padding: '0.55rem 0.65rem', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                    <div style={{ fontSize: '0.62rem', color: '#94a3b8', fontFamily: 'monospace' }}>FAILURES</div>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: '#94a3b8', fontFamily: 'monospace' }}>0</div>
                  </div>
                  <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', padding: '0.55rem 0.65rem', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                    <div style={{ fontSize: '0.62rem', color: '#94a3b8', fontFamily: 'monospace' }}>COMPLIANCE</div>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: '#00d2d4', fontFamily: 'monospace' }}>AUDITED</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Embedded Keyframes for Scanline & Drag Prevention */}
        <style>{`
          .qa-hero-img {
            -webkit-user-drag: none;
            -khtml-user-drag: none;
            -moz-user-drag: none;
            -o-user-drag: none;
            user-drag: none;
            user-select: none;
          }
          @keyframes qaScanLine {
            0% { top: 0%; opacity: 0; }
            15% { opacity: 0.85; }
            85% { opacity: 0.85; }
            100% { top: 100%; opacity: 0; }
          }
          .qa-hero-scanline {
            animation: qaScanLine 4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
          }
          .qa-demo-card {
            transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease;
          }
          .qa-demo-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 20px 40px rgba(0, 18, 56, 0.12);
            border-color: rgba(62, 143, 42, 0.45) !important;
          }
          .qa-demo-card:hover .qa-demo-img {
            transform: scale(1.05);
          }
          .qa-demo-card:hover .qa-play-btn {
            transform: scale(1.14);
            background-color: var(--brand-accent-vibrant, #67C84A) !important;
            color: #001238 !important;
          }
        `}</style>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 01: CONTINUOUS QUALITY ENGINEERING LIFECYCLE (ANIMATED SVG CYCLE) */}
      {/* ========================================================================= */}
      <section
        id="qa-lifecycle-cycle"
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          {/* Centered Section Header */}
          <div
            style={{
              textAlign: 'center',
              maxWidth: '820px',
              margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <div
              className="badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(73, 164, 41, 0.10)',
                color: 'var(--brand-primary, #3E8F2A)',
                border: '1px solid rgba(73, 164, 41, 0.25)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem'
              }}
            >
              <Activity size={13} color="var(--brand-primary, #3E8F2A)" />
              <span>CONTINUOUS QA LIFECYCLE</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: '0 0 0.75rem'
              }}
            >
              The continuous quality engineering cycle
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                maxWidth: '800px',
                margin: 0
              }}
            >
              A closed-loop testing cycle orchestrating automated test execution, compliance auditing, and defect prevention across every sprint.
            </p>
          </div>

          {/* Interactive Animated SVG Closed-Loop Cycle Component */}
          <QaProcessCycleGraphic onOpenConsultation={onOpenConsultation} />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 02: OUR TESTING CAPABILITIES (6 CONNECTED DISCIPLINES)            */}
      {/* ========================================================================= */}
      <section
        id="testing-capabilities"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          {/* Centered Section Header */}
          <div
            style={{
              textAlign: 'center',
              maxWidth: '820px',
              margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <div
              className="badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(73, 164, 41, 0.10)',
                color: 'var(--brand-primary, #3E8F2A)',
                border: '1px solid rgba(73, 164, 41, 0.25)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem'
              }}
            >
              <ShieldCheck size={13} color="var(--brand-primary, #3E8F2A)" />
              <span>OUR TESTING CAPABILITIES</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: '0 0 0.75rem'
              }}
            >
              Quality assurance across every digital experience
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                maxWidth: '800px',
                margin: 0
              }}
            >
              Six connected testing disciplines designed to identify issues early, validate functionality, and maintain consistent performance across digital products, learning platforms, and web applications.
            </p>
          </div>

          {/* 3x2 Grid of 6 Testing Capability Cards with Production Banners & Video Play */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))',
              gap: '1.75rem'
            }}
          >
            {testingCapabilities.map((cap) => {
              const playerUrl = getAppUrl(`/demos/video-player?service=qa&id=${cap.id}&video=${encodeURIComponent(cap.videoUrl)}&title=${encodeURIComponent(cap.title)}`);
              return (
              <div
                key={cap.id}
                className="qa-demo-card"
                onClick={() => window.open(playerUrl, '_blank', 'noopener,noreferrer')}
                role="link"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    window.open(playerUrl, '_blank', 'noopener,noreferrer');
                  }
                }}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '18px',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 20px rgba(0, 18, 56, 0.04)',
                  cursor: 'pointer',
                  position: 'relative'
                }}
              >
                <div>
                  {/* Banner Image Container with Hover Zoom & Play Overlay */}
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: '210px',
                      overflow: 'hidden',
                      backgroundColor: '#020b1e'
                    }}
                  >
                    <img
                      src={getAssetUrl(cap.imageUrl)}
                      alt={cap.title}
                      className="qa-demo-img"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                      }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />

                    {/* Gradient Overlay for Legibility */}
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(180deg, rgba(0,0,0,0.05) 0%, rgba(0, 18, 56, 0.55) 100%)',
                        pointerEvents: 'none'
                      }}
                    />

                    {/* Top-Right Badge Pill: VIDEO DEMO */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '0.85rem',
                        right: '0.85rem',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.35rem',
                        padding: '0.25rem 0.65rem',
                        borderRadius: 'var(--radius-full, 9999px)',
                        backgroundColor: 'rgba(2, 11, 30, 0.78)',
                        backdropFilter: 'blur(8px)',
                        color: '#ffffff',
                        fontSize: '0.68rem',
                        fontWeight: 800,
                        letterSpacing: '0.04em',
                        border: '1px solid rgba(255, 255, 255, 0.2)'
                      }}
                    >
                      <span style={{ width: '6px', height: '6px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: '#67C84A', display: 'inline-block' }} />
                      <span>VIDEO DEMO</span>
                    </div>

                    {/* Centered Play Button Overlay */}
                    <div
                      className="qa-play-overlay"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        pointerEvents: 'none'
                      }}
                    >
                      <div
                        className="qa-play-btn"
                        style={{
                          width: '54px',
                          height: '54px',
                          borderRadius: '50%',
                          backgroundColor: 'rgba(255, 255, 255, 0.95)',
                          color: 'var(--brand-primary, #3E8F2A)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: '0 8px 24px rgba(0, 0, 0, 0.35)',
                          transition: 'transform 0.25s ease, background-color 0.25s ease, color 0.25s ease'
                        }}
                      >
                        <Play size={24} fill="currentColor" style={{ marginLeft: '3px' }} />
                      </div>
                    </div>
                  </div>

                  {/* Card Content Details */}
                  <div style={{ padding: '1.5rem 1.5rem 0' }}>
                    {/* Eyebrow Label */}
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: 'var(--brand-primary, #3E8F2A)',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        marginBottom: '0.65rem'
                      }}
                    >
                      {cap.eyebrow}
                    </div>

                    {/* Icon + Title */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                      <div
                        style={{
                          width: '38px',
                          height: '38px',
                          minWidth: '38px',
                          borderRadius: '10px',
                          backgroundColor: 'rgba(73, 164, 41, 0.12)',
                          border: '1px solid rgba(73, 164, 41, 0.22)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        {cap.icon}
                      </div>
                      <h3
                        style={{
                          fontSize: 'clamp(1.2rem, 1.8vw, 1.4rem)',
                          fontWeight: 800,
                          color: 'var(--brand-navy-950, #001238)',
                          lineHeight: 1.25,
                          margin: 0
                        }}
                      >
                        {cap.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '0.90rem',
                        color: 'var(--text-secondary, #475569)',
                        lineHeight: 1.6,
                        margin: '0 0 1.25rem',
                        minHeight: '3.6rem'
                      }}
                    >
                      {cap.description}
                    </p>
                  </div>
                </div>

                <div style={{ padding: '0 1.5rem 1.5rem' }}>
                  {/* Tag Pills */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                    {cap.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          padding: '0.2rem 0.65rem',
                          borderRadius: 'var(--radius-full, 9999px)',
                          backgroundColor: 'var(--bg-secondary, #f8fafc)',
                          color: 'var(--brand-navy-950, #001238)',
                          border: '1px solid var(--border-light, #e2e8f0)'
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Primary CTA Button: Launch Demo (Direct video play, no popup modal) */}
                  <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-light, #e2e8f0)' }}>
                    <a
                      href={playerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                      className="btn btn-primary"
                      style={{
                        fontSize: '15.2px',
                        fontWeight: 700,
                        borderRadius: 'var(--radius-full, 9999px)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.55rem',
                        width: '100%',
                        padding: '0.75rem 1.25rem',
                        textDecoration: 'none',
                        boxShadow: '0 4px 14px rgba(62, 143, 42, 0.25)',
                        transition: 'all 0.2s ease',
                        boxSizing: 'border-box'
                      }}
                    >
                      <Play size={15} fill="currentColor" />
                      <span>Launch Demo</span>
                      <ExternalLink size={13} style={{ opacity: 0.8 }} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 03: OUR QUALITY ENGINEERING PROCESS (4 HORIZONTAL STEPS)           */}
      {/* ========================================================================= */}
      <section
        id="quality-process"
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          {/* Centered Section Header */}
          <div
            style={{
              textAlign: 'center',
              maxWidth: '820px',
              margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}
          >
            <div
              className="badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(73, 164, 41, 0.10)',
                color: 'var(--brand-primary, #3E8F2A)',
                border: '1px solid rgba(73, 164, 41, 0.25)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem'
              }}
            >
              <Workflow size={13} color="var(--brand-primary, #3E8F2A)" />
              <span>OUR QUALITY ENGINEERING PROCESS</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: '0 0 0.75rem'
              }}
            >
              From test planning to release confidence
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                maxWidth: '800px',
                margin: 0
              }}
            >
              A structured approach that makes quality measurable throughout delivery.
            </p>
          </div>

          {/* 4-Step Process Timeline Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(260px, 100%), 1fr))',
              gap: '1.75rem',
              position: 'relative'
            }}
          >
            {qualityEngineeringProcess.map((step) => (
              <div
                key={step.step}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '16px',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  padding: '1.75rem 1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 16px rgba(0, 18, 56, 0.04)',
                  position: 'relative',
                  overflow: 'hidden'
                }}
              >
                {/* Colored Top Bar */}
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '4px',
                    backgroundColor: step.color
                  }}
                />

                <div>
                  <div
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      color: step.color,
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginBottom: '0.65rem'
                    }}
                  >
                    {step.phase}
                  </div>
                  <h3
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #001238)',
                      margin: '0 0 0.65rem',
                      lineHeight: 1.3
                    }}
                  >
                    {step.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.90rem',
                      color: 'var(--text-secondary, #475569)',
                      lineHeight: 1.65,
                      margin: 0
                    }}
                  >
                    {step.description}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '1.15rem',
                    marginTop: '1.25rem',
                    borderTop: '1px solid var(--border-light, #e2e8f0)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    color: step.color
                  }}
                >
                  <CheckCircle2 size={14} color={step.color} />
                  <span>Quality inspection verified</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 04: LIVE INTERACTIVE TEST RUNNER & CI/CD GATE CONSOLE             */}
      {/* ========================================================================= */}
    

      {/* ========================================================================= */}
      {/* SECTION 2: FILTERABLE QUALITY ENGINEERING SUITES DIRECTORY               */}
      {/* ========================================================================= */}
      

      {/* ========================================================================= */}
      {/* SECTION 3: 4-PILLAR QUALITY ASSURANCE PROTOCOL                            */}
      {/* ========================================================================= */}
 

      {/* ========================================================================= */}
      {/* 04. ENTERPRISE SCOPING & CUSTOM QA PROTOCOL CTA                           */}
      {/* ========================================================================= */}
      <section
        id="contact"
        aria-label="Request Custom QA Automation Scope"
        style={{
          padding: 'clamp(4.5rem, 6.5vw, 6.5rem) 0',
          backgroundColor: '#030a1c',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Ambient Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-5%',
            width: '550px',
            height: '550px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, #06b6d4 0%, transparent 65%)',
            opacity: 0.15,
            filter: 'blur(75px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          <div
            style={{
              maxWidth: '820px',
              margin: '0 auto',
              textAlign: 'center'
            }}
          >
            {/* Practice Eyebrow Badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.80rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(73, 164, 41, 0.15)',
                color: 'var(--brand-accent-vibrant, #67C84A)',
                border: '1px solid rgba(103, 200, 74, 0.35)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1.25rem'
              }}
            >
              <ShieldCheck size={14} />
              <span>BESPOKE QA GOVERNANCE SQUAD</span>
            </div>

            {/* Section H2 Heading */}
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.18,
                fontWeight: 800
              }}
            >
              Need an automated QA framework or accessibility audit for your enterprise?
            </h2>

            {/* Section Description */}
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-inverse-muted, #94a3b8)',
                marginBottom: '2.5rem',
                lineHeight: 1.65,
                maxWidth: '720px',
                marginLeft: 'auto',
                marginRight: 'auto'
              }}
            >
              Our quality engineering squads can deliver an automated test harness or a comprehensive accessibility compliance audit in 5 business days.
            </p>

            {/* Direct Conversion Actions */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.25rem'
              }}
            >
              {/* Primary Action Button */}
              <button
                onClick={() => onOpenConsultation?.('QA & Quality Engineering Scope')}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2.25rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  cursor: 'pointer'
                }}
              >
                <span>Request custom QA scope</span>
                <ArrowRight size={16} />
              </button>

              {/* Secondary Communication Channels */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <a
                  href="mailto:contact-us@hexalearn.com"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Mail size={16} color="#22d3ee" />
                  <span>contact-us@hexalearn.com</span>
                </a>

                <a
                  href="tel:+919938339054"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.8rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.95rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <Phone size={16} color="#22d3ee" />
                  <span>+91-993-833-9054</span>
                </a>
              </div>
            </div>

            {/* Trust and Governance Guarantee */}
            <div
              style={{
                marginTop: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '1.5rem',
                flexWrap: 'wrap',
                fontSize: '0.82rem',
                color: 'rgba(255, 255, 255, 0.72)'
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <CheckCircle2 size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>Zero lock-in</span>
              </span>
              <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>Full NDA protected</span>
              </span>
              <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Award size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>100% Client IP</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Test Modal */}
      {selectedTestModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(3, 10, 28, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
          onClick={() => setSelectedTestModal(null)}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              maxWidth: '680px',
              width: '100%',
              padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45)',
              position: 'relative'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedTestModal(null)}
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: 'var(--text-muted, #94a3b8)'
              }}
            >
              <X size={20} />
            </button>

            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                padding: '0.25rem 0.6rem',
                borderRadius: '4px',
                backgroundColor: 'rgba(6, 182, 212, 0.1)',
                color: selectedTestModal.accentColor,
                letterSpacing: '0.04em',
                display: 'inline-block',
                marginBottom: '0.75rem'
              }}
            >
              {selectedTestModal.category}
            </span>

            <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', margin: '0 0 1rem' }}>
              {selectedTestModal.title}
            </h3>

            <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, margin: '0 0 1.25rem' }}>
              {selectedTestModal.description}
            </p>

            <div style={{ backgroundColor: 'var(--bg-secondary, #f8fafc)', borderRadius: '12px', padding: '1rem', marginBottom: '1.25rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', marginBottom: '0.35rem' }}>
                VERIFIED QUALITY GAIN:
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5 }}>
                {selectedTestModal.qualityMetric}
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
              {selectedTestModal.testTools.map((tool) => (
                <span
                  key={tool}
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 600,
                    padding: '0.25rem 0.6rem',
                    borderRadius: '6px',
                    backgroundColor: '#e2e8f0',
                    color: '#0f172a'
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
              <button
                onClick={() => {
                  setSelectedTestModal(null);
                  onOpenConsultation?.(`QA Scope: ${selectedTestModal.title}`);
                }}
                className="btn btn-primary"
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  padding: '0.65rem 1.6rem'
                }}
              >
                Request custom demo scope
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Scoped Mobile & Tablet Responsive Adjustments */}
      <style>{`
        @media (max-width: 1024px) {
          .qa-demos-page section {
            padding-left: 1.25rem !important;
            padding-right: 1.25rem !important;
          }
          .qa-demos-page section:first-of-type {
            padding-top: calc(var(--header-height, 4.5rem) + 2.75rem) !important;
          }
        }
        @media (max-width: 640px) {
          .qa-demos-page section:first-of-type {
            padding-top: calc(var(--header-height, 4.5rem) + 2rem) !important;
          }
        }
      `}</style>
    </div>
  );
};
