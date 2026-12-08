import React from 'react';
import {
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Sparkles,
  Gamepad2,
  Trophy,
  Layers,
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
import { ElearningHeroEcosystem } from '../../components/ui/ElearningHeroEcosystem';
import { ElearningCapabilityModel } from '../../components/ui/ElearningCapabilityModel';
import { LxdPhilosophyDiagram } from '../../components/ui/LxdPhilosophyDiagram';
import { ConnectedDeliveryArchitecture } from '../../components/ui/ConnectedDeliveryArchitecture';
import { FEATURED_ELEARNING_DEMOS } from '../../data/elearningDemos';
import { LearningDemoCard } from '../../components/ui/LearningDemoCard';

interface ElearningLandingPageProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation: (topic: string) => void;
}

export const ElearningLandingPage: React.FC<ElearningLandingPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  // 8 Canonical Child Services Data
  const childServices = [
    {
      number: '01',
      id: 'custom-elearning',
      name: 'Custom eLearning Development',
      slug: '/services/elearning/custom-elearning',
      tagline: 'Bespoke instructional courseware tailored to proprietary workflows.',
      description:
        'Transform complex workforce competencies into interactive HTML5 learning modules engineered for SCORM, xAPI, and global enterprise LMS deployment.',
      icon: GraduationCap,
      badge: 'Bespoke Courseware'
    },
    {
      number: '02',
      id: 'scenario-based',
      name: 'Scenario-Based Learning',
      slug: '/services/elearning/scenario-based',
      tagline: 'Branching decision trees and situational judgment simulations.',
      description:
        'Cultivate critical thinking, compliance reflexes, and crisis decision-making in risk-free environments where learners experience authentic consequences.',
      icon: Target,
      badge: 'Branching Sim'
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
      badge: 'Cognitive Pedagogy'
    },
    {
      number: '04',
      id: 'blended-learning',
      name: 'Blended Learning Solutions',
      slug: '/services/elearning/blended-learning',
      tagline: 'Harmonized digital self-paced and facilitator-led ecosystems.',
      description:
        'Bridge asynchronous micro-modules, virtual classroom labs (VILT), and practical on-the-job assessments into cohesive hybrid learning curricula.',
      icon: Layers,
      badge: 'Hybrid Framework'
    },
    {
      number: '05',
      id: 'microlearning',
      name: 'Microlearning & Bite-Sized Content',
      slug: '/services/elearning/microlearning',
      tagline: 'High-impact 2–5 minute performance support cards and mobile job aids.',
      description:
        'Deliver focused, single-concept bursts of knowledge accessible at the exact moment of operational need across smartphones, tablets, and desktop LMS.',
      icon: MonitorSmartphone,
      badge: 'Point-of-Need'
    },
    {
      number: '06',
      id: 'gamified-learning',
      name: 'Gamified Learning & Serious Games',
      slug: '/services/elearning/gamified-learning',
      tagline: 'Tiered achievement gating, points, badges, and scenario competition.',
      description:
        'Drive intrinsic motivation and sustained knowledge retention using structured Bronze/Silver/Gold mastery paths, challenges, and leaderboards.',
      icon: Gamepad2,
      badge: 'Mastery Gating'
    },
    {
      number: '07',
      id: '360-degree',
      name: '360-Degree Interactive Learning',
      slug: '/services/elearning/360-degree',
      tagline: 'Immersive panoramic exploration of physical facilities and job sites.',
      description:
        'Transport distributed frontline employees into high-hazard industrial plants, retail stores, and clinical wards through interactive 360° visual environments.',
      icon: View,
      badge: 'Immersive Spatial'
    },
    {
      number: '08',
      id: 'content-conversion',
      name: 'Content & Flash Modernization',
      slug: '/services/elearning/content-conversion',
      tagline: 'Industrialized batch transformation of legacy Flash and slide decks to HTML5.',
      description:
        'Rescue commercial curriculum IP and legacy courses through automated Hexa Studio pipelines, ensuring zero instructional logic loss and full mobile parity.',
      icon: RefreshCw,
      badge: '7,400+ Done'
    }
  ];

  // Verified Client Proof Case Studies
  const featuredCases = [
    {
      client: 'Amazon',
      title: 'Systems Training Program for New Employee Onboarding (ATROPS)',
      slug: '/case-studies/amazon-systems-training-atrops',
      sector: 'Global Technology & Retail',
      summary: 'Storyline retail IT system simulations with tiered Bronze/Silver/Gold certification pathways.',
      metricValue: '100%',
      metricLabel: 'Simulation Fidelity'
    },
    {
      client: 'IKEA',
      title: 'Simplifying 300 Course Conversion for a European Retail Company',
      slug: '/case-studies/ikea-300-course-conversion',
      sector: 'Multinational Retail',
      summary: 'Rapid team ramp-up and Kanban production factory converting 300 courses on schedule.',
      metricValue: '300',
      metricLabel: 'Courses Converted'
    },
    {
      client: 'USC',
      title: 'Transitioning to Fully Responsive Courses with dominKnow One',
      slug: '/case-studies/usc-responsive-learning-dominknow',
      sector: 'Higher Education & Research',
      summary: 'Authoring platform evaluation and proof of concept for responsive multi-screen coursework.',
      metricValue: '100%',
      metricLabel: 'Multi-Screen Parity'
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
            <span style={{ color: '#ffffff', fontWeight: 700 }}>eLearning & Learning Experience Design</span>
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
              <div
                className="badge-pill dark"
                style={{
                  marginBottom: '1.35rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.35rem 0.9rem',
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'rgba(73, 164, 41, 0.12)',
                  border: '1px solid rgba(73, 164, 41, 0.35)',
                  color: 'var(--brand-accent-vibrant, #67C84A)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase'
                }}
              >
                <GraduationCap size={14} color="var(--brand-accent-vibrant, #67C84A)" />
                <span>eLEARNING & LEARNING EXPERIENCE DESIGN</span>
              </div>

              <h1
                style={{
                  fontSize: 'clamp(2.4rem, 4.2vw, 3.75rem)',
                  color: '#ffffff',
                  marginBottom: '1.4rem',
                  lineHeight: 1.15,
                  letterSpacing: '-0.025em',
                  fontWeight: 800
                }}
              >
                Learning experiences built for{' '}
                <span
                  style={{
                    background: 'linear-gradient(135deg, #ffffff 0%, var(--brand-accent-vibrant, #67C84A) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  how enterprises actually work.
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
                HexaLearn designs and develops scalable digital learning experiences for complex products,
                processes, systems, compliance mandates, and globally distributed workforces.
              </p>

              {/* CTAs */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <button
                  onClick={() => onOpenConsultation('eLearning Practice Consultation')}
                  className="btn btn-primary"
                  style={{ padding: '0.95rem 2.25rem', fontSize: '1rem' }}
                >
                  <span>Start a Conversation</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href="#elearning-capabilities-directory"
                  className="btn btn-secondary"
                  style={{
                    padding: '0.95rem 2rem',
                    fontSize: '1rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff'
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('elearning-capabilities-directory')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Explore eLearning Capabilities</span>
                </a>
              </div>
            </div>

            {/* Right Column: Original Ecosystem Convergence SVG */}
            <div>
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
                Enterprise learning is rarely just a content problem.
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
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
                    We bridge pedagogical <strong>learning experience design (LXD)</strong>, custom software engineering, and 
                    certified ISO quality assurance into a unified delivery model.
                  </p>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#38bdf8', fontWeight: 600 }}>
                      <CheckCircle2 size={13} color="var(--brand-accent-vibrant, #67C84A)" />
                      <span>Zero-Defect SCORM/xAPI</span>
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
                { title: 'Complex Systems & SOPs', desc: 'Proprietary enterprise software requires risk-free guided simulations, not static PDFs.', icon: Server, color: '#004593' },
                { title: 'Distributed Workforces', desc: 'Fragmented regional training creates inconsistent role readiness and compliance gaps.', icon: Network, color: '#00d2d4' },
                { title: 'Cognitive Overload', desc: 'Dense manuals overwhelm learners, resulting in rapid retention decay within 48 hours.', icon: Brain, color: '#ffcd26' },
                { title: 'Legacy Flash & Slides', desc: 'Outdated formats fail on mobile devices and cannot capture granular xAPI telemetry.', icon: FileStack, color: '#38bdf8' },
                { title: 'Regulatory Gating', desc: 'Audited industries (FDA, OSHA, SOX) demand verifiable zero-defect assessment tracking.', icon: ShieldAlert, color: '#10b981' },
                { title: 'Vendor Disconnection', desc: 'Coordinating separate instructional designers, media artists, and LMS coders creates budget drag.', icon: GitFork, color: '#67C84A' }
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
      {/* SECTION 03 — CAPABILITY MODEL (INTERACTIVE 6-STAGE ECOSYSTEM)             */}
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
              INTEGRATED ELEARNING MODEL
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
              One learning ecosystem. Multiple ways to solve it.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
              Engage HexaLearn for a single specialized capability—such as high-volume Flash modernization or
              scenario branching—or deploy an integrated multi-stage program from competency discovery to xAPI telemetry.
            </p>
          </div>

          <ElearningCapabilityModel onNavigate={onNavigate} />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 04 — PRIMARY CAPABILITIES DIRECTORY (8 CANONICAL SERVICE CARDS)   */}
      {/* ========================================================================= */}
      <section
        id="elearning-capabilities-directory"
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
              SPECIALIZED ELEARNING SERVICES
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
              Explore our eight canonical practice disciplines.
            </h2>
          </div>

          {/* 8 Distinct Service Modules Grid */}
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
      {/* SECTION 06 — EXPERIENCE THE WORK (INTERACTIVE SAMPLES & DEMO SHOWCASE)   */}
      {/* ========================================================================= */}
      <section
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '5.5rem',
          paddingBottom: '5.5rem',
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
              marginBottom: '3rem',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}
          >
            <div style={{ maxWidth: '780px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  color: 'var(--brand-primary, #49A429)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.5rem'
                }}
              >
                <Sparkles size={14} />
                <span>EXPERIENCE THE WORK</span>
              </div>
              <h2
                style={{
                  fontSize: 'clamp(2rem, 3.4vw, 2.75rem)',
                  color: 'var(--brand-navy-950, #001238)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: '0.85rem'
                }}
              >
                Don't just read about our learning capabilities. Experience them.
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
                Explore selected interactive learning experiences created by HexaLearn across software simulations, branching scenarios, gamification and modern learning formats.
              </p>
            </div>

            <div>
              <a
                href="/elearning/demos"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('/elearning/demos');
                }}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 1.75rem',
                  fontSize: '0.925rem',
                  fontWeight: 800,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  textDecoration: 'none'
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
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
            className="lxd-philosophy-grid"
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
                OUR LEARNING DESIGN PHILOSOPHY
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
                Design around the learner. Engineer for the enterprise.
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, marginBottom: '1.5rem' }}>
                Good enterprise learning is not simply information presented digitally. It is an experience
                designed around <strong>what people need to do differently after learning</strong>.
              </p>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, marginBottom: '2rem' }}>
                We synthesize adult learning principles (ADDIE, SAM, Bloom’s Revised Taxonomy) with modern product UX,
                ensuring learners are challenged with authentic scenarios, meaningful decision points, and immediate consequence feedback.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                {[
                  { title: 'Zero Waste Content', desc: 'Stripping academic fluff to focus 100% on high-consequence operational tasks.' },
                  { title: 'Cognitive Scaffolding', desc: 'Progressive disclosure preventing cognitive fatigue across complex multi-step workflows.' },
                  { title: 'Risk-Free Practice', desc: 'Simulated failure states that reinforce procedural compliance without data risk.' },
                  { title: 'Audited Parity', desc: '100% WCAG 2.1 AA accessibility conformance and multi-screen responsive parity.' }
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
              Bring in the capabilities the learning challenge actually requires.
            </h2>
            <p style={{ fontSize: '1.15rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.6, margin: 0 }}>
              eLearning projects at HexaLearn do not operate in a silo. When a solution requires bespoke LMS plugin
              development, high-fidelity 3D industrial animations, or automated ISO accessibility regression, we deploy
              synchronized talent from our five core practices under unified governance.
            </p>
          </div>

          <ConnectedDeliveryArchitecture />
        </div>
      </section>

      {/* ========================================================================= */}
      {/* SECTION 07 — ENTERPRISE TECHNOLOGY & STANDARDS (ATMOSPHERIC CLIENT SHOWCASE STYLE) */}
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
                  <span>GOVERNANCE & STANDARDS ECOSYSTEM</span>
                </div>
                <h3 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2rem)', color: 'var(--brand-navy-950, #001238)', fontWeight: 800, letterSpacing: '-0.02em', margin: 0, lineHeight: 1.25 }}>
                  Supported authoring tools, telemetry standards & LMS platforms.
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
                <span>100% Vendor-Neutral Architecture</span>
              </div>
            </div>

            {/* 4 Cards Grid - Styled with Home Client Logo Visual Language */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.5rem'
              }}
            >
              {[
                {
                  title: 'Learning Standards',
                  accent: '#004593',
                  badge: 'xAPI & SCORM',
                  icon: Binary,
                  items: [
                    'SCORM 1.2 & 2004 4th Edition',
                    'xAPI (Tin Can Architecture)',
                    'cmi5 Interoperability',
                    'LTI 1.3 / Advantage Protocol'
                  ]
                },
                {
                  title: 'Authoring Platforms',
                  accent: '#49A429',
                  badge: 'HTML5 & Rapid',
                  icon: Monitor,
                  items: [
                    'Articulate Storyline 360',
                    'Articulate Rise',
                    'dominKnow One Reflow',
                    'Hexa Studio & Custom HTML5'
                  ]
                },
                {
                  title: 'LMS & Portal Engines',
                  accent: '#00d2d4',
                  badge: 'Enterprise Hubs',
                  icon: Database,
                  items: [
                    'Moodle LMS Enterprise',
                    'Cornerstone OnDemand',
                    'Docebo / Canvas LMS',
                    'Custom Multi-Tenant Portals'
                  ]
                },
                {
                  title: 'Accessibility & Quality',
                  accent: '#ffcd26',
                  badge: 'ISO & WCAG Gates',
                  icon: ShieldCheck,
                  items: [
                    'WCAG 2.1 Level AA Compliance',
                    'Section 508 / ADA Title III',
                    'ISO 9001:2015 Quality Factory',
                    'ISO 27001:2022 Data Privacy'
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
      {/* SECTION 10 — PROOF & CLIENT CASE STUDIES (AUTHENTIC EVIDENCE)             */}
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
                eLearning delivery outcomes for global leaders.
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
            className="elearning-case-studies-grid"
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
      {/* SECTION 09 — WHY HEXALEARN FOR ENTERPRISE LEARNING (EXECUTIVE ASSURANCE)  */}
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
              Why enterprise leaders choose HexaLearn over content vendors.
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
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
                title: '15+ Years of Legacy & Enterprise Stability',
                vendorRisk: 'High vendor turnover, unvetted freelancers, and sudden agency dissolution.',
                hexalearnAssurance: 'Continuous corporate operations since 2011 with deep Fortune 500 delivery pedigrees and zero operational disruptions.',
                icon: Award,
                highlight: 'Since 2011 · Proven Track Record'
              },
              {
                num: '02',
                title: '100% Client IP & Source Code Ownership',
                vendorRisk: 'Proprietary player lock-in, recurring licensing tolls, and withheld source assets.',
                hexalearnAssurance: 'Complete unencumbered handover of all Storyline files, Figma boards, HTML5 code, and raw creative assets on milestone sign-off.',
                icon: Lock,
                highlight: 'Zero Vendor Lock-in Guarantee'
              },
              {
                num: '03',
                title: 'Dual ISO 9001 & ISO 27001 Certified Governance',
                vendorRisk: 'Informal QA testing, unsecured LMS staging servers, and GDPR/CCPA data leak risks.',
                hexalearnAssurance: 'Audited ISO 9001:2015 quality gates with enterprise-grade ISO 27001:2022 data encryption and strict NDA compliance.',
                icon: ShieldCheck,
                highlight: 'Audited Quality & Security Gates'
              },
              {
                num: '04',
                title: 'Unified Multidisciplinary Delivery Pods',
                vendorRisk: 'Coordinating separate instructional designers, 3D animators, and web coders across disparate agencies.',
                hexalearnAssurance: 'Single synchronized delivery pod integrating LXD strategists, frontend engineers, motion artists, and certified QA testers under one lead.',
                icon: Users,
                highlight: 'Single-Point Accountability'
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
                      <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950, #001238)', margin: '0.2rem 0 0.45rem', lineHeight: 1.3 }}>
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
                    <div style={{ fontSize: '0.7rem', fontWeight: 800, color: '#dc2626', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: '0.25rem' }}>
                      Conventional Vendor Risk:
                    </div>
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
                      <span>HexaLearn Delivery Assurance:</span>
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
        className="section section-dark"
        style={{
          backgroundColor: '#001238',
          backgroundImage: 'radial-gradient(ellipse 60% 50% at 50% 120%, rgba(73, 164, 41, 0.15), transparent 70%)',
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
              margin: '0 auto 1.5rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(255, 255, 255, 0.15)'
            }}
          >
            <Compass size={14} color="var(--brand-cyan-300)" />
            <span style={{ color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '0.06em' }}>
              PRACTICE CONSULTATION
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.85rem)',
              color: '#ffffff',
              marginBottom: '1.25rem',
              lineHeight: 1.2,
              fontWeight: 800
            }}
          >
            Have a learning challenge to solve?
          </h2>

          <p
            style={{
              fontSize: '1.15rem',
              color: 'var(--text-inverse-muted)',
              lineHeight: 1.6,
              marginBottom: '2.5rem'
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
              gap: '1rem'
            }}
          >
            <button
              onClick={() => onOpenConsultation('eLearning Practice Leadership Consultation')}
              className="btn btn-primary"
              style={{ padding: '0.95rem 2.25rem', fontSize: '1rem' }}
            >
              <span>Start a Conversation</span>
              <ArrowRight size={18} />
            </button>

            <button
              onClick={() => {
                if (onNavigate) {
                  onNavigate('/case-studies');
                } else {
                  window.location.href = '/case-studies';
                }
              }}
              className="btn btn-secondary"
              style={{
                padding: '0.95rem 2rem',
                fontSize: '1rem',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff'
              }}
            >
              <span>View Case Studies</span>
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
