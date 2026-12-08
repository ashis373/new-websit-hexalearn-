import React from 'react';
import {
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Gamepad2,
  Trophy,
  Layers,
  Layers3,
  Compass,
  Code2,
  RefreshCw,
  Eye,
  View,
  History,
  MonitorSmartphone,
  Brain,
  Network,
  Award,
  ShieldCheck,
  ShieldAlert,
  Server,
  FileStack,
  GitFork,
  AlertTriangle,
  Cpu,
  TrendingUp,
  Globe2,
  Lock,
  Clock,
  ExternalLink,
  Target,
  Search,
  Rocket,
  BarChart3,
  FileCheck,
  Users,
  Box,
  Database,
  Monitor,
  CheckCircle,
  Workflow,
  Binary,
  Layers as LayersIcon
} from 'lucide-react';
import { ElearningHeroEcosystem } from '../components/ElearningHeroEcosystem';
import { ElearningCapabilityModel } from '../components/ElearningCapabilityModel';
import { LxdPhilosophyDiagram } from '../components/LxdPhilosophyDiagram';
import { ConnectedDeliveryArchitecture } from '../../../components/ui/ConnectedDeliveryArchitecture';
import { FEATURED_ELEARNING_DEMOS } from '../data/elearningDemos';
import { LearningDemoCard } from '../components/LearningDemoCard';
import { useBusinessFact } from '../../../services/businessFacts';
import { getAppUrl } from '../../../services/urlHelper';

interface ElearningLandingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation: (topic: string) => void;
}

export const ElearningLandingPage: React.FC<ElearningLandingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  const convertedModulesFact = useBusinessFact('learning.modules_converted');
  const yearsFact = useBusinessFact('company.experience_years');
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  // 8 Canonical Child Services Data
  const childServices = [
    {
      number: '01',
      id: 'custom-elearning',
      name: 'Custom learning development',
      slug: '/services/elearning/custom-elearning',
      tagline: 'Bespoke instructional courseware tailored to proprietary workflows.',
      description:
        'Transform complex workforce competencies into interactive HTML5 learning modules engineered for SCORM, xAPI, and global enterprise LMS deployment.',
      icon: GraduationCap,
      badge: 'Bespoke courseware'
    },
    {
      number: '02',
      id: 'scenario-based',
      name: 'Scenario-based learning',
      slug: '/services/elearning/scenario-based',
      tagline: 'Branching decision trees and situational judgment simulations.',
      description:
        'Cultivate critical thinking, compliance reflexes, and crisis decision-making in risk-free environments where learners experience authentic consequences.',
      icon: Target,
      badge: 'Branching sim'
    },
    {
      number: '03',
      id: 'lxd',
      name: 'Learning Experience Design (LXD)',
      slug: '/services/elearning/learning-experience-design',
      tagline: 'Human-centered pedagogy mapped to cognitive load and behavioral change.',
      description:
        'Architecting structured adult learning journeys based on Bloom’s Taxonomy and user empathy, ensuring learners understand what to do differently on the job.',
      icon: Compass,
      badge: 'Cognitive pedagogy'
    },
    {
      number: '04',
      id: 'blended-learning',
      name: 'Blended learning solutions',
      slug: '/services/elearning/blended-learning',
      tagline: 'Harmonized digital self-paced and facilitator-led ecosystems.',
      description:
        'Bridge asynchronous micro-modules, virtual classroom labs (VILT), and practical on-the-job assessments into cohesive hybrid learning curricula.',
      icon: Layers,
      badge: 'Hybrid framework'
    },
    {
      number: '05',
      id: 'microlearning',
      name: 'Microlearning & bite-sized content',
      slug: '/services/elearning/microlearning',
      tagline: 'High-impact 2–5 minute performance support cards, and mobile job aids.',
      description:
        'Deliver focused, single-concept bursts of knowledge accessible at the exact moment of operational need across smartphones, tablets, and desktop LMS.',
      icon: MonitorSmartphone,
      badge: 'Point-of-need'
    },
    {
      number: '06',
      id: 'gamified-learning',
      name: 'Gamified learning & serious games',
      slug: '/services/elearning/gamified-learning',
      tagline: 'Tiered achievement gating, points, badges, and scenario competition.',
      description:
        'Drive intrinsic motivation and sustained knowledge retention using structured Bronze/Silver/Gold mastery paths, challenges, and leaderboards.',
      icon: Gamepad2,
      badge: 'Mastery gating'
    },
    {
      number: '07',
      id: '360-degree',
      name: '360-degree interactive learning',
      slug: '/services/elearning/360-degree',
      tagline: 'Immersive panoramic exploration of physical facilities and job sites.',
      description:
        'Transport distributed frontline employees into high-hazard industrial plants, retail stores, and clinical wards through interactive 360° visual environments.',
      icon: View,
      badge: 'Immersive spatial'
    },
    {
      number: '08',
      id: 'content-conversion',
      name: 'Content & flash modernization',
      slug: '/services/elearning/content-conversion',
      tagline: 'Industrialized batch transformation of legacy Flash and slide decks to HTML5.',
      description:
        'Rescue commercial curriculum IP and legacy courses through automated Hexa Studio pipelines, ensuring zero instructional logic loss and full mobile parity.',
      icon: RefreshCw,
      badge: `${convertedModulesFact.display || '7,400+'} done`
    },
    {
      number: '09',
      id: 'scorm-xapi',
      name: 'SCORM & xAPI telemetry',
      slug: '/services/elearning/scorm-xapi',
      tagline: 'Zero-loss telemetry engineering across SCORM 1.2, 2004 4th Edition, and cmi5.',
      description:
        'Architecting robust tracking wrappers, custom statement dispatchers, and LRS synchronizers for enterprise LMS platforms.',
      icon: ShieldCheck,
      badge: 'Telemetry standards'
    },
    {
      number: '10',
      id: 'lms-integration',
      name: 'LMS selection & integration',
      slug: '/services/elearning/lms-integration',
      tagline: 'Seamless enterprise LMS provisioning, SSO authentication, and catalog synchronization.',
      description:
        'Configuring enterprise learning management systems, automated user sync pipelines, and multi-tenant portal bridges.',
      icon: Server,
      badge: 'LMS architecture'
    },
    {
      number: '11',
      id: 'accessibility',
      name: 'WCAG, ADA, and 508 compliance',
      slug: '/services/elearning/accessibility',
      tagline: 'Universal accessible learning design passing rigorous VPAT audit inspection.',
      description:
        'Accessible course authoring with full screen reader compatibility, keyboard navigation, and VPAT verification.',
      icon: Eye,
      badge: 'Universal access'
    },
    {
      number: '12',
      id: 'course-rebranding',
      name: 'Course rebranding & restyling',
      slug: '/services/elearning/course-rebranding',
      tagline: 'Modern visual refreshes, brand realignment, and responsive design overhauls.',
      description:
        'Upgrading existing courses with modern UI design systems, updated brand guidelines, and responsive layout architectures.',
      icon: RefreshCw,
      badge: 'Brand refresh'
    },
    {
      number: '13',
      id: 'localization',
      name: 'Localization & translation',
      slug: '/services/elearning/localization',
      tagline: 'Multi-lingual course localization and cultural adaptation across 40+ languages.',
      description:
        'End-to-end translation management, right-to-left layout engineering, and culturally localized voiceover production.',
      icon: Globe2,
      badge: 'Global scale'
    }
  ];

  return (
    <div className="elearning-landing-page-wrapper">
      {/* ========================================================================= */}
      {/* SECTION 01 — HERO (DARK NAVY #001238 WITH ECOSYSTEM CONVERGENCE SVG)      */}
      {/* ========================================================================= */}
      <section
        style={{
          paddingTop: 'calc(var(--header-height) + 4.5rem)',
          paddingBottom: '5.5rem',
          backgroundColor: '#001238',
          backgroundImage:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0, 69, 147, 0.45), transparent 70%), radial-gradient(ellipse 40% 40% at 85% 60%, rgba(73, 164, 41, 0.15), transparent 60%)',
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
                fontFamily: 'Lato, sans-serif',
                fontSize: '0.78rem',
                lineHeight: 1.45
              }}
            >
              <li>
                <a
                  href={getAppUrl('/')}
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
                <a
                  href={getAppUrl('/services')}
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
                    e.currentTarget.style.color = '#67C84A';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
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
                <span>eLearning & LXD</span>
              </li>
            </ol>
          </nav>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.15fr 0.85fr',
              gap: '4rem',
              alignItems: 'center'
            }}
            className="elearning-hero-grid"
          >
            {/* Left Column: Outcome-Oriented Typography */}
            <div>
              <h1
                style={{
                  fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                  color: '#ffffff',
                  marginBottom: '1.25rem',
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  fontWeight: 800,
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Learning experiences built for
                <span
                  style={{
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    display: 'block',
                    marginTop: '0.25rem'
                  }}
                >
                  How enterprises actually work
                </span>
              </h1>

              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  color: 'rgba(255, 255, 255, 0.85)',
                  lineHeight: 1.65,
                  marginBottom: '2rem',
                  maxWidth: '65ch',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                HexaLearn designs and develops scalable digital learning experiences for complex products,
                processes, systems, compliance mandates, and globally distributed workforces. Engineered for measurable learning impact, verified compliance, and seamless enterprise LMS deployment.

              </p>

              {/* CTAs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <button
                  onClick={() => onOpenConsultation('eLearning Practice Consultation')}
                  className="btn btn-primary"
                  style={{
                    padding: '0.85rem 1.85rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: 'var(--radius-full, 9999px)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  <span>Start a conversation</span>
                  <ArrowRight size={16} color="#ffffff" />
                </button>

                <a
                  href="#elearning-capabilities-directory"
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    borderRadius: '9999px',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('elearning-capabilities-directory')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore eLearning capabilities</span>
                </a>
              </div>
            </div>

            {/* Right Column: Original Ecosystem Convergence SVG */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '420px',
                maxHeight: '420px',
                width: '100%'
              }}
            >
              <ElearningHeroEcosystem onSelectPractice={onNavigate} />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 02 — THE ENTERPRISE LEARNING PROBLEM (LIGHT EDITORIAL NARRATIVE)   */}
      {/* ========================================================================= */}

      <section
        style={{
          backgroundColor: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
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

            {/* LEFT SIDE - ORIGINAL DESIGN UNCHANGED */}
            <div>
              <div className="badge-pill">
                <AlertTriangle size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>THE OPERATIONAL REALITY</span>
              </div>

              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  color: 'var(--brand-navy-950, #001238)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: '1.25rem',
                  letterSpacing: '-0.025em',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Enterprise learning is rarely just a content problem
              </h2>

              <p
                style={{
                  fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                  color: 'var(--text-secondary, #334155)',
                  lineHeight: 1.65,
                  marginBottom: '1.5rem',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                When training initiatives fail to drive performance, the issue is rarely a lack of information.
                It is fragmented instructional strategy, passive slide consumption, outdated authoring tools, and
                systems disconnected from actual employee workflows.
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
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '0.75rem'
                    }}
                  >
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
                        The HexaLearn solution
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

                  <p
                    style={{
                      fontSize: '0.925rem',
                      color: 'rgba(255, 255, 255, 0.9)',
                      lineHeight: 1.6,
                      margin: '0 0 1rem'
                    }}
                  >
                    We transform complex business needs into reliable, high-quality digital solutions, combining <strong>learning expertise</strong>, technology, and innovation to help enterprises move forward.
                  </p>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(2, 1fr)',
                      gap: '0.5rem',
                      paddingTop: '0.75rem',
                      borderTop: '1px solid rgba(255, 255, 255, 0.12)'
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '0.78rem',
                        color: '#38bdf8',
                        fontWeight: 600
                      }}
                    >
                      <CheckCircle2 size={13} color="var(--brand-accent-vibrant, #67C84A)" />
                      <span>Zero-defect SCORM/xAPI</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '0.78rem',
                        color: '#38bdf8',
                        fontWeight: 600
                      }}
                    >
                      <CheckCircle2 size={13} color="var(--brand-accent-vibrant, #67C84A)" />
                      <span>100% client IP ownership</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - UPDATED CHALLENGE BOXES */}
            <div
              className="challenge-points-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gridTemplateRows: 'repeat(3, minmax(145px, 1fr))',
                gap: '1.1rem',
                alignContent: 'stretch',
                minWidth: 0,
                height: '100%'
              }}
            >
              {[
                {
                  title: 'Complex systems & SOPs',
                  desc: 'Enterprise software requires guided simulations, not static PDFs.',
                  icon: Server,
                  color: '#004593'
                },
                {
                  title: 'Distributed workforces',
                  desc: 'Regional training gaps lead to inconsistent employee readiness.',
                  icon: Network,
                  color: '#00d2d4'
                },
                {
                  title: 'Cognitive overload',
                  desc: 'Dense manuals make information harder to understand and retain.',
                  icon: Brain,
                  color: '#b58b00'
                },
                {
                  title: 'Legacy flash & slides',
                  desc: 'Outdated formats limit mobile access and learning analytics.',
                  icon: FileStack,
                  color: '#0284c7'
                },
                {
                  title: 'Industry rules & requirements',
                  desc: 'Businesses need consistent training and accurate records to meet industry standards.',
                  icon: ShieldAlert,
                  color: '#10b981'
                },
                {
                  title: 'Disconnected service providers',
                  desc: 'Multiple vendors can create communication gaps, higher costs, and delays.',
                  icon: GitFork,
                  color: '#67C84A'
                }
              ].map((item, idx) => {
                const ItemIcon = item.icon;

                return (
                  <div
                    key={idx}
                    className="enterprise-challenge-card"
                    style={{
                      position: 'relative',
                      minWidth: 0,
                      minHeight: '145px',
                      padding: '1.3rem',
                      borderRadius: '12px',
                      background: 'linear-gradient(145deg, #ffffff 0%, #f8fafc 100%)',
                      border: '1px solid #e2e8f0',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center',
                      gap: '0.8rem',
                      transition: 'all 0.25s ease',
                      overflow: 'hidden'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-3px)';
                      e.currentTarget.style.borderColor = '#cbd5e1';
                      e.currentTarget.style.boxShadow =
                        '0 10px 25px rgba(0,18,56,0.07)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = '#e2e8f0';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    {/* Small Top Accent */}
                    <div
                      style={{
                        width: '32px',
                        height: '3px',
                        borderRadius: '5px',
                        background: item.color,
                        flexShrink: 0
                      }}
                    />

                    {/* Icon and Heading */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.7rem',
                        minWidth: 0
                      }}
                    >
                      <div
                        style={{
                          width: '34px',
                          height: '34px',
                          flexShrink: 0,
                          borderRadius: '8px',
                          background: `${item.color}12`,
                          border: `1px solid ${item.color}25`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <ItemIcon size={17} color={item.color} />
                      </div>

                      <h3
                        style={{
                          fontSize: '0.9rem',
                          fontWeight: 750,
                          lineHeight: 1.35,
                          color: '#001238',
                          margin: 0
                        }}
                      >
                        {item.title}
                      </h3>
                    </div>

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '0.8rem',
                        color: '#475569',
                        lineHeight: 1.55,
                        margin: 0
                      }}
                    >
                      {item.desc}
                    </p>

                    {/* Subtle Background Decoration */}
                    <div
                      style={{
                        position: 'absolute',
                        width: '65px',
                        height: '65px',
                        borderRadius: '50%',
                        right: '-32px',
                        bottom: '-38px',
                        background: `${item.color}08`,
                        pointerEvents: 'none'
                      }}
                    />
                  </div>
                );
              })}
            </div>

          </div>
        </div>

        {/* RESPONSIVE STYLES */}
        <style>{`
    @media (max-width: 1024px) {
      .enterprise-problem-grid {
        grid-template-columns: 1fr !important;
        gap: 2.5rem !important;
      }

      .challenge-points-grid {
        grid-template-rows: repeat(3, minmax(145px, auto)) !important;
        height: auto !important;
      }
    }

    @media (max-width: 600px) {
      .challenge-points-grid {
        grid-template-columns: 1fr !important;
        grid-template-rows: auto !important;
        gap: 0.85rem !important;
      }

      .enterprise-challenge-card {
        min-height: 125px !important;
        padding: 1.15rem !important;
      }
    }
  `}</style>
      </section>


      {/* ========================================================================= */}
      {/* SECTION 03 — CAPABILITY MODEL (INTERACTIVE 6-STAGE ECOSYSTEM)             */}
      {/* ========================================================================= */}

      <section
        id="addie-process"
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
          backgroundColor: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div className="addie-container">
          {/* Section Heading */}
          <div className="addie-heading">
            <div className="badge-pill" style={{ marginBottom: '1rem' }}>
              <Workflow size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>OUR DEVELOPMENT APPROACH</span>
            </div>
            <h2>A proven process for building enterprise-ready learning</h2>
            <p>
              We follow a structured ADDIE methodology to transform business
              requirements into engaging, scalable, and measurable learning
              experiences.
            </p>
          </div>

          {/* ADDIE Process */}
          <div className="addie-process">
            <div className="addie-process-header">
              <div>
                <span className="addie-header-label">THE ADDIE FRAMEWORK</span>
                <h3>Five stages. One structured approach.</h3>
              </div>
              <span className="addie-framework-tag">ANALYSE · DESIGN · DELIVER</span>
            </div>

            {[
              {
                number: '01',
                letter: 'A',
                title: 'Analysis',
                subtitle: 'Understand the learning need',
                description:
                  'We identify business objectives, learner profiles, skill gaps, and existing training challenges to establish a clear foundation for the learning solution.',
                deliverables: [
                  'Training needs assessment',
                  'Learner and audience analysis',
                  'Learning objectives',
                  'Project scope and requirements'
                ],
                outcome: 'A clear learning strategy',
                icon: Compass
              },
              {
                number: '02',
                letter: 'D',
                title: 'Design',
                subtitle: 'Build the instructional blueprint',
                description:
                  'We define the instructional strategy, course architecture, content flow, assessment methods, interactions, and visual direction before development begins.',
                deliverables: [
                  'Instructional strategy',
                  'Course outlines and structure',
                  'Storyboards and wireframes',
                  'Assessment and interaction planning'
                ],
                outcome: 'An approved instructional blueprint',
                icon: Target
              },
              {
                number: '03',
                letter: 'D',
                title: 'Development',
                subtitle: 'Create the learning experience',
                description:
                  'We develop custom learning content using multimedia, animations, simulations, interactive elements, and assessments aligned with the approved design.',
                deliverables: [
                  'Custom learning modules',
                  'Interactive learning experiences',
                  'Multimedia and visual assets',
                  'SCORM and xAPI packages'
                ],
                outcome: 'Fully developed learning content',
                icon: Layers
              },
              {
                number: '04',
                letter: 'I',
                title: 'Implementation',
                subtitle: 'Deploy across learning platforms',
                description:
                  'We prepare and deploy learning solutions across LMS and digital platforms, validating functionality, compatibility, accessibility, and learner access.',
                deliverables: [
                  'LMS and CMS integration',
                  'Course deployment',
                  'Compatibility and accessibility checks',
                  'Learning tracking configuration'
                ],
                outcome: 'A deployment-ready learning solution',
                icon: MonitorSmartphone
              },
              {
                number: '05',
                letter: 'E',
                title: 'Evaluation',
                subtitle: 'Measure learning effectiveness',
                description:
                  'We review assessment results, learner feedback, completion data, and performance insights to evaluate effectiveness and identify opportunities for improvement.',
                deliverables: [
                  'Learning effectiveness review',
                  'Assessment and feedback analysis',
                  'Performance insights',
                  'Continuous improvement recommendations'
                ],
                outcome: 'Measurable learning insights',
                icon: TrendingUp
              }
            ].map((stage, index) => {
              const StageIcon = stage.icon;

              return (
                <div className="addie-timeline-row" key={stage.number}>
                  {/* Number column */}
                  <div className="addie-index">
                    <div className="addie-index-circle">
                      {stage.number}
                    </div>
                    {index !== 4 && <span className="addie-connector" />}
                  </div>

                  {/* Stage title column */}
                  <div className="addie-stage-title">
                    <div className="addie-stage-letter">
                      {stage.letter}
                    </div>

                    <div className="addie-stage-heading">
                      <h4>{stage.title}</h4>
                      <span>{stage.subtitle}</span>
                    </div>
                  </div>

                  {/* Description and deliverables */}
                  <div className="addie-stage-details">
                    <p>{stage.description}</p>

                    <div className="addie-deliverables">
                      <span className="addie-deliverables-label">
                        KEY DELIVERABLES
                      </span>

                      <ul>
                        {stage.deliverables.map((item) => (
                          <li key={item}>
                            <CheckCircle2 size={15} />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Outcome column */}
                  <div className="addie-stage-outcome">
                    <div className="addie-outcome-icon">
                      <StageIcon size={20} strokeWidth={1.8} />
                    </div>

                    <span>STAGE OUTCOME</span>
                    <strong>{stage.outcome}</strong>
                  </div>
                </div>
              );
            })}

            {/* Continuous improvement */}
            <div className="addie-improvement">
              <div className="addie-improvement-icon">
                <RefreshCw size={21} />
              </div>

              <div>
                <span>CONTINUOUS IMPROVEMENT</span>
                <p>
                  Evaluation findings inform future learning decisions, helping
                  refine content, improve performance, and adapt to evolving
                  business requirements.
                </p>
              </div>

             
            </div>
          </div>

          {/* Enterprise Value */}
          <div className="addie-value-footer">
            <div className="addie-value-intro">
              <span>BUILT FOR ENTERPRISE LEARNING</span>
              <h3>Every stage is designed around business impact.</h3>
            </div>

            <div className="addie-value-points">
              <div>
                <CheckCircle2 size={18} />
                <span>Business-aligned learning</span>
              </div>
              <div>
                <CheckCircle2 size={18} />
                <span>Quality-driven development</span>
              </div>
              <div>
                <CheckCircle2 size={18} />
                <span>Scalable digital delivery</span>
              </div>
            </div>
          </div>
        </div>

        <style>{`
    .addie-container {
      width: min(1320px, calc(100% - 48px));
      margin: 0 auto;
    }

    .addie-heading {
      max-width: 820px;
      margin: 0 auto clamp(2rem, 3.5vw, 3.25rem);
      text-align: center;
    }

    .addie-heading h2 {
      margin: 0;
      color: #001238;
      font-size: clamp(2rem, 3.5vw, 2.75rem);
      font-weight: 800;
      line-height: 1.18;
      letter-spacing: -0.025em;
      font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
    }

    .addie-heading p {
      max-width: 720px;
      margin: 1.15rem auto 0;
      color: var(--text-secondary, #475569);
      font-size: clamp(1rem, 1.2vw, 1.125rem);
      line-height: 1.65;
      font-family: var(--font-sans, "Inter", sans-serif);
    }

    .addie-process {
      padding: clamp(1.75rem, 3vw, 2.5rem);
      border: 1px solid #e2e8f0;
      border-radius: 24px;
      background: #f8fafc;
      box-shadow: 0 4px 20px rgba(0, 18, 56, 0.03);
    }

    .addie-process-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      padding-bottom: 1.5rem;
      margin-bottom: 0.5rem;
      border-bottom: 1px solid #e2e8f0;
    }

    .addie-header-label {
      color: var(--brand-primary, #3E8F2A);
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-family: var(--font-sans, "Inter", sans-serif);
    }

    .addie-process-header h3 {
      margin: 6px 0 0;
      color: #001238;
      font-size: clamp(1.25rem, 1.8vw, 1.5rem);
      font-weight: 800;
      line-height: 1.3;
      font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
    }

    .addie-framework-tag {
      padding: 0.45rem 0.95rem;
      border: 1px solid #cce5c4;
      border-radius: 9999px;
      background: #edf6e9;
      color: #1e7033;
      font-size: 0.78rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      white-space: nowrap;
      font-family: var(--font-sans, "Inter", sans-serif);
    }

    /* Consistent four-column alignment */
    .addie-timeline-row {
      display: grid;
      grid-template-columns: 52px minmax(min(100%, 220px), 0.9fr) minmax(min(100%, 320px), 1.75fr) minmax(min(100%, 195px), 0.9fr);
      align-items: center;
      column-gap: 26px;
      position: relative;
      padding: 1.75rem 0;
      border-bottom: 1px solid #e2e8f0;
    }

    /* Number and connector */
    .addie-index {
      height: 100%;
      min-height: 96px;
      position: relative;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .addie-index-circle {
      position: relative;
      z-index: 2;
      width: 44px;
      height: 44px;
      flex: 0 0 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      border-radius: 50%;
      background: #001238;
      border: 3.5px solid #eaf5e6;
      box-shadow: 0 0 0 1.5px var(--brand-primary, #3E8F2A);
      color: #ffffff;
      font-size: 13px;
      font-weight: 800;
      line-height: 1;
      text-align: center;
    }

    .addie-connector {
      position: absolute;
      top: calc(50% + 24px);
      bottom: -30px;
      left: 50%;
      width: 2px;
      transform: translateX(-50%);
      background: #bbf7d0;
      z-index: 1;
    }

    /* ADDIE letter and title */
    .addie-stage-title {
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .addie-stage-letter {
      width: 46px;
      height: 46px;
      flex: 0 0 46px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      border-radius: 50%;
      background: #eaf5e6;
      border: 1.5px solid #bbf7d0;
      color: #166534;
      font-size: 20px;
      font-weight: 800;
      line-height: 1;
      text-align: center;
    }

    .addie-stage-heading {
      min-width: 0;
    }

    .addie-stage-heading h4 {
      margin: 0;
      color: #001238;
      font-size: 19px;
      font-weight: 800;
      line-height: 1.3;
      font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
    }

    .addie-stage-heading span {
      display: block;
      margin-top: 5px;
      color: #475569;
      font-size: 14px;
      font-weight: 600;
      line-height: 1.45;
    }

    /* Stage description */
    .addie-stage-details {
      min-width: 0;
    }

    .addie-stage-details > p {
      margin: 0 0 14px;
      color: #334155;
      font-size: 15px;
      font-weight: 450;
      line-height: 1.65;
      font-family: var(--font-sans, "Inter", sans-serif);
    }

    .addie-deliverables-label {
      color: var(--brand-primary, #3E8F2A);
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      font-family: var(--font-sans, "Inter", sans-serif);
    }

    .addie-deliverables ul {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px 18px;
      padding: 0;
      margin: 10px 0 0;
      list-style: none;
    }

    .addie-deliverables li {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      color: #1e293b;
      font-size: 14px;
      font-weight: 550;
      line-height: 1.5;
    }

    .addie-deliverables li svg {
      flex: 0 0 16px;
      margin-top: 2px;
      color: var(--brand-primary, #3E8F2A);
    }

    /* Outcome */
    .addie-stage-outcome {
      min-height: 116px;
      padding: 16px 18px;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      border: 1.5px solid #dcfce7;
      border-radius: 14px;
      background: #ffffff;
      box-shadow: 0 2px 8px rgba(0, 18, 56, 0.03);
    }

    .addie-outcome-icon {
      width: 36px;
      height: 36px;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 10px;
      background: #edf6e9;
      color: var(--brand-primary, #3E8F2A);
    }

    .addie-stage-outcome > span {
      color: #64748b;
      font-size: 11.5px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .addie-stage-outcome strong {
      margin-top: 6px;
      color: #001238;
      font-size: 14.5px;
      font-weight: 750;
      line-height: 1.45;
    }

    /* Continuous improvement */
    .addie-improvement {
      display: flex;
      align-items: center;
      gap: 18px;
      margin-top: 28px;
      padding: 20px 24px;
      border: 1.5px solid rgba(103, 200, 74, .3);
      border-radius: 14px;
      background: #001238;
    }

    .addie-improvement-icon {
      width: 44px;
      height: 44px;
      flex: 0 0 44px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 12px;
      background: rgba(103, 200, 74, .16);
      color: #83d66b;
    }

    .addie-improvement > div:nth-child(2) {
      flex: 1;
      min-width: 0;
    }

    .addie-improvement span {
      color: #83d66b;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .addie-improvement p {
      margin: 6px 0 0;
      color: #e2e8f0;
      font-size: 14.5px;
      font-weight: 400;
      line-height: 1.6;
    }

    .addie-improvement-arrow {
      flex: 0 0 auto;
      color: #83d66b;
    }

    /* Enterprise value */
    .addie-value-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 32px;
      padding: 32px 6px 0;
    }

    .addie-value-intro {
      max-width: 420px;
    }

    .addie-value-intro > span {
      color: var(--brand-primary, #3E8F2A);
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }

    .addie-value-intro h3 {
      margin: 8px 0 0;
      color: #001238;
      font-size: 20px;
      font-weight: 800;
      line-height: 1.35;
      font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
    }

    .addie-value-points {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 22px;
    }

    .addie-value-points > div {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #1e293b;
      font-size: 14.5px;
      font-weight: 650;
    }

    .addie-value-points svg {
      flex: 0 0 auto;
      color: var(--brand-primary, #3E8F2A);
    }

    /* Tablet */
    @media (max-width: 1050px) {
      .addie-timeline-row {
        grid-template-columns: 48px minmax(min(100%, 180px), .8fr) minmax(min(100%, 240px), 1.4fr);
        gap: 18px;
      }

      .addie-stage-outcome {
        grid-column: 2 / 4;
        min-height: auto;
        margin-top: 4px;
        padding: 14px 18px;
        display: grid;
        grid-template-columns: 36px auto 1fr;
        align-items: center;
        gap: 14px;
      }

      .addie-outcome-icon {
        margin: 0;
      }

      .addie-stage-outcome > span {
        white-space: nowrap;
      }

      .addie-stage-outcome strong {
        margin: 0;
      }

      .addie-connector {
        bottom: -28px;
      }
    }

    /* Mobile */
    @media (max-width: 700px) {
      .addie-container {
        width: min(100% - 30px, 540px);
      }

      .addie-heading {
        margin-bottom: 2rem;
      }

      .addie-heading h2 {
        font-size: 28px;
        letter-spacing: -.5px;
      }

      .addie-heading p {
        font-size: 15px;
        line-height: 1.6;
      }

      .addie-process {
        padding: 20px 16px;
        border-radius: 16px;
      }

      .addie-process-header {
        align-items: flex-start;
        flex-direction: column;
        gap: 12px;
        padding-bottom: 20px;
      }

      .addie-process-header h3 {
        font-size: 19px;
      }

      .addie-timeline-row {
        grid-template-columns: 38px minmax(0, 1fr);
        column-gap: 14px;
        row-gap: 16px;
        padding: 22px 0;
      }

      .addie-index {
        grid-column: 1;
        grid-row: 1 / 4;
        min-height: 100%;
        align-items: flex-start;
        justify-content: center;
      }

      .addie-index-circle {
        width: 38px;
        height: 38px;
        flex-basis: 38px;
        font-size: 12px;
      }

      .addie-connector {
        top: 44px;
        bottom: -44px;
      }

      .addie-stage-title {
        grid-column: 2;
        grid-row: 1;
        gap: 12px;
      }

      .addie-stage-letter {
        width: 38px;
        height: 38px;
        flex-basis: 38px;
        font-size: 18px;
      }

      .addie-stage-heading h4 {
        font-size: 17px;
      }

      .addie-stage-heading span {
        font-size: 13px;
      }

      .addie-stage-details {
        grid-column: 2;
        grid-row: 2;
      }

      .addie-stage-details > p {
        font-size: 14px;
        line-height: 1.6;
      }

      .addie-deliverables ul {
        grid-template-columns: 1fr;
        gap: 9px;
      }

      .addie-deliverables li {
        font-size: 13.5px;
      }

      .addie-stage-outcome {
        grid-column: 2;
        grid-row: 3;
        min-width: 0;
        display: grid;
        grid-template-columns: 34px minmax(0, 1fr);
        align-items: center;
        column-gap: 12px;
        row-gap: 3px;
        margin: 0;
        padding: 12px 14px;
      }

      .addie-outcome-icon {
        grid-column: 1;
        grid-row: 1 / 3;
        width: 34px;
        height: 34px;
        margin: 0;
      }

      .addie-stage-outcome > span {
        grid-column: 2;
        grid-row: 1;
        white-space: normal;
        font-size: 11px;
        line-height: 1.25;
        align-self: end;
      }

      .addie-stage-outcome strong {
        grid-column: 2;
        grid-row: 2;
        margin: 0;
        text-align: left;
        font-size: 13.5px;
        line-height: 1.35;
        align-self: start;
      }

      .addie-improvement {
        gap: 14px;
        padding: 16px;
      }

      .addie-improvement-icon {
        width: 38px;
        height: 38px;
        flex-basis: 38px;
      }

      .addie-improvement span {
        font-size: 11px;
      }

      .addie-improvement p {
        font-size: 13px;
        line-height: 1.55;
      }

      .addie-improvement-arrow {
        display: none;
      }

      .addie-value-footer {
        align-items: flex-start;
        flex-direction: column;
        gap: 18px;
        padding-top: 25px;
      }

      .addie-value-intro h3 {
        font-size: 18px;
      }

      .addie-value-points {
        justify-content: flex-start;
        flex-direction: column;
        align-items: flex-start;
        gap: 12px;
      }

      .addie-value-points > div {
        font-size: 13.5px;
      }
    }
  `}</style>
      </section>


      {/* ========================================================================= */}
      {/* SECTION 04 — PRIMARY CAPABILITIES DIRECTORY (8 CANONICAL SERVICE CARDS)   */}
      {/* ========================================================================= */}
      <section
        id="elearning-capabilities-directory"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
              <GraduationCap size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>SPECIALIZED ELEARNING SERVICES</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                margin: '0 auto',
                letterSpacing: '-0.025em',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Explore our 13 canonical practice disciplines
            </h2>
          </div>

          {/* 13 Distinct Service Modules Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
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
                    href={getAppUrl(srv.slug)}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate?.(srv.slug);
                    }}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: '9999px',
                      backgroundColor: '#ffffff',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      color: 'var(--brand-navy-950, #001238)',
                      fontWeight: 700,
                      fontSize: '15.2px',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '0.4rem',
                      fontFamily: 'var(--font-sans, "Inter", sans-serif)',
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
      {/* SECTION 06 — EXPERIENCE THE WORK (INTERACTIVE SAMPLES & DEMO SHOWCASE)   */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '2.5rem',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}
          >
            <div style={{ maxWidth: '780px' }}>
              <div className="badge-pill">
                <Eye size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>EXPERIENCE THE WORK</span>
              </div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  color: 'var(--brand-navy-950, #001238)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: '0.85rem',
                  letterSpacing: '-0.025em',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Don't just read about our learning capabilities, experience them
              </h2>
              <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0, fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                Explore selected interactive learning experiences created by HexaLearn across software simulations, branching scenarios, gamification, and modern learning formats.
              </p>
            </div>

            <div>
              <a
                href={getAppUrl('/elearning/demos')}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('/elearning/demos');
                }}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 1.75rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: '9999px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                <span>Explore 30+ learning experiences</span>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>

          {/* 3 Representative Flagship Experiences Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
              gap: '2rem'
            }}
          >
            {FEATURED_ELEARNING_DEMOS.map((demo) => (
              <LearningDemoCard
                key={demo.id}
                demo={demo}
                variant="gallery"
                onOpenConsultation={onOpenConsultation}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 07 — LXD PHILOSOPHY (HUMAN-CENTERED & ENTERPRISE-ENGINEERED)      */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#f8fafc',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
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
            className="lxd-philosophy-grid"
          >
            <div>
              <div className="badge-pill">
                <Brain size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>OUR LEARNING DESIGN PHILOSOPHY</span>
              </div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                  color: 'var(--brand-navy-950, #001238)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: '1.25rem',
                  letterSpacing: '-0.025em',
                  fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                Design around the learner, engineer for the enterprise
              </h2>
              <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, marginBottom: '1.25rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                Good enterprise learning is not simply information presented digitally. It is an experience
                designed around what people need to do differently after learning.
              </p>
              <p style={{ fontSize: 'clamp(0.95rem, 1.15vw, 1.05rem)', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, marginBottom: '2rem', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
                We synthesize adult learning principles (ADDIE, SAM, and Bloom’s Revised Taxonomy) with modern product UX,
                ensuring learners are challenged with authentic scenarios, meaningful decision points, and immediate consequence feedback.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                {[
                  { title: 'Zero waste content', desc: 'Stripping academic fluff to focus 100% on high-consequence operational tasks.' },
                  { title: 'Cognitive scaffolding', desc: 'Progressive disclosure preventing cognitive fatigue across complex multi-step workflows.' },
                  { title: 'Risk-free practice', desc: 'Simulated failure states that reinforce procedural compliance without data risk.' },
                  { title: 'Audited parity', desc: '100% WCAG, ADA, and 508 compliance and multi-screen responsive parity.' }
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

            {/* Right Column: LXD Philosophy Diagram */}
            <div>
              <LxdPhilosophyDiagram />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 08 — CROSS-PRACTICE SYNCHRONIZATION (FULL-WIDTH DARK 5-PRACTICE)  */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#001238',
          color: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div style={{ maxWidth: '820px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
            <div
              className="badge-pill dark"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                margin: '0 auto 1rem'
              }}
            >
              <Layers size={14} color="var(--brand-accent, #49A429)" />
              <span>CROSS-PRACTICE SYNCHRONIZATION</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                fontWeight: 800,
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Bring in the capabilities the learning challenge actually requires
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'rgba(255, 255, 255, 0.82)', lineHeight: 1.65, margin: '0 auto', maxWidth: '780px', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
              eLearning projects at HexaLearn do not operate in a silo. When a solution requires bespoke LMS plugin
              development, high-fidelity 3D industrial animations, or automated WCAG, ADA, and 508 compliance regression testing, we deploy
              synchronized talent from our five core practices under unified governance.
            </p>
          </div>

          <ConnectedDeliveryArchitecture />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 09 — ENTERPRISE TECHNOLOGY & STANDARDS (ATMOSPHERIC CLIENT SHOWCASE STYLE) */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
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
                <div className="badge-pill" style={{ marginBottom: '0.65rem' }}>
                  <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
                  <span>GOVERNANCE & STANDARDS ECOSYSTEM</span>
                </div>
                <h3 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', color: 'var(--brand-navy-950, #001238)', fontWeight: 800, letterSpacing: '-0.02em', margin: 0, lineHeight: 1.25, fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)' }}>
                  Supported authoring tools, telemetry standards, and LMS platforms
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
                <span style={{ width: '6px', height: '6px', borderRadius: '50%',
                        flexShrink: 0, backgroundColor: 'var(--brand-primary, #49A429)', boxShadow: '0 0 6px var(--brand-primary, #49A429)' }} />
                <span>100% vendor-neutral architecture</span>
              </div>
            </div>

            {/* 4 Cards Grid - Styled with Home Client Logo Visual Language */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))',
                gap: '1.5rem'
              }}
            >
              {[
                {
                  title: 'Learning standards',
                  accent: '#004593',
                  badge: 'xAPI & SCORM',
                  icon: Binary,
                  items: [
                    <>SCORM 1.2/2004 4<sup>th</sup> Edition</>,
                    'xAPI (Tin Can Architecture)',
                    'cmi5 Interoperability',
                    'LTI 1.3/Advantage Protocol'
                  ]
                },
                {
                  title: 'Authoring platforms',
                  accent: '#49A429',
                  badge: 'HTML5 & rapid',
                  icon: Monitor,
                  items: [
                    'Articulate 360',
                    'Lectora & iSpring Suite',
                    'Xyleme & domiKnow | One',
                    'Hexa Studio & custom HTML5'
                  ]
                },
                {
                  title: 'LMS & portal engines',
                  accent: '#00d2d4',
                  badge: 'Enterprise hubs',
                  icon: Database,
                  items: [
                    'Moodle LMS Enterprise',
                    'Cornerstone OnDemand',
                    'Docebo/Canvas LMS',
                    'Custom multi-tenant portals'
                  ]
                },
                {
                  title: 'Accessibility & quality',
                  accent: '#ffcd26',
                  badge: 'Audited standards',
                  icon: ShieldCheck,
                  items: [
                    'WCAG, ADA, and 508 compliance validation',
                    'Screen reader & keyboard navigation audits (NVDA/JAWS)',
                    'VPAT 2.4/ACR compliance documentation',
                    `${iso9001Label} & ${iso27001Label} certified governance`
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
                          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.55rem', fontSize: '0.825rem', color: 'var(--text-secondary, #475569)', fontWeight: 500 }}>
                            <CheckCircle2 size={13} color={accentColor} style={{ flexShrink: 0, marginTop: '3px' }} />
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
      {/* SECTION 10 — WHY HEXALEARN FOR ENTERPRISE LEARNING (EXECUTIVE ASSURANCE)  */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#ffffff',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          {/* Section Header */}
          <div style={{ maxWidth: '820px', margin: '0 auto 2.5rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 0.85rem' }}>
              <Lock size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>ENTERPRISE ADVANTAGE & RISK REDUCTION</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: 'var(--brand-navy-950, #001238)',
                fontWeight: 800,
                lineHeight: 1.2,
                marginBottom: '0.85rem',
                letterSpacing: '-0.025em',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Why enterprise leaders choose HexaLearn over others
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: '0 auto', maxWidth: '780px', fontFamily: 'var(--font-sans, "Inter", sans-serif)' }}>
              We eliminate the coordination friction, vendor lock-in, and compliance vulnerabilities that disrupt large-scale workforce programs.
            </p>
          </div>

          {/* Executive Comparative Risk-Reduction Ledger (Distinct Strip Layout) */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}
          >
            {[
              {
                num: '01',
                title: `${yearsFact.display || '15+'} years of legacy & enterprise stability`,
                vendorRisk: 'High vendor turnover, unvetted freelancers, and sudden agency dissolution.',
                hexalearnAssurance: 'Continuous corporate operations since 2011 with deep fortune 500 delivery pedigrees and zero operational disruptions.',
                icon: Award,
                highlight: 'Since 2011 · Proven track record'
              },
              {
                num: '02',
                title: '100% client IP & source code ownership',
                vendorRisk: 'Proprietary player lock-in, recurring licensing tolls, and withheld source assets.',
                hexalearnAssurance: 'Complete unencumbered handover of all Storyline files, multimedia assets source files, HTML5 code (if used), and raw creative assets on milestone sign-off.',
                icon: Lock,
                highlight: 'Zero vendor lock-in guarantee'
              },
              {
                num: '03',
                title: `Dual ${iso9001Label} & ${iso27001Label}`,
                vendorRisk: 'Informal QA testing, unsecured LMS staging servers, and GDPR/CCPA data leak risks.',
                hexalearnAssurance: (
                  <>
                    Audited {iso9001Label} quality gates with{' '}
                    <span style={{ whiteSpace: 'nowrap' }}>enterprise-grade {iso27001Label}</span> data encryption and strict NDA compliance.
                  </>
                ),
                icon: ShieldCheck,
                highlight: 'Audited quality & security gates'
              },
              {
                num: '04',
                title: 'Unified multidisciplinary delivery pods',
                vendorRisk: 'Coordinating separate instructional designers, 3D animators, and web coders across disparate agencies.',
                hexalearnAssurance: 'Single synchronized delivery pod integrating LXD strategists, frontend engineers, motion artists, and certified QA testers under one lead.',
                icon: Users,
                highlight: 'Single-point accountability'
              }
            ].map((item, idx) => {
              const ItemIcon = item.icon;

              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'var(--bg-secondary, #f8fafc)',
                    borderRadius: 'var(--radius-xl, 16px)',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    padding: 'clamp(1.5rem, 2.5vw, 2rem) clamp(1.5rem, 3vw, 2.5rem)',
                    display: 'grid',
                    gridTemplateColumns: 'minmax(min(100%, 350px), 1.4fr) minmax(min(100%, 220px), 0.95fr) minmax(min(100%, 280px), 1.2fr)',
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
                  {/* Left Column: Number + Title + Pill */}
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
                      <ItemIcon size={20} color="var(--brand-blue-600, #004593)" />
                    </div>
                    <div>
                      <span style={{ fontSize: '0.725rem', fontWeight: 800, color: 'var(--brand-blue-600, #004593)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                        PILLAR {item.num}
                      </span>
                      <h3
                        className="pillar-title-text"
                        style={{
                          fontSize: 'clamp(1rem, 1.2vw, 1.15rem)',
                          fontWeight: 800,
                          color: 'var(--brand-navy-950, #001238)',
                          margin: '0.2rem 0 0.45rem',
                          lineHeight: 1.3
                        }}
                      >
                        {item.title}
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
                        {item.highlight}
                      </span>
                    </div>
                  </div>

                  {/* Middle Column: The Conventional Risk */}
                  <div
                    style={{
                      backgroundColor: 'rgba(239, 68, 68, 0.04)',
                      borderRadius: 'var(--radius-md, 8px)',
                      padding: '1rem 1.15rem',
                      border: '1px solid rgba(239, 68, 68, 0.18)'
                    }}
                  >
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.25rem' }}>Conventional vendor risk:</div>
                    <p style={{ fontSize: '0.825rem', color: '#64748b', margin: 0, lineHeight: 1.45 }}>
                      {item.vendorRisk}
                    </p>
                  </div>

                  {/* Right Column: The HexaLearn Assurance */}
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
                      <span>HexaLearn delivery assurance:</span>
                    </div>
                    <p style={{ fontSize: '0.85rem', color: 'var(--brand-navy-950, #001238)', fontWeight: 600, margin: 0, lineHeight: 1.45 }}>
                      {item.hexalearnAssurance}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <style>{`
          @media (min-width: 1200px) {
            .pillar-title-text {
              white-space: nowrap;
            }
          }
          @media (max-width: 960px) {
            .advantage-ledger-row {
              grid-template-columns: 1fr !important;
              gap: 1.25rem !important;
            }
          }
        `}</style>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 10 — CONVERSION CTA (DEEP NAVY BOOKEND)                           */}
      {/* ========================================================================= */}
      <section
        style={{
          padding: 'clamp(3.5rem, 5.5vw, 5rem) 1.5rem',
          backgroundColor: '#000c22',
          backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
          color: '#ffffff',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        <div style={{ maxWidth: '820px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
          {/* Eyebrow Badge */}
          <div className="badge-pill dark" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>DIRECT PRACTICE ALIGNMENT</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: '#ffffff',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              fontWeight: 800,
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Have a learning challenge to solve?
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
            Whether you are building a new learning program, modernizing legacy courseware, improving learner engagement,
            or connecting learning with enterprise technology, start with the problem. Our practice leadership is ready to review your requirements.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem',
              marginTop: '2.5rem'
            }}
          >
            <button
              onClick={() => onOpenConsultation('eLearning Practice Leadership Consultation')}
              className="btn btn-primary"
              style={{
                fontSize: '15.2px',
                fontWeight: 700,
                padding: '0.85rem 2.25rem',
                borderRadius: 'var(--radius-full, 9999px)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.65rem',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              <span>Start a conversation</span>
              <ArrowRight size={16} color="#ffffff" />
            </button>

            <button
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/case-studies');
                } else {
                  window.location.href = getAppUrl('/case-studies');
                }
              }}
              style={{
                backgroundColor: 'transparent',
                color: '#ffffff',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                fontWeight: 700,
                fontSize: '15.2px',
                padding: '0.85rem 2.25rem',
                borderRadius: '9999px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
              }}
            >
              <span>View case studies</span>
            </button>
          </div>
        </div>
      </section>

      {/* Scoped Responsive Styles */}
      <style>{`
        @media (max-width: 992px) {
          .elearning-hero-grid,
          .enterprise-problem-grid,
          .lxd-philosophy-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .challenge-points-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};
