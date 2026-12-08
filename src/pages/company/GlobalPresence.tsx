import React, { useState, useEffect } from 'react';
import {
  Globe2,
  MapPin,
  Clock,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ShieldCheck,
  Compass,
  MessageSquare,
  Lock,
  FileText,
  Phone,
  Mail,
  Users,
  Building2,
  Sparkles,
  Zap,
  Award
} from 'lucide-react';
import { Telemetry } from '../../services/telemetry';
import { CompanyLogo } from '../../components/ui/CompanyLogo';
import { APPROVED_CLIENT_ORGANIZATIONS } from '../../data/clientOrganizations';
import { HexaLearnGlobalReachGraphic } from '../../components/ui/HexaLearnGlobalReachGraphic';
import { useBusinessFact } from '../../services/businessFacts';

interface GlobalPresencePageProps {
  onOpenConsultation: (topic: string) => void;
  onNavigate: (route: string) => void;
}

interface RegionalMarket {
  id: string;
  region: string;
  focus: string;
  description: string;
  collaborationPoints: string[];
  keySectors: string[];
  clientIds: string[];
}

const REGIONAL_MARKETS: RegionalMarket[] = [
  {
    id: 'india',
    region: 'India',
    focus: 'Global Central Delivery & Enterprise Innovation Hub',
    description: 'Our state-of-the-art innovation and global delivery facilities in Bhubaneswar and Noida anchor round-the-clock instructional design, custom software engineering, and multi-tier quality assurance for domestic and international enterprises.',
    collaborationPoints: [
      'Centralized engineering and instructional design centers of excellence with 15+ years of institutional pedigree.',
      'ISO 9001:2015 process compliance & ISO/IEC 27001:2022 certified secure infrastructure with isolated client networks.',
      'High-velocity pod scalability delivering custom LMS platforms, AI integrations, 3D simulations, and courseware conversions.'
    ],
    keySectors: ['Enterprise Tech & SaaS', 'Banking & Financial Services (BFSI)', 'Higher Ed & Professional Services', 'Healthcare & Manufacturing'],
    clientIds: ['hcl', 'mphasis', 'acg', 'navala', 'paktolus', 'dxc', 'canon', 'signify']
  },
  {
    id: 'north-america',
    region: 'North America',
    focus: 'Enterprise Scale & Platform Architecture',
    description: 'Extensive delivery track record working with enterprise leaders, instructional teams, and technology executives across the United States and Canada.',
    collaborationPoints: [
      'Dedicated overlap windows aligned to EST, CST, and PST business hours for live sprint standups and reviews.',
      'Custom learning platform development, courseware modernization, and complex system integrations.',
      'Compliance with US data security, ISO/IEC 27001:2022 data isolation, and accessibility standards (WCAG, ADA, and 508 compliance).'
    ],
    keySectors: ['Healthcare & Medical Technology', 'Higher Education & Publishing', 'Financial Services & SaaS', 'Retail & Aviation'],
    clientIds: ['aws', 'google', 'bofa', 'amazon', 'snapchat', 'canon', 'usc', 'wake-forest', 'citi-program', 'canadian-tire', 'contentful', 'equifax', 'dxc', 'medtronic', 'wiley', 'jnj', 'delta', 'briggs-stratton', 'ecolab', 'convatec', 'owens-corning', 'intellum', 'ensono', 'great-minds', 'singularity', 'dominknow', 'par', 'wgbh', 'xo-communications', 'crossmatch', 'leading-re', 'morehouse', 'kaplan', 'dunkin', 'nrf', 'committee-children', 'westchester', 'hollister', 'jeppesen', 'caa-ama', 'rescare', 'aaa', 'brauns', 'clermont-trust', 'rachel-cho', 'strativa']
  },
  {
    id: 'emea',
    region: 'EMEA',
    focus: 'Multi-Language Rollouts, Digital Media & Bilingual Learning',
    description: 'Multi-year relationships with European, Middle Eastern, and African organizations requiring structured instructional design, localized multi-language learning, RTL Arabic/English engineering, and strict data governance.',
    collaborationPoints: [
      'Synchronous morning and afternoon collaboration windows with UK, European, and Middle East project leads.',
      'Bilingual RTL Arabic/English interface engineering and cultural localization for GCC government and private entities.',
      'Full compliance with GDPR privacy guidelines, ISO/IEC 27001:2022 security, and international learning standards (SCORM & xAPI / cmi5).'
    ],
    keySectors: ['Global Retail & Consumer Goods', 'Pharmaceuticals & Health', 'Government & International Agencies', 'Automotive & Energy'],
    clientIds: ['ikea', 'heineken', 'gsk', 'sanofi', 'maersk-training', 'signify', 'university-vaasa', 'elemis', 'bat', 'mercedes', 'hsbc', 'loreal', 'pandora', 'sephora', 'jaguar', 'boning', 'omniplex', 'steiner', 'sia', 'hogan-lovells', 'iaea', 'un-habitat', 'ocha', 'goldman-sachs']
  },
  {
    id: 'apac',
    region: 'APAC',
    focus: 'High-Scale Learning & Modernization',
    description: 'Supporting high-volume courseware conversion, mobile-first learning applications, and quality assurance for distributed workforces across the Asia-Pacific region including Japan, Australia, Singapore, and the Philippines.',
    collaborationPoints: [
      'High-velocity production workflows for large-scale enterprise training catalogs and mobile-first microlearning.',
      'Multi-device, cross-browser, and accessible learning design for diverse multilingual learner bases.',
      'Direct coordination with regional L&D and technology teams across Singapore, Australia, Japan, Philippines, and Southeast Asia.'
    ],
    keySectors: ['Technology & Software', 'Commercial Banking', 'Automotive & Manufacturing', 'Public Health & Development'],
    clientIds: ['nissan', 'eastwest-bank', 'adb', 'assist-asia', 'doh-philippines', 'agate', 'amee', 'viterra', 'hussmann', 'assisted-lifting']
  }
];

export const GlobalPresencePage: React.FC<GlobalPresencePageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [activeRegion, setActiveRegion] = useState<string>('india');
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  // Responsive rotation window: 12 cards on desktop (4x3 = 3 rows), 6 cards on mobile (2x3 = 3 rows)
  const [isMobile, setIsMobile] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.innerWidth <= 640;
    }
    return false;
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const [clientPageIndex, setClientPageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const itemsPerPage = isMobile ? 6 : 12;
  const totalPages = Math.ceil(APPROVED_CLIENT_ORGANIZATIONS.length / itemsPerPage);

  useEffect(() => {
    if (clientPageIndex >= totalPages) {
      setClientPageIndex(0);
    }
  }, [totalPages, clientPageIndex]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches || isPaused) return;

    const timer = setInterval(() => {
      setClientPageIndex((prev) => (prev + 1) % totalPages);
    }, 6000);

    return () => clearInterval(timer);
  }, [totalPages, isPaused]);

  const currentVisibleClients = APPROVED_CLIENT_ORGANIZATIONS.slice(
    clientPageIndex * itemsPerPage,
    (clientPageIndex + 1) * itemsPerPage
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    Telemetry.trackPageView('/global-reach');
  }, []);

  const selectedRegion = REGIONAL_MARKETS.find(r => r.id === activeRegion) || REGIONAL_MARKETS[0];

  const handleScrollToRegionalMatrix = () => {
    const el = document.getElementById('regional-markets-matrix');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="global-presence-wrapper" style={{ backgroundColor: '#ffffff', color: 'var(--text-primary, #001738)', overflowX: 'hidden' }}>

      {/* ========================================================================= */}
      {/* 01. PREMIER COMMAND-CENTER HERO: GLOBAL CLIENT REACH & NETWORK GRAPHIC    */}
      {/* ========================================================================= */}
      <section className="section-dark" style={{
        background: 'linear-gradient(180deg, var(--brand-navy-950, #000c22) 0%, var(--brand-navy-900, #001738) 100%)',
        color: '#ffffff',
        paddingTop: 'calc(118px + clamp(1.25rem, 2.5vw, 2.5rem))',
        paddingBottom: 'clamp(3.5rem, 5vw, 4.5rem)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(0, 210, 212, 0.2)'
      }}>
        {/* Ambient Top Radial Flares */}
        <div style={{
          position: 'absolute',
          top: '-15%',
          right: '5%',
          width: '550px',
          height: '550px',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.12) 0%, rgba(0, 12, 34, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />
        <div style={{
          position: 'absolute',
          bottom: '5%',
          left: '-5%',
          width: '450px',
          height: '450px',
          background: 'radial-gradient(circle, rgba(0, 69, 147, 0.15) 0%, rgba(0, 12, 34, 0) 70%)',
          pointerEvents: 'none',
          zIndex: 0
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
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

              <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />

              {/* Company Parent */}
              <li>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    color: 'rgba(255, 255, 255, 0.72)',
                    fontWeight: 600,
                    letterSpacing: '0.02em'
                  }}
                >
                  Company
                </span>
              </li>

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
                  letterSpacing: '0.02em'
                }}
              >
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
                <span>Global client reach</span>
              </li>
            </ol>
          </nav>

          {/* Hero Content Grid: Left Narrative + Right Animated Vector Line Graphics */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.05fr 1fr',
              gap: 'clamp(2rem, 3.5vw, 3.5rem)',
              alignItems: 'center'
            }}
            className="global-hero-grid"
          >
            {/* Left Narrative Column */}
            <div>
              {/* H1 Primary Headline */}
              <h1 style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                marginBottom: '1.35rem',
                letterSpacing: '-0.03em',
                color: '#ffffff'
              }}>
                Delivering learning technology and digital solutions{' '}
                <span style={{
                  display: 'block',
                  background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  marginTop: '0.35rem'
                }}>
                  Across global markets
                </span>
              </h1>

              {/* Authoritative Narrative (Sub Description) */}
              <p style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                lineHeight: 1.65,
                color: 'var(--text-inverse-muted, #94a3b8)',
                marginBottom: '2.25rem',
                maxWidth: '620px'
              }}>
                We collaborate with organizations across India, North America, EMEA, and APAC delivering rigorous engineering, seamless time zone aligned collaboration, and 100% client IP ownership.
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  onClick={() => onOpenConsultation('Global Client Reach Leadership Consultation')}
                  className="btn btn-primary"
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
                  onClick={handleScrollToRegionalMatrix}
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
                  <span>Explore regional hubs</span>

                </button>
              </div>
            </div>

            {/* Right Column: Animated Global Vector Line Graphics Blueprint */}
            <div>
              <HexaLearnGlobalReachGraphic
                selectedRegionId={activeRegion}
                onSelectRegion={(regId) => setActiveRegion(regId)}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 02. POSITIONING: CENTRALIZED IN INDIA. DELIVERING GLOBALLY.               */}
      {/* ========================================================================= */}
      <section style={{ padding: '5rem 0', backgroundColor: '#ffffff' }}>
        <div className="container-wide">
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.3fr',
            gap: 'clamp(2rem, 4vw, 4rem)',
            alignItems: 'center'
          }} className="truth-narrative-grid">
            <div>
              <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
                <Globe2 size={14} color="var(--brand-primary)" />
                <span>Global delivery · Centralized in India</span>
              </div>
              <h2 style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: 'var(--brand-navy-950, #000c22)',
                fontWeight: 800,
                lineHeight: 1.2,
                margin: '0 0 1.25rem 0',
                letterSpacing: '-0.025em'
              }}>
                Centralized in India<br />engineered for global standards
              </h2>

              <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: 0 }}>
                We believe true international capability is built through disciplined execution, clear communication, and the ability to align with complex enterprise workflows across time zones.
              </p>
            </div>

            <div style={{
              backgroundColor: 'var(--bg-secondary, #f8fafc)',
              borderRadius: '12px',
              border: '1px solid var(--border-light, #e2e8f0)',
              padding: 'clamp(1.5rem, 2.5vw, 2.25rem)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'rgba(0, 69, 147, 0.08)', color: 'var(--brand-blue-600, #004593)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800, flexShrink: 0 }}>01</div>
                <div>
                  <strong style={{ color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>Time zone aligned collaboration</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: '0.2rem 0 0 0' }}>
                    Scheduled overlap hours ensure regular standups, requirements workshops, and project reviews take place during your normal working day.
                  </p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'rgba(0, 69, 147, 0.08)', color: 'var(--brand-blue-600, #004593)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800, flexShrink: 0 }}>02</div>
                <div>
                  <strong style={{ color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>Direct communication</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: '0.2rem 0 0 0' }}>You communicate directly with the writers, designers, engineers, testers, and project managers building your solution without unnecessary layers.</p>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'rgba(0, 69, 147, 0.08)', color: 'var(--brand-blue-600, #004593)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 800, flexShrink: 0 }}>03</div>
                <div>
                  <strong style={{ color: 'var(--brand-navy-950, #000c22)', fontSize: '0.95rem' }}>Consistent quality & security</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: '0.2rem 0 0 0' }}>
                    All work is developed in our {iso9001Label} &amp; {iso27001Label} certified facilities, ensuring strict data confidentiality, IP protection, and uniform testing standards.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 03. HOW WE COLLABORATE ACROSS BORDERS (INTERACTIVE LINE GRAPHIC FLOW)     */}
      {/* ========================================================================= */}
      <section style={{
        padding: '5rem 0',
        backgroundColor: '#000c22',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle background circuit grid */}
        <div style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(0, 69, 147, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 69, 147, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px',
          opacity: 0.6,
          pointerEvents: 'none'
        }} />

        {/* Ambient Top Aurora Glow */}
        <div style={{
          position: 'absolute',
          top: '-120px',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '800px',
          height: '350px',
          background: 'radial-gradient(ellipse at center, rgba(0, 210, 212, 0.15) 0%, rgba(0, 69, 147, 0.25) 45%, transparent 75%)',
          filter: 'blur(50px)',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Section Header */}
          <div className="section-header" style={{ maxWidth: '820px', margin: '0 auto 3.5rem', textAlign: 'center' }}>
            <div className="badge-pill dark" style={{ margin: '0 auto 1.25rem', textAlign: 'left' }}>
              <Compass size={14} color="var(--brand-cyan-300)" style={{ flexShrink: 0 }} />
              <span>Collaboration architecture · Seamless cross-border delivery</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: '#ffffff',
              fontWeight: 800,
              margin: '0 0 1.25rem 0',
              letterSpacing: '-0.025em',
              lineHeight: 1.2
            }}>
              How HexaLearn collaborates across borders
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, margin: '0 auto', maxWidth: '780px' }}>
              Distance becomes invisible through structured communication cadences, shared engineering workspaces, and direct practitioner accountability across all international time zones.
            </p>
          </div>

          {/* Connected 4-Stage Collaboration Pipeline */}
          <div style={{ position: 'relative' }}>
            {/* Top Glowing Process Track (Desktop) */}
            <div className="collaboration-timeline-bar">
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '12.5%',
                  right: '12.5%',
                  height: '2px',
                  background: 'linear-gradient(90deg, #00d2d4 0%, #38bdf8 33%, #67C84A 66%, #ffcd26 100%)',
                  transform: 'translateY(-50%)',
                  zIndex: 0,
                  opacity: 0.7
                }}
              />
              {[
                { stage: '01', title: 'OVERLAP', color: '#00d2d4' },
                { stage: '02', title: 'ASYNCHRONOUS', color: '#38bdf8' },
                { stage: '03', title: 'GOVERNANCE', color: '#67C84A' },
                { stage: '04', title: 'SPECIALIST', color: '#ffcd26' }
              ].map((step, idx) => (
                <div
                  key={`step-node-${idx}`}
                  style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    position: 'relative',
                    zIndex: 1
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      backgroundColor: 'var(--brand-navy-950, #000c22)',
                      padding: '0.35rem 0.85rem',
                      borderRadius: '20px',
                      border: `1.5px solid ${step.color}`,
                      boxShadow: `0 0 15px ${step.color}40`
                    }}
                  >
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: step.color,
                        boxShadow: `0 0 8px ${step.color}`
                      }}
                    />
                    <span style={{ fontSize: '0.72rem', fontFamily: 'var(--font-sans)', fontWeight: 800, letterSpacing: '0.06em', color: '#ffffff' }}>
                      STAGE {step.stage}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* 4 Connected Modern Glass Cards */}
            <div className="collaboration-stages-grid">
              {/* Stage 01 - Cyan Accent */}
              <div
                className="collab-stage-card collab-stage-card-1"
                style={{
                  backgroundColor: 'rgba(0, 24, 60, 0.75)',
                  border: '1.5px solid rgba(0, 210, 212, 0.28)',
                  borderRadius: '16px',
                  padding: '1.75rem 1.5rem',
                  position: 'relative',
                  backdropFilter: 'blur(12px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: '0 10px 30px rgba(0, 8, 24, 0.5)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = '#00d2d4';
                  e.currentTarget.style.boxShadow = '0 18px 40px rgba(0, 210, 212, 0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'rgba(0, 210, 212, 0.28)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 8, 24, 0.5)';
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(0, 210, 212, 0.15)',
                        border: '1px solid rgba(0, 210, 212, 0.35)',
                        color: '#00d2d4',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 15px rgba(0, 210, 212, 0.15)'
                      }}
                    >
                      <Clock size={22} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 800,
                        letterSpacing: '0.05em',
                        color: '#00d2d4',
                        backgroundColor: 'rgba(0, 210, 212, 0.12)',
                        border: '1px solid rgba(0, 210, 212, 0.3)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px'
                      }}
                    >
                      3-5 HRS OVERLAP
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.65rem 0', letterSpacing: '-0.01em' }}>
                    Scheduled overlap hours
                  </h3>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
                    Tailored daily overlap windows aligned to EST, CST, GMT, or APAC time zones for live sprint standups, sprint reviews, and direct design collaboration.
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
                    <CheckCircle2 size={14} color="#00d2d4" />
                    <span>Real-time daily sync windows</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
                    <CheckCircle2 size={14} color="#00d2d4" />
                    <span>Live joint whiteboard sessions</span>
                  </div>
                </div>
              </div>

              {/* Stage 02 - Sky Blue Accent */}
              <div
                className="collab-stage-card collab-stage-card-2"
                style={{
                  backgroundColor: 'rgba(0, 24, 60, 0.75)',
                  border: '1.5px solid rgba(56, 189, 248, 0.28)',
                  borderRadius: '16px',
                  padding: '1.75rem 1.5rem',
                  position: 'relative',
                  backdropFilter: 'blur(12px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: '0 10px 30px rgba(0, 8, 24, 0.5)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = '#38bdf8';
                  e.currentTarget.style.boxShadow = '0 18px 40px rgba(56, 189, 248, 0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'rgba(56, 189, 248, 0.28)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 8, 24, 0.5)';
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(56, 189, 248, 0.15)',
                        border: '1px solid rgba(56, 189, 248, 0.35)',
                        color: '#38bdf8',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 15px rgba(56, 189, 248, 0.15)'
                      }}
                    >
                      <MessageSquare size={22} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 800,
                        letterSpacing: '0.05em',
                        color: '#38bdf8',
                        backgroundColor: 'rgba(56, 189, 248, 0.12)',
                        border: '1px solid rgba(56, 189, 248, 0.3)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px'
                      }}
                    >
                      ASYNC CADENCE
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.65rem 0', letterSpacing: '-0.01em' }}>
                    Transparent async engine
                  </h3>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
                    Structured asynchronous status summaries, shared Jira/Trello sprint boards, and recorded video demos keep all stakeholders updated without meeting fatigue.
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
                    <CheckCircle2 size={14} color="#38bdf8" />
                    <span>Transparent sprint velocity boards</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
                    <CheckCircle2 size={14} color="#38bdf8" />
                    <span>Asynchronous video walkthroughs</span>
                  </div>
                </div>
              </div>

              {/* Stage 03 - Emerald Green Accent */}
              <div
                className="collab-stage-card collab-stage-card-3"
                style={{
                  backgroundColor: 'rgba(0, 24, 60, 0.75)',
                  border: '1.5px solid rgba(103, 200, 74, 0.28)',
                  borderRadius: '16px',
                  padding: '1.75rem 1.5rem',
                  position: 'relative',
                  backdropFilter: 'blur(12px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: '0 10px 30px rgba(0, 8, 24, 0.5)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = '#67C84A';
                  e.currentTarget.style.boxShadow = '0 18px 40px rgba(103, 200, 74, 0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'rgba(103, 200, 74, 0.28)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 8, 24, 0.5)';
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(103, 200, 74, 0.15)',
                        border: '1px solid rgba(103, 200, 74, 0.35)',
                        color: '#67C84A',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 15px rgba(103, 200, 74, 0.15)'
                      }}
                    >
                      <Users size={22} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 800,
                        letterSpacing: '0.05em',
                        color: '#67C84A',
                        backgroundColor: 'rgba(103, 200, 74, 0.12)',
                        border: '1px solid rgba(103, 200, 74, 0.3)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px'
                      }}
                    >
                      SINGLE LEAD
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.65rem 0', letterSpacing: '-0.01em' }}>
                    Single accountable lead
                  </h3>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
                    Every engagement is anchored by a seasoned project director who owns milestone delivery, QA fidelity, security governance, and client satisfaction.
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
                    <CheckCircle2 size={14} color="#67C84A" />
                    <span>Dedicated delivery director</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
                    <CheckCircle2 size={14} color="#67C84A" />
                    <span>Executive steering & milestone reviews</span>
                  </div>
                </div>
              </div>

              {/* Stage 04 - Gold Accent */}
              <div
                className="collab-stage-card collab-stage-card-4"
                style={{
                  backgroundColor: 'rgba(0, 24, 60, 0.75)',
                  border: '1.5px solid rgba(255, 205, 38, 0.28)',
                  borderRadius: '16px',
                  padding: '1.75rem 1.5rem',
                  position: 'relative',
                  backdropFilter: 'blur(12px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  boxShadow: '0 10px 30px rgba(0, 8, 24, 0.5)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.borderColor = '#ffcd26';
                  e.currentTarget.style.boxShadow = '0 18px 40px rgba(255, 205, 38, 0.35)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'rgba(255, 205, 38, 0.28)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0, 8, 24, 0.5)';
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(255, 205, 38, 0.15)',
                        border: '1px solid rgba(255, 205, 38, 0.35)',
                        color: '#ffcd26',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 0 15px rgba(255, 205, 38, 0.15)'
                      }}
                    >
                      <Zap size={22} />
                    </div>
                    <span
                      style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-sans)',
                        fontWeight: 800,
                        letterSpacing: '0.05em',
                        color: '#ffcd26',
                        backgroundColor: 'rgba(255, 205, 38, 0.12)',
                        border: '1px solid rgba(255, 205, 38, 0.3)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '6px'
                      }}
                    >
                      ZERO BARRIERS
                    </span>
                  </div>

                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', margin: '0 0 0.65rem 0', letterSpacing: '-0.01em' }}>
                    Direct specialist access
                  </h3>

                  <p style={{ fontSize: '0.88rem', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.6, margin: '0 0 1.25rem 0' }}>
                    When complex instructional or technical questions arise, your team works directly with our designers, engineers, testers and project managers.
                  </p>
                </div>

                <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.08)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
                    <CheckCircle2 size={14} color="#ffcd26" />
                    <span>Direct engineer-to-engineer sync</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.78rem', color: '#cbd5e1', fontWeight: 600 }}>
                    <CheckCircle2 size={14} color="#ffcd26" />
                    <span>Rapid iterative prototyping</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Enterprise Governance & Delivery Assurance Banner */}
              <div
                style={{
                  backgroundColor: 'rgba(0, 14, 38, 0.85)',
                  border: '1px solid rgba(0, 210, 212, 0.25)',
                  borderRadius: '14px',
                  padding: '1.25rem clamp(1.1rem, 3vw, 1.75rem)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '1.25rem',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.4)'
                }}
              >
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    flexShrink: 0,
                    borderRadius: '10px',
                    backgroundColor: 'rgba(0, 210, 212, 0.15)',
                    border: '1px solid rgba(0, 210, 212, 0.35)',
                    color: '#00d2d4',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#ffffff' }}>
                    Enterprise governance & delivery assurance
                  </div>
                  <div style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.65)' }}>
                    Guaranteed IP transfer, certified information security, and verified accessibility on every deliverable.
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700 }}>
                  <Lock size={14} color="#00d2d4" />
                  <span>100% Client IP Ownership</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700 }}>
                  <Building2 size={14} color="#38bdf8" />
                  <span>{iso27001Label} Security Standard</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.8rem', color: '#cbd5e1', fontWeight: 700 }}>
                  <Award size={14} color="#67C84A" />
                  <span>WCAG, ADA, and 508 compliance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. INTERNATIONAL CLIENT EXPERIENCE (4 ROWS OF SERVED ORGANIZATIONS)      */}
      {/* ========================================================================= */}
      <section id="regional-markets-matrix" style={{ padding: '5rem 0', backgroundColor: '#ffffff', position: 'relative', overflow: 'hidden' }}>
        <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
          {/* Section Header */}
          <div className="section-header" style={{ maxWidth: '820px', margin: '0 auto 3.5rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 1.25rem' }}>
              <MapPin size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>Global reach · International client delivery</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: 'var(--brand-navy-950, #000c22)',
              fontWeight: 800,
              margin: '0 0 1.25rem 0',
              letterSpacing: '-0.025em',
              lineHeight: 1.2
            }}>
              Experience across global markets
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: '0 auto', maxWidth: '780px' }}>
              Practical delivery experience supporting the communication habits, working hours, and industry standards of each region.
            </p>
          </div>

          {/* Curated Enterprise Organizations 4-Row Showcase (4x4 on Desktop, 2x4 on Mobile) */}
          <div
            style={{
              position: 'relative',
              maxWidth: '1160px',
              margin: '0 auto 1.75rem',
              zIndex: 1
            }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '1.25rem',
                alignItems: 'stretch'
              }}
              className="trust-clients-grid"
            >
              {currentVisibleClients.map((client) => {
                const accentColor = client.accent || 'var(--brand-primary, #3E8F2A)';

                return (
                  <div
                    key={client.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '1.75rem 1.25rem 1.25rem',
                      backgroundColor: '#ffffff',
                      borderRadius: '16px',
                      border: '1.5px solid rgba(0, 69, 147, 0.11)',
                      boxShadow: '0 4px 20px rgba(0, 45, 120, 0.04)',
                      position: 'relative',
                      transition: 'all 0.32s cubic-bezier(0.16, 1, 0.3, 1)',
                      minHeight: '185px',
                      overflow: 'hidden'
                    }}
                    className="trust-client-item"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.borderColor = accentColor;
                      e.currentTarget.style.boxShadow = `0 16px 36px rgba(0, 45, 120, 0.1), 0 0 28px ${accentColor}28`;
                      const flare = e.currentTarget.querySelector('.corner-aurora-flare') as HTMLElement;
                      if (flare) {
                        flare.style.opacity = '0.95';
                        flare.style.transform = 'scale(1.2)';
                      }
                      const lightBar = e.currentTarget.querySelector('.corner-light-bar') as HTMLElement;
                      if (lightBar) {
                        lightBar.style.opacity = '1';
                        lightBar.style.transform = 'scaleX(1)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.11)';
                      e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 45, 120, 0.04)';
                      const flare = e.currentTarget.querySelector('.corner-aurora-flare') as HTMLElement;
                      if (flare) {
                        flare.style.opacity = '0.45';
                        flare.style.transform = 'scale(1)';
                      }
                      const lightBar = e.currentTarget.querySelector('.corner-light-bar') as HTMLElement;
                      if (lightBar) {
                        lightBar.style.opacity = '0.35';
                        lightBar.style.transform = 'scaleX(0.7)';
                      }
                    }}
                  >
                    {/* Atmospheric Top-Right Aurora Spread Glow */}
                    <div
                      className="corner-aurora-flare"
                      style={{
                        position: 'absolute',
                        top: '-25px',
                        right: '-25px',
                        width: '110px',
                        height: '110px',
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${accentColor} 0%, ${accentColor}33 45%, transparent 70%)`,
                        filter: 'blur(16px)',
                        opacity: 0.45,
                        transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                        pointerEvents: 'none',
                        zIndex: 0
                      }}
                    />

                    {/* Sophisticated Diagonal Prismatic Light Blade */}
                    <div
                      className="corner-light-bar"
                      style={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: '42px',
                        height: '3px',
                        background: `linear-gradient(to left, ${accentColor}, transparent)`,
                        borderRadius: '0 14px 0 0',
                        opacity: 0.35,
                        transform: 'scaleX(0.7)',
                        transformOrigin: 'right',
                        transition: 'all 0.3s ease',
                        pointerEvents: 'none',
                        zIndex: 1
                      }}
                    />

                    {/* Subtle Engineering Matrix Background */}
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

                    {/* Full Vibrant Color Logo */}
                    <div className="trust-client-logo-wrap" style={{
                      height: '88px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '100%',
                      position: 'relative',
                      zIndex: 1
                    }}>
                      <CompanyLogo name={client.name} logoFile={client.logoFile} isDark={false} />
                    </div>

                    {/* Clean Category Label with Micro Verified Dot */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      gap: '6px',
                      fontSize: '0.74rem',
                      color: 'var(--text-muted, #64748b)',
                      fontWeight: 600,
                      letterSpacing: '0.015em',
                      width: '100%',
                      marginTop: '0.75rem',
                      paddingTop: '0.5rem',
                      borderTop: '1px solid rgba(0, 18, 56, 0.06)',
                      textAlign: 'center',
                      position: 'relative',
                      zIndex: 1,
                      minHeight: '34px',
                      lineHeight: 1.35
                    }}>
                      <span style={{
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        backgroundColor: accentColor,
                        flexShrink: 0,
                        marginTop: '5.5px'
                      }} />
                      <span style={{
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                        textAlign: 'center',
                        lineHeight: 1.35
                      }}>
                        {client.category}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* DESKTOP PAGINATION: [ < Prev ] [ All Dots in middle ] [ Next > ] */}
            <div className="trust-pagination-desktop">
              <button
                onClick={() => setClientPageIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1))}
                aria-label="Previous client partners set"
                className="trust-desktop-arrow"
              >
                <ChevronLeft size={16} />
              </button>

              <div className="trust-desktop-dots">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setClientPageIndex(i)}
                    aria-label={`Go to client partner page ${i + 1}`}
                    className={`trust-desktop-dot ${clientPageIndex === i ? 'active' : ''}`}
                    style={{
                      width: clientPageIndex === i ? '24px' : '8px',
                      height: '8px',
                      borderRadius: 'var(--radius-full, 999px)',
                      backgroundColor: clientPageIndex === i ? 'var(--brand-primary, #3E8F2A)' : 'rgba(0, 69, 147, 0.2)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                      padding: 0
                    }}
                  />
                ))}
              </div>

              <button
                onClick={() => setClientPageIndex((prev) => (prev + 1) % totalPages)}
                aria-label="Next client partners set"
                className="trust-desktop-arrow"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* MOBILE ONLY PAGINATION: [ Prev ] [ Next ] buttons centered ABOVE all circles */}
            <div className="trust-pagination-mobile">
              <div className="trust-mobile-arrows">
                <button
                  onClick={() => setClientPageIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1))}
                  aria-label="Previous client partners set"
                  className="trust-mobile-btn"
                >
                  <ArrowLeft size={15} />
                  <span>Prev</span>
                </button>

                <button
                  onClick={() => setClientPageIndex((prev) => (prev + 1) % totalPages)}
                  aria-label="Next client partners set"
                  className="trust-mobile-btn"
                >
                  <span>Next</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="trust-mobile-dots">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setClientPageIndex(i)}
                    aria-label={`Go to client partner page ${i + 1}`}
                    className={`trust-mobile-dot ${clientPageIndex === i ? 'active' : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Global Delivery Credibility Footer */}
          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid var(--border-light, #e2e8f0)',
            borderRadius: '12px',
            padding: '1.25rem 1.75rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            marginTop: '2.5rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flex: 1, minWidth: '240px' }}>
              <Globe2 size={20} color="var(--brand-primary, #3E8F2A)" style={{ flexShrink: 0 }} />
              <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--brand-navy-950, #000c22)' }}>All client engagements are protected by strict mutual NDAs, secure infrastructure, and {iso27001Label} data governance.</span>
            </div>
            <button
              onClick={() => onNavigate ? onNavigate('/case-studies') : onOpenConsultation('View All Case Studies')}
              style={{
                fontSize: '0.875rem',
                fontWeight: 700,
                color: 'var(--brand-blue-600, #004593)',
                backgroundColor: 'transparent',
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: 0
              }}
            >
              <span>Explore full case study archive</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 05. ENTERPRISE ASSURANCE (COMPACT TRUST & GOVERNANCE)                     */}
      {/* ========================================================================= */}
      <section style={{ padding: '5rem 0', backgroundColor: 'var(--bg-secondary, #f8fafc)' }}>
        <div className="container-wide">
          <div className="section-header" style={{ maxWidth: '820px', margin: '0 auto 3rem', textAlign: 'center' }}>
            <div className="badge-pill" style={{ margin: '0 auto 1.25rem' }}>
              <ShieldCheck size={14} color="var(--brand-primary)" />
              <span>Enterprise assurance · Governance & security</span>
            </div>
            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              color: 'var(--brand-navy-950, #000c22)',
              fontWeight: 800,
              margin: '0 0 1.25rem 0',
              letterSpacing: '-0.025em',
              lineHeight: 1.2
            }}>
              Enterprise assurance for global clients
            </h2>
            <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-secondary, #334155)', lineHeight: 1.65, margin: '0 auto', maxWidth: '780px' }}>
              Premium quality, robust security, and intellectual property terms designed to meet global procurement standards.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '1.25rem'
          }}>
            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '1.5rem', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '1rem', marginBottom: '0.25rem' }}>
                {iso9001Label}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--brand-green-500, #49A429)', fontWeight: 800, marginBottom: '0.5rem' }}>
                QUALITY MANAGEMENT CERTIFIED
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                Audited processes governing courseware development, custom software engineering, and multi-tier QA testing.
              </p>
            </div>

            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '1.5rem', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '1rem', marginBottom: '0.25rem' }}>
                {iso27001Label}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--brand-green-500, #49A429)', fontWeight: 800, marginBottom: '0.5rem' }}>
                INFORMATION SECURITY CERTIFIED
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                Secure development environments, encrypted data handling, and strict confidentiality safeguards for all client data.
              </p>
            </div>

            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '1.5rem', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '1rem', marginBottom: '0.25rem' }}>
                100% Client ownership
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 800, marginBottom: '0.5rem' }}>
                FULL SOURCE CODE & IP TRANSFER
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                You own all deliverables, source code, and design assets upon milestone completion with zero licensing lock-in.
              </p>
            </div>

            <div style={{ backgroundColor: '#ffffff', borderRadius: '10px', padding: '1.5rem', border: '1px solid var(--border-light, #e2e8f0)' }}>
              <div style={{ fontWeight: 800, color: 'var(--brand-navy-950, #000c22)', fontSize: '1rem', marginBottom: '0.25rem' }}>Responsive communication</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--brand-blue-600, #004593)', fontWeight: 800, marginBottom: '0.5rem' }}>
                24-HOUR BUSINESS RESPONSE
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary, #334155)', lineHeight: 1.5, margin: 0 }}>
                Guaranteed business-day response windows for inquiries, project requests, and ongoing support tickets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 06. CLOSING CTA SECTION                                                   */}
      {/* ========================================================================= */}
      <section style={{ backgroundColor: 'var(--brand-navy-950, #000c22)', color: '#ffffff', padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '780px', textAlign: 'center' }}>
          <div className="badge-pill dark" style={{ margin: '0 auto 1.25rem' }}>
            <MessageSquare size={14} color="var(--brand-cyan-300)" />
            <span>Start a conversation · Global partnership</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            color: '#ffffff',
            marginBottom: '1.25rem',
            lineHeight: 1.2,
            fontWeight: 800,
            letterSpacing: '-0.025em'
          }}>
            Looking for an experienced international delivery partner
          </h2>

          <p style={{ fontSize: 'clamp(1rem, 1.2vw, 1.125rem)', color: 'var(--text-inverse-muted, #94a3b8)', lineHeight: 1.65, marginBottom: '2.5rem' }}>
            Share your learning technology, custom software, or digital content requirements with us. We’ll work with you to define the right engagement model, team structure, delivery schedule, and approach to achieve your goals efficiently and effectively.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2.5rem' }}>
            <button
              onClick={() => onOpenConsultation('Global Client Reach Consultation')}
              className="btn btn-primary"
              style={{ padding: '0.85rem 1.85rem', fontSize: '15.2px', fontWeight: 700 }}
            >
              <span>Schedule a consultation</span>
              <ArrowRight size={16} />
            </button>

            <button
              onClick={() => onNavigate('/case-studies')}
              className="btn btn-secondary"
              style={{
                padding: '0.85rem 1.65rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                color: '#ffffff',
                border: '1.5px solid rgba(255, 255, 255, 0.3)',
                fontSize: '15.2px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              <span>Explore case studies</span>
            </button>
          </div>

          {/* Verified Direct Contact Bar */}
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1.5rem',
            padding: '1rem 1.75rem',
            borderRadius: 'var(--radius-full)',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            <a href="tel:+919938339054" style={{ color: '#ffffff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem', fontWeight: 700 }}>
              <Phone size={14} color="var(--brand-cyan-300, #00d2d4)" />
              <span>Call: +91-993-833-9054</span>
            </a>
            <span style={{ color: 'rgba(255, 255, 255, 0.2)' }}>|</span>
            <a href="mailto:contact-us@hexalearn.com" style={{ color: '#ffffff', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.88rem', fontWeight: 700 }}>
              <Mail size={14} color="var(--brand-cyan-300, #00d2d4)" />
              <span>Email: contact-us@hexalearn.com</span>
            </a>
          </div>
        </div>
      </section>

      {/* Responsive Grid Helpers & Logo Containment */}
      <style>{`
        /* Trust Showcase & 4-Row Client Grid Styles */
        .trust-clients-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.25rem;
          align-items: stretch;
        }
        .trust-client-item {
          transform: translateZ(0);
          will-change: transform, border-color, box-shadow;
        }
        .trust-client-logo-wrap img,
        .trust-client-logo-wrap svg {
          max-width: 86% !important;
          max-height: 60px !important;
          width: auto !important;
          height: auto !important;
          object-fit: contain !important;
        }
        .trust-pagination-desktop {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.25rem;
          margin-top: 1.5rem;
        }
        .trust-desktop-arrow {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(0, 69, 147, 0.2);
          background-color: #ffffff;
          color: var(--brand-navy-950, #000c22);
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 6px rgba(0, 18, 56, 0.04);
        }
        .trust-desktop-arrow:hover {
          background-color: var(--brand-primary, #3E8F2A);
          color: #ffffff;
          border-color: var(--brand-primary, #3E8F2A);
          transform: scale(1.05);
        }
        .trust-desktop-dots {
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }
        .trust-desktop-dot {
          outline: none;
        }
        .trust-desktop-dot:hover {
          opacity: 0.8;
        }
        .trust-pagination-mobile {
          display: none;
        }

        .collab-stage-card {
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .collab-stage-card-1:hover {
          transform: translateY(-6px) !important;
          border-color: #00d2d4 !important;
          box-shadow: 0 18px 40px rgba(0, 210, 212, 0.35) !important;
        }
        .collab-stage-card-2:hover {
          transform: translateY(-6px) !important;
          border-color: #38bdf8 !important;
          box-shadow: 0 18px 40px rgba(56, 189, 248, 0.35) !important;
        }
        .collab-stage-card-3:hover {
          transform: translateY(-6px) !important;
          border-color: #67C84A !important;
          box-shadow: 0 18px 40px rgba(103, 200, 74, 0.35) !important;
        }
        .collab-stage-card-4:hover {
          transform: translateY(-6px) !important;
          border-color: #ffcd26 !important;
          box-shadow: 0 18px 40px rgba(255, 205, 38, 0.35) !important;
        }
        .regional-logo-img {
          max-height: 36px !important;
          max-width: 115px !important;
          width: auto !important;
          height: auto !important;
          object-fit: contain !important;
        }
        .regional-client-card svg {
          max-height: 34px !important;
          max-width: 110px !important;
          width: auto !important;
          height: auto !important;
        }
        .collaboration-timeline-bar {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.35rem;
          position: relative;
          margin-bottom: 1.75rem;
          align-items: center;
        }
        .collaboration-stages-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.35rem;
          margin-bottom: 2.5rem;
        }
        @media (max-width: 1024px) {
          .global-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2.5rem !important;
          }
          .collaboration-timeline-bar {
            display: none !important;
          }
          .collaboration-stages-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.25rem !important;
          }
          .collab-stations-grid { grid-template-columns: repeat(2, 1fr) !important; gap: 1.25rem !important; }
          .collaboration-svg-track { display: none !important; }
          .trust-clients-grid {
            grid-template-columns: repeat(3, 1fr) !important;
            gap: 1rem !important;
          }
        }
        @media (max-width: 992px) {
          .truth-narrative-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .regional-matrix-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
        @media (max-width: 640px) {
          .global-hero-pipe {
            display: none !important;
          }
          .collaboration-timeline-bar {
            display: none !important;
          }
          .collaboration-stages-grid {
            grid-template-columns: 1fr !important;
            gap: 1.25rem !important;
          }
          .collab-stage-card {
            padding: 1.5rem 1.25rem !important;
          }
          .collab-stations-grid { grid-template-columns: 1fr !important; gap: 1rem !important; }
          .regional-client-card { min-height: 72px !important; }
          .regional-logo-img { max-height: 30px !important; max-width: 95px !important; }
          .trust-clients-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.65rem !important;
          }
          .trust-client-item {
            padding: 0.85rem 0.65rem 0.65rem !important;
            min-height: 112px !important;
            border-radius: 12px !important;
          }
          .trust-client-logo-wrap {
            height: 48px !important;
          }
          .trust-client-logo-wrap img,
          .trust-client-logo-wrap svg {
            max-width: 86% !important;
            max-height: 36px !important;
          }
          .trust-pagination-desktop {
            display: none !important;
          }
          .trust-pagination-mobile {
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            gap: 0.85rem !important;
            margin-top: 1.25rem !important;
          }
          .trust-mobile-arrows {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            gap: 0.75rem !important;
          }
          .trust-mobile-btn {
            display: inline-flex !important;
            align-items: center !important;
            gap: 0.35rem !important;
            padding: 0.45rem 1rem !important;
            border-radius: 999px !important;
            background-color: #ffffff !important;
            border: 1px solid rgba(0, 69, 147, 0.2) !important;
            color: var(--brand-navy-950, #000c22) !important;
            font-size: 0.78rem !important;
            font-weight: 700 !important;
            cursor: pointer !important;
          }
          .trust-mobile-dots {
            display: flex !important;
            align-items: center !important;
            gap: 0.35rem !important;
          }
          .trust-mobile-dot {
            width: 6px !important;
            height: 6px !important;
            border-radius: 50% !important;
            background-color: rgba(0, 69, 147, 0.2) !important;
            border: none !important;
            padding: 0 !important;
          }
          .trust-mobile-dot.active {
            width: 18px !important;
            border-radius: 999px !important;
            background-color: var(--brand-primary, #3E8F2A) !important;
          }
        }
      `}</style>
    </div>
  );
};
