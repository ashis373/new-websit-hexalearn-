import React, { useState, useEffect } from 'react';
import {
  Building2,
  Layers,
  Code2,
  GraduationCap,
  Palette,
  TrendingUp,
  ShieldCheck,
  Globe2,
  CheckCircle2,
  ArrowRight,
  Users,
  Lock,
  Target,
  Compass,
  Zap,
  Boxes,
  Clock,
  Award,
  ChevronRight,
  Handshake
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { useBusinessFact } from '../../services/businessFacts';
import { CorporateEcosystemHeroGraphic } from './components/CorporateEcosystemHeroGraphic';

interface AboutHexaLearnPageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

type DisciplineKey = 'elearning' | 'software' | 'qa' | 'multimedia' | 'digital';

/**
 * AboutHexaLearnPage: Refined 7-section institutional enterprise architecture
 * Visual standard calibrated against the HexaLearn Home Page with 100% responsive resilience.
 */
export const AboutHexaLearnPage: React.FC<AboutHexaLearnPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [activeDiscipline, setActiveDiscipline] = useState<DisciplineKey>('elearning');
  const yearsFact = useBusinessFact('company.experience_years');
  const clientsFact = useBusinessFact('company.enterprise_clients');
  const ipFact = useBusinessFact('legal.client_ip_ownership');
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  const baseUrl = import.meta.env.BASE_URL || '/';
  const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  useEffect(() => {
    window.scrollTo(0, 0);
    Telemetry.trackPageView('/about-hexalearn');
  }, []);

  const disciplinesData = {
    elearning: {
      name: 'eLearning & LXD',
      role: 'Instructional architecture & microlearning',
      desc: 'Custom instructional courseware, competency mapping, WCAG, ADA, and 508 compliance learning assets, scenario branching, and multi-format LMS migration engineering.',
      icon: GraduationCap,
      color: 'var(--brand-cyan-300, #00d2d4)',
      hexColor: '#00d2d4',
      link: '/services/elearning/custom-elearning',
      highlights: ['Instructional Systems Design', 'WCAG, ADA, and 508 compliance', 'SCORM & xAPI / cmi5', 'Microlearning & Branching']
    },
    software: {
      name: 'Software Engineering',
      role: 'Scalable learning platforms & cloud APIs',
      desc: 'Multi-tenant cloud LMS platforms, custom web applications, xAPI analytics pipelines, single sign-on (SSO), and secure enterprise database integrations.',
      icon: Code2,
      color: 'var(--brand-blue-500, #005bb5)',
      hexColor: '#38bdf8',
      link: '/services/software/custom-software',
      highlights: ['Custom LMS & LXP Engineering', 'Cloud-Native Architecture', 'Enterprise SSO & API Gateway', 'Real-Time Telemetry']
    },
    qa: {
      name: 'Quality Assurance',
      role: 'Automated testing, accessibility & ISO verification',
      desc: `Automated end-to-end regression testing, WCAG, ADA, and 508 compliance audits, performance load benchmarking, cross-browser validation, and ${iso9001Label} & ${iso27001Label} audited release gates.`,
      icon: ShieldCheck,
      color: 'var(--brand-accent-vibrant, #67C84A)',
      hexColor: '#67C84A',
      link: '/company/quality-security',
      highlights: ['WCAG, ADA, and 508 compliance audits', 'Automated Regression Suites', `${iso9001Label} Release Gates`, 'Cross-Device Validation']
    },
    multimedia: {
      name: 'Multimedia',
      role: 'Visual immersion & technical simulation',
      desc: 'High-precision 3D industrial animations, WebGL interactive simulations, executive video production, motion graphics, and photorealistic asset modeling.',
      icon: Palette,
      color: 'var(--brand-gold-400, #ffcd26)',
      hexColor: '#ffcd26',
      link: '/services/multimedia/video-production',
      highlights: ['Industrial 3D Animation', 'Interactive WebGL Simulations', 'Executive Video Production', 'Motion Design & VFX']
    },
    digital: {
      name: 'Digital Growth',
      role: 'Strategic content architecture & telemetry',
      desc: 'Enterprise SEO architectures, performance engineering, structured knowledge systems, content governance, and omnichannel digital telemetry pipeline reach.',
      icon: TrendingUp,
      color: 'var(--brand-green-400, #10b981)',
      hexColor: '#10b981',
      link: '/services/digital/seo-performance',
      highlights: ['Enterprise Search Architecture', 'Speed & Performance Tuning', 'Knowledge Architecture', 'Conversion & Telemetry']
    }
  };

  const enterpriseSectors = [
    'Healthcare & MedTech',
    'Banking & FinTech',
    'Enterprise Technology & SaaS',
    'Automotive & Engineering',
    'Global Logistics & Supply Chain',
    'Publishing & Higher Education'
  ];

  return (
    <div className="about-hexalearn-page" style={{ backgroundColor: 'var(--bg-primary, #ffffff)', minHeight: '100vh', color: 'var(--text-primary, #001738)', overflowX: 'hidden' }}>

      {/* ========================================================================= */}
      {/* 01. EXECUTIVE HERO: COMPANY IDENTITY & EVOLUTION LINEAGE                  */}
      {/* ========================================================================= */}
      <section className="section-dark" style={{
        background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
        color: '#ffffff',
        paddingTop: 'calc(118px + clamp(1.5rem, 3vw, 2.5rem))',
        paddingBottom: 'clamp(3.5rem, 6vw, 5rem)',
        position: 'relative',
        overflow: 'hidden'
      }}>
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

                <span>About HexaLearn</span>
              </li>
            </ol>
          </nav>

          {/* Hero Content Grid: Left Narrative + Right Evolution Lineage Graphic */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.14fr)',
              gap: 'clamp(2rem, 3.5vw, 3.5rem)',
              alignItems: 'center'
            }}
            className="why-hero-grid about-hero-grid"
          >
            {/* Left Narrative Column */}
            <div>
              {/* Eyebrow / Context */}
              <div
                style={{
                  display: 'none',
                  alignItems: 'center',
                  gap: '0.55rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: '9999px',
                  backgroundColor: 'rgba(0, 210, 212, 0.1)',
                  border: '1px solid rgba(0, 210, 212, 0.3)',
                  marginBottom: '1.25rem'
                }}
              >
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--brand-accent-vibrant, #67C84A)',
                    boxShadow: '0 0 8px #67C84A'
                  }}
                />
                <span
                  style={{
                    fontSize: '0.78rem',
                    fontWeight: 800,
                    color: 'var(--brand-cyan-300, #00d2d4)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    fontFamily: 'monospace'
                  }}
                >
                  Established 2011 · Company Evolution
                </span>
              </div>

              <h1
                className="hero-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.15rem, 3.5vw, 42.4px)',
                  lineHeight: 1.18,
                  letterSpacing: '-0.035em',
                  color: '#ffffff',
                  marginBottom: '1.25rem',
                  fontWeight: 800
                }}
              >
                <span style={{ display: 'block', marginBottom: '0.2rem' }}>
                  Built from learning
                </span>
                <span
                  style={{
                    display: 'block',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Expanded through technology
                </span>
              </h1>

              <p
                className="section-description"
                style={{
                  fontSize: 'clamp(1.05rem, 1.5vw, 19.2px)',
                  lineHeight: 1.65,
                  color: 'var(--text-inverse-muted, #94a3b8)',
                  marginBottom: '2.25rem',
                  maxWidth: '60ch'
                }}
              >
                HexaLearn has evolved from a learning-focused organization into an integrated technology and digital delivery partner, bringing learning expertise, software engineering, multimedia, digital growth, and quality assurance together under one organization.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('founder-ceo-desk');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="btn btn-primary"
                  style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
                >
                  <span>Explore our story</span>
                  <ArrowRight size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('/expertise')}
                  className="btn btn-secondary"
                  style={{
                    padding: '0.85rem 1.65rem',
                    fontSize: '15.2px',
                    fontWeight: 700,
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    borderColor: 'rgba(255, 255, 255, 0.25)',
                    color: '#ffffff'
                  }}
                >
                  <span>Explore our expertise</span>
                </button>
              </div>
            </div>
            {/* Right Architectural Evolution Graphic: Corporate Technology Ecosystem */}
            <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
              <CorporateEcosystemHeroGraphic
                onSelectPractice={(practice) => {
                  if (onNavigate) {
                    if (practice.includes('eLearning')) onNavigate('/services/elearning/custom-elearning');
                    else if (practice.includes('Software')) onNavigate('/services/software/custom-software');
                    else if (practice.includes('Multimedia')) onNavigate('/services/multimedia/video-production');
                    else if (practice.includes('Digital')) onNavigate('/services/digital/seo-performance');
                    else if (practice.includes('QA') || practice.includes('Quality')) onNavigate('/company/quality-security');
                  }
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 02. CORPORATE MISSION & STRATEGIC COMMITMENTS                             */}
      {/* ========================================================================= */}
      <section className="section" style={{ backgroundColor: 'var(--bg-primary, #ffffff)', padding: '5rem 0 3rem 0' }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.15fr 0.85fr', gap: 'clamp(2rem, 4vw, 4.5rem)', alignItems: 'flex-start' }} className="about-editorial-grid">

            {/* Left: Mission & Integrated Philosophy Statement */}
            <div>
              <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
                <Compass size={14} color="var(--brand-primary)" />
                <span>Our mission · What We Stand For</span>
              </div>

              <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.2, marginBottom: '1.25rem', letterSpacing: '-0.025em' }}>
                Building high-performance digital solutions that transform how enterprises work, learn, and grow
              </h2>

              <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                At HexaLearn, our mission is to deliver dependable digital engineering, modern learning systems, interactive media that create real and measurable value for global organizations. We combine deep technical expertise with human-centered design to solve complex business challenges with speed, precision, and complete accountability.
              </p>

              {/* Integrated Multi-Vendor Philosophy Quote */}
              <div style={{
                backgroundColor: 'var(--bg-secondary, #f8fafc)',
                borderLeft: '4px solid var(--brand-primary, #3E8F2A)',
                padding: '1.25rem 1.5rem',
                borderRadius: '0 var(--radius-md) var(--radius-md) 0',
                borderTop: '1px solid rgba(0, 18, 56, 0.05)',
                borderRight: '1px solid rgba(0, 18, 56, 0.05)',
                borderBottom: '1px solid rgba(0, 18, 56, 0.05)'
              }}>
                <p style={{ fontSize: '0.98rem', fontWeight: 600, color: 'var(--brand-navy-950, #000c22)', lineHeight: 1.6, margin: 0, fontStyle: 'italic' }}>
                  “We build digital products, cloud platforms, and learning solutions designed to scale securely, perform reliably, and remain entirely owned by our clients.”
                </p>
                <span style={{ fontSize: '0.76rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 800, display: 'block', marginTop: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.04em' }}>The HexaLearn Commitment</span>
              </div>
            </div>

            {/* Right: 3 Strategic Outcome Commitments */}
            <div style={{ borderLeft: '3px solid var(--brand-cyan-300, #00d2d4)', paddingLeft: 'clamp(1.25rem, 2.5vw, 2.5rem)' }}>
              <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
                <Target size={14} color="var(--brand-primary)" />
                <span>Strategic commitments · What we deliver</span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.35rem' }}>
                    01. End-to-end technical expertise and execution
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                    From custom cloud applications and scalable SaaS platforms to immersive visual media and digital learning ecosystems, we bring smart engineering and design capability to every stage of your digital roadmap.
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.35rem' }}>
                    02. Enterprise-grade quality and compliance
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                    Every deliverable is verified under certified {iso9001Label} &amp; {iso27001Label} standards and rigorously audited for WCAG, ADA, and 508 compliance, ensuring complete data security, accessibility, and high performance.
                  </p>
                </div>

                <div>
                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', marginBottom: '0.35rem' }}>
                    03. {yearsFact.display || '15+'} years of proven delivery and full IP ownership
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                    With over 7,290+ successful deliverables worldwide, we act as a trusted extension of your team. You retain 100% ownership of your source code and digital assets, backed by transparent communication, and predictable timelines.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. FROM THE FOUNDER & CEO'S DESK (EXECUTIVE PERSPECTIVE)                */}
      {/* ========================================================================= */}
      <section
        id="founder-ceo-desk"
        style={{
          padding: 'clamp(2rem, 4vw, 3.5rem) 0 clamp(4rem, 6vw, 5.25rem) 0',
          backgroundColor: '#ffffff',
          position: 'relative'
        }}
      >
        <div className="container-wide">
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              border: '1.5px solid #e2e8f0',
              boxShadow: '0 15px 45px -10px rgba(0, 18, 56, 0.08), 0 0 1px rgba(0, 18, 56, 0.1)',
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: 'minmax(280px, 340px) 1fr'
            }}
            className="directors-desk-grid"
          >
            {/* Left: Director / CEO Identity Card (Premium Dark Mode) */}
            <div
              style={{
                backgroundColor: '#000c22',
                background: 'linear-gradient(180deg, #000c22 0%, #001738 100%)',
                color: '#ffffff',
                padding: 'clamp(2rem, 3.5vw, 3rem)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="directors-desk-profile"
            >
              {/* Subtle background ambient aura */}
              <div
                style={{
                  position: 'absolute',
                  top: '-20%',
                  right: '-20%',
                  width: '240px',
                  height: '240px',
                  borderRadius: '50%',
                  background: 'radial-gradient(circle, rgba(0, 210, 212, 0.2) 0%, rgba(103, 200, 74, 0.08) 50%, transparent 70%)',
                  filter: 'blur(35px)',
                  pointerEvents: 'none',
                  zIndex: 0
                }}
                aria-hidden="true"
              />

              <div style={{ position: 'relative', zIndex: 1, width: '100%' }}>
                <div
                  className="badge-pill dark"
                  style={{
                    marginBottom: '1.35rem',
                    backgroundColor: 'rgba(0, 210, 212, 0.12)',
                    borderColor: 'rgba(0, 210, 212, 0.35)',
                    color: 'var(--brand-cyan-300, #00d2d4)'
                  }}
                >
                  <Award size={13} color="var(--brand-cyan-300, #00d2d4)" />
                  <span style={{ color: '#00d2d4', fontWeight: 700 }}>Leadership voice</span>
                </div>

                {/* CEO Image Container */}
                <div
                  style={{
                    width: '160px',
                    height: '160px',
                    borderRadius: '22px',
                    overflow: 'hidden',
                    border: '2.5px solid rgba(0, 210, 212, 0.55)',
                    boxShadow: '0 12px 30px rgba(0, 4, 16, 0.6), 0 0 25px rgba(0, 210, 212, 0.25)',
                    marginBottom: '1.35rem',
                    backgroundColor: '#00122e',
                    position: 'relative'
                  }}
                >
                  <img
                    src={`${cleanBaseUrl}images/satyabrata-das-CEO.jpg`}
                    alt="Satyabrata Das — Founder & CEO, HexaLearn"
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'center -135%',
                      display: 'block',
                      scale: '2',
                    }}
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (!target.dataset.triedFallback1) {
                        target.dataset.triedFallback1 = 'true';
                        target.src = 'images/satyabrata-das-CEO.jpg';
                      } else if (!target.dataset.triedFallback2) {
                        target.dataset.triedFallback2 = 'true';
                        target.src = './images/satyabrata-das-CEO.jpg';
                      } else if (!target.dataset.triedFallback3) {
                        target.dataset.triedFallback3 = 'true';
                        target.src = '/images/satyabrata-das-CEO.jpg';
                      } else {
                        target.style.display = 'none';
                      }
                    }}
                  />
                </div>

                <div style={{ fontSize: '1.32rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.25rem', letterSpacing: '-0.015em' }}>
                  SATYABRATA DAS
                </div>

                <div style={{ fontSize: '0.84rem', fontWeight: 800, color: 'var(--brand-accent-vibrant, #67C84A)', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '0.85rem' }}>
                  FOUNDER & CEO
                </div>

                <p style={{ fontSize: '0.86rem', color: '#94a3b8', lineHeight: 1.6, margin: 0 }}>
                  Steering HexaLearn’s strategic roadmap, technology innovation, and global enterprise delivery excellence.
                </p>
              </div>
            </div>

            {/* Right: CEO Thoughts & Strategic Vision Quote */}
            <div style={{ padding: 'clamp(2rem, 3.5vw, 3rem)', position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              {/* Large decorative quotation mark */}
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: '0.75rem',
                  left: '1.25rem',
                  fontSize: '5rem',
                  lineHeight: 1,
                  color: 'rgba(0, 69, 147, 0.07)',
                  fontFamily: 'Georgia, serif',
                  userSelect: 'none',
                  pointerEvents: 'none'
                }}
              >
                “
              </span>

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', fontWeight: 700, color: 'var(--brand-blue-600, #004593)', letterSpacing: '-0.01em', marginBottom: '0.65rem' }}>
                  From the Founder & CEO’s Desk
                </div>

                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary, #475569)',
                    lineHeight: 1.65,
                    marginBottom: '1rem'
                  }}
                >
                  At the helm of HexaLearn, Satya leads the company’s strategic direction and long-term vision. Driven by a commitment to combining technology expertise with innovative learning solutions, he established HexaLearn in 2011.
                </p>

                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary, #475569)',
                    lineHeight: 1.65,
                    marginBottom: '1rem'
                  }}
                >
                  His leadership acumen has been the catalyst for the firm delivering exemplary software and eLearning solutions to distinguished clients worldwide.
                </p>

                <p
                  style={{
                    fontSize: '0.95rem',
                    color: 'var(--text-secondary, #475569)',
                    lineHeight: 1.65,
                    marginBottom: '1.65rem'
                  }}
                >
                  Prior to HexaLearn, Satya defined the strategic roadmap as the Senior Vice President at Kaplan, where he was entrusted with spearheading pivotal business development ventures and strategic policymaking.
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1.5rem',
                    paddingTop: '1.15rem',
                    borderTop: '1px solid #f1f5f9',
                    flexWrap: 'wrap'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" />
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
                      Founded in 2011
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" />
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
                      Global Enterprise Delivery
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" />
                    <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
                      Client-First Leadership
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. HEXALEARN OBJECTIVES & CORE PHILOSOPHY                                */}
      {/* ========================================================================= */}
      <section className="section" style={{ padding: '4rem 0', backgroundColor: '#f8fafc', borderTop: '1px solid #edf2f7', borderBottom: '1px solid #edf2f7' }}>
        <div className="container-wide">
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(320px, 1fr) minmax(360px, 1.25fr)',
            gap: 'clamp(2.5rem, 5vw, 4.5rem)',
            alignItems: 'start'
          }} className="about-editorial-grid">

            {/* Left Column: Strategic Motto & Foundation Spotlight */}
            <div style={{ position: 'sticky', top: '100px' }}>
              <div className="badge-pill" style={{ display: 'inline-flex', marginBottom: '1rem', backgroundColor: '#ffffff' }}>
                <Target size={14} color="var(--brand-primary, #3E8F2A)" />
                <span>Our objectives · Core philosophy</span>
              </div>

              <h2 style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #000c22)',
                margin: '0 0 1.25rem 0',
                letterSpacing: '-0.025em',
                lineHeight: 1.18
              }}>
                We partner with our clients to achieve their business objectives
              </h2>

              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '1.75rem',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 30px -10px rgba(0, 12, 34, 0.05)',
                marginBottom: '1.5rem',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '4px',
                  height: '100%',
                  background: 'linear-gradient(180deg, var(--brand-primary, #3E8F2A) 0%, var(--brand-cyan-400, #00d2d4) 100%)'
                }} />

                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: '0.4rem' }}>
                  Core Corporate Motto
                </div>
                <div style={{ fontSize: 'clamp(1.25rem, 2vw, 1.5rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', letterSpacing: '-0.01em', marginBottom: '0.65rem', lineHeight: 1.3 }}>
                  "Partnering growth…"
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.65, margin: 0 }}>
                  Our organization is formed with a strong foundation that respects individual and organizational values, ensuring every engagement creates lasting mutual success.
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
                    Values-Driven
                  </span>
                </div>
             
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={16} color="var(--brand-primary, #3E8F2A)" />
                  <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
                    100% Transparent Delivery
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: 5 Objective Pillars Stack */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

              {/* Pillar 1: Employees */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '1.5rem 1.75rem',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.25rem',
                transition: 'all 0.25s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue-500, #0056b3)';
                  e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0, 86, 179, 0.1)';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(0, 86, 179, 0.08)',
                  color: 'var(--brand-blue-600, #004593)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Users size={22} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ marginBottom: '0.35rem' }}>
                    <h3 style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: 0 }}>
                      Our employees are our greatest asset
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
                    Domain specialists, learning architects, and engineers empowered in an environment of continuous learning, mutual respect, and collaborative ownership.
                  </p>
                </div>
              </div>

              {/* Pillar 2: Clients Supreme */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '1.5rem 1.75rem',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.25rem',
                transition: 'all 0.25s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-cyan-500, #0099a8)';
                  e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0, 153, 168, 0.1)';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(0, 153, 168, 0.08)',
                  color: 'var(--brand-cyan-600, #007c8a)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <ShieldCheck size={22} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ marginBottom: '0.35rem' }}>
                    <h3 style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: 0 }}>
                      Our clients are supreme
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
                    Every solution architecture and delivery sprint is structured around our client's strategic success, treating their mission-critical goals as our primary mandate.
                  </p>
                </div>
              </div>

              {/* Pillar 3: Professionalism & Work Ethics */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '1.5rem 1.75rem',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.25rem',
                transition: 'all 0.25s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-primary, #3E8F2A)';
                  e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(62, 143, 42, 0.1)';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(62, 143, 42, 0.08)',
                  color: 'var(--brand-primary, #3E8F2A)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <Award size={22} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ marginBottom: '0.35rem' }}>
                    <h3 style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: 0 }}>
                      Our professionalism & work ethics set us apart
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
                    Uncompromising integrity, rigorous compliance standards, and transparent governance across all enterprise interactions and engineering practices.
                  </p>
                </div>
              </div>

              {/* Pillar 4: Zero Surprise */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '1.5rem 1.75rem',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.25rem',
                transition: 'all 0.25s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#d97706';
                  e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(217, 119, 6, 0.1)';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(217, 119, 6, 0.08)',
                  color: '#b45309',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <CheckCircle2 size={22} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ marginBottom: '0.35rem' }}>
                    <h3 style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: 0 }}>
                      No surprise element for our clients
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
                    Predictable delivery timelines, proactive risk transparency, open communication channels, and disciplined sprint cadences with zero ambiguity.
                  </p>
                </div>
              </div>

              {/* Pillar 5: Result Driven */}
              <div style={{
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: '1.5rem 1.75rem',
                border: '1px solid #e2e8f0',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1.25rem',
                transition: 'all 0.25s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-navy-800, #0f172a)';
                  e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(15, 23, 42, 0.1)';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#e2e8f0';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}>
                <div style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(15, 23, 42, 0.08)',
                  color: 'var(--brand-navy-950, #000c22)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <TrendingUp size={22} />
                </div>
                <div style={{ flexGrow: 1 }}>
                  <div style={{ marginBottom: '0.35rem' }}>
                    <h3 style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: 0 }}>
                      Result-driven approach
                    </h3>
                  </div>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary, #475569)', lineHeight: 1.6, margin: 0 }}>
                    Measuring our performance through tangible business outcomes, heightened learner engagement, operational scale, and verifiable ROI.
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>




      {/* ========================================================================= */}
      {/* 06. INSTITUTIONAL TRUST & AUDITED COMPLIANCE LEDGER                       */}
      {/* ========================================================================= */}
      <section className="section" style={{
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        backgroundColor: 'var(--bg-primary, #ffffff)'
      }}>
        <div className="container-wide">
          <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: 'clamp(2.5rem, 5vw, 4.5rem)', alignItems: 'start' }} className="about-editorial-grid">

            {/* Left: Trust & Risk Mitigation Rationale */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left' }}>
              <div className="badge-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
                <ShieldCheck size={14} color="var(--brand-primary)" />
                <span>Enterprise governance & trust</span>
              </div>
              <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', margin: '0 0 1.25rem 0', letterSpacing: '-0.025em', lineHeight: 1.2 }}>
                Enterprise-grade governance, certified security, and transparency
              </h2>
              <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, marginBottom: '1.75rem' }}>
                Global enterprises trust HexaLearn with proprietary software IP, business-critical digital applications, and sensitive corporate data. We protect every initiative through certified quality management, enterprise-grade information security, and complete intellectual property protection.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2.25rem' }}>
                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <ShieldCheck size={22} color="var(--brand-green-500, #49A429)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                    <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>Certified quality governance:</strong> Audited {iso9001Label} processes governing custom software development, engineering release gates, and rigorous QA.
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <Lock size={22} color="var(--brand-blue-600, #004593)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                    <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>Information security & data protection:</strong> Certified {iso27001Label} safeguards, isolated code repositories, end-to-end encryption, and mutual NDA compliance.
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}>
                  <CheckCircle2 size={22} color="var(--brand-cyan-300, #00d2d4)" style={{ flexShrink: 0, marginTop: '0.15rem' }} />
                  <div style={{ fontSize: '0.92rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.55 }}>
                    <strong style={{ color: 'var(--brand-navy-950, #000c22)' }}>Universal accessibility & standards:</strong> Rigorous WCAG, ADA, and 508 compliance audits ensuring inclusive digital experiences across all platforms and devices.
                  </div>
                </div>
              </div>

              <button
                onClick={() => onNavigate('/company/quality-security')}
                className="btn btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.85rem 1.6rem',
                  borderRadius: 'var(--radius-full, 9999px)',
                  fontWeight: 700,
                  fontSize: '15.2px'
                }}
              >
                <span>Explore quality & security standards</span>
                <ArrowRight size={16} />
              </button>
            </div>

            {/* Right: Monolithic Audited Compliance Ledger */}
            <div style={{
              backgroundColor: '#000e26',
              borderRadius: '20px',
              border: '1.5px solid rgba(0, 69, 147, 0.4)',
              boxShadow: '0 20px 50px rgba(0, 12, 34, 0.18)',
              overflow: 'hidden'
            }}>
              {/* Ledger Terminal Header */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.5rem 1rem',
                padding: '1.1rem clamp(1rem, 3vw, 1.6rem)',
                backgroundColor: 'rgba(0, 23, 56, 0.95)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                  <div style={{ width: '8px', height: '8px', flexShrink: 0, borderRadius: '50%', backgroundColor: '#67C84A', boxShadow: '0 0 8px #67C84A' }} />
                  <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Audited compliance ledger
                  </span>
                </div>
                <span style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--brand-cyan-300, #00d2d4)', letterSpacing: '0.05em' }}>
                  ACTIVE AUDIT STATUS
                </span>
              </div>

              {/* 4 Audited Rows Stack */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>

                {/* ISO 9001 */}
                <div style={{ padding: '1.35rem 1.6rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <div>
                    <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '1rem', marginBottom: '0.2rem' }}>{iso9001Label}</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Certified quality management & delivery governance</div>
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '4px 10px', borderRadius: '6px', backgroundColor: 'rgba(103, 200, 74, 0.15)', color: '#67C84A', border: '1px solid rgba(103, 200, 74, 0.3)', whiteSpace: 'nowrap' }}>
                    CERTIFIED
                  </span>
                </div>

                {/* ISO/IEC 27001 */}
                <div style={{ padding: '1.35rem 1.6rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <div>
                    <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '1rem', marginBottom: '0.2rem' }}>{iso27001Label}</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Certified information security management system & enterprise data protection</div>
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '4px 10px', borderRadius: '6px', backgroundColor: 'rgba(103, 200, 74, 0.15)', color: '#67C84A', border: '1px solid rgba(103, 200, 74, 0.3)', whiteSpace: 'nowrap' }}>
                    CERTIFIED
                  </span>
                </div>

                {/* WCAG, ADA, and 508 compliance */}
                <div style={{ padding: '1.35rem 1.6rem', borderBottom: '1px solid rgba(255, 255, 255, 0.06)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <div>
                    <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '1rem', marginBottom: '0.2rem' }}>WCAG, ADA, and 508 compliance</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Universal accessibility audits & assistive tech validation</div>
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '4px 10px', borderRadius: '6px', backgroundColor: 'rgba(0, 210, 212, 0.15)', color: 'var(--brand-cyan-300, #00d2d4)', border: '1px solid rgba(0, 210, 212, 0.3)', whiteSpace: 'nowrap' }}>
                    VERIFIED
                  </span>
                </div>

                {/* 100% Client IP */}
                <div style={{ padding: '1.35rem 1.6rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
                  <div>
                    <div style={{ fontWeight: 800, color: '#ffffff', fontSize: '1rem', marginBottom: '0.2rem' }}>100% Client IP ownership</div>
                    <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Complete source code transfer, custom assets, and zero vendor <br></br>lock-in</div>
                  </div>
                  <span style={{ fontSize: '0.72rem', fontWeight: 800, padding: '4px 10px', borderRadius: '6px', backgroundColor: 'rgba(255, 205, 38, 0.15)', color: 'var(--brand-gold-400, #ffcd26)', border: '1px solid rgba(255, 205, 38, 0.3)', whiteSpace: 'nowrap' }}>
                    GUARANTEED
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 07. ENTERPRISE CONSULTATIVE CTA                                           */}
      {/* ========================================================================= */}
      <section className="section-dark" style={{ padding: '5rem 0', background: 'linear-gradient(135deg, var(--brand-navy-900, #001738) 0%, var(--brand-navy-950, #000c22) 100%)', color: '#ffffff', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Subtle Ambient Glow */}
        <div style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, var(--brand-accent) 0%, transparent 70%)',
          opacity: 0.12,
          filter: 'blur(60px)',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1, maxWidth: '840px', margin: '0 auto' }}>
          <div className="badge-pill dark" style={{ margin: '0 auto 1.25rem' }}>
            <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
            <span>DIRECT PRACTICE ALIGNMENT</span>
          </div>

          <h2 style={{ fontSize: 'clamp(2rem, 3.4vw, 2.75rem)', fontWeight: 800, marginBottom: '1.25rem', letterSpacing: '-0.025em', color: '#ffffff', lineHeight: 1.2 }}>
            Ready to partner with an integrated learning technology leader?
          </h2>

          <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, maxWidth: '800px', margin: '0 auto 2.5rem' }}>
            Bring your learning, technology, or workforce capability roadmap to the teams that can architect, build, and scale it with you.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1.25rem', flexWrap: 'wrap' }} className="hero-buttons-wrap">
            <button
              onClick={() => onOpenConsultation('Strategic Consultation via About Page')}
              className="btn btn-primary"
              style={{
                padding: '0.85rem 2rem',
                fontSize: '15.2px',
                fontWeight: 700,
                gap: '0.65rem'
              }}
            >
              <span>Schedule strategic consultation</span>
              <ArrowRight size={18} color="#ffffff" strokeWidth={2.2} />
            </button>

            <button
              onClick={() => onNavigate('/case-studies')}
              className="btn btn-secondary"
              style={{
                padding: '0.85rem 1.75rem',
                fontSize: '15.2px',
                fontWeight: 700,
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                borderColor: 'rgba(255, 255, 255, 0.25)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.14)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
                e.currentTarget.style.transform = 'translateY(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Explore verified case studies</span>
            </button>
          </div>
        </div>
      </section>

      <style>{`
        /* Safe right clearance for 720px - 1024px devices */
        @media (min-width: 720px) and (max-width: 1024px) {
          .about-hexalearn-page .container-wide {
            padding-right: 3.75rem !important;
            padding-left: clamp(1.25rem, 2.5vw, 2rem) !important;
            box-sizing: border-box !important;
          }
          .about-hero-grid .section-description {
            margin-bottom: 1.5rem !important;
          }
        }

        @media (max-width: 1024px) {
          .about-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.25rem !important;
          }
          .corporate-ecosystem-hero-graphic {
            max-width: 640px !important;
            margin: 0 auto !important;
          }
          .directors-desk-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .directors-desk-profile {
            border-right: none !important;
            border-bottom: 1px solid #e2e8f0 !important;
            padding-right: 0 !important;
            padding-bottom: 1.75rem !important;
          }
          .about-tier-grid {
            grid-template-columns: 1fr !important;
            gap: 1.75rem !important;
          }
          .about-editorial-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .about-metric-rail {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
          }
          .metric-rail-item {
            padding: 0 !important;
            border-right: none !important;
          }
        }
        @media (max-width: 640px) {
          .about-metric-rail {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
        }
      `}</style>

    </div>
  );
};
