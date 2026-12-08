import React, { useState, useEffect } from 'react';
import { 
  Award, 
  ShieldCheck, 
  Sparkles, 
  Users, 
  ArrowRight, 
  X, 
  ChevronRight, 
  CheckCircle2, 
  Compass, 
  Briefcase, 
  Globe2,
  Lock,
  Layers,
  GraduationCap,
  Code2,
  Palette,
  TrendingUp,
  Landmark,
  Target
} from 'lucide-react';
import { LEADERS_DATA, LeaderProfile } from '../../data/leadershipData';
import { getAppUrl } from '../../services/urlHelper';
import { Telemetry } from '../../services/telemetry';
import { LeadershipHeroGraphic } from './components/LeadershipHeroGraphic';
import { useBusinessFact, useFactFormatter } from '../../services/businessFacts';

interface LeadershipPageProps {
  onOpenConsultation?: (topic: string) => void;
  onNavigate?: (slug: string) => void;
}

export const LeadershipPage: React.FC<LeadershipPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [selectedLeader, setSelectedLeader] = useState<LeaderProfile | null>(null);
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const formatFacts = useFactFormatter();
  const iso9001Label = iso9001Fact.display || 'ISO 9001:2015';
  const iso27001Label = iso27001Fact.display || 'ISO/IEC 27001:2022';

  useEffect(() => {
    window.scrollTo(0, 0);
    Telemetry.trackPageView('/company/leadership');
  }, []);

  // Keyboard accessibility: close modal on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedLeader) {
        setSelectedLeader(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedLeader]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedLeader) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedLeader]);

  const getPracticeIcon = (practice?: string) => {
    switch (practice) {
      case 'eLearning & LXD': return <GraduationCap size={15} color="#00d2d4" />;
      case 'Software Engineering': return <Code2 size={15} color="#004593" />;
      case 'Multimedia & Creative': return <Palette size={15} color="#04d1d6" />;
      case 'Digital Marketing & Growth': return <TrendingUp size={15} color="#f59e0b" />;
      case 'QA & Quality Engineering': return <ShieldCheck size={15} color="#10b981" />;
      default: return <Award size={15} color="#3E8F2A" />;
    }
  };

  const getPracticeColor = (practice?: string) => {
    switch (practice) {
      case 'eLearning & LXD': return '#00d2d4';
      case 'Software Engineering': return '#004593';
      case 'Multimedia & Creative': return '#04d1d6';
      case 'Digital Marketing & Growth': return '#f59e0b';
      case 'QA & Quality Engineering': return '#10b981';
      default: return '#3E8F2A';
    }
  };

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', position: 'relative' }}>
      <style>{`
        .leader-card-hover {
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s ease, border-color 0.28s ease;
        }
        .leader-card-hover:hover {
          transform: translateY(-8px);
          box-shadow: 0 24px 48px -12px rgba(0, 18, 56, 0.12), 0 0 0 1px rgba(62, 143, 42, 0.35);
          border-color: rgba(62, 143, 42, 0.45) !important;
        }
        .leader-img-container img {
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .leader-card-hover:hover .leader-img-container img {
          transform: scale(1.05);
        }
        .leader-arrow-circle {
          transition: all 0.25s ease;
        }
        .leader-card-hover:hover .leader-arrow-circle {
          background-color: var(--brand-primary, #3E8F2A) !important;
          border-color: var(--brand-primary, #3E8F2A) !important;
          transform: translateX(3px);
        }
        .leader-card-hover:hover .leader-arrow-circle svg {
          stroke: #ffffff !important;
        }
        .modal-fade-in {
          animation: modalFadeIn 0.22s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        @keyframes modalFadeIn {
          from {
            opacity: 0;
            transform: scale(0.96) translateY(12px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @media (max-width: 900px) {
          .leadership-hero-grid {
            grid-template-columns: 1fr !important;
            gap: 2rem !important;
          }
          .leader-modal-body {
            grid-template-columns: 1fr !important;
          }
          .modal-sidebar-col {
            border-right: none !important;
            border-bottom: 1.5px solid var(--border-light, #e2e8f0);
            padding-bottom: 1.5rem !important;
          }
        }
        @media (max-width: 640px) {
          .leaders-responsive-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* ========================================================================= */}
      {/* 1. HERO SECTION: Visionary Leadership & Governance                       */}
      {/* ========================================================================= */}
      <section style={{
        backgroundColor: 'var(--brand-navy-950, #000c22)',
        color: '#ffffff',
        paddingTop: 'calc(118px + clamp(1.5rem, 3vw, 2.5rem))',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle background circuit elements */}
        <div style={{
          position: 'absolute',
          top: '-15%',
          right: '-10%',
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(62, 143, 42, 0.18) 0%, transparent 70%)',
          filter: 'blur(80px)',
          pointerEvents: 'none'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 210, 212, 0.12) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none'
        }} />

        <div className="container-wide" style={{ position: 'relative', zIndex: 2 }}>
          {/* Premium Breadcrumb Navigation (Calibrated to About HexaLearn standard) */}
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

              {/* Company */}
              <li>
                <span style={{ color: 'rgba(255,255,255,0.72)', fontWeight: 600 }}>Company</span>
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
                <span>Leadership</span>
              </li>
            </ol>
          </nav>

          <div style={{
            display: 'grid',
            gridTemplateColumns: '1.08fr 0.92fr',
            gap: '3rem',
            alignItems: 'center'
          }} className="leadership-hero-grid">
            
            {/* Hero Left Content */}
            <div>
              <h1 style={{
                fontSize: 'clamp(1.75rem, 2.75vw, 2.65rem)',
                fontWeight: 800,
                lineHeight: 1.18,
                letterSpacing: '-0.035em',
                color: '#ffffff',
                marginBottom: '1.25rem'
              }}>
               Leading digital innovation
                <span
                  className="why-hero-title-gradient"
                  style={{
                    display: 'block',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >Through learning & technology
                </span>
              </h1>

              <p style={{
                fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                fontWeight: 400,
                lineHeight: 1.62,
                color: 'var(--text-inverse-muted, #94a3b8)',
                maxWidth: '64ch',
                marginBottom: '2rem'
              }}>
                Meet the executive strategists, instructional architects, and engineering leaders driving HexaLearn&apos;s global innovation, enterprise partnerships, and world-class delivery for over 15 years.
              </p>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => onOpenConsultation?.('Executive Leadership Consultation')}
                  style={{
                    fontSize: '15.2px',
                    fontWeight: 700,
                    color: '#ffffff',
                    backgroundColor: 'var(--brand-primary, #3E8F2A)',
                    border: 'none',
                    borderRadius: '9999px',
                    padding: '0.75rem 1.65rem',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    boxShadow: '0 4px 14px rgba(62, 143, 42, 0.38)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#347923';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'var(--brand-primary, #3E8F2A)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span>Connect with leadership</span>
                  <ArrowRight size={16} />
                </button>

                <a
                  href="#team-directory"
                  style={{
                    fontSize: '15.2px',
                    fontWeight: 700,
                    color: '#ffffff',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '9999px',
                    padding: '0.75rem 1.5rem',
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.16)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.35)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  <span>Explore team profiles</span>
                  
                </a>
              </div>
            </div>

            {/* Hero Right Visual: Leadership Command Ecosystem Graphic */}
            <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'center' }}>
              <LeadershipHeroGraphic />
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. CREDIBILITY & GOVERNANCE PILLARS                                      */}
      {/* ========================================================================= */}
     

      
      {/* ========================================================================= */}
      {/* 4. DIRECTORY TABS & LEADER CARDS GRID                                    */}
      {/* ========================================================================= */}
      <section id="team-directory" style={{
        paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        backgroundColor: 'var(--bg-secondary, #f8fafc)',
        scrollMarginTop: '110px'
      }}>
        <div className="container-wide">
          
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 2.5rem auto' }}>
            <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
              <Landmark size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>HEXALEARN LEADERSHIP TEAM</span>
            </div>
            
            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
              color: 'var(--brand-navy-950, #000c22)',
              marginBottom: '0.85rem'
            }}>
              Experienced leaders driving your transformation
            </h2>

            <p style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-secondary, #475569)',
              lineHeight: 1.65
            }}>
              Select a leader to explore their biography, career milestones, and professional journey.
            </p>
          </div>

          {/* Leaders Cards Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
            gap: '2rem'
          }} className="leaders-responsive-grid">
            {LEADERS_DATA.map((leader) => {
              const isPractice = leader.category === 'practice';
              const badgeColor = isPractice 
                ? getPracticeColor(leader.practiceArea) 
                : '#3E8F2A';

              return (
                <div
                  key={leader.id}
                  className="leader-card-hover"
                  onClick={() => setSelectedLeader(leader)}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1.5px solid rgba(0, 18, 56, 0.08)',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    display: 'flex',
                    flexDirection: 'column',
                    cursor: 'pointer',
                    boxShadow: '0 8px 24px -6px rgba(0, 18, 56, 0.05), 0 2px 6px rgba(0, 18, 56, 0.02)',
                    position: 'relative'
                  }}
                >
                  {/* Top Practice Accent Line */}
                  <div style={{
                    height: '4px',
                    width: '100%',
                    background: `linear-gradient(90deg, ${badgeColor} 0%, ${badgeColor}aa 60%, transparent 100%)`
                  }} />

                  {/* Executive Portrait Frame */}
                  <div 
                    className="leader-img-container"
                    style={{
                      height: '320px',
                      background: 'radial-gradient(ellipse at 50% 25%, rgba(12, 36, 75, 0.9) 0%, rgba(1, 10, 26, 0.98) 100%)',
                      backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px)',
                      backgroundSize: '22px 22px',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'center'
                    }}
                  >
                    <img
                      src={getAppUrl(leader.image)}
                      alt={leader.name}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'contain',
                        objectPosition: 'bottom center',
                        display: 'block'
                      }}
                      loading="lazy"
                    />

                    {/* Multi-Stop Bottom Depth Vignette */}
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'linear-gradient(180deg, transparent 55%, rgba(0, 12, 34, 0.6) 82%, rgba(0, 12, 34, 0.96) 100%)',
                      pointerEvents: 'none'
                    }} />

                    {/* Bottom-Right: Hover Indicator Pill */}
                    {/* <div style={{
                      position: 'absolute',
                      bottom: '0.85rem',
                      right: '0.85rem',
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      color: 'var(--brand-navy-950, #000c22)',
                      fontSize: '0.70rem',
                      fontWeight: 800,
                      padding: '0.25rem 0.65rem',
                      borderRadius: '9999px',
                      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.3)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem'
                    }}>
                      <span>Bio</span>
                      <ArrowRight size={12} color="var(--brand-primary, #3E8F2A)" />
                    </div> */}
                  </div>

                  {/* Card Body Area */}
                  <div style={{ padding: '1.6rem 1.6rem 1.35rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    
                    {/* Leader Name */}
                    <h3 style={{
                      fontSize: 'clamp(1.22rem, 1.8vw, 1.4rem)',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #000c22)',
                      marginBottom: '0.3rem',
                      letterSpacing: '-0.02em',
                      fontFamily: "var(--font-heading, 'Plus Jakarta Sans', sans-serif)"
                    }}>
                      {leader.name}
                    </h3>

                    {/* Title */}
                    <div style={{
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      color: badgeColor,
                      marginBottom: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}>
                      <span style={{ width: '6px', height: '6px', flexShrink: 0, borderRadius: '50%', backgroundColor: badgeColor }} />
                      <span>{leader.title}</span>
                    </div>

                    {/* Short Bio */}
                    <p style={{
                      fontSize: '0.86rem',
                      color: 'var(--text-secondary, #475569)',
                      lineHeight: 1.62,
                      marginBottom: '1.25rem',
                      flex: 1
                    }}>
                      {leader.shortBio}
                    </p>

                    {/* Elevated Interactive Action Row */}
                    <div style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '0.85rem',
                      borderTop: '1px solid rgba(0, 18, 56, 0.06)'
                    }}>
                      <span style={{
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        color: 'var(--brand-primary, #3E8F2A)',
                        letterSpacing: '0.01em'
                      }}>
                        View leadership profile
                      </span>

                      <div 
                        className="leader-arrow-circle"
                        style={{
                          width: '32px',
                          height: '32px',
                          flexShrink: 0,
                          borderRadius: '50%',
                          backgroundColor: 'rgba(62, 143, 42, 0.08)',
                          border: '1px solid rgba(62, 143, 42, 0.25)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'all 0.25s ease'
                        }}
                      >
                        <ArrowRight size={14} color="#3E8F2A" />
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
      {/* 4. MODAL POPUP: Comprehensive Responsive Leader Profile                  */}
      {/* ========================================================================= */}
      {selectedLeader && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leader-modal-title"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0, 12, 34, 0.78)',
            backdropFilter: 'blur(10px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            overflowY: 'auto'
          }}
          onClick={() => setSelectedLeader(null)}
        >
          <div
            className="modal-fade-in"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '24px',
              maxWidth: '920px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 30px 60px -15px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.2)',
              position: 'relative'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedLeader(null)}
              aria-label="Close leader profile"
              style={{
                position: 'absolute',
                top: '1.25rem',
                right: '1.25rem',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 18, 56, 0.08)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                color: 'var(--brand-navy-950, #000c22)',
                zIndex: 10,
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#3E8F2A';
                e.currentTarget.style.color = '#ffffff';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 18, 56, 0.08)';
                e.currentTarget.style.color = 'var(--brand-navy-950, #000c22)';
              }}
            >
              <X size={18} />
            </button>

            {/* Modal Two-Column Grid Body */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: '320px 1fr',
              gap: '2rem',
              padding: '2rem'
            }} className="leader-modal-body">
              
              {/* Left Column: Portrait & Highlights */}
              <div style={{
                borderRight: '1.5px solid var(--border-light, #e2e8f0)',
                paddingRight: '1.5rem',
                display: 'flex',
                flexDirection: 'column'
              }} className="modal-sidebar-col">
                
                {/* Photo Portrait */}
                <div style={{
                  borderRadius: '16px',
                  overflow: 'hidden',
                  backgroundColor: '#0a192f',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  marginBottom: '1.25rem',
                  height: '280px',
                  display: 'flex',
                  alignItems: 'flex-end',
                  justifyContent: 'center'
                }}>
                  <img
                    src={getAppUrl(selectedLeader.image)}
                    alt={selectedLeader.name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      objectPosition: 'bottom center'
                    }}
                  />
                </div>

                {/* Division Pill */}
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  backgroundColor: `${getPracticeColor(selectedLeader.practiceArea)}15`,
                  borderRadius: '9999px',
                  padding: '0.3rem 0.8rem',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  color: getPracticeColor(selectedLeader.practiceArea),
                  marginBottom: '1.25rem',
                  alignSelf: 'flex-start'
                }}>
                  {getPracticeIcon(selectedLeader.practiceArea)}
                  <span>{selectedLeader.practiceArea || 'Executive leadership'}</span>
                </div>

                {/* Core Career Milestones */}
                <div style={{ marginBottom: '1.25rem' }}>
                  <div style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--text-muted, #64748b)',
                    marginBottom: '0.65rem'
                  }}>
                    Key credentials &amp; impact
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {selectedLeader.highlights.map((item, idx) => (
                      <li key={idx} style={{
                        fontSize: '0.80rem',
                        color: 'var(--text-secondary, #334155)',
                        lineHeight: 1.4,
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.45rem'
                      }}>
                        <CheckCircle2 size={13} color="#3E8F2A" style={{ marginTop: '2px', flexShrink: 0 }} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Right Column: Complete Bio Narrative & Action */}
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                
                {/* Header Info */}
                <div style={{ marginBottom: '1.25rem', paddingRight: '2.5rem' }}>
                  <h3 id="leader-modal-title" style={{
                    fontSize: 'clamp(1.5rem, 2.5vw, 1.85rem)',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    lineHeight: 1.2,
                    marginBottom: '0.35rem'
                  }}>
                    {selectedLeader.name}
                  </h3>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem'
                  }}>
                    <span style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: getPracticeColor(selectedLeader.practiceArea)
                    }}>
                      {selectedLeader.title}
                    </span>
                    {selectedLeader.linkedinUrl && (
                      <a
                        href={selectedLeader.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          fontSize: '0.78rem',
                          fontWeight: 700,
                          color: '#0A66C2',
                          backgroundColor: 'rgba(10, 102, 194, 0.08)',
                          border: '1px solid rgba(10, 102, 194, 0.22)',
                          borderRadius: '9999px',
                          padding: '0.22rem 0.65rem',
                          textDecoration: 'none',
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                        <span>LinkedIn</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Executive Philosophy Quote */}
                {selectedLeader.quote && (
                  <div style={{
                    backgroundColor: 'rgba(62, 143, 42, 0.06)',
                    borderLeft: '4px solid #3E8F2A',
                    borderRadius: '0 12px 12px 0',
                    padding: '0.85rem 1.15rem',
                    marginBottom: '1.5rem',
                    fontStyle: 'italic',
                    color: 'var(--brand-navy-950, #000c22)',
                    fontSize: '0.88rem',
                    lineHeight: 1.55
                  }}>
                    &ldquo;{selectedLeader.quote}&rdquo;
                  </div>
                )}

                {/* Full Bio Paragraphs */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem', marginBottom: '2rem', flex: 1 }}>
                  {selectedLeader.fullBio.map((paragraph, pIdx) => (
                    <p key={pIdx} style={{
                      fontSize: '0.92rem',
                      lineHeight: 1.68,
                      color: 'var(--text-secondary, #334155)',
                      margin: 0
                    }}>
                      {formatFacts(paragraph)}
                    </p>
                  ))}
                </div>

                {/* Modal Footer Actions */}
                <div style={{
                  paddingTop: '1.25rem',
                  borderTop: '1.5px solid var(--border-light, #e2e8f0)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: selectedLeader.practiceSlug ? 'flex-end' : 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}>
                  

                  <button
                    onClick={() => {
                      const leaderName = selectedLeader.name;
                      setSelectedLeader(null);
                      onOpenConsultation?.(`Consultation with ${leaderName} (${selectedLeader.title})`);
                    }}
                    style={{
                      fontSize: '15.2px',
                      fontWeight: 700,
                      color: '#ffffff',
                      backgroundColor: 'var(--brand-primary, #3E8F2A)',
                      border: 'none',
                      borderRadius: '9999px',
                      padding: '0.65rem 1.45rem',
                      cursor: 'pointer',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      boxShadow: '0 4px 12px rgba(62, 143, 42, 0.3)',
                      transition: 'all 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#347923'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'var(--brand-primary, #3E8F2A)'}
                  >
                    <span>Schedule discussion</span>
                    <ArrowRight size={15} />
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>
      )}
{/* ========================================================================= */}
      {/* 3. OUR LEADERSHIP PHILOSOPHY                                             */}
      {/* ========================================================================= */}
      <section style={{
        backgroundColor: '#ffffff',
        paddingTop: 'clamp(4rem, 6vw, 5.5rem)',
        paddingBottom: 'clamp(3.5rem, 5vw, 4.5rem)',
        borderBottom: '1px solid var(--border-light, #e2e8f0)',
        position: 'relative'
      }}>
        <div className="container-wide">
          
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto 3.25rem auto' }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              backgroundColor: 'rgba(62, 143, 42, 0.08)',
              border: '1px solid rgba(62, 143, 42, 0.25)',
              borderRadius: '9999px',
              padding: '0.35rem 0.95rem',
              fontSize: '0.80rem',
              fontWeight: 800,
              color: 'var(--brand-primary, #3E8F2A)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}>
              <Landmark size={14} color="#3E8F2A" />
              <span>Our leadership philosophy</span>
            </div>

            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
              color: 'var(--brand-navy-950, #000c22)',
              marginBottom: '1rem'
            }}>
              Leading with purpose, growing together
            </h2>

            <p style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-secondary, #475569)',
              lineHeight: 1.65,
              margin: '0 auto'
            }}>
              Four principles that shape how we think, lead, and create an impact.
            </p>
          </div>

          {/* 4 Leadership Principles Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '1.75rem'
          }}>
            {[
              {
                number: '01',
                title: 'Purpose-driven innovation',
                tag: 'HUMAN-CENTERED IMPACT',
                desc: 'We engineer technology and learning programs not for technical showmanship, but to solve genuine business challenges and elevate human capability across global workforces.',
                icon: Target,
                accent: '#3E8F2A',
                bullets: ['Pedagogical clarity & retention', 'Measurable business capability gains', 'Zero-friction user adoption']
              },
              {
                number: '02',
                title: 'Direct leadership stewardship',
                tag: 'HANDS-ON GOVERNANCE',
                desc: 'Our founders and practice heads remain actively engaged in client discovery, solution architecture, and delivery governance, eliminating bureaucratic handoffs.',
                icon: Award,
                accent: '#004593',
                bullets: ['Direct executive sprint reviews', 'Zero delivery disconnect', '24-hour leadership SLA']
              },
              {
                number: '03',
                title: 'Uncompromising quality & rigor',
                tag: 'INSTITUTIONAL RIGOR',
                desc: `Certified ${iso9001Label} process excellence, ${iso27001Label} data protection, and WCAG, ADA, and 508 compliance are non-negotiable baselines in every sprint.`,
                icon: ShieldCheck,
                accent: '#00d2d4',
                bullets: [`${iso9001Label} release gates`, `${iso27001Label} data protection`, '100% Client IP ownership']
              },
              {
                number: '04',
                title: 'Growing together as one',
                tag: 'COLLECTIVE EMPOWERMENT',
                desc: 'True enterprise transformation is collaborative. We cultivate an inclusive ecosystem where our cross-disciplinary teams thrive, continuously upskill, and grow alongside our clients.',
                icon: Users,
                accent: '#f59e0b',
                bullets: ['Continuous institutional learning', 'Cross-disciplinary squads', 'Tenured team stability']
              }
            ].map((principle, idx) => {
              const IconComp = principle.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    borderRadius: '20px',
                    padding: '2rem 1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.28s cubic-bezier(0.16, 1, 0.3, 1)',
                    boxShadow: '0 4px 16px rgba(0, 18, 56, 0.04)'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.borderColor = principle.accent;
                    e.currentTarget.style.boxShadow = '0 16px 32px -8px rgba(0, 18, 56, 0.12)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.borderColor = 'var(--border-light, #e2e8f0)';
                    e.currentTarget.style.boxShadow = '0 4px 16px rgba(0, 18, 56, 0.04)';
                  }}
                >
                  {/* Top Watermark Number & Icon */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.25rem'
                  }}>
                    <div style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      backgroundColor: `${principle.accent}15`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IconComp size={22} color={principle.accent} />
                    </div>

                    <span style={{
                      fontSize: '1.65rem',
                      fontWeight: 800,
                      color: 'var(--border-light, #e2e8f0)',
                      fontFamily: "var(--font-heading, 'Plus Jakarta Sans', sans-serif)",
                      letterSpacing: '-0.03em'
                    }}>
                      {principle.number}
                    </span>
                  </div>

                  {/* Tag Pill */}
                  <div style={{
                    fontSize: '0.68rem',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: principle.accent,
                    textTransform: 'uppercase',
                    marginBottom: '0.5rem'
                  }}>
                    {principle.tag}
                  </div>

                  {/* Card Title */}
                  <h3 style={{
                    fontSize: '1.22rem',
                    fontWeight: 800,
                    color: 'var(--brand-navy-950, #000c22)',
                    lineHeight: 1.3,
                    marginBottom: '0.85rem'
                  }}>
                    {principle.title}
                  </h3>

                  {/* Body Text */}
                  <p style={{
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary, #475569)',
                    lineHeight: 1.62,
                    marginBottom: '1.5rem',
                    flex: 1
                  }}>
                    {principle.desc}
                  </p>

                  {/* Deliverable Bullets */}
                  <div style={{
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-light, #e2e8f0)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.45rem'
                  }}>
                    {principle.bullets.map((b, bIdx) => (
                      <div key={bIdx} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.45rem',
                        fontSize: '0.78rem',
                        color: 'var(--text-secondary, #334155)',
                        fontWeight: 600
                      }}>
                        <CheckCircle2 size={13} color={principle.accent} style={{ flexShrink: 0 }} />
                        <span>{b}</span>
                      </div>
                    ))}
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. BOTTOM ENTERPRISE ENGAGEMENT CTA                                      */}
      {/* ========================================================================= */}
      <section style={{
        backgroundColor: 'var(--brand-navy-950, #000c22)',
        color: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 0',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container-wide" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{
            maxWidth: '840px',
            margin: '0 auto',
            textAlign: 'center'
          }}>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              backgroundColor: 'rgba(62, 143, 42, 0.15)',
              border: '1px solid rgba(62, 143, 42, 0.35)',
              borderRadius: '9999px',
              padding: '0.35rem 0.95rem',
              fontSize: '0.80rem',
              fontWeight: 800,
              color: 'var(--brand-accent-vibrant, #67C84A)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              marginBottom: '1rem'
            }}>
              <Landmark size={14} color="var(--brand-accent-vibrant, #67C84A)" />
              <span>Direct leadership engagement</span>
            </div>

            <h2 style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              lineHeight: 1.2,
              letterSpacing: '-0.025em',
              marginBottom: '1rem',
              color: '#ffffff'
            }}>
              Partner directly with our executive steering committee
            </h2>

            <p style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-inverse-muted, #94a3b8)',
              lineHeight: 1.65,
              marginBottom: '2rem'
            }}>
              At HexaLearn, our senior directors and practice leads participate directly in discovery sessions, technical blueprints, and delivery steering committees. Experience the difference of tenured, hands-on leadership.
            </p>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => onOpenConsultation?.('Leadership Steering Discussion')}
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  color: '#ffffff',
                  backgroundColor: 'var(--brand-primary, #3E8F2A)',
                  border: 'none',
                  borderRadius: '9999px',
                  padding: '0.8rem 1.85rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  boxShadow: '0 4px 14px rgba(62, 143, 42, 0.4)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#347923';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--brand-primary, #3E8F2A)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <span>Schedule leadership briefing</span>
                <ArrowRight size={16} />
              </button>

              <button
                onClick={() => onNavigate?.('/our-expertise')}
                style={{
                  fontSize: '15.2px',
                  fontWeight: 700,
                  color: '#ffffff',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1.5px solid rgba(255, 255, 255, 0.25)',
                  borderRadius: '9999px',
                  padding: '0.8rem 1.75rem',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.16)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                }}
              >
                <span>Explore all 5 core practices</span>
                
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
export default LeadershipPage;
