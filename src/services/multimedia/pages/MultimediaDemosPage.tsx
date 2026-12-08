import React, { useState, useMemo } from 'react';
import { 
  Home,
  ArrowRight, 
  Play, 
  Layers, 
  ShieldCheck, 
  Award, 
  ChevronRight, 
  Mail, 
  Phone, 
  CheckCircle2, 
  Film, 
  Sparkles, 
  Compass, 
  Palette, 
  Workflow, 
  Cpu, 
  Monitor, 
  ExternalLink 
} from 'lucide-react';
import { 
  MULTIMEDIA_DEMOS_DATA, 
  MULTIMEDIA_DEMO_CATEGORIES, 
  MultimediaDemoItem 
} from '../data/multimediaDemos';
import { getAssetUrl, getAppUrl } from '../../urlHelper';

interface MultimediaDemosPageProps {
  onOpenConsultation?: (topic: string) => void;
  onNavigate?: (route: string) => void;
}

export const MultimediaDemosPage: React.FC<MultimediaDemosPageProps> = ({
  onOpenConsultation,
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Creative');

  // Filtered Demos Calculation
  const filteredDemos = useMemo(() => {
    return MULTIMEDIA_DEMOS_DATA.filter((demo) => {
      const matchesCategory = 
        selectedCategory === 'All Creative' || demo.category === selectedCategory;
      return matchesCategory;
    });
  }, [selectedCategory]);

  // 5-Stage Studio Creative Process
  const creativeProcessStages = [
    {
      title: 'Concept & visual direction',
      desc: 'Define the narrative, creative direction, visual references, and storyboard.',
      assurance: 'Storyboard locked & narrative sign-off',
      icon: Compass,
      accent: 'var(--brand-primary, #3E8F2A)'
    },
    {
      title: 'Design & development',
      desc: 'Build the visual assets, 3D environments, animation systems, and interactive elements.',
      assurance: 'Photorealistic look dev & styleframes approved',
      icon: Palette,
      accent: '#00d2d4'
    },
    {
      title: 'Animation & production',
      desc: 'Create motion sequences, camera movements, effects, and sound design.',
      assurance: 'Motion animatic & audio sync verified',
      icon: Film,
      accent: '#8b5cf6'
    },
    {
      title: 'Rendering & optimization',
      desc: 'Produce high-quality outputs optimized for the intended platforms and devices.',
      assurance: '4K UHD export & multi-device optimization',
      icon: Cpu,
      accent: '#ec4899'
    },
    {
      title: 'Quality & final delivery',
      desc: 'Review visual consistency, performance, accessibility, and final production assets.',
      assurance: 'WCAG, ADA, and 508 compliance verified',
      icon: CheckCircle2,
      accent: 'var(--brand-accent-vibrant, #67C84A)'
    }
  ];

  return (
    <div style={{ backgroundColor: '#ffffff', minHeight: '100vh', fontFamily: "var(--font-sans, 'Inter', sans-serif)" }}>
      {/* Scoped CSS for Hover Transitions */}
      <style>{`
        .multimedia-card {
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.28s ease;
        }
        .multimedia-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 20px 40px rgba(0, 18, 56, 0.12);
          border-color: rgba(62, 143, 42, 0.4) !important;
        }
        .multimedia-card:hover .multimedia-img {
          transform: scale(1.04);
        }
        .multimedia-card:hover .multimedia-play-btn {
          transform: scale(1.12);
          background-color: var(--brand-accent-vibrant, #67C84A);
          color: #001238;
        }
        @media (max-width: 1024px) {
          #hero {
            padding-top: calc(var(--header-height, 4.5rem) + 2.75rem) !important;
          }
        }
        @media (max-width: 640px) {
          #hero {
            padding-top: calc(var(--header-height, 4.5rem) + 2rem) !important;
          }
        }
      `}</style>

      {/* ========================================================================= */}
      {/* 01. HERO SECTION                                                          */}
      {/* ========================================================================= */}
      <section
        id="hero"
        style={{
          position: 'relative',
          backgroundColor: '#070b14',
          color: '#ffffff',
          paddingTop: 'calc(100px + clamp(1.5rem, 3vw, 2.5rem))',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          overflow: 'hidden'
        }}
      >
        {/* Subtle Ambient Radial Glow */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 210, 212, 0.15) 0%, transparent 70%)',
            filter: 'blur(80px)',
            pointerEvents: 'none'
          }}
          aria-hidden="true"
        />

        <div className="container-wide" style={{ position: 'relative', zIndex: 2 }}>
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
                fontFamily: 'var(--font-sans, "Inter", sans-serif)',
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
                    e.currentTarget.style.color = '#34d399';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <Home size={13} />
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
                    e.currentTarget.style.color = '#34d399';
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
                  href={getAppUrl('/services/multimedia')}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('/services/multimedia');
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
                    e.currentTarget.style.color = '#34d399';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                  }}
                >
                  <span>Multimedia</span>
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
                    width: '6px',
                    height: '6px',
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
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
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
                Interactive multimedia experiences
                <span
                  style={{
                    display: 'block',
                    marginTop: '0.25rem',
                    background: 'linear-gradient(135deg, var(--brand-accent-vibrant, #67C84A) 0%, var(--brand-cyan-300, #00d2d4) 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                  }}
                >
                  Designed to engage, built to communicate
                </span>
              </h1>

              {/* Hero Description */}
              <p
                style={{
                  fontSize: 'clamp(0.95rem, 1.35vw, 1.2rem)',
                  fontWeight: 400,
                  color: 'rgba(255, 255, 255, 0.88)',
                  lineHeight: 1.65,
                  maxWidth: '65ch',
                  margin: '0 0 2rem'
                }}
              >
                Transform complex ideas into compelling visual experiences. Explore how cinematic 3D animation, motion design, interactive environments, and immersive storytelling bring products, technologies, and ideas to life.
              </p>

              {/* Authority Trust Strip */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  flexWrap: 'wrap',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                  fontSize: '0.82rem',
                  color: 'rgba(255, 255, 255, 0.78)',
                  fontWeight: 700,
                  letterSpacing: '0.04em'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Award size={15} color="var(--brand-accent-vibrant, #67C84A)" />
                  <span>4K PRODUCTION QUALITY</span>
                </span>
               
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <Monitor size={15} color="var(--brand-cyan-300, #00d2d4)" />
                  <span>MULTI-DEVICE EXPERIENCES</span>
                </span>
                
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <ShieldCheck size={15} color="#38bdf8" />
                  <span>ACCESSIBLE CONTENT</span>
                </span>
              </div>
            </div>

            {/* Right Hero Visual Showcase: Real Production hero.png (Unclipped & Natural Aspect Ratio) */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <div
                style={{
                  width: '100%',
                  maxWidth: '560px',
                  borderRadius: '24px',
                  position: 'relative',
                  background: 'radial-gradient(ellipse at 50% 50%, rgba(0, 210, 212, 0.12) 0%, rgba(103, 200, 74, 0.08) 50%, rgba(7, 11, 20, 0.95) 100%)',
                  border: '1px solid rgba(0, 210, 212, 0.35)',
                  boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65), 0 0 45px rgba(0, 210, 212, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.12)',
                  padding: 'clamp(1rem, 2.5vw, 1.75rem)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden'
                }}
              >
                <img
                  src={getAssetUrl('/images/multimedia/demo/hero.png')}
                  alt="HexaLearn Multimedia & Creative Studio"
                  style={{
                    width: '100%',
                    height: 'auto',
                    maxWidth: '100%',
                    objectFit: 'contain',
                    display: 'block'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 02. FEATURED SHOWCASE (6 NEW MULTIMEDIA DEMOS)                            */}
      {/* ========================================================================= */}
      <section
        id="demos"
        style={{
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          backgroundColor: '#ffffff'
        }}
      >
        <div className="container-wide">
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)' }}>
            <div
              className="badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(62, 143, 42, 0.1)',
                color: 'var(--brand-primary, #3E8F2A)',
                border: '1px solid rgba(62, 143, 42, 0.25)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem'
              }}
            >
              <Layers size={13} color="var(--brand-primary, #3E8F2A)" />
              <span>FEATURED SHOWCASE</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: '0 0 0.85rem'
              }}
            >
              Featured creative experiences
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                margin: '0 auto 1.75rem',
                maxWidth: '800px'
              }}
            >
              Explore a collection of multimedia demonstrations showcasing the creative possibilities of 3D visualization, animation, motion design, and interactive technologies.
            </p>

            {/* Category Filter Pills */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                flexWrap: 'wrap'
              }}
            >
              {MULTIMEDIA_DEMO_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    style={{
                      padding: '0.45rem 1.15rem',
                      borderRadius: 'var(--radius-full, 9999px)',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      border: isSelected ? '1.5px solid var(--brand-primary, #3E8F2A)' : '1.5px solid var(--border-light, #e2e8f0)',
                      backgroundColor: isSelected ? 'var(--brand-primary, #3E8F2A)' : '#ffffff',
                      color: isSelected ? '#ffffff' : 'var(--text-secondary, #475569)',
                      cursor: 'pointer',
                      transition: 'all 0.18s ease'
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 6 Flagship Creative Demos Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 340px), 1fr))',
              gap: '1.75rem'
            }}
          >
            {filteredDemos.map((demo) => {
              const playerUrl = getAppUrl(`/demos/video-player?service=multimedia&id=${demo.id}&video=${encodeURIComponent(demo.videoUrl)}&title=${encodeURIComponent(demo.title)}`);
              return (
                <div
                  key={demo.id}
                  className="multimedia-card"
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
                    borderRadius: '16px',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                >
                  <div>
                    {/* Top Preview Frame with Real Production Demo Image */}
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '16 / 9',
                        borderRadius: '12px',
                        marginBottom: '1.25rem',
                        position: 'relative',
                        overflow: 'hidden',
                        backgroundColor: '#0a0f1d',
                        border: '1px solid var(--border-light, #e2e8f0)'
                      }}
                    >
                      <img
                        className="multimedia-img"
                        src={getAssetUrl(demo.imageUrl)}
                        alt={demo.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: 'center',
                          display: 'block',
                          transition: 'transform 0.4s ease'
                        }}
                        loading="lazy"
                      />

                      {/* Play Action Overlay Button */}
                      <div
                        style={{
                          position: 'absolute',
                          inset: 0,
                          backgroundColor: 'rgba(0, 18, 56, 0.28)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          transition: 'background-color 0.2s ease'
                        }}
                      >
                        <div
                          className="multimedia-play-btn"
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(255, 255, 255, 0.95)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.35)',
                            transition: 'all 0.25s ease'
                          }}
                        >
                          <Play size={20} color="#001238" fill="#001238" style={{ marginLeft: '3px' }} />
                        </div>
                      </div>

                      {/* Duration / Resolution Pill Overlay */}
                      {/* <span
                        style={{
                          position: 'absolute',
                          bottom: '10px',
                          right: '10px',
                          fontSize: '0.70rem',
                          fontFamily: "var(--font-sans, 'Inter', sans-serif)",
                          fontWeight: 700,
                          letterSpacing: '0.03em',
                          padding: '0.22rem 0.6rem',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(0, 0, 0, 0.75)',
                          color: '#ffffff',
                          backdropFilter: 'blur(4px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)'
                        }}
                      >
                        {demo.resolution} · {demo.duration}
                      </span> */}
                    </div>

                    {/* Card Title (H3) in Sentence case */}
                    <h3
                      style={{
                        fontSize: 'clamp(1.25rem, 2vw, 1.45rem)',
                        fontWeight: 700,
                        color: 'var(--brand-navy-950, #001238)',
                        lineHeight: 1.3,
                        margin: '0 0 0.65rem'
                      }}
                    >
                      {demo.title}
                    </h3>

                    {/* Tech / Tool Tag Pill */}
                    {demo.techToolTagPill && (
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.45rem',
                          fontSize: '0.76rem',
                          fontWeight: 700,
                          padding: '0.35rem 0.8rem',
                          borderRadius: 'var(--radius-full, 9999px)',
                          backgroundColor: 'rgba(62, 143, 42, 0.1)',
                          color: 'var(--brand-primary, #3E8F2A)',
                          border: '1px solid rgba(62, 143, 42, 0.25)',
                          marginBottom: '0.85rem'
                        }}
                      >
                        <span
                          style={{
                            width: '6px',
                            height: '6px',
                            borderRadius: '50%',
                        flexShrink: 0,
                            backgroundColor: 'var(--brand-accent-vibrant, #67C84A)',
                            boxShadow: '0 0 6px rgba(103, 200, 74, 0.6)'
                          }}
                        />
                        <span>{demo.techToolTagPill}</span>
                      </div>
                    )}

                    {/* Description */}
                    <p
                      style={{
                        fontSize: '0.90rem',
                        color: 'var(--text-secondary, #475569)',
                        lineHeight: 1.6,
                        margin: '0 0 1.25rem'
                      }}
                    >
                      {demo.description}
                    </p>
                  </div>

                  <div>
                    {/* Capabilities Tags */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.25rem' }}>
                      {demo.capabilities.map((cap) => (
                        <span
                          key={cap}
                          style={{
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            padding: '0.2rem 0.5rem',
                            borderRadius: '4px',
                            backgroundColor: 'var(--bg-secondary, #f1f5f9)',
                            color: 'var(--brand-navy-950, #001238)',
                            border: '1px solid var(--border-light, #e2e8f0)'
                          }}
                        >
                          {cap}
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
                          width: '100%',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '0.55rem',
                          fontSize: '15.2px',
                          fontWeight: 700,
                          padding: '0.75rem 1.25rem',
                          borderRadius: 'var(--radius-full, 9999px)',
                          textDecoration: 'none'
                        }}
                      >
                        <Play size={16} fill="currentColor" />
                        <span>{demo.primaryCtaText || 'Launch Demo'}</span>
                        <ExternalLink size={14} style={{ opacity: 0.85 }} />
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
      {/* 03. CREATIVE PRODUCTION PROCESS (5 STAGES)                                */}
      {/* ========================================================================= */}
      <section
        id="process"
        style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
          paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
          borderTop: '1px solid var(--border-light, #e2e8f0)',
          borderBottom: '1px solid var(--border-light, #e2e8f0)'
        }}
      >
        <div className="container-wide">
          {/* Section Header */}
          <div style={{ textAlign: 'center', maxWidth: '820px', margin: '0 auto clamp(2rem, 3.5vw, 3.25rem)' }}>
            <div
              className="badge-pill"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(0, 69, 147, 0.08)',
                color: 'var(--brand-blue-600, #004593)',
                border: '1px solid rgba(0, 69, 147, 0.18)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem'
              }}
            >
              <Workflow size={13} color="var(--brand-primary, #3E8F2A)" />
              <span>PRODUCTION METHODOLOGY</span>
            </div>

            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.2,
                letterSpacing: '-0.025em',
                margin: '0 0 0.85rem'
              }}
            >
              From creative concept to production-ready experience
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                color: 'var(--text-secondary, #475569)',
                lineHeight: 1.65,
                margin: 0
              }}
            >
              Every production moves through a structured creative process, combining visual direction, technical execution, and quality verification.
            </p>
          </div>

          {/* 5 Process Stage Cards Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
              gap: '1.25rem'
            }}
          >
            {creativeProcessStages.map((stage, idx) => {
              const StageIcon = stage.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '16px',
                    border: '1.5px solid var(--border-light, #e2e8f0)',
                    padding: '1.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.02)'
                  }}
                >
                  <div>
                    {/* Stage Header Badge */}
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '1rem'
                      }}
                    >
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.55rem',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(0, 69, 147, 0.08)',
                          color: 'var(--brand-blue-600, #004593)',
                          fontFamily: "var(--font-sans, 'Inter', sans-serif)",
                          letterSpacing: '0.04em'
                        }}
                      >
                        STAGE 0{idx + 1}
                      </span>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-secondary, #f1f5f9)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <StageIcon size={16} color="var(--brand-primary, #3E8F2A)" />
                      </div>
                    </div>

                    {/* Stage Title in Sentence case */}
                    <h3
                      style={{
                        fontSize: '1.15rem',
                        fontWeight: 800,
                        color: 'var(--brand-navy-950, #001238)',
                        lineHeight: 1.3,
                        margin: '0 0 0.65rem'
                      }}
                    >
                      {stage.title}
                    </h3>

                    {/* Stage Description */}
                    <p
                      style={{
                        fontSize: '0.88rem',
                        color: 'var(--text-secondary, #475569)',
                        lineHeight: 1.55,
                        margin: '0 0 1.25rem'
                      }}
                    >
                      {stage.desc}
                    </p>
                  </div>

                  {/* Checkpoint Assurance */}
                  <div
                    style={{
                      paddingTop: '0.75rem',
                      borderTop: '1px solid var(--border-light, #f1f5f9)',
                      fontSize: '0.78rem',
                      color: 'var(--brand-accent, #49A429)',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem'
                    }}
                  >
                    <CheckCircle2 size={14} style={{ flexShrink: 0 }} />
                    <span>{stage.assurance}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 04. CONVERSION CTA BOOKEND SECTION                                        */}
      {/* ========================================================================= */}
      <section
        id="contact"
        aria-label="Start a Multimedia Production"
        style={{
          padding: 'clamp(4.5rem, 6.5vw, 6.5rem) 0',
          backgroundColor: '#070b14',
          color: '#ffffff',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Ambient Glow Graphic */}
        <div
          style={{
            position: 'absolute',
            top: '-20%',
            right: '-10%',
            width: '600px',
            height: '600px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(0, 210, 212, 0.18) 0%, transparent 65%)',
            filter: 'blur(80px)'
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
            {/* Eyebrow Badge */}
            <div
              className="badge-pill dark"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 800,
                padding: '0.35rem 0.85rem',
                borderRadius: 'var(--radius-full, 9999px)',
                backgroundColor: 'rgba(103, 200, 74, 0.14)',
                color: 'var(--brand-accent-vibrant, #67C84A)',
                border: '1px solid rgba(103, 200, 74, 0.35)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '1.25rem'
              }}
            >
              <Film size={14} color="#67C84A" />
              <span>START A PRODUCTION</span>
            </div>

            {/* Section H2 Heading in Sentence case */}
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                color: '#ffffff',
                marginBottom: '1rem',
                lineHeight: 1.18,
                fontWeight: 800,
                letterSpacing: '-0.025em'
              }}
            >
              Have a complex idea worth bringing to life?
            </h2>

            {/* Section Description with strict HexaLearn CamelCase */}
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
              From cinematic 3D animation to interactive product experiences, HexaLearn helps organizations turn complex concepts into meaningful visual communication.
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
              {/* Primary Action Button (Strict 15.2px, 700, 9999px) */}
              <button
                onClick={() => onOpenConsultation?.('Multimedia & Creative Production Consultation')}
                className="btn btn-primary"
                style={{
                  padding: '0.85rem 2.4rem',
                  fontSize: '15.2px',
                  fontWeight: 700,
                  borderRadius: 'var(--radius-full, 9999px)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.65rem',
                  cursor: 'pointer'
                }}
              >
                <span>Let's create something remarkable</span>
                <ArrowRight size={15} />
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
                    padding: '0.75rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.borderColor = 'var(--brand-accent-vibrant, #67C84A)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  <Mail size={16} color="var(--brand-cyan-300, #00d2d4)" />
                  <span>contact-us@hexalearn.com</span>
                </a>

                <a
                  href="tel:+919938339054"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.75rem 1.6rem',
                    borderRadius: 'var(--radius-full, 9999px)',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.2)',
                    color: '#ffffff',
                    fontSize: '0.92rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.borderColor = 'var(--brand-accent-vibrant, #67C84A)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                  }}
                >
                  <Phone size={16} color="var(--brand-cyan-300, #00d2d4)" />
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
                color: 'rgba(255, 255, 255, 0.75)'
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
              <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={15} color="var(--brand-cyan-300, #00d2d4)" />
                <span>WCAG, ADA, and 508 compliance</span>
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default MultimediaDemosPage;
