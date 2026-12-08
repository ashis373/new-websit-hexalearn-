import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronRight,
  GraduationCap,
  Code2,
  Palette,
  TrendingUp,
  ShieldCheck,
  Workflow,
  CheckCircle2,
  Sparkles,
  Compass,
  Check,
  Cpu,
  Layers,
  FileText,
  Server,
  RefreshCw,
  Boxes,
  Zap,
  CheckCircle,
  Video,
  Search,
  Clock,
  BarChart3,
  Briefcase,
  Terminal,
  Bot,
  MessageSquareCode,
  SlidersHorizontal,
  ChevronDown,
  Globe2,
  Database,
  Lock,
  Network,
  Smartphone,
  Monitor,
  Activity,
  ShieldAlert,
  BadgeCheck,
  ExpandIcon,
  BrainCircuitIcon
} from 'lucide-react';
import { ExpertiseHeroEcosystem } from '../../components/ui/ExpertiseHeroEcosystem';
import { Telemetry } from '../../services/telemetry';
import { useBusinessFact } from '../../services/businessFacts';

interface ExpertisePageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

export const ExpertisePage: React.FC<ExpertisePageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const sectorsFact = useBusinessFact('company.industry_sectors');
  const sectorsDisplay = sectorsFact.display || '56+';
  const sectorsHasPlus = sectorsDisplay.endsWith('+');
  const [activeConsoleTab, setActiveConsoleTab] = useState(0);
  const [activeLearningStage, setActiveLearningStage] = useState(0);
  const [activeCreativeStage, setActiveCreativeStage] = useState(0);
  const [activeStackLayer, setActiveStackLayer] = useState(0);
  const [activeQualityGate, setActiveQualityGate] = useState(0);
  const [activeGrowthLoop, setActiveGrowthLoop] = useState(0);
  const [activeDeliveryStage, setActiveDeliveryStage] = useState(0);
  const [activeIndustryIdx, setActiveIndustryIdx] = useState(0);

  useEffect(() => {
    document.title = 'Our Expertise | Learning, Technology, Creative & Digital Delivery | HexaLearn';
    Telemetry.trackPageView('/our-expertise');
  }, []);

  // 1. Learning Production Journey Stages
  const learningJourneyStages = [
    { name: 'Content', desc: 'Raw source documents, SME insights, and curriculum goals' },
    { name: 'Instructional design', desc: 'Pedagogical structuring, Bloom’s taxonomy, and LXD blueprints' },
    { name: 'Multimedia', desc: '2D/3D visual assets, motion graphics, and instructional video' },
    { name: 'Interaction', desc: 'Branching scenarios, micro-interactions, and responsive flow' },
    { name: 'Assessment', desc: 'Knowledge checks, formative quizzes, and mastery tracking' },
    { name: 'Packaging', desc: 'SCORM 1.2, SCORM 2004, xAPI, and cmi5 compilation' },
    { name: 'LMS', desc: 'Universal deployment, telemetry validation, and learner launch' }
  ];

  // 2. Creative Transformation Pipeline Stages
  const creativePipelineStages = [
    { name: 'Concept', desc: 'Creative brief, core narrative, and messaging hierarchy' },
    { name: 'Storyboard', desc: 'Visual pacing, scene breakdown, and composition flow' },
    { name: 'Visual design', desc: 'Design system, color palette, typography, and UI assets' },
    { name: 'Production', desc: '2D animation, 3D modeling, rendering, and video capture' },
    { name: 'Interactive experience', desc: 'Interactive simulation, WebGL, and scenario mechanics' }
  ];

  // 3. Technology Experience Stack Layers (Redesigned with Rich Architectural Data)
  const experienceStackLayers = [
    {
      level: 'LAYER 01',
      tierName: 'Experience & Presentation',
      title: 'Experience layer',
      shortName: 'Experience',
      accent: 'var(--brand-primary, #3E8F2A)',
      icon: Palette,
      summary: 'Interactive courseware, responsive web applications, custom learner portals, microlearning interfaces, and enterprise design systems.',
      role: 'Direct learner and user engagement interface engineered for high interactivity, sub-second response, and full accessibility.',
      technologies: ['React', 'TypeScript', 'Storyline', 'Tailored UI systems', 'Responsive HTML5'],
      protocols: ['WCAG, ADA, and 508 compliance', 'Dynamic state management', 'Touch and multi-device UI'],
      deliverables: ['Custom web applications', 'Interactive courseware modules', 'Front-end UI design systems', 'Accessible portals']
    },
    {
      level: 'LAYER 02',
      tierName: 'Application & Business Logic',
      title: 'Application layer',
      shortName: 'Application',
      accent: '#0d9488',
      icon: Code2,
      summary: 'Resilient backend engines, workflow controllers, authentication pipelines, content management frameworks, and business logic services.',
      role: 'Coordinates application logic, access governance, transactional state, and dynamic curriculum routing.',
      technologies: ['PHP backend', 'Node.js services', 'Custom portals', 'Modern web frameworks', 'CMS engines'],
      protocols: ['Role-Based Access Control (RBAC)', 'RESTful endpoints', 'Session and cache management'],
      deliverables: ['Custom LMS platform engines', 'Content management services', 'Administrative dashboards', 'Workflow automation']
    },
    {
      level: 'LAYER 03',
      tierName: 'Integration & Middleware',
      title: 'Integration layer',
      shortName: 'Integration',
      accent: 'var(--brand-primary, #3E8F2A)',
      icon: Network,
      summary: 'Bi-directional APIs, third-party system connectors, LMS runtime adapters, identity federation, and enterprise single sign-on pipelines.',
      role: 'Ensures reliable data exchange across HR systems, LMS platforms, enterprise SSO, analytics engines, and external SaaS tools.',
      technologies: ['REST & GraphQL APIs', 'LMS integrations', 'SAML 2.0/SSO', 'Webhooks', 'HR system connectors'],
      protocols: ['OAuth 2.0/OpenID Connect', 'SCORM and xAPI handshake', 'Real-time webhook bus'],
      deliverables: ['Enterprise LMS connectors', 'HR system sync pipelines', 'SSO identity federation', 'Automated data bridges']
    },
    {
      level: 'LAYER 04',
      tierName: 'Data & Infrastructure Platform',
      title: 'Data & platform layer',
      shortName: 'Data & Platform',
      accent: '#0d9488',
      icon: Database,
      summary: 'High-availability relational databases, xAPI Learning Record Stores (LRS), secure storage buckets, and containerized cloud environments.',
      role: 'Stores learning telemetry, user records, digital media assets, and provides resilient hosting infrastructure.',
      technologies: ['MySQL/PostgreSQL', 'xAPI LRS telemetry', 'SCORM runtime', 'AWS cloud infrastructure', 'Containerized CI/CD'],
      protocols: ['End-to-end encryption', 'Automated daily backups', 'Automated CI/CD deployment'],
      deliverables: ['Learning Record Store (LRS)', 'Optimized relational schema', 'Cloud storage buckets', 'Automated deployments']
    }
  ];

  // 4. Quality Inspection Validation Gates (3 Core Gates)
  const qualityInspectionGates = [
    {
      gate: '01',
      title: 'Functional verification',
      shortTitle: 'Function',
      icon: CheckCircle2,
      accent: '#49A429',
      subtitle: 'Core logic & role behaviors',
      focus: 'Requirements, business workflows, user actions, form validation, and regression suites.',
      criteria: ['Full acceptance criteria verification', 'Cross-role workflow validation', 'Zero critical regression breaks'],
      stats: '100% test coverage target'
    },
    {
      gate: '02',
      title: 'Device & browser compatibility',
      shortTitle: 'Compatibility',
      icon: Monitor,
      accent: '#0284c7',
      subtitle: 'Multi-screen responsiveness',
      focus: 'Cross-browser rendering, multi-device viewport tests, mobile OS, and tablet responsiveness.',
      criteria: ['Chrome, Edge, Safari, and Firefox parity', 'Mobile 360px to 4K desktop scaling', 'Touch and gesture validation'],
      stats: '360px to 4K parity'
    },
    {
      gate: '03',
      title: 'Accessibility & universal design',
      shortTitle: 'Accessibility',
      icon: ShieldCheck,
      accent: '#f59e0b',
      subtitle: 'WCAG, ADA, and 508 compliance',
      focus: 'WCAG, ADA, and 508 compliance validation, full keyboard navigation, screen reader testing, and color contrast.',
      criteria: ['Screen reader compatibility (NVDA/JAWS)', 'Focus trapping and keyboard flow', 'VPAT documentation support'],
      stats: 'WCAG, ADA, and 508 compliance'
    }
  ];

  // 5. Digital Growth Continuous Loop Stages
  const growthLoopStages = [
    {
      step: 'Discover',
      title: 'Discover',
      focus: 'Technical SEO audits, keyword architecture, search intent mapping, and competitive gap discovery.'
    },
    {
      step: 'Engage',
      title: 'Engage',
      focus: 'High-value content production, UX journey refinement, information architecture, and clear calls to action.'
    },
    {
      step: 'Measure',
      title: 'Measure',
      focus: 'Search visibility tracking, user engagement telemetry, bounce analysis, and conversion funnel auditing.'
    },
    {
      step: 'Improve',
      title: 'Improve',
      focus: 'Iterative content updates, structured answer-engine optimization, and ongoing performance refinement.'
    }
  ];

  // 6. Project & Delivery Lifecycle Stages
  const deliveryLifecycleStages = [
    {
      stage: '01',
      title: 'Discovery & requirements',
      desc: 'Objectives, audience, scope, dependencies, and technical context.',
      details: 'We establish unambiguous requirement baselines, identify cross-functional dependencies, and define technical constraints before execution begins.'
    },
    {
      stage: '02',
      title: 'Planning',
      desc: 'Work breakdown, estimates, milestones, resources, dependencies, and schedules.',
      details: 'Transparent project milestones, granular task breakdown, and realistic resource allocation keep stakeholders aligned across every phase.'
    },
    {
      stage: '03',
      title: 'Production management',
      desc: 'Coordination across learning, design, development, multimedia, localization, and QA.',
      details: 'Disciplined workflow synchronization prevents bottlenecks between instructional writers, developers, 3D animators, and test engineers.'
    },
    {
      stage: '04',
      title: 'Stakeholder management',
      desc: 'Reviews, approvals, feedback cycles, decision tracking, and escalation.',
      details: 'Structured review cadences with centralized feedback tracking eliminate ambiguity and maintain continuous momentum.'
    },
    {
      stage: '05',
      title: 'Change management',
      desc: 'Managing evolving requirements while maintaining scope and delivery visibility.',
      details: 'Clear change impact assessments protect project schedules and budgets when scope evolves during production.'
    },
    {
      stage: '06',
      title: 'Release management',
      desc: 'Final validation, packaging, deployment coordination, documentation, and handover.',
      details: 'Rigorous pre-flight quality checks, artifact packaging, and coordinated launch support guarantee dependable outcomes.'
    }
  ];

  // 7. Industry Contexts (Experience within Business Contexts)
  const industryDomainContexts = [
    {
      name: 'Banking & Financial Services (BFSI)',
      route: '/industries/bfsi',
      context: 'AML, KYC regulatory compliance, financial simulation models, and secure banking technology integrations.',
      keyRequirement: 'Strict regulatory audits and zero tolerance for data leaks'
    },
    {
      name: 'Healthcare & Life Sciences',
      route: '/industries/healthcare-life-sciences',
      context: 'GCP compliance, clinical trials training, surgical animation, medical device simulations, and patient privacy.',
      keyRequirement: 'Validated clinical workflows and high pedagogical accuracy'
    },
    {
      name: 'Technology & SaaS',
      route: '/industries/technology-software',
      context: 'Developer onboarding, API documentation, software simulation, customer success portals, and rapid tech updates.',
      keyRequirement: 'Fast turn-around on modern stacks and continuous release cycles'
    },
    {
      name: 'Manufacturing & Industrial',
      route: '/industries/automotive-manufacturing',
      context: 'Plant safety, 3D exploded machinery assemblies, interactive equipment simulators, and EHS protocols.',
      keyRequirement: 'High-fidelity visual accuracy and hazardous scenario modeling'
    },
    {
      name: 'Retail & Consumer Goods',
      route: '/industries/retail-consumer',
      context: 'High-turnover frontline staff onboarding, customer service simulations, seasonal catalogs, and product enablement.',
      keyRequirement: 'Mobile-first microlearning accessible across diverse hardware'
    },
    {
      name: 'Energy & Utilities',
      route: '/industries/energy-utilities',
      context: 'Field technician safety training, remote infrastructure operation, hazardous material handling, and simulation.',
      keyRequirement: 'Safety-critical procedural rigor and offline field access'
    },
    {
      name: 'Education & Publishing',
      route: '/industries/education-edtech',
      context: 'Higher ed curriculum digitization, WCAG, ADA, and 508 compliance, and interactive digital courseware.',
      keyRequirement: 'Pedagogical depth and universal learner accessibility'
    },
    {
      name: 'Professional Services',
      route: '/industries/professional-services',
      context: 'Consultant onboarding, leadership development simulations, client engagement training, and proprietary platforms.',
      keyRequirement: 'High-caliber executive presentation and scenario realism'
    }
  ];

  // 8. Emerging Expertise (Forward-Looking Research)
  const emergingAreas = [
    {
      title: 'Adaptive learning',
      tag: 'EXPLORATORY PROTOTYPE',
      desc: 'Personalized learning paths dynamically adjusting content difficulty and sequence based on real-time learner responses and performance metrics.',
      applications: ['Diagnostic skill gap routing', 'Dynamic content pacing', 'Retention-based re-engagement loops']
    },
    {
      title: 'AI role play',
      tag: 'ACTIVE EXPLORATION',
      desc: 'Scenario-based practice environments where learners interact with simulated characters or situational avatars to master nuanced conversations.',
      applications: ['Customer de-escalation drills', 'Management feedback simulations', 'Negotiation strategy practice']
    },
    {
      title: 'AI conversation simulation',
      tag: 'EMERGING PRACTICE',
      desc: 'Interactive conversational practice engineered for sales enablement, client communication, leadership coaching, and compliance scenarios.',
      applications: ['Branching dialogue evaluation', 'Real-time tone and empathy feedback', 'Structured scorecards']
    },
    {
      title: 'AI-assisted learning production',
      tag: 'INTERNAL TOOLING',
      desc: 'Supporting instructional content structuring, automated assessment generation, script localization, and production asset acceleration.',
      applications: ['SME transcript synthesis', 'Multilingual translation drafting', 'Rapid quiz and scenario generation']
    }
  ];

  const currentStackLayer = (activeStackLayer >= 0 && activeStackLayer < experienceStackLayers.length)
    ? experienceStackLayers[activeStackLayer]
    : experienceStackLayers[0];

  return (
    <div
      className="expertise-page-root"
      style={{
        backgroundColor: 'var(--color-surface, #ffffff)',
        color: 'var(--color-text, #1e293b)',
        fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)"
      }}
    >
      {/* ========================================================================= */}
      {/* HERO SECTION                                                              */}
      {/* ========================================================================= */}
      <section
        id="hero"
        style={{
          position: 'relative',
          paddingTop: 'calc(118px + clamp(1.5rem, 3vw, 2.5rem))',
          paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
          backgroundColor: '#000c22',
          color: '#ffffff',
          overflow: 'hidden'
        }}
        aria-label="HexaLearn Expertise Hero"
      >
        {/* Subtle Ambient Radial Deep Space Aura */}
        <div
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-5%',
            width: '650px',
            height: '650px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 69, 147, 0.4) 0%, rgba(73, 164, 41, 0.12) 45%, transparent 70%)',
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
            backgroundImage: 'linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            pointerEvents: 'none',
            zIndex: 0
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Premium Breadcrumb Navigation */}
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
                gap: '0.7rem',
                fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
                fontSize: '0.78rem',
                lineHeight: 1
              }}
            >
              {/* Home */}
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate('/');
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
                  {/* Home Icon */}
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

              {/* Bold Separator */}
              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              {/* Current Page */}
              <li
                aria-current="page"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  color: '#ffffff',
                  fontWeight: 700,
                  letterSpacing: '0.02em',
                  textDecoration: 'none'
                }}
              >
                {/* Green Indicator */}
                <span
                  aria-hidden="true"
                  style={{
                    width: '5px',
                    height: '5px',
                    borderRadius: '50%',
                    background: '#67C84A',
                    display: 'inline-block',
                    boxShadow: '0 0 0 4px rgba(103,200,74,0.08)'
                  }}
                />

                <span>Our expertise</span>
              </li>
            </ol>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '3rem',
              alignItems: 'center'
            }}
            className="expertise-hero-grid"
          >
            {/* Left Narrative Column */}
            <div>
              <h1
                className="hero-title expertise-hero-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--heading-hero-size, clamp(1.75rem, 2.75vw, 2.65rem))',
                  lineHeight: 1.2,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                  marginBottom: '1.6rem',
                  fontWeight: 800
                }}
              >
                <span className="expertise-hero-title-line1" style={{ display: 'block', marginBottom: '0.2rem' }}>
                  From scattered operational
                </span>
                <span className="expertise-hero-title-line2" style={{ display: 'block', marginBottom: '0.2rem' }}>
                  complexities to integrated
                </span>
                <span
                  className="expertise-hero-title-gradient"
                  style={{
                    display: 'block',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    paddingBottom: '0.25em',
                    marginBottom: '-0.25em',
                    lineHeight: 1.28
                  }}
                >
                  Scalable digital growth
                </span>
              </h1>

              <p
                className="section-description1 expertise-hero-desc"
                style={{
                  fontSize: 'clamp(1.05rem, 1.3vw, 1.2rem)',
                  lineHeight: 1.65,
                  color: 'var(--text-inverse-muted, #94a3b8)',
                  marginBottom: '2.25rem',

                  maxWidth: '62ch'
                }}
              >
                True expertise is about solving the friction points that hold enterprises back. We help organizations modernize legacy assets, integrate fragmented systems, and build scalable digital solutions that drive lasting business momentum while creating a foundation for future growth, connecting technology with business outcomes.
              </p>

              <div className="expertise-hero-btn-wrap" style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => onOpenConsultation('Our Expertise Leadership Consultation')}
                  className="btn btn-primary expertise-hero-btn-primary"
                  style={{
                    backgroundColor: 'var(--brand-primary, #3E8F2A)',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '50px',
                    padding: '0.85rem 1.85rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.55rem',
                    boxShadow: '0 8px 24px rgba(62, 143, 42, 0.35)',
                    transition: 'all 0.25s ease'
                  }}
                >
                  <span>Connect with our experts</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  onClick={() => onNavigate('/services/elearning')}
                  className="btn btn-secondary expertise-hero-btn-secondary"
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
                  <span>Explore our services</span>

                </button>
              </div>
            </div>

            {/* Right Column: 6-Node Animated Constellation Map */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%'
              }}
              className="expertise-hero-graphic-wrap"
            >
              <ExpertiseHeroEcosystem />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 1: LEARNING EXPERTISE                                             */}
      {/* ========================================================================= */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0'
        }}
        aria-label="Learning Expertise"
      >
        <div className="container-wide">
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
              <GraduationCap size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>Learning</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#0f172a',
                marginBottom: '1rem',
                letterSpacing: '-0.02em',
                textWrap: 'balance'
              }}
            >
              Instructional design & custom learning solutions
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#475569'
              }}
            >
              We craft high-retention courseware, interactive simulations, personalized learning paths and gamified elements tailored for your workforce, adhering to compliance standards, and fulfilling the pedagogical objectives.
            </p>
          </div>

          {/* Animated Learning Journey Pipeline Graphic (Clean Light Mode) */}
          {/* <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '1.75rem clamp(1rem, 3vw, 2rem)',
              marginBottom: '2.5rem',
              border: '1.5px solid #e2e8f0',
              color: '#0f172a',
              boxShadow: '0 10px 30px -5px rgba(0, 16, 43, 0.05)'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.25rem',
                borderBottom: '1px solid #f1f5f9',
                paddingBottom: '0.75rem',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Workflow size={16} style={{ color: 'var(--brand-primary, #3E8F2A)' }} />
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Learning delivery workflow
                </span>
              </div>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                Select a stage to explore our focus
              </span>
            </div>

           
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                gap: '0.5rem'
              }}
            >
              {learningJourneyStages.map((stage, idx) => {
                const isActive = activeLearningStage === idx;
                return (
                  <button
                    key={stage.name}
                    onClick={() => setActiveLearningStage(idx)}
                    style={{
                      backgroundColor: isActive ? 'rgba(62, 143, 42, 0.08)' : '#f8fafc',
                      border: isActive ? '1.5px solid var(--brand-primary, #3E8F2A)' : '1px solid #e2e8f0',
                      borderRadius: '10px',
                      padding: '0.75rem',
                      color: '#0f172a',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: isActive ? '0 2px 8px rgba(62, 143, 42, 0.12)' : 'none'
                    }}
                    className="pipeline-step-btn"
                  >
                    <div style={{ fontSize: '0.68rem', fontWeight: 700, color: isActive ? 'var(--brand-primary, #3E8F2A)' : '#64748b', letterSpacing: '0.04em' }}>
                      STEP 0{idx + 1}
                    </div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: isActive ? '#0f172a' : '#334155', marginTop: '0.2rem' }}>
                      {stage.name}
                    </div>
                  </button>
                );
              })}
            </div>

           
            <div
              style={{
                marginTop: '1.25rem',
                padding: '0.85rem 1.15rem',
                backgroundColor: '#f8fafc',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                fontSize: '0.88rem',
                color: '#334155'
              }}
            >
              <strong style={{ color: 'var(--brand-primary, #3E8F2A)' }}>{learningJourneyStages[activeLearningStage].name}: </strong>
              {learningJourneyStages[activeLearningStage].desc}
            </div>
          </div> */}

          {/* ========================================================================= */}
          {/* INTERACTIVE LEARNING BLUEPRINT WORKBENCH (DESKTOP / TABLET >= 860px)        */}
          {/* ========================================================================= */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 20px 45px -15px rgba(0, 16, 43, 0.08)',
              overflow: 'hidden'
            }}
            className="learning-console-wrapper expertise-desktop-workbench"
          >
            {/* Top Workspace Header Bar */}
            <div
              style={{
                backgroundColor: '#f8fafc',
                padding: '1.1rem clamp(1rem, 2.5vw, 1.75rem)',
                borderBottom: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
              className="learning-console-header"
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                  {[0, 1, 2].map((idx) => {
                    const isActive = activeConsoleTab === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveConsoleTab(idx)}
                        aria-label={`Switch to tab ${idx + 1}`}
                        title={`Switch to tab ${idx + 1}`}
                        style={{
                          width: '10px',
                          height: '10px',
                          borderRadius: '50%',
                          backgroundColor: isActive ? 'var(--brand-primary, #3E8F2A)' : '#cbd5e1',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                          transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                          transform: isActive ? 'scale(1.2)' : 'scale(1)',
                          boxShadow: isActive ? '0 0 0 3px rgba(62, 143, 42, 0.2)' : 'none'
                        }}
                      />
                    );
                  })}
                </div>
                <span style={{ fontSize: '0.82rem', color: '#0f172a', fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  Learning capability blueprint
                </span>
              </div>
              <div className="tabs-wrapper" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {[
                  { label: 'Learning formats', badge: '6 formats' },
                  { label: 'Development expertise', badge: '6 competencies' },
                  { label: 'Learning technology', badge: '5 standards' }
                ].map((tab, idx) => {
                  const isActive = activeConsoleTab === idx;
                  return (
                    <button
                      key={tab.label}
                      onClick={() => setActiveConsoleTab(idx)}
                      style={{
                        backgroundColor: isActive ? 'var(--brand-primary, #3E8F2A)' : '#ffffff',
                        border: isActive ? '1px solid var(--brand-primary, #3E8F2A)' : '1px solid #e2e8f0',
                        color: isActive ? '#ffffff' : '#475569',
                        padding: '0.45rem 0.95rem',
                        borderRadius: '8px',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        transition: 'all 0.2s ease',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        boxShadow: isActive ? '0 4px 12px rgba(62, 143, 42, 0.25)' : 'none'
                      }}
                      className="blueprint-tab-btn"
                    >
                      <span>{tab.label}</span>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          padding: '0.1rem 0.4rem',
                          borderRadius: '4px',
                          backgroundColor: isActive ? 'rgba(255, 255, 255, 0.25)' : '#f1f5f9',
                          color: isActive ? '#ffffff' : '#64748b',
                          fontWeight: 600
                        }}
                      >
                        {tab.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Main Workbench Split Layout */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(300px, 360px) 1fr',
                gap: '0'
              }}
              className="console-grid-layout"
            >
              {/* Left Column: Scope & Context */}
              <div
                style={{
                  backgroundColor: '#f8fafc',
                  padding: 'clamp(1.75rem, 3vw, 2.25rem)',
                  borderRight: '1px solid #e2e8f0',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.5rem'
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: '0.72rem',
                      color: 'var(--brand-primary, #3E8F2A)',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      fontWeight: 800,
                      marginBottom: '0.5rem'
                    }}
                  >
                    Capability summary
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr' }}>
                    {[
                      {
                        title: 'Targeted learning delivery formats',
                        desc: 'Every learning challenge requires the right delivery format. We design courseware matched to your audience, business context, and learning goals.'
                      },
                      {
                        title: 'Instructional and technical authoring',
                        desc: 'From cognitive instructional design blueprints to Storyline variable engineering, WCAG, ADA, and 508 compliance, and localization in over 40 languages.'
                      },
                      {
                        title: 'Enterprise platform and standard tracking',
                        desc: 'Ensuring reliable deployment, bookmarking, scoring, and telemetry tracking across modern enterprise LMS platforms.'
                      }
                    ].map((tabText, idx) => (
                      <div
                        key={idx}
                        style={{
                          gridArea: '1 / 1',
                          visibility: activeConsoleTab === idx ? 'visible' : 'hidden',
                          opacity: activeConsoleTab === idx ? 1 : 0,
                          pointerEvents: activeConsoleTab === idx ? 'auto' : 'none',
                          transition: 'opacity 0.25s ease, visibility 0.25s ease'
                        }}
                        aria-hidden={activeConsoleTab !== idx}
                      >
                        <h3
                          style={{
                            fontSize: '1.35rem',
                            fontWeight: 800,
                            color: '#0f172a',
                            fontFamily: 'var(--font-heading)',
                            marginBottom: '0.85rem',
                            lineHeight: 1.25
                          }}
                        >
                          {tabText.title}
                        </h3>
                        <p style={{ fontSize: '0.92rem', color: '#475569', lineHeight: 1.65, margin: 0 }}>
                          {tabText.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ paddingTop: '1.25rem', borderTop: '1px solid #e2e8f0' }}>
                  <button
                    onClick={() => onNavigate('/services/elearning')}
                    style={{
                      backgroundColor: 'var(--brand-primary, #3E8F2A)',
                      color: '#ffffff',
                      border: 'none',
                      borderRadius: '8px',
                      padding: '0.8rem 1.4rem',
                      fontSize: '0.9rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      transition: 'all 0.2s ease',
                      width: '100%',
                      justifyContent: 'center',
                      boxShadow: '0 4px 14px rgba(62, 143, 42, 0.25)'
                    }}
                    className="hover-lift-btn"
                  >
                    Explore learning services
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>

              {/* Right Column: Live Interactive Details Matrix */}
              <div
                style={{
                  padding: 'clamp(1.75rem, 3vw, 2.5rem)',
                  backgroundColor: '#ffffff',
                  display: 'grid',
                  gridTemplateColumns: '1fr',
                  alignItems: 'center'
                }}
              >
                {/* Tab 0: Learning formats */}
                <div
                  style={{
                    gridArea: '1 / 1',
                    visibility: activeConsoleTab === 0 ? 'visible' : 'hidden',
                    opacity: activeConsoleTab === 0 ? 1 : 0,
                    pointerEvents: activeConsoleTab === 0 ? 'auto' : 'none',
                    transition: 'opacity 0.25s ease, visibility 0.25s ease',
                    width: '100%'
                  }}
                  aria-hidden={activeConsoleTab !== 0}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                    {[
                       { title: 'Custom learning', category: '', desc: 'Interactive digital learning courses tailored to curriculum goals.' },
                      { title: 'Microlearning', category: '', desc: 'Short, focused learning modules designed for quick knowledge retention.' },
                      { title: 'Scenario-based learning', category: '', desc: 'Branching decisions where learners navigate real-world situations.' },
                      { title: 'Simulation-based learning', category: '', desc: 'Software and procedural simulations for risk-free practical training.' },
                      { title: 'Video-based learning', category: '', desc: 'Instructional walkthroughs, motion graphics, and animated explainers.' },
                      { title: 'Compliance training', category: '', desc: 'Engaging, verifiable courses designed to meet regulatory standards.' }
                      // { title: 'Custom eLearning', category: 'Core format', desc: 'Interactive digital learning courses tailored to curriculum goals.' },
                      // { title: 'Microlearning', category: 'Mobile friendly', desc: 'Short, focused learning modules designed for quick knowledge retention.' },
                      // { title: 'Scenario-based learning', category: 'Decision making', desc: 'Branching decisions where learners navigate real-world situations.' },
                      // { title: 'Simulations', category: 'Hands-on practice', desc: 'Software and procedural simulations for risk-free practical training.' },
                      // { title: 'Video-based learning', category: 'Visual learning', desc: 'Instructional walkthroughs, motion graphics, and animated explainers.' },
                      // { title: 'Compliance training', category: 'Mandatory training', desc: 'Engaging, verifiable courses designed to meet regulatory standards.' }
                    ].map((item) => (
                      <div
                        key={item.title}
                        style={{
                          padding: '1.1rem',
                          backgroundColor: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px',
                          transition: 'all 0.2s ease'
                        }}
                        className="blueprint-item-card"
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.3 }}>{item.title}</span>
                          {/* <span style={{ fontSize: '0.66rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)', backgroundColor: 'rgba(62, 143, 42, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px', whiteSpace: 'nowrap', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, marginTop: '2px' }}>
                            {item.category}
                          </span> */}
                        </div>
                        <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>{item.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tab 1: Development expertise */}
                <div
                  style={{
                    gridArea: '1 / 1',
                    visibility: activeConsoleTab === 1 ? 'visible' : 'hidden',
                    opacity: activeConsoleTab === 1 ? 1 : 0,
                    pointerEvents: activeConsoleTab === 1 ? 'auto' : 'none',
                    transition: 'opacity 0.25s ease, visibility 0.25s ease',
                    width: '100%'
                  }}
                  aria-hidden={activeConsoleTab !== 1}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
                    {[
                      { name: 'Instructional design', focus: 'Pedagogical structure, Bloom’s taxonomy, and clear learning objectives.' },
                      { name: 'Storyline development', focus: 'Custom interaction variables, branch logic, and rich UI states.' },
                      { name: 'Accessibility compliance', focus: 'WCAG, ADA, and 508 compliance validation, screen readers, and full keyboard flow.' },
                      { name: 'Multilingual localization', focus: 'Global rollouts with translated audio, text, and graphics in 40+ languages.' },
                      { name: 'Legacy modernization', focus: 'Converting older Flash and PDF courses into responsive modern HTML5.' },
                      { name: 'Interactive experience design', focus: 'Micro-interactions, drag-and-drop exercises, and knowledge checks.' }
                    ].map((comp) => (
                      <div
                        key={comp.name}
                        style={{
                          padding: '1.1rem',
                          backgroundColor: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.65rem'
                        }}
                        className="blueprint-item-card"
                      >
                        {/* <CheckCircle2 size={16} style={{ color: 'var(--brand-primary, #3E8F2A)', flexShrink: 0, marginTop: '2px' }} /> */}
                        <div>
                          <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.2rem' }}>{comp.name}</div>
                          <div style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: 1.4 }}>{comp.focus}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tab 2: Learning technology */}
                <div
                  style={{
                    gridArea: '1 / 1',
                    visibility: activeConsoleTab === 2 ? 'visible' : 'hidden',
                    opacity: activeConsoleTab === 2 ? 1 : 0,
                    pointerEvents: activeConsoleTab === 2 ? 'auto' : 'none',
                    transition: 'opacity 0.25s ease, visibility 0.25s ease',
                    width: '100%'
                  }}
                  aria-hidden={activeConsoleTab !== 2}
                >
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.9rem' }}>
                    {[
                      { spec: 'SCORM 1.2', status: '', role: 'Captures completion status, scores, bookmarking, and time spent.' },
                      { spec: 'SCORM 2004', status: '', role: 'Supports detailed interaction data, objectives, and adaptive sequences.' },
                      { spec: 'xAPI (Tin Can)', status: '', role: 'Tracks learning activities across web apps, mobile, and simulations.' },
                      { spec: 'cmi5', status: '', role: 'Combines xAPI flexibility with strict LMS packaging rules.' },
                      { spec: 'LMS Integrations', status: '', role: 'Validated across Cornerstone, Workday, Moodle, Canvas, and custom LMS.' }
                      // { spec: 'SCORM 1.2', status: 'Baseline tracking', role: 'Captures completion status, scores, bookmarking, and time spent.' },
                      // { spec: 'SCORM 2004', status: 'Advanced logic', role: 'Supports detailed interaction data, objectives, and adaptive sequences.' },
                      // { spec: 'xAPI (Tin Can)', status: 'Experience telemetry', role: 'Tracks learning activities across web apps, mobile, and simulations.' },
                      // { spec: 'cmi5', status: 'Modern standard', role: 'Combines xAPI flexibility with strict LMS packaging rules.' },
                      // { spec: 'LMS Integrations', status: 'Universal support', role: 'Validated across Cornerstone, Workday, Moodle, Canvas, and custom LMS.' }
                    ].map((tech) => (
                      <div
                        key={tech.spec}
                        style={{
                          padding: '1.1rem',
                          backgroundColor: '#f8fafc',
                          border: '1px solid #e2e8f0',
                          borderRadius: '12px'
                        }}
                        className="blueprint-item-card"
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.35rem', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.92rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.3 }}>{tech.spec}</span>
                          {/* <span style={{ fontSize: '0.66rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)', backgroundColor: 'rgba(62, 143, 42, 0.1)', padding: '0.2rem 0.5rem', borderRadius: '4px', whiteSpace: 'nowrap', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, marginTop: '2px' }}>
                            {tech.status}
                          </span> */}
                        </div>
                        <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>{tech.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* MOBILE USER-FRIENDLY ACCORDION BLUEPRINT (< 860px)                          */}
          {/* ========================================================================= */}
          <div className="expertise-mobile-accordion" aria-label="Learning Capability Accordions">
            {[
              {
                id: 'formats',
                label: 'Learning formats',
                badge: '6 formats',
                title: 'Targeted learning delivery formats',
                desc: 'Every learning challenge requires the right delivery format. We design courseware matched to your audience, business context, and learning goals.',
                content: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {[
                      { title: 'Custom learning', category: 'Core format', desc: 'Interactive digital learning courses tailored to curriculum goals.' },
                      { title: 'Microlearning', category: 'Mobile friendly', desc: 'Short, focused learning modules designed for quick knowledge retention.' },
                      { title: 'Scenario-based learning', category: 'Decision making', desc: 'Branching decisions where learners navigate real-world situations.' },
                      { title: 'Simulations', category: 'Hands-on practice', desc: 'Software and procedural simulations for risk-free practical training.' },
                      { title: 'Video-based learning', category: 'Visual learning', desc: 'Instructional walkthroughs, motion graphics, and animated explainers.' },
                      { title: 'Compliance training', category: 'Mandatory training', desc: 'Engaging, verifiable courses designed to meet regulatory standards.' }
                    ].map((item) => (
                      <div
                        key={item.title}
                        style={{
                          padding: '0.9rem',
                          backgroundColor: '#ffffff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.3 }}>{item.title}</span>
                          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)', backgroundColor: 'rgba(62, 143, 42, 0.1)', padding: '0.2rem 0.45rem', borderRadius: '4px', whiteSpace: 'nowrap', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, marginTop: '2px' }}>
                            {item.category}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.78rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>{item.desc}</p>
                      </div>
                    ))}
                  </div>
                )
              },
              {
                id: 'expertise',
                label: 'Development expertise',
                badge: '6 competencies',
                title: 'Instructional and technical authoring',
                desc: 'From cognitive instructional design blueprints to Storyline variable engineering, WCAG, ADA, and 508 compliance, and localization in over 40 languages.',
                content: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {[
                      { name: 'Instructional design', focus: 'Pedagogical structure, Bloom’s taxonomy, and clear learning objectives.' },
                      { name: 'Storyline development', focus: 'Custom interaction variables, branch logic, and rich UI states.' },
                      { name: 'Accessibility compliance', focus: 'WCAG, ADA, and 508 compliance validation, screen readers, and full keyboard flow.' },
                      { name: 'Multilingual localization', focus: 'Global rollouts with translated audio, text, and graphics in 40+ languages.' },
                      { name: 'Legacy modernization', focus: 'Converting older Flash and PDF courses into responsive modern HTML5.' },
                      { name: 'Interactive experience design', focus: 'Micro-interactions, drag-and-drop exercises, and knowledge checks.' }
                    ].map((comp) => (
                      <div
                        key={comp.name}
                        style={{
                          padding: '0.9rem',
                          backgroundColor: '#ffffff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.6rem'
                        }}
                      >
                        <CheckCircle2 size={16} style={{ color: 'var(--brand-primary, #3E8F2A)', flexShrink: 0, marginTop: '2px' }} />
                        <div>
                          <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.2rem' }}>{comp.name}</div>
                          <div style={{ fontSize: '0.76rem', color: '#64748b', lineHeight: 1.4 }}>{comp.focus}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )
              },
              {
                id: 'technology',
                label: 'Learning technology',
                badge: '5 standards',
                title: 'Enterprise platform and standard tracking',
                desc: 'Ensuring reliable deployment, bookmarking, scoring, and telemetry tracking across modern enterprise LMS platforms.',
                content: (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    {[
                      { spec: 'SCORM 1.2', status: 'Baseline tracking', role: 'Captures completion status, scores, bookmarking, and time spent.' },
                      { spec: 'SCORM 2004', status: 'Advanced logic', role: 'Supports detailed interaction data, objectives, and adaptive sequences.' },
                      { spec: 'xAPI (Tin Can)', status: 'Experience telemetry', role: 'Tracks learning activities across web apps, mobile, and simulations.' },
                      { spec: 'cmi5', status: 'Modern standard', role: 'Combines xAPI flexibility with strict LMS packaging rules.' },
                      { spec: 'LMS Integrations', status: 'Universal support', role: 'Validated across Cornerstone, Workday, Moodle, Canvas, and custom LMS.' }
                    ].map((tech) => (
                      <div
                        key={tech.spec}
                        style={{
                          padding: '0.9rem',
                          backgroundColor: '#ffffff',
                          border: '1px solid #e2e8f0',
                          borderRadius: '10px'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.25rem', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.88rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.3 }}>{tech.spec}</span>
                          <span style={{ fontSize: '0.65rem', fontWeight: 700, color: 'var(--brand-primary, #3E8F2A)', backgroundColor: 'rgba(62, 143, 42, 0.1)', padding: '0.2rem 0.45rem', borderRadius: '4px', whiteSpace: 'nowrap', flexShrink: 0, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', lineHeight: 1, marginTop: '2px' }}>
                            {tech.status}
                          </span>
                        </div>
                        <p style={{ fontSize: '0.76rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>{tech.role}</p>
                      </div>
                    ))}
                  </div>
                )
              }
            ].map((section, idx) => {
              const isExpanded = activeConsoleTab === idx;
              return (
                <div
                  key={section.id}
                  style={{
                    backgroundColor: '#ffffff',
                    border: isExpanded ? '1.5px solid var(--brand-primary, #3E8F2A)' : '1px solid #cbd5e1',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                    boxShadow: isExpanded ? '0 8px 24px -6px rgba(62, 143, 42, 0.15)' : 'none'
                  }}
                >
                  <button
                    onClick={() => setActiveConsoleTab(isExpanded ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '1.1rem 1.25rem',
                      backgroundColor: isExpanded ? 'rgba(62, 143, 42, 0.04)' : '#f8fafc',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    aria-expanded={isExpanded}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flex: 1 }}>
                      <span
                        style={{
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          backgroundColor: isExpanded ? 'var(--brand-primary, #3E8F2A)' : '#94a3b8'
                        }}
                      />
                      <span style={{ fontSize: '0.98rem', fontWeight: 800, color: isExpanded ? '#0f172a' : '#334155' }}>
                        {section.label}
                      </span>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 700,
                          backgroundColor: isExpanded ? 'rgba(62, 143, 42, 0.12)' : '#e2e8f0',
                          color: isExpanded ? 'var(--brand-primary, #3E8F2A)' : '#64748b',
                          padding: '0.15rem 0.5rem',
                          borderRadius: '4px'
                        }}
                      >
                        {section.badge}
                      </span>
                    </div>
                    <ChevronRight
                      size={18}
                      style={{
                        transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        color: isExpanded ? 'var(--brand-primary, #3E8F2A)' : '#94a3b8'
                      }}
                    />
                  </button>

                  {/* Smooth CSS Grid Collapse / Expand */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateRows: isExpanded ? '1fr' : '0fr',
                      transition: 'grid-template-rows 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease',
                      opacity: isExpanded ? 1 : 0
                    }}
                  >
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ padding: '1.25rem', borderTop: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                        <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.45rem', fontFamily: 'var(--font-heading)' }}>
                          {section.title}
                        </h4>
                        <p style={{ fontSize: '0.84rem', color: '#475569', lineHeight: 1.55, marginBottom: '1rem' }}>
                          {section.desc}
                        </p>
                        {section.content}
                        <div style={{ marginTop: '1.25rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                          <button
                            onClick={() => onNavigate('/services/elearning')}
                            style={{
                              backgroundColor: 'var(--brand-primary, #3E8F2A)',
                              color: '#ffffff',
                              border: 'none',
                              borderRadius: '8px',
                              padding: '0.75rem 1.25rem',
                              fontSize: '0.86rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '0.45rem',
                              width: '100%'
                            }}
                          >
                            Explore learning services
                            <ArrowRight size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 2: CREATIVE & MULTIMEDIA EXPERTISE                                */}
      {/* ========================================================================= */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          background: 'linear-gradient(180deg, #00102b 0%, #001a44 100%)',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
        aria-label="Creative and Multimedia Expertise"
      >
        <div className="container-wide" style={{ position: 'relative', zIndex: 2 }}>
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <div className="badge-pill dark" style={{ marginBottom: '0.85rem' }}>
              <Palette size={14} color="#67C84A" />
              <span>CREATIVE</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#ffffff',
                marginBottom: '1rem',
                letterSpacing: '-0.02em',
                textWrap: 'balance'
              }}
            >
              Turning complex ideas into visual experiences
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#cbd5e1'
              }}
            >
              Multimedia expertise transforms technical, product, procedural, and learning content into experiences that are easier to understand, communicate, and remember.
            </p>
          </div>

          {/* Layered Production Pipeline Animation Bar */}
          {/* <div
            style={{
              backgroundColor: 'rgba(0, 18, 48, 0.8)',
              borderRadius: '16px',
              padding: '1.5rem clamp(1rem, 3vw, 2rem)',
              border: '1px solid rgba(0, 210, 212, 0.3)',
              marginBottom: '3rem',
              backdropFilter: 'blur(10px)'
            }}
          >
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: '#38bdf8',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1rem'
              }}
            >
              Layered Creative Transformation Pipeline
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '0.65rem'
              }}
            >
              {creativePipelineStages.map((stage, idx) => {
                const isActive = activeCreativeStage === idx;
                return (
                  <button
                    key={stage.name}
                    onClick={() => setActiveCreativeStage(idx)}
                    style={{
                      backgroundColor: isActive ? 'rgba(0, 210, 212, 0.2)' : 'rgba(255, 255, 255, 0.05)',
                      border: isActive ? '1px solid #00d2d4' : '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '10px',
                      padding: '0.85rem',
                      color: '#ffffff',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                    className="pipeline-step-btn"
                  >
                    <div style={{ fontSize: '0.7rem', color: isActive ? '#00d2d4' : '#94a3b8', fontWeight: 700, letterSpacing: '0.04em' }}>
                      PHASE {idx + 1}
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: isActive ? '#ffffff' : '#e2e8f0', marginTop: '0.2rem' }}>
                      {stage.name}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                marginTop: '1rem',
                fontSize: '0.85rem',
                color: '#cbd5e1',
                padding: '0.65rem 1rem',
                backgroundColor: 'rgba(0, 10, 28, 0.6)',
                borderRadius: '6px'
              }}
            >
              <strong style={{ color: '#00d2d4' }}>{creativePipelineStages[activeCreativeStage].name}: </strong>
              {creativePipelineStages[activeCreativeStage].desc}
            </div>
          </div> */}

          {/* Production Disciplines Header */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1rem',
              marginBottom: '1.75rem',
              borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
              paddingBottom: '0.85rem'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <Palette size={18} style={{ color: 'var(--brand-cyan-300, #00d2d4)' }} />
              <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Production Disciplines
              </span>
            </div>
            <div style={{ fontSize: '0.85rem', color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 800, letterSpacing: '0.01em' }}>
              5 Integrated media specializations
            </div>
          </div>

          {/* 5 Production Disciplines Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {[
              {
                title: '2D & Motion graphics',
                items: ['Motion graphics', 'Character animation', 'Explainer animation', 'Kinetic typography', 'Infographics'],
                accent: '#00d2d4'
              },
              {
                title: '3D Visualization',
                items: ['Product visualization', 'Technical visualization', 'Process visualization', 'Environments', 'Simulation assets'],
                accent: '#38bdf8'
              },
              {
                title: 'Instructional video',
                items: ['Training videos', 'Explainer videos', 'Screen demonstrations', 'Post-production', 'Subtitling and localization'],
                accent: '#67C84A'
              },
              {
                title: 'Interactive simulations',
                items: ['Branching scenarios', 'Product demonstrations', 'Learning interactions', 'Web-based experiences'],
                accent: '#f59e0b'
              },
              {
                title: 'Visual design systems',
                items: ['Storyboards', 'UI component libraries', 'Learning interfaces', 'Instructional visuals', 'Digital assets'],
                accent: '#3E8F2A'
              }
            ].map((disc) => (
              <div
                key={disc.title}
                style={{
                  backgroundColor: 'rgba(0, 18, 46, 0.7)',
                  borderRadius: '14px',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  padding: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.25s ease'
                }}
                className="creative-discipline-card"
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', marginBottom: '1rem' }}>
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: disc.accent,
                        boxShadow: `0 0 8px ${disc.accent}`,
                        display: 'inline-block',
                        flexShrink: 0
                      }}
                    />
                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1rem',
                        fontWeight: 800,
                        color: '#ffffff',
                        margin: 0
                      }}
                    >
                      {disc.title}
                    </h3>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {disc.items.map((it) => (
                      <div
                        key={it}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                          fontSize: '0.82rem',
                          color: '#cbd5e1'
                        }}
                      >
                        <span style={{ color: disc.accent, fontSize: '0.9rem' }}>•</span>
                        <span>{it}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 3: TECHNOLOGY EXPERTISE (REDESIGNED EXPERIENCE STACK)              */}
      {/* ========================================================================= */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0'
        }}
        aria-label="Technology Expertise"
      >
        <div className="container-wide">
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
              <Code2 size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>TECHNOLOGY</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#0f172a',
                marginBottom: '1rem',
                letterSpacing: '-0.02em',
                textWrap: 'balance'
              }}
            >
              Building the technology behind the experience
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#475569'
              }}
            >
              Learning and digital initiatives often require more than content. Our technology expertise supports web and mobile applications, learning platforms, API integrations, databases, and the digital infrastructure that powers seamless user experiences.
            </p>
          </div>

          {/* Redesigned Tiered Architectural Stack Workbench (Clean Light Mode) */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '20px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 20px 45px -15px rgba(0, 16, 43, 0.08)',
              padding: 'clamp(1.5rem, 3vw, 2.5rem)',
              marginBottom: '3rem',
              color: '#0f172a'
            }}
            className="expertise-desktop-workbench"
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                marginBottom: '1.75rem',
                borderBottom: '1px solid #f1f5f9',
                paddingBottom: '1rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <Cpu size={18} style={{ color: 'var(--brand-primary, #3E8F2A)' }} />
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: '#0f172a', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  Interactive Architecture Stack
                </span>
              </div>

            </div>

            {/* Main Interactive Stack Layout: Left Tier Rails + Right Inspector */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(280px, 360px) 1fr',
                gap: '1.5rem'
              }}
              className="stack-architecture-grid"
            >
              {/* Left Column: 4-Tier Interactive Elevator with Glow Line */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.15rem' }}>
                {experienceStackLayers.map((layer, idx) => {
                  const isSelected = activeStackLayer === idx;
                  const IconComp = layer.icon;

                  return (
                    <button
                      key={layer.level}
                      onClick={() => setActiveStackLayer(idx)}
                      style={{
                        backgroundColor: isSelected ? 'rgba(62, 143, 42, 0.04)' : '#f8fafc',
                        border: isSelected ? `1.5px solid ${layer.accent}` : '1px solid #e2e8f0',
                        borderLeft: isSelected ? `5px solid ${layer.accent}` : '5px solid #cbd5e1',
                        borderRadius: '12px',
                        padding: '1.1rem 1.25rem',
                        cursor: 'pointer',
                        textAlign: 'left',
                        transition: 'all 0.25s ease',
                        position: 'relative',
                        boxShadow: isSelected
                          ? '0 0 24px rgba(62, 143, 42, 0.16), 0 4px 12px rgba(0, 16, 43, 0.04)'
                          : 'none'
                      }}
                      className="stack-tier-btn"
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, color: isSelected ? layer.accent : '#64748b', letterSpacing: '0.04em' }}>
                          {layer.level}
                        </span>
                        <IconComp size={16} style={{ color: isSelected ? layer.accent : '#64748b' }} />
                      </div>
                      <div style={{ fontSize: '1.02rem', fontWeight: 800, color: isSelected ? '#0f172a' : '#334155', fontFamily: 'var(--font-heading)' }}>
                        {layer.shortName}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Column: Deep Layer Protocol Inspector */}
              <div
                style={{
                  backgroundColor: '#f8fafc',
                  borderRadius: '16px',
                  border: '1.5px solid #e2e8f0',
                  padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 20px rgba(0, 16, 43, 0.03)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.85rem', gap: '0.75rem' }}>
                    <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', margin: 0 }}>
                      {currentStackLayer.tierName}
                    </h3>
                    {/* <span style={{ fontSize: '0.7rem', color: 'var(--brand-primary, #3E8F2A)', backgroundColor: 'rgba(62, 143, 42, 0.1)', border: '1px solid rgba(62, 143, 42, 0.25)', padding: '0.2rem 0.55rem', borderRadius: '4px', fontWeight: 700, whiteSpace: 'nowrap', flexShrink: 0 }}>
                      Operational runtime
                    </span> */}
                  </div>

                  <p style={{ fontSize: '0.95rem', lineHeight: 1.6, color: '#475569', marginBottom: '1.5rem' }}>
                    {currentStackLayer.summary}
                  </p>

                  {/* Architecture Role & Protocols */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                    <div style={{ backgroundColor: '#ffffff', padding: '1rem 1.15rem', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                        Architectural protocols
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {currentStackLayer.protocols.map((p) => (
                          <div key={p} style={{ fontSize: '0.8rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <Check size={13} style={{ color: currentStackLayer.accent, flexShrink: 0 }} />
                            <span>{p}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div style={{ backgroundColor: '#ffffff', padding: '1rem 1.15rem', borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 2px 6px rgba(0, 0, 0, 0.02)' }}>
                      <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>
                        Verified deliverables
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                        {currentStackLayer.deliverables.map((d) => (
                          <div key={d} style={{ fontSize: '0.8rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <span style={{ color: currentStackLayer.accent, fontWeight: 800 }}>•</span>
                            <span>{d}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Technology Badges */}
                <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '1rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', color: '#64748b', fontWeight: 700 }}>Active stack components:</span>
                  {currentStackLayer.technologies.map((tech) => (
                    <span
                      key={tech}
                      style={{
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#0f172a',
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px',
                        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.03)'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* MOBILE TECHNOLOGY STACK ACCORDION (< 860px)                                */}
          {/* ========================================================================= */}
          <div className="expertise-mobile-accordion" style={{ marginBottom: '2.5rem' }} aria-label="Technology Layers Mobile Accordion">
            {experienceStackLayers.map((layer, idx) => {
              const isExpanded = activeStackLayer === idx;
              const IconComp = layer.icon;

              return (
                <div
                  key={layer.level}
                  style={{
                    backgroundColor: '#ffffff',
                    border: isExpanded ? `1.5px solid ${layer.accent}` : '1px solid #cbd5e1',
                    borderLeft: `5px solid ${layer.accent}`,
                    borderRadius: '14px',
                    overflow: 'hidden',
                    transition: 'all 0.25s ease',
                    boxShadow: isExpanded ? '0 8px 24px -6px rgba(0, 16, 43, 0.12)' : 'none'
                  }}
                >
                  <button
                    onClick={() => setActiveStackLayer(isExpanded ? -1 : idx)}
                    style={{
                      width: '100%',
                      padding: '1.1rem 1.25rem',
                      backgroundColor: isExpanded ? 'rgba(62, 143, 42, 0.03)' : '#f8fafc',
                      border: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.75rem',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    aria-expanded={isExpanded}
                  >
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                        <span style={{ fontSize: '0.68rem', fontWeight: 800, color: layer.accent, letterSpacing: '0.04em' }}>
                          {layer.level}
                        </span>
                        <IconComp size={15} style={{ color: layer.accent }} />
                      </div>
                      <div style={{ fontSize: '1.05rem', fontWeight: 800, color: isExpanded ? '#0f172a' : '#334155', fontFamily: 'var(--font-heading)' }}>
                        {layer.shortName}
                      </div>
                    </div>
                    <ChevronRight
                      size={18}
                      style={{
                        transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                        color: isExpanded ? layer.accent : '#94a3b8'
                      }}
                    />
                  </button>

                  {/* Smooth CSS Grid Collapse / Expand */}
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateRows: isExpanded ? '1fr' : '0fr',
                      transition: 'grid-template-rows 0.3s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease',
                      opacity: isExpanded ? 1 : 0
                    }}
                  >
                    <div style={{ overflow: 'hidden' }}>
                      <div style={{ padding: '1.25rem', borderTop: '1px solid #e2e8f0', backgroundColor: '#f8fafc' }}>
                        <p style={{ fontSize: '0.86rem', color: '#475569', lineHeight: 1.55, marginBottom: '1rem' }}>
                          {layer.summary}
                        </p>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1rem' }}>
                          <div style={{ backgroundColor: '#ffffff', padding: '0.85rem 1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '0.68rem', fontWeight: 800, color: '#0284c7', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                              Architectural protocols
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                              {layer.protocols.map((p) => (
                                <div key={p} style={{ fontSize: '0.78rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                                  <Check size={12} style={{ color: layer.accent, flexShrink: 0 }} />
                                  <span>{p}</span>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div style={{ backgroundColor: '#ffffff', padding: '0.85rem 1rem', borderRadius: '10px', border: '1px solid #e2e8f0' }}>
                            <div style={{ fontSize: '0.68rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>
                              Verified deliverables
                            </div>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                              {layer.deliverables.map((d) => (
                                <div key={d} style={{ fontSize: '0.78rem', color: '#334155', display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                                  <span style={{ color: layer.accent, fontWeight: 800 }}>•</span>
                                  <span>{d}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.85rem', display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                          {layer.technologies.map((tech) => (
                            <span
                              key={tech}
                              style={{
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                color: '#0f172a',
                                backgroundColor: '#ffffff',
                                border: '1px solid #e2e8f0',
                                padding: '0.2rem 0.5rem',
                                borderRadius: '4px'
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* 5 Practical Technology Areas - Compact Premium Grid */}
          <div style={{ marginTop: '2.5rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.85rem',
                marginBottom: '1.25rem'
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#475569'
                }}
              >
                <Cpu size={14} style={{ color: 'var(--brand-primary, #3E8F2A)' }} />
                <span>Specialized Technology Disciplines</span>
              </div>
              <div style={{ flex: 1, height: '1px', backgroundColor: '#e2e8f0' }} />
            </div>

            <div className="tech-compact-grid">
              {[
                {
                  title: 'Application engineering',
                  icon: Code2,
                  accent: 'var(--brand-primary, #3E8F2A)',
                  bgLight: 'rgba(62, 143, 42, 0.08)',
                  scope: 'Custom web apps, responsive frontends, and resilient backends.',
                  techPill: 'Full-Stack',
                  route: '/services/software/web-applications'
                },
                {
                  title: 'System integration',
                  icon: Network,
                  accent: '#0284c7',
                  bgLight: 'rgba(2, 132, 199, 0.08)',
                  scope: 'Bidirectional APIs, HR systems, and enterprise SSO.',
                  techPill: 'Middleware',
                  route: '/services/software/apis'
                },
                {
                  title: 'Learning technology',
                  icon: GraduationCap,
                  accent: '#0d9488',
                  bgLight: 'rgba(13, 148, 136, 0.08)',
                  scope: 'SCORM, xAPI, cmi5, and LMS runtime telemetry.',
                  techPill: 'Standards',
                  route: '/services/software/learning-technology'
                },
                {
                  title: 'Digital platforms',
                  icon: Monitor,
                  accent: '#6366f1',
                  bgLight: 'rgba(99, 102, 241, 0.08)',
                  scope: 'Custom learner portals and cloud content platforms.',
                  techPill: 'Portals',
                  route: '/services/software/enterprise-applications'
                },
                {
                  title: 'Engineering support',
                  icon: Zap,
                  accent: '#d97706',
                  bgLight: 'rgba(217, 119, 6, 0.08)',
                  scope: 'CI/CD pipelines, DevOps, and legacy modernization.',
                  techPill: 'DevOps',
                  route: '/services/software/aws-cloud'
                }
              ].map((techArea) => {
                const IconComponent = techArea.icon;
                return (
                  <div
                    key={techArea.title}
                    onClick={() => {
                      if (onNavigate) {
                        onNavigate(techArea.route);
                      } else {
                        window.location.href = techArea.route;
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        if (onNavigate) {
                          onNavigate(techArea.route);
                        } else {
                          window.location.href = techArea.route;
                        }
                      }
                    }}
                    className="tech-compact-card"
                    style={{
                      ['--card-accent' as any]: techArea.accent,
                      backgroundColor: '#ffffff',
                      borderRadius: '12px',
                      border: '1.5px solid #e2e8f0',
                      padding: '1.1rem 1.15rem',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      boxShadow: '0 2px 8px rgba(0, 16, 43, 0.04)',
                      minHeight: '135px'
                    }}
                  >
                    <div>
                      {/* Top Row: Icon + Tech Tag + Arrow */}
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          marginBottom: '0.65rem'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <div
                            className="tech-compact-icon"
                            style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              backgroundColor: techArea.bgLight,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'transform 0.2s ease'
                            }}
                          >
                            <IconComponent size={16} style={{ color: techArea.accent }} />
                          </div>
                          <span
                            style={{
                              fontSize: '0.64rem',
                              fontWeight: 700,
                              letterSpacing: '0.04em',
                              textTransform: 'uppercase',
                              color: techArea.accent,
                              backgroundColor: techArea.bgLight,
                              padding: '0.15rem 0.45rem',
                              borderRadius: '4px'
                            }}
                          >
                            {techArea.techPill}
                          </span>
                        </div>

                        <ArrowRight
                          size={14}
                          className="tech-compact-arrow"
                          style={{
                            color: '#94a3b8',
                            transition: 'all 0.2s ease'
                          }}
                        />
                      </div>

                      {/* Title */}
                      <h4
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.94rem',
                          fontWeight: 800,
                          color: '#0f172a',
                          letterSpacing: '-0.015em',
                          lineHeight: 1.25,
                          margin: '0 0 0.35rem'
                        }}
                      >
                        {techArea.title}
                      </h4>

                      {/* Scope Description */}
                      <p
                        style={{
                          fontSize: '0.78rem',
                          lineHeight: 1.45,
                          color: '#64748b',
                          margin: 0
                        }}
                      >
                        {techArea.scope}
                      </p>
                    </div>

                    {/* Bottom Accent Bar */}
                    <div
                      className="tech-compact-bar"
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: '2.5px',
                        backgroundColor: techArea.accent,
                        opacity: 0.8,
                        transition: 'all 0.2s ease'
                      }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 4: QUALITY ENGINEERING & VERIFICATION BENCH                        */}
      {/* ========================================================================= */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#0a152d',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
        aria-label="Quality Engineering"
      >
        {/* Subtle Ambient Radial Lighting */}
        <div
          style={{
            position: 'absolute',
            top: '10%',
            left: '50%',
            transform: 'translateX(-50%)',
            width: '900px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(73, 164, 41, 0.12) 0%, rgba(10, 21, 45, 0) 70%)',
            pointerEvents: 'none'
          }}
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <div className="badge-pill dark" style={{ marginBottom: '0.85rem' }}>
              <ShieldCheck size={14} color="#67C84A" />
              <span>Quality engineering</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#ffffff',
                marginBottom: '1rem',
                letterSpacing: '-0.02em',
                textWrap: 'balance'
              }}
            >
              Quality engineered into the experience
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#cbd5e1'
              }}
            >
              Quality is not limited to a final inspection. HexaLearn applies structured validation across digital learning, websites, applications, integrations, and technology-enabled experiences.
            </p>
          </div>

          {/* Interactive Quality Verification Console & Gate Inspector */}
          <div
            style={{
              backgroundColor: '#000f26',
              borderRadius: '20px',
              padding: 'clamp(1.25rem, 3vw, 2.25rem)',
              border: '1px solid rgba(73, 164, 41, 0.35)',
              boxShadow: '0 20px 50px rgba(0, 8, 24, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              marginBottom: '3.5rem'
            }}
          >
            {/* Console Terminal Header Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
                paddingBottom: '1.25rem',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                marginBottom: '1.75rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(73, 164, 41, 0.18)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(73, 164, 41, 0.4)'
                  }}
                >
                  <ShieldCheck size={20} color="#67C84A" />
                </div>
                <div>
                  <div style={{ fontSize: '0.88rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                    Automated Quality Verification Engine
                  </div>
                  <div style={{ fontSize: '0.74rem', color: '#94a3b8' }}>
                    Multi-tier inspection pipeline & real-time criteria verification
                  </div>
                </div>
              </div>

              {/* Status Indicator Chip */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.4rem 0.85rem',
                  borderRadius: '999px',
                  backgroundColor: 'rgba(73, 164, 41, 0.15)',
                  border: '1px solid rgba(73, 164, 41, 0.4)'
                }}
              >
                <div
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: '#67C84A',
                    boxShadow: '0 0 10px #67C84A'
                  }}
                />
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#67C84A', letterSpacing: '0.04em' }}>
                  GATE {qualityInspectionGates[activeQualityGate].gate}/03 ACTIVE
                </span>
              </div>
            </div>

            {/* Step Selection Rail */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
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
                    style={{
                      backgroundColor: isSelected ? 'rgba(73, 164, 41, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                      border: isSelected ? `1.5px solid ${gate.accent}` : '1px solid rgba(255, 255, 255, 0.08)',
                      borderRadius: '12px',
                      padding: '1rem 1.1rem',
                      color: '#ffffff',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                      position: 'relative',
                      boxShadow: isSelected ? `0 0 20px ${gate.accent}25` : 'none'
                    }}
                    className="pipeline-step-btn"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                      <span
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          color: isSelected ? gate.accent : '#64748b',
                          letterSpacing: '0.04em'
                        }}
                      >
                        GATE {gate.gate}
                      </span>
                      <GateIcon size={16} color={isSelected ? gate.accent : '#64748b'} />
                    </div>
                    <div style={{ fontSize: '0.95rem', fontWeight: 800, color: isSelected ? '#ffffff' : '#cbd5e1', marginBottom: '0.2rem' }}>
                      {gate.shortTitle}
                    </div>
                    <div style={{ fontSize: '0.74rem', color: isSelected ? '#94a3b8' : '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {gate.subtitle}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Gate Command Inspection Panel */}
            <div
              style={{
                backgroundColor: 'rgba(5, 17, 39, 0.95)',
                borderRadius: '14px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: 'clamp(1.25rem, 2.5vw, 1.75rem)',
                position: 'relative'
              }}
            >
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(280px, 1.4fr) minmax(240px, 1fr)',
                  gap: '1.5rem',
                  alignItems: 'center'
                }}
                className="quality-gate-inspector-grid"
              >
                {/* Left: Scope and Narrative */}
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.6rem' }}>
                    <div
                      style={{
                        padding: '0.2rem 0.6rem',
                        borderRadius: '6px',
                        backgroundColor: `${qualityInspectionGates[activeQualityGate].accent}20`,
                        border: `1px solid ${qualityInspectionGates[activeQualityGate].accent}40`,
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: qualityInspectionGates[activeQualityGate].accent,
                        letterSpacing: '0.04em'
                      }}
                    >
                      GATE {qualityInspectionGates[activeQualityGate].gate}
                    </div>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', margin: 0 }}>
                      {qualityInspectionGates[activeQualityGate].title}
                    </h3>
                  </div>

                  <p style={{ fontSize: '0.92rem', lineHeight: 1.6, color: '#cbd5e1', marginBottom: '1.1rem' }}>
                    {qualityInspectionGates[activeQualityGate].focus}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <Activity size={15} color={qualityInspectionGates[activeQualityGate].accent} />
                    <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#e2e8f0' }}>
                      Operational Benchmark: {qualityInspectionGates[activeQualityGate].stats}
                    </span>
                  </div>
                </div>

                {/* Right: Validation Checklist Badges */}
                <div
                  style={{
                    backgroundColor: 'rgba(0, 0, 0, 0.3)',
                    borderRadius: '10px',
                    padding: '1.1rem',
                    border: '1px solid rgba(255, 255, 255, 0.06)'
                  }}
                >
                  <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94a3b8', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                    Mandatory Exit Criteria
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55rem' }}>
                    {qualityInspectionGates[activeQualityGate].criteria.map((cr) => (
                      <div
                        key={cr}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.65rem',
                          backgroundColor: 'rgba(255, 255, 255, 0.04)',
                          padding: '0.45rem 0.75rem',
                          borderRadius: '6px',
                          border: '1px solid rgba(255, 255, 255, 0.08)'
                        }}
                      >
                        <CheckCircle2 size={15} color="#67C84A" style={{ flexShrink: 0 }} />
                        <span style={{ fontSize: '0.82rem', color: '#f1f5f9', lineHeight: 1.4 }}>
                          {cr}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 6 Core Dimensions of Quality Engineering Matrix */}
          <div style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
              Core disciplines of quality engineering
            </h3>
            <p style={{ fontSize: '0.9rem', color: '#94a3b8', maxWidth: '640px', margin: '0 auto' }}>
              Comprehensive testing coverage engineered across every digital initiative to eliminate defects before production release.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {[
              {
                title: 'Functional testing',
                badge: 'Workflow integrity',
                icon: CheckCircle2,
                color: '#49A429',
                desc: 'Requirements validation, multi-user role workflows, transactional state integrity, and regression suites.'
              },
              {
                title: 'Test automation & CI/CD',
                badge: 'Playwright and GitHub Actions',
                icon: Terminal,
                color: '#0284c7',
                desc: 'Automated regression test suites, continuous integration triggers, unit test runs, and headless validation.'
              },
              {
                title: 'Device & cross-browser compatibility',
                badge: 'Responsive matrix',
                icon: Monitor,
                color: '#0d9488',
                desc: 'Pixel-perfect rendering on Chrome, Safari, Firefox, Edge, and dynamic viewport scaling from 360px mobile to 4K desktop.'
              },
              {
                title: 'Accessibility compliance',
                badge: 'Universal access',
                icon: ShieldCheck,
                color: '#f59e0b',
                desc: 'WCAG, ADA, and 508 compliance validation, NVDA/JAWS screen-reader testing, full keyboard traps, and color contrast.'
              },
              {
                title: 'Technical & API validation',
                badge: 'Data integrity',
                icon: Network,
                color: '#8b5cf6',
                desc: 'API payload schema validation, database concurrency transactions, OAuth/SAML token lifecycles, and performance profiling.'
              },
              {
                title: 'Learning & SCORM telemetry validation',
                badge: 'LMS conformance',
                icon: GraduationCap,
                color: '#ec4899',
                desc: 'SCORM 1.2/2004 runtime validation, xAPI Learning Record Store statement checks, cmi5 packaging, and courseware completion audits.'
              }
            ].map((dim) => {
              const DimIcon = dim.icon;
              return (
                <div
                  key={dim.title}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.03)',
                    borderRadius: '14px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    padding: '1.6rem',
                    transition: 'transform 0.2s ease, border-color 0.2s ease',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  className="quality-dimension-card"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        backgroundColor: `${dim.color}15`,
                        border: `1px solid ${dim.color}35`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                      }}
                    >
                      <DimIcon size={20} color={dim.color} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        color: dim.color,
                        backgroundColor: `${dim.color}12`,
                        border: `1px solid ${dim.color}30`,
                        padding: '0.2rem 0.55rem',
                        borderRadius: '6px',
                        letterSpacing: '0.04em'
                      }}
                    >
                      {dim.badge}
                    </span>
                  </div>

                  <h4
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.1rem',
                      fontWeight: 800,
                      color: '#ffffff',
                      marginBottom: '0.5rem'
                    }}
                  >
                    {dim.title}
                  </h4>
                  <p style={{ fontSize: '0.86rem', lineHeight: 1.6, color: '#cbd5e1', margin: 0 }}>
                    {dim.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 5: DIGITAL GROWTH & EXPERIENCE                                    */}
      {/* ========================================================================= */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#f8fafc',
          borderBottom: '1px solid #e2e8f0'
        }}
        aria-label="Digital Growth and Experience"
      >
        <div className="container-wide">
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
              <TrendingUp size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>Digital</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#0f172a',
                marginBottom: '1rem',
                letterSpacing: '-0.02em',
                textWrap: 'balance'
              }}
            >
              Making digital experiences easier to discover, use, & optimize
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#475569'
              }}
            >
              Our digital expertise extends beyond publishing content. We work across search visibility, content structure, website experience, and digital performance to help organizations improve how audiences discover and interact with their digital presence.
            </p>
          </div>

          {/* Continuous Digital Growth Cycle Stepper (Automated & Clean Light Theme) */}
          {/* <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '16px',
              padding: '1.75rem clamp(1rem, 3vw, 2rem)',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 10px 30px -5px rgba(0, 16, 43, 0.05)',
              marginBottom: '2.5rem'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.25rem',
                borderBottom: '1px solid #f1f5f9',
                paddingBottom: '0.75rem',
                flexWrap: 'wrap',
                gap: '0.5rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <TrendingUp size={16} style={{ color: 'var(--brand-primary, #3E8F2A)' }} />
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#0f172a', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Continuous digital growth cycle
                </span>
              </div>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
                Auto-advancing continuous feedback loop
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '0.65rem'
              }}
            >
              {growthLoopStages.map((stg, idx) => {
                const isActive = activeGrowthLoop === idx;
                return (
                  <button
                    key={stg.step}
                    onClick={() => setActiveGrowthLoop(idx)}
                    style={{
                      backgroundColor: isActive ? 'rgba(62, 143, 42, 0.08)' : '#f8fafc',
                      border: isActive ? '1.5px solid var(--brand-primary, #3E8F2A)' : '1px solid #e2e8f0',
                      borderRadius: '10px',
                      padding: '0.85rem 1rem',
                      textAlign: 'left',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: isActive ? '0 2px 8px rgba(62, 143, 42, 0.12)' : 'none'
                    }}
                    className="pipeline-step-btn"
                  >
                    <div style={{ fontSize: '0.68rem', fontWeight: 700, color: isActive ? 'var(--brand-primary, #3E8F2A)' : '#64748b', letterSpacing: '0.04em' }}>
                      STEP 0{idx + 1}
                    </div>
                    <div style={{ fontSize: '1rem', fontWeight: 800, color: isActive ? '#0f172a' : '#334155', marginTop: '0.2rem' }}>
                      {stg.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              style={{
                marginTop: '1.25rem',
                padding: '0.85rem 1.15rem',
                backgroundColor: '#f8fafc',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                fontSize: '0.88rem',
                color: '#334155'
              }}
            >
              <strong style={{ color: 'var(--brand-primary, #3E8F2A)' }}>{growthLoopStages[activeGrowthLoop].title} focus: </strong>
              {growthLoopStages[activeGrowthLoop].focus}
            </div>
          </div> */}

          {/* Redesigned Established vs Emerging Methods (Refined Micro-Dot Texture & Accents) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {/* Card 1: Core Digital Growth Foundations (Established Capabilities) */}
            <div
              style={{
                backgroundColor: '#ffffff',
                backgroundImage:
                  'radial-gradient(circle at 100% 0%, rgba(62, 143, 42, 0.12) 0%, rgba(103, 200, 74, 0.03) 45%, transparent 70%), linear-gradient(135deg, rgba(248, 250, 252, 0.9) 0%, #ffffff 100%), linear-gradient(to right, rgba(62, 143, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(62, 143, 42, 0.04) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 100% 100%, 24px 24px, 24px 24px',
                borderRadius: '16px',
                border: '1.5px solid #cbd5e1',
                borderTop: '4px solid var(--brand-primary, #3E8F2A)',
                padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                boxShadow: '0 16px 36px -12px rgba(62, 143, 42, 0.12), 0 4px 12px rgba(0, 0, 0, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#2d6a1e',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase'
                    }}
                  >
                    ESTABLISHED CAPABILITIES
                  </span>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: '#1e4b14',
                      backgroundColor: 'rgba(62, 143, 42, 0.12)',
                      border: '1px solid rgba(62, 143, 42, 0.28)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px'
                    }}
                  >
                    Core practice
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    marginBottom: '0.5rem'
                  }}
                >
                  Core digital growth foundations
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                  Proven search architecture, technical optimization, and content governance that drive sustained organic growth.
                </p>

                {/* 4 Structured Capability Blocks */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  {[
                    { title: 'Technical SEO & crawlability', desc: 'Site architecture, Core Web Vitals, indexation pipelines, and canonical structure.' },
                    { title: 'Content strategy & taxonomy', desc: 'Search-intent mapping, editorial governance, and high-value topic hubs.' },
                    { title: 'Conversion & user pathways', desc: 'User journey mapping, interactive micro-flows, and engagement rate optimization.' },
                    { title: 'Performance & analytics', desc: 'Telemetry dashboarding, multi-touch attribution, and page performance profiling.' }
                  ].map((item) => (
                    <div
                      key={item.title}
                      style={{
                        padding: '0.9rem 1rem',
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderLeft: '4px solid #3E8F2A',
                        borderRadius: '10px',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
                      }}
                    >
                      <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.25rem' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: 1.45 }}>
                        {item.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tag Strip */}
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.9rem', display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {['Core Web Vitals', 'Information architecture', 'Schema markup', 'Content governance', 'Attribution tracking'].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: '#2d6a1e',
                      backgroundColor: 'rgba(62, 143, 42, 0.08)',
                      border: '1px solid rgba(62, 143, 42, 0.22)',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '6px'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 2: Forward-Looking Search & Intelligence (Emerging Methods) */}
            <div
              style={{
                backgroundColor: '#ffffff',
                backgroundImage:
                  'radial-gradient(circle at 100% 0%, rgba(2, 132, 199, 0.14) 0%, rgba(56, 189, 248, 0.04) 45%, transparent 70%), linear-gradient(135deg, rgba(248, 250, 252, 0.9) 0%, #ffffff 100%), linear-gradient(to right, rgba(2, 132, 199, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(2, 132, 199, 0.05) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 100% 100%, 24px 24px, 24px 24px',
                borderRadius: '16px',
                border: '1.5px solid #cbd5e1',
                borderTop: '4px solid #0284c7',
                padding: 'clamp(1.5rem, 2.5vw, 2rem)',
                boxShadow: '0 16px 36px -12px rgba(2, 132, 199, 0.12), 0 4px 12px rgba(0, 0, 0, 0.03)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.65rem' }}>
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#0284c7',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase'
                    }}
                  >
                    FUTURE POSSIBILITIES
                  </span>
                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: '#0369a1',
                      backgroundColor: 'rgba(56, 189, 248, 0.14)',
                      border: '1px solid rgba(56, 189, 248, 0.32)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '999px'
                    }}
                  >
                    AI & modern search
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.35rem',
                    fontWeight: 800,
                    color: '#0f172a',
                    marginBottom: '0.5rem'
                  }}
                >
                  Emerging search & content intelligence
                </h3>
                <p style={{ fontSize: '0.88rem', color: '#475569', lineHeight: 1.55, marginBottom: '1.25rem' }}>
                  Next-generation techniques preparing enterprise web content for generative answer engines and LLMs.
                </p>

                {/* 4 Structured Method Blocks */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem', marginBottom: '1.25rem' }}>
                  {[
                    { title: 'Generative Engine Optimization (GEO)', desc: 'Entity graph structuring and authoritative citation modeling for LLMs.' },
                    { title: 'Answer-engine schema & hooks', desc: 'JSON-LD semantic models, structured fact extraction, and conversational intent.' },
                    { title: 'AI-assisted content workflows', desc: 'Human-in-the-loop acceleration, semantic categorization, and quality checks.' },
                    { title: 'Content intelligence auditing', desc: 'Real-time content freshness tracking, topic coverage gap discovery, and decay analysis.' }
                  ].map((item) => (
                    <div
                      key={item.title}
                      style={{
                        padding: '0.9rem 1rem',
                        backgroundColor: '#ffffff',
                        border: '1px solid #e2e8f0',
                        borderLeft: '4px solid #0284c7',
                        borderRadius: '10px',
                        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
                      }}
                    >
                      <div style={{ fontSize: '0.86rem', fontWeight: 800, color: '#0f172a', marginBottom: '0.25rem' }}>
                        {item.title}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', lineHeight: 1.45 }}>
                        {item.desc}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Tag Strip */}
              <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '0.9rem', display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                {['LLM answer optimization', 'Entity graph modeling', 'Semantic classification', 'Citation hooks', 'Topic gap audits'].map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      color: '#0284c7',
                      backgroundColor: 'rgba(56, 189, 248, 0.08)',
                      border: '1px solid rgba(56, 189, 248, 0.22)',
                      padding: '0.25rem 0.6rem',
                      borderRadius: '6px'
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 6: PROJECT & DELIVERY EXPERTISE                                   */}
      {/* ========================================================================= */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#ffffff',
          borderBottom: '1px solid #e2e8f0'
        }}
        aria-label="Project and Delivery Practice"
      >
        <div className="container-wide">
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
              <Workflow size={14} color="#67C84A" />
              <span>DELIVERY PRACTICE</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#0f172a',
                marginBottom: '1rem',
                letterSpacing: '-0.02em',
                textWrap: 'balance'
              }}
            >
              Managing what happens behind the scenes
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#475569'
              }}
            >
              Complex initiatives require more than specialist skills. They require structured planning, communication, coordination, decision-making, and control throughout the project lifecycle.
            </p>
          </div>

          {/* 6 Delivery Disciplines Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '1.25rem'
            }}
          >
            {deliveryLifecycleStages.map((ds) => {
              return (
                <div
                  key={ds.stage}
                  style={{
                    backgroundColor: '#ffffff',
                    backgroundImage:
                      'radial-gradient(circle at 95% 10%, rgba(0, 210, 212, 0.16) 0%, rgba(56, 189, 248, 0.08) 35%, transparent 65%), linear-gradient(to right, rgba(0, 69, 147, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 69, 147, 0.05) 1px, transparent 1px)',
                    backgroundSize: '100% 100%, 20px 20px, 20px 20px',
                    borderRadius: '16px',
                    border: '1.5px solid #cbd5e1',
                    padding: '1.65rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 10px 30px -10px rgba(0, 69, 147, 0.08)',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'border-color 0.4s ease, box-shadow 0.4s ease',
                    cursor: 'default'
                  }}
                  className="delivery-discipline-card"
                >
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        minHeight: '26px',
                        marginBottom: '0.45rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          color: '#0284c7',
                          letterSpacing: '0.06em'
                        }}
                      >
                        DISCIPLINE {ds.stage}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.25rem',
                        fontWeight: 800,
                        color: '#0f172a',
                        marginBottom: '0.5rem'
                      }}
                    >
                      {ds.title}
                    </h3>
                    <p style={{ fontSize: '0.86rem', lineHeight: 1.55, color: '#475569', marginBottom: '0.85rem' }}>
                      {ds.desc}
                    </p>
                  </div>
                  <div
                    style={{
                      fontSize: '0.8rem',
                      color: '#64748b',
                      borderTop: '1px solid #e2e8f0',
                      paddingTop: '0.85rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem'
                    }}
                  >
                    <span>{ds.details}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 7: INDUSTRY & DOMAIN CONTEXT                                      */}
      {/* ========================================================================= */}
      <section
        aria-label="Industry Domain Experience"
        style={{
          position: 'relative',
          overflow: 'hidden',
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          background: '#ffffff',
          borderBottom: '1px solid #e5e7eb',
        }}
      >
        {/* =========================================================
      SUBTLE BACKGROUND DETAIL
  ========================================================== */}

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            right: '-280px',
            top: '-220px',
            background:
              'radial-gradient(circle, rgba(103,200,74,0.07), transparent 68%)',
            pointerEvents: 'none',
          }}
        />

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            borderRadius: '50%',
            left: '-260px',
            bottom: '-240px',
            background:
              'radial-gradient(circle, rgba(0,20,42,0.035), transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        <div
          className="container-wide"
          style={{
            position: 'relative',
            zIndex: 2,
          }}
        >

          {/* =========================================================
        HEADER
    ========================================================== */}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) 220px',
              gap: '4rem',
              alignItems: 'end',
              marginBottom: '3.75rem',
            }}
            className="industry-header-grid"
          >

            {/* LEFT CONTENT */}

            <div>

              {/* DOMAIN EXPERIENCE */}

              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  marginBottom: '1.2rem',
                  padding: '0.42rem 0.75rem',
                  borderRadius: '999px',
                  background: '#f4f8f2',
                  border: '1px solid #dcebd7',
                  color: '#3E8F2A',
                  fontSize: '0.68rem',
                  fontWeight: 800,
                  letterSpacing: '0.09em',
                  textTransform: 'uppercase',
                }}
              >
                <Compass
                  size={14}
                  color="#3E8F2A"
                  strokeWidth={2.2}
                />

                <span>Domain experience</span>
              </div>


              {/* HEADING */}

              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2rem, 4vw, 2.75rem)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: '-0.035em',
                  color: '#00142A',
                  maxWidth: '760px',
                  margin: 0,
                }}
              >
                Expertise that adapts to the{' '}

                business context

              </h2>


              {/* DESCRIPTION */}

              <p
                className="section-description"
                style={{
                  maxWidth: '760px',
                  margin: '1.3rem 0 0',
                  fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                  lineHeight: 1.65,
                  color: '#526174',
                }}
              >
                The same learning or digital solution can require very different
                treatment depending on the industry, audience, subject matter,
                and operating environment. HexaLearn teams adapt content, design,
                technology, multimedia, and quality practices to the context of
                each initiative.
              </p>

            </div>


            {/* =======================================================
          56+ STAT
      ======================================================== */}

            <div
              style={{
                position: 'relative',
                paddingLeft: '1.75rem',
                paddingBottom: '0.15rem',
                borderLeft: '3px solid #4DA82D',
              }}
              className="industry-stat"
            >

              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(3rem, 5vw, 4.5rem)',
                  fontWeight: 800,
                  lineHeight: 0.9,
                  letterSpacing: '-0.06em',
                  color: '#00142A',
                }}
              >
                {sectorsHasPlus ? (
                  <>
                    {sectorsDisplay.slice(0, -1)}
                    <span style={{ color: '#67C84A' }}>+</span>
                  </>
                ) : (
                  sectorsDisplay
                )}
              </div>

              <div
                style={{
                  marginTop: '0.75rem',
                  fontSize: '0.7rem',
                  lineHeight: 1.5,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: '#64748B',
                  maxWidth: '170px',
                }}
              >
                Specialized industry sectors worldwide
              </div>

            </div>

          </div>


          {/* =========================================================
        INDUSTRY CARDS
    ========================================================== */}

          {/* =========================================================
        INDUSTRY MATRIX
    ========================================================== */}

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
              gap: '1rem',
            }}
            className="industry-matrix"
          >

            {industryDomainContexts.map((ind, index) => {

              /*
                4 cards receive the special gradient (Cards 1, 3, 6, and 8):
                - Card 1: Banking & Financial Services (BFSI)
                - Card 3: Technology & SaaS
                - Card 6: Energy & Utilities
                - Card 8: Professional Services
              */
              const isFeatured =
                index === 0 ||
                index === 2 ||
                index === 5 ||
                index === 7;

              return (
                <div
                  key={ind.name}
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate(ind.route);
                    } else {
                      window.location.href = ind.route;
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      if (onNavigate) {
                        onNavigate(ind.route);
                      } else {
                        window.location.href = ind.route;
                      }
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className={`industry-domain-card ${isFeatured ? 'industry-domain-card-featured' : ''
                    }`}
                  style={{
                    position: 'relative',
                    minHeight: '275px',
                    padding: '1.45rem',
                    borderRadius: '18px',
                    cursor: 'pointer',
                    overflow: 'hidden',

                    background: isFeatured
                      ? `
                  radial-gradient(
                    circle at 85% 85%,
                    rgba(34,197,94,0.22),
                    transparent 65%
                  ),
                  linear-gradient(
                    145deg,
                    #003c45 0%,
                    #002b38 48%,
                    #00142a 100%
                  )
                `
                      : '#ffffff',

                    border: isFeatured
                      ? '1px solid rgba(103,200,74,0.38)'
                      : '1px solid rgba(255,255,255,0.12)',

                    boxShadow: isFeatured
                      ? '0 18px 50px rgba(0,0,0,0.18)'
                      : '0 10px 35px rgba(0,0,0,0.12)',

                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',

                    transition:
                      'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
                  }}
                >

                  {/* =================================================
                CARD TOP
            ================================================== */}

                  <div>

                    {/* Number + Domain Context */}

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '1.6rem',
                      }}
                    >

                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.65rem',
                        }}
                      >

                        <span
                          style={{
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            color: isFeatured
                              ? 'rgba(103,200,74,0.8)'
                              : '#94a3b8',
                            letterSpacing: '0.04em'
                          }}
                        >
                          0{index + 1}
                        </span>

                        <span
                          style={{
                            width: '28px',
                            height: '1px',
                            background: isFeatured
                              ? 'rgba(103,200,74,0.45)'
                              : '#e2e8f0',
                          }}
                        />

                        <span
                          style={{
                            fontSize: '0.62rem',
                            fontWeight: 800,
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: isFeatured
                              ? 'rgba(255,255,255,0.55)'
                              : '#64748b',
                          }}
                        >
                          Domain Context
                        </span>

                      </div>

                      {/* Arrow */}

                      <div
                        className="industry-arrow"
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',

                          background: isFeatured
                            ? 'rgba(103,200,74,0.12)'
                            : '#f8fafc',

                          border: isFeatured
                            ? '1px solid rgba(103,200,74,0.25)'
                            : '1px solid #e2e8f0',
                        }}
                      >
                        <ArrowRight
                          size={15}
                          style={{
                            color: isFeatured
                              ? '#67C84A'
                              : '#64748b',
                            display: 'block'
                          }}
                        />
                      </div>

                    </div>


                    {/* =================================================
                  TITLE
              ================================================== */}

                    <h3
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.2rem',
                        fontWeight: 800,
                        lineHeight: 1.2,
                        letterSpacing: '-0.015em',
                        color: isFeatured
                          ? '#ffffff'
                          : '#0f172a',
                        margin: '0 0 0.7rem',
                      }}
                    >
                      {ind.name}
                    </h3>


                    {/* =================================================
                  CONTEXT
              ================================================== */}

                    <p
                      style={{
                        fontSize: '0.84rem',
                        lineHeight: 1.6,
                        color: isFeatured
                          ? 'rgba(255,255,255,0.68)'
                          : '#475569',
                        margin: 0,
                      }}
                    >
                      {ind.context}
                    </p>

                  </div>


                  {/* =================================================
                KEY FOCUS
            ================================================== */}

                  <div
                    style={{
                      marginTop: '1.5rem',
                      paddingTop: '0.9rem',
                      borderTop: isFeatured
                        ? '1px solid rgba(255,255,255,0.13)'
                        : '1px solid #e2e8f0',
                    }}
                  >

                    <div
                      style={{
                        fontSize: '0.7rem',
                        lineHeight: 1.5,
                        color: isFeatured
                          ? 'rgba(255,255,255,0.5)'
                          : '#64748b',
                      }}
                    >

                      <strong
                        style={{
                          color: isFeatured
                            ? '#67C84A'
                            : '#0f172a',
                          fontWeight: 800,
                        }}
                      >
                        Key focus
                      </strong>

                      <span
                        style={{
                          marginLeft: '0.35rem',
                        }}
                      >
                        {ind.keyRequirement}
                      </span>

                    </div>

                  </div>


                  {/* =================================================
                FEATURED CARD GLOW
            ================================================== */}

                  {isFeatured && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        width: '130px',
                        height: '130px',
                        right: '-60px',
                        bottom: '-60px',
                        borderRadius: '50%',
                        background:
                          'radial-gradient(circle, rgba(103,200,74,0.18), transparent 70%)',
                        pointerEvents: 'none',
                      }}
                    />
                  )}

                </div>
              );
            })}

          </div>

          {/* Explore More Sectors CTA -> /industries */}
          <div
            className="industry-more-sectors-row"
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              marginTop: '1.75rem'
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/industries');
                } else {
                  window.location.href = '/industries';
                }
              }}
              className="btn btn-primary"
              style={{
                padding: '0.85rem 1.75rem',
                fontSize: '15.2px',
                fontWeight: 700,
                borderRadius: '9999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.55rem',
                cursor: 'pointer'
              }}
            >
              <span>Explore more sectors</span>
              <ArrowRight size={16} />
            </button>
          </div>

        </div>


        {/* ===========================================================
      RESPONSIVE + HOVER
  ============================================================ */}

        <style>{`

    .industry-domain-card:hover {
      transform: translateY(-5px);
      border-color: rgba(62,143,42,0.42) !important;
      box-shadow:
        0 18px 45px rgba(0,20,42,0.09);
    }

    .industry-domain-card:hover .industry-arrow {
      background: #00142A !important;
      border-color: #00142A !important;
      transform: none !important;
    }

    .industry-domain-card:hover .industry-arrow svg,
    .industry-domain-card:hover svg {
      color: #67C84A !important;
      transform: none !important;
    }

    .industry-domain-card:hover .industry-card-line {
      transform: scaleX(1) !important;
    }

    @media (max-width: 1100px) {
      .industry-matrix {
        grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
      }
    }

    @media (max-width: 760px) {

      .industry-header-grid {
        grid-template-columns: 1fr !important;
        gap: 2rem !important;
      }

      .industry-stat {
        border-left: 0 !important;
        border-top: 2px solid #67C84A;
        padding-left: 0 !important;
        padding-top: 1.25rem;
      }

      .industry-matrix {
        grid-template-columns: 1fr !important;
      }

    }

    @media (prefers-reduced-motion: reduce) {
      .industry-domain-card,
      .industry-arrow,
      .industry-card-line {
        transition: none !important;
      }

      .industry-domain-card:hover {
        transform: none !important;
      }
    }

  `}</style>

      </section>

      {/* ========================================================================= */}
      {/* SECTION 8: EMERGING EXPERTISE                                             */}
      {/* ========================================================================= */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          background: 'linear-gradient(135deg, #00102b 0%, #00183d 100%)',
          color: '#ffffff',
          position: 'relative'
        }}
        aria-label="Emerging Expertise and AI Applications"
      >
        <div className="container-wide">
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3.5rem' }}>
            <div className="badge-pill dark" style={{ marginBottom: '0.85rem' }}>
              <BrainCircuitIcon size={14} color="#67C84A" />
              <span>EVOLVING EXPERTISE</span>
            </div>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#ffffff',
                marginBottom: '1rem',
                letterSpacing: '-0.02em',
                textWrap: 'balance'
              }}
            >
              Exploring what comes next in digital learning
            </h2>
            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#cbd5e1'
              }}
            >
              Learning technology continues to evolve. HexaLearn is exploring practical applications of AI and emerging digital methods that can make learning more adaptive, interactive, conversational, and useful.
            </p>
          </div>

          {/* Interactive Adaptive Learning Simulator Flow Animation */}
          {/* <div
            style={{
              backgroundColor: 'rgba(0, 18, 48, 0.75)',
              borderRadius: '16px',
              padding: '1.75rem clamp(1rem, 3vw, 2.5rem)',
              border: '1px solid rgba(0, 210, 212, 0.3)',
              marginBottom: '3rem',
              backdropFilter: 'blur(12px)'
            }}
          >
            <div
              style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: '#38bdf8',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                marginBottom: '1.25rem',
                textAlign: 'center'
              }}
            >
              Adaptive Conversation & Learning Interaction Flow
            </div>

           
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
                gap: '0.75rem',
                marginBottom: '1.5rem'
              }}
            >
              {[
                { step: '01', title: 'Learner prompt', desc: 'Input or verbal response' },
                { step: '02', title: 'Context analysis', desc: 'Persona and objective check' },
                { step: '03', title: 'Intelligent response', desc: 'Context-aware avatar dialogue' },
                { step: '04', title: 'Adaptive branching', desc: 'Dynamic scenario routing' },
                { step: '05', title: 'Retention check', desc: 'Telemetry scoring' }
              ].map((flow) => (
                <div
                  key={flow.step}
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '10px',
                    padding: '0.85rem',
                    border: '1px solid rgba(255, 255, 255, 0.1)'
                  }}
                >
                  <div style={{ fontSize: '0.68rem', color: '#00d2d4', fontWeight: 700, letterSpacing: '0.04em' }}>
                    PHASE {flow.step}
                  </div>
                  <div style={{ fontSize: '0.9rem', fontWeight: 800, color: '#ffffff', marginTop: '0.2rem' }}>
                    {flow.title}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                    {flow.desc}
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                fontSize: '0.8rem',
                color: '#94a3b8',
                textAlign: 'center',
                fontStyle: 'italic'
              }}
            >
              Note: Exploratory and experimental capabilities are clearly segregated from standard commercial delivery pipelines.
            </div>
          </div> */}


          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
              gap: '1.5rem'
            }}
          >
            {emergingAreas.map((area) => (
              <div
                key={area.title}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.04)',
                  borderRadius: '14px',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'inline-block',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      color: '#00d2d4',
                      backgroundColor: 'rgba(0, 210, 212, 0.12)',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '4px',
                      marginBottom: '0.75rem'
                    }}
                  >
                    {area.tag}
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.2rem',
                      fontWeight: 800,
                      color: '#ffffff',
                      marginBottom: '0.65rem'
                    }}
                  >
                    {area.title}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.86rem',
                      lineHeight: 1.55,
                      color: '#cbd5e1',
                      marginBottom: '1.25rem'
                    }}
                  >
                    {area.desc}
                  </p>
                </div>

                <div
                  style={{
                    backgroundColor: 'rgba(0, 10, 28, 0.5)',
                    borderRadius: '8px',
                    padding: '0.85rem',
                    border: '1px solid rgba(255, 255, 255, 0.06)'
                  }}
                >
                  <div
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: '#94a3b8',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                      marginBottom: '0.4rem'
                    }}
                  >
                    Practical Applications Under Study
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                    {area.applications.map((app) => (
                      <div
                        key={app}
                        style={{
                          fontSize: '0.78rem',
                          color: '#e2e8f0',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.45rem'
                        }}
                      >
                        <span style={{ color: '#00d2d4' }}>•</span>
                        <span>{app}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* FINAL CTA SECTION                                                         */}
      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* FINAL CTA SECTION (LIGHT THEME)                                           */}
      {/* ========================================================================= */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#f8fafc',
          borderTop: '1px solid #e2e8f0',
          color: '#0f172a',
          position: 'relative',
          overflow: 'hidden'
        }}
        aria-label="Explore Expertise Final Action"
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `
              radial-gradient(circle at 80% 20%, rgba(62, 143, 42, 0.08) 0%, transparent 50%),
              radial-gradient(circle at 20% 80%, rgba(2, 132, 199, 0.06) 0%, transparent 50%)
            `,
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide">
          <div
            style={{
              maxWidth: '860px',
              margin: '0 auto',
              textAlign: 'center',
              position: 'relative',
              zIndex: 2
            }}
          >
            <div className="badge-pill" style={{ marginBottom: '1rem' }}>
              <Zap size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>Explore the depth</span>
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.85rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                lineHeight: 1.2,
                color: '#0f172a',
                marginBottom: '1.25rem',
                letterSpacing: '-0.02em',
                textWrap: 'balance'
              }}
            >
              Find the expertise to drive your next initiative
            </h2>

            <p
              className="section-description"
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: '#475569',
                marginBottom: '2.5rem',
                maxWidth: '680px',
                margin: '0 auto 2.5rem'
              }}
            >
              Whether you are creating new learning, modernizing existing content, building a digital application, producing complex multimedia, improving quality, or exploring emerging learning technology, explore the expertise relevant to your requirement.
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '1rem'
              }}
            >
              <button
                onClick={() => onNavigate('/services/elearning')}
                style={{
                  backgroundColor: 'var(--brand-primary, #3E8F2A)',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: 'var(--radius-full, 9999px)',
                  padding: '0.85rem 1.85rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.55rem',
                  boxShadow: '0 10px 25px rgba(62, 143, 42, 0.25)',
                  transition: 'all 0.25s ease'
                }}
                className="hover-lift-btn"
              >
                <span>Explore our services</span>
                <ArrowRight size={18} />
              </button>

              <button
                onClick={() => onOpenConsultation('Our Expertise Leadership Consultation')}
                style={{
                  backgroundColor: '#ffffff',
                  color: '#0f172a',
                  border: '1.5px solid #cbd5e1',
                  borderRadius: 'var(--radius-full, 9999px)',
                  padding: '0.85rem 1.65rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  boxShadow: '0 2px 8px rgba(0, 16, 43, 0.04)',
                  transition: 'all 0.2s ease'
                }}
                className="hover-light-btn"
              >
                <span>Connect with our Experts</span>

              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Component CSS Styles */}
      <style>{`
        .expertise-page-root,
        .expertise-page-root button,
        .expertise-page-root input,
        .expertise-page-root select,
        .expertise-page-root textarea,
        .expertise-page-root p,
        .expertise-page-root span,
        .expertise-page-root a,
        .expertise-page-root li,
        .expertise-page-root div,
        .expertise-page-root label,
        .expertise-page-root strong,
        .expertise-page-root em {
          font-family: var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif);
        }
        .expertise-page-root h1,
        .expertise-page-root h2,
        .expertise-page-root h3,
        .expertise-page-root h4,
        .expertise-page-root h5,
        .expertise-page-root h6 {
          font-family: var(--font-heading, 'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif);
        }
        .expertise-page-root .section-description {
          font-size: clamp(1rem, 1.2vw, 1.125rem) !important;
          line-height: 1.65 !important;
        }
        .hover-lift-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.1);
        }
        .hover-light-btn:hover {
          background-color: #f1f5f9 !important;
          border-color: #94a3b8 !important;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 16, 43, 0.08) !important;
        }
        .hover-glass-btn:hover {
          background-color: rgba(255, 255, 255, 0.16) !important;
          border-color: rgba(255, 255, 255, 0.4) !important;
        }
        .taxonomy-pill {
          font-size: 0.8rem;
          font-weight: 600;
          color: #1e293b;
          background-color: #f1f5f9;
          border: 1px solid #e2e8f0;
          padding: 0.35rem 0.65rem;
          border-radius: 6px;
          transition: all 0.2s ease;
        }
        .taxonomy-pill:hover {
          background-color: #e2e8f0;
          color: #0f172a;
        }
        .premium-taxonomy-card:hover {
          transform: translateY(-3px);
          border-color: #cbd5e1;
          box-shadow: 0 16px 35px -8px rgba(0, 0, 0, 0.08);
        }
        .creative-discipline-card:hover {
          transform: translateY(-3px);
          border-color: rgba(0, 210, 212, 0.4) !important;
          box-shadow: 0 12px 30px -8px rgba(0, 0, 0, 0.4);
        }
        .stack-tier-btn:hover {
          background-color: rgba(0, 210, 212, 0.1) !important;
        }
        .industry-domain-card:hover {
          transform: translateY(-3px);
          border-color: var(--brand-primary, #3E8F2A);
          box-shadow: 0 12px 25px -8px rgba(62, 143, 42, 0.15);
        }
        .industry-domain-card:hover svg {
          color: var(--brand-primary, #3E8F2A) !important;
          transform: none !important;
        }
        .delivery-discipline-card {
          cursor: default !important;
        }
        .delivery-discipline-card:hover {
          cursor: default !important;
        }
        .pipeline-step-btn:hover {
          transform: translateY(-1px);
        }
        .premium-learning-card:hover {
          transform: translateY(-4px);
          border-color: #cbd5e1 !important;
          box-shadow: 0 20px 40px -12px rgba(0, 16, 43, 0.12) !important;
        }
        .card-text-link:hover {
          opacity: 0.85;
          text-decoration: underline;
        }
        .card-text-link:hover svg {
          transform: translateX(4px);
          transition: transform 0.2s ease;
        }
        .tech-compact-grid {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 0.85rem;
        }
        @media (max-width: 1100px) {
          .tech-compact-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
          }
        }
        @media (max-width: 768px) {
          .tech-compact-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }
        @media (max-width: 520px) {
          .tech-compact-grid {
            grid-template-columns: 1fr;
          }
        }
        .tech-compact-card {
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.22s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.2s ease;
        }
        .tech-compact-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 24px -6px rgba(0, 16, 43, 0.1), 0 0 0 1px var(--card-accent, rgba(62, 143, 42, 0.35)) !important;
          border-color: transparent !important;
        }
        .tech-compact-card:hover .tech-compact-icon {
          transform: scale(1.08);
        }
        .tech-compact-card:hover .tech-compact-arrow {
          transform: translateX(3px);
          color: var(--card-accent, #3E8F2A) !important;
        }
        .tech-compact-card:hover .tech-compact-bar {
          height: 3.5px !important;
          opacity: 1 !important;
        }
        /* Safe right clearance & tablet layout for 720px - 1024px devices */
        @media (min-width: 720px) and (max-width: 1024px) {
          .expertise-page-root .container-wide {
            padding-right: 3.75rem !important;
            padding-left: clamp(1.25rem, 2.5vw, 2rem) !important;
            box-sizing: border-box !important;
          }
          .expertise-hero-grid {
            gap: 2.25rem !important;
          }
          .expertise-hero-desc {
            margin-bottom: 1.5rem !important;
          }
          .expertise-hero-graphic-wrap {
            max-width: 640px !important;
            margin: 0 auto !important;
            width: 100% !important;
          }
        }
        @media (max-width: 1024px) {
          .expertise-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
          }
        }
        @media (max-width: 860px) {
          .stack-architecture-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .expertise-hero-title {
            font-size: var(--heading-hero-size-mobile, clamp(1.35rem, 5.2vw, 1.75rem)) !important;
            line-height: 1.22 !important;
            margin-bottom: 0.9rem !important;
          }
          .expertise-hero-desc {
            font-size: 0.92rem !important;
            line-height: 1.55 !important;
            margin-bottom: 1.5rem !important;
          }
          .expertise-hero-btn-wrap {
            flex-direction: column !important;
            width: 100% !important;
            gap: 0.75rem !important;
          }
          .expertise-hero-btn-wrap button {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>
    </div>
  );
};
