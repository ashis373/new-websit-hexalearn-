import React, { useState, useEffect, useRef } from 'react';
import { HeartHandshake, MapPin, ChevronDown } from 'lucide-react';
import { getAppUrl } from '../../../services/urlHelper';
import { LifeAtHexaLearnHeroAnimation } from './LifeAtHexaLearnHeroAnimation';

interface LifeAtHexaLearnHeroProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

interface FullscreenSlide {
  id: string;
  badge: string;
  title: string;
  lead: string;
  tag: string;
  location: string;
  accentColor: string;
  imageUrl: string;
}

export const LifeAtHexaLearnHero: React.FC<LifeAtHexaLearnHeroProps> = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const fullscreenSlides: FullscreenSlide[] = [
    {
      id: 'offsite-1',
      badge: 'ANNUAL RETREAT',
      title: 'Reconnecting beyond screens',
      lead: 'Stepping away from daily tasks to relax, explore, and connect as a team.',
      tag: '01 / 03',
      location: 'HexaLearn Team Retreat',
      accentColor: '#67C84A',
      imageUrl: '/images/life%20at%20hexalearn/Offsite%20visits/shared-image.png'
    },
    {
      id: 'offsite-2',
      badge: 'TEAM BONDING',
      title: 'Stronger together outdoors',
      lead: 'Shared trails and open conversations build the trust we bring back to work.',
      tag: '02 / 03',
      location: 'Nature Trails & Retreat',
      accentColor: '#00d2d4',
      imageUrl: '/images/life%20at%20hexalearn/Offsite%20visits/shared-image-(3).png'
    },
    {
      id: 'offsite-3',
      badge: 'ONE COMMUNITY',
      title: 'One team, shared success',
      lead: 'At HexaLearn, we celebrate milestones together and support every voice.',
      tag: '03 / 03',
      location: 'Team Getaways',
      accentColor: '#f59e0b',
      imageUrl: '/images/life%20at%20hexalearn/Offsite%20visits/shared-image-(5).png'
    }
  ];

  // Scroll listener to drive the seamless in-hero fullscreen sequence
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!heroRef.current) return;
          const rect = heroRef.current.getBoundingClientRect();
          const totalDistance = heroRef.current.offsetHeight - window.innerHeight;

          if (totalDistance <= 0) return;

          const progress = Math.max(0, Math.min(1, -rect.top / totalDistance));
          setScrollProgress(progress);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Phase 0: Initial Hero Title Stage (visible 0% - 24%)
  let heroStageOpacity = 1;
  let heroStageScale = 1;
  if (scrollProgress > 0.12) {
    heroStageOpacity = Math.max(0, 1 - (scrollProgress - 0.12) / 0.1);
    heroStageScale = 1 + (scrollProgress - 0.12) * 0.25;
  }

  // Active fullscreen slide index (0, 1, or 2)
  const activeSlideIndex =
    scrollProgress < 0.48 ? 0 : scrollProgress < 0.74 ? 1 : 2;

  // Slide opacity curves ensuring smooth crossfades
  const getSlideOpacity = (idx: number) => {
    if (idx === 0) {
      if (scrollProgress < 0.18) return 0;
      if (scrollProgress >= 0.18 && scrollProgress <= 0.26)
        return (scrollProgress - 0.18) / 0.08;
      if (scrollProgress > 0.26 && scrollProgress <= 0.44) return 1;
      if (scrollProgress > 0.44 && scrollProgress <= 0.52)
        return 1 - (scrollProgress - 0.44) / 0.08;
      return 0;
    } else if (idx === 1) {
      if (scrollProgress < 0.44) return 0;
      if (scrollProgress >= 0.44 && scrollProgress <= 0.52)
        return (scrollProgress - 0.44) / 0.08;
      if (scrollProgress > 0.52 && scrollProgress <= 0.7) return 1;
      if (scrollProgress > 0.7 && scrollProgress <= 0.78)
        return 1 - (scrollProgress - 0.7) / 0.08;
      return 0;
    } else {
      if (scrollProgress < 0.7) return 0;
      if (scrollProgress >= 0.7 && scrollProgress <= 0.78)
        return (scrollProgress - 0.7) / 0.08;
      return 1;
    }
  };

  const isFullscreenActive = scrollProgress >= 0.18;
  const currentSlide = fullscreenSlides[activeSlideIndex];

  return (
    <section
      id="life-hero"
      ref={heroRef}
      className="life-hero-section"
      style={{
        position: 'relative',
        backgroundColor: '#000c22'
      }}
    >
      <style>{`
        .life-hero-section {
          height: 220vh;
        }

        .hero-sticky-viewport {
          position: sticky;
          top: 0;
          height: 100vh;
          height: 100svh;
          width: 100%;
          overflow: hidden;
          background-color: #000c22;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        @keyframes shimmerAurora {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        @keyframes beamTravel {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          30% {
            opacity: 1;
          }
          70% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }

        @keyframes pulseAura {
          0%, 100% {
            transform: translate(-50%, 0) scale(0.96);
            opacity: 0.45;
          }
          50% {
            transform: translate(-50%, 0) scale(1.06);
            opacity: 0.85;
          }
        }

        @keyframes liveBeaconGlow {
          0% {
            box-shadow: 0 0 0 0 rgba(103, 200, 74, 0.7);
          }
          70% {
            box-shadow: 0 0 0 8px rgba(103, 200, 74, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(103, 200, 74, 0);
          }
        }

        @keyframes bounceDownCue {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(5px);
          }
        }

        .hero-phase0-stage {
          position: absolute;
          inset: 0;
          display: flex;
          flex-direction: column;
          justify-content: flex-start;
          padding-top: 124px;
          padding-bottom: 42px;
          box-sizing: border-box;
          transition: opacity 0.2s linear;
          z-index: 10;
        }

        .hero-phase0-content {
          margin-top: auto;
          margin-bottom: auto;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-life-headline {
          font-family: var(--font-heading, "Plus Jakarta Sans", sans-serif);
          font-size: clamp(2.5rem, 6.2vw, 5.75rem);
          font-weight: 850;
          line-height: 1.08;
          letter-spacing: -0.035em;
          margin: 0 0 0.45rem;
          user-select: none;
        }

        .hero-life-prefix {
          color: #ffffff;
          display: inline-block;
          text-shadow: 0 4px 24px rgba(0, 0, 0, 0.5);
        }

        .hero-life-brand {
          background: linear-gradient(
            135deg,
            #67C84A 0%,
            #00d2d4 35%,
            #ffffff 65%,
            #67C84A 100%
          );
          background-size: 260% 260%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: shimmerAurora 7s ease-in-out infinite;
          display: inline-block;
          filter: drop-shadow(0 0 35px rgba(103, 200, 74, 0.38));
        }

        .hero-beam-track {
          width: min(340px, 80%);
          height: 2.5px;
          margin: clamp(0.65rem, 1.5svh, 1.35rem) auto 0;
          background: rgba(255, 255, 255, 0.12);
          position: relative;
          overflow: hidden;
          border-radius: 9999px;
        }

        .hero-life-tagline {
          font-size: clamp(0.95rem, 1.3vw, 1.18rem);
          color: rgba(255, 255, 255, 0.82);
          margin: clamp(0.65rem, 1.4svh, 1.15rem) auto 0;
          max-width: 60ch;
          font-family: var(--font-sans, "Inter", sans-serif);
          font-weight: 400;
          letter-spacing: 0.01em;
        }

        .hero-beam-glow {
          position: absolute;
          inset: 0;
          width: 55%;
          height: 100%;
          background: linear-gradient(90deg, transparent, #67C84A, #00d2d4, transparent);
          animation: beamTravel 3.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        /* Fullscreen Slide Layers */
        .hero-fullscreen-layer {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          will-change: opacity;
        }

        .hero-fullscreen-layer img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center 15%; /* Ensures all heads and faces are 100% visible */
          display: block;
        }

        /* Bottom Editorial Bar (Faces Remain Completely Free & Visible) */
        .hero-bottom-editorial-bar {
          position: absolute;
          bottom: clamp(1.5rem, 3.5vw, 3rem);
          left: 0;
          right: 0;
          z-index: 20;
          padding: 0 1.5rem;
          pointer-events: auto;
        }

        .hero-bottom-editorial-card {
          max-width: 960px;
          margin: 0 auto;
          background: rgba(0, 12, 34, 0.82);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 22px;
          padding: 1.25rem 1.75rem;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.75), 0 0 35px rgba(103, 200, 74, 0.15);
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          user-select: none;
        }

        @media (max-width: 768px) {
          .life-hero-section {
            height: 180vh;
          }
          .hero-fullscreen-layer img.slide-offsite-1 {
            object-position: 63% 15% !important; /* Ensures both lady and CEO are perfectly visible without face cut */
          }
          .hero-fullscreen-layer img.slide-offsite-2 {
            object-fit: contain !important;
            object-position: center 20% !important;
            position: relative;
            z-index: 1;
          }
          .hero-fullscreen-layer img.slide-offsite-3 {
            object-position: center 10% !important;
          }
        }

        @media (min-width: 769px) {
          .hero-slide-backdrop {
            display: none !important;
          }
        }

        @media (max-width: 480px) {
          .hero-fullscreen-layer img.slide-offsite-1 {
            object-position: 62% 12% !important;
          }
          .hero-fullscreen-layer img.slide-offsite-2 {
            object-fit: contain !important;
            object-position: center 20% !important;
          }
        }

        @media (max-width: 1024px) {
          .hero-phase0-stage {
            padding-top: 94px;
            padding-bottom: 38px;
          }
          .hero-life-headline {
            font-size: clamp(2.15rem, 6.2vw, 3.85rem);
          }
        }

        @media (max-height: 780px) {
          .hero-life-headline {
            font-size: clamp(2rem, 4.8vw, 3.65rem);
            margin-bottom: 0.25rem;
          }
          .hero-beam-track {
            margin-top: 0.45rem;
          }
          .hero-life-tagline {
            font-size: clamp(0.88rem, 1.15vw, 1.02rem);
            margin-top: 0.45rem;
          }
        }

        @media (max-width: 640px) {
          .hero-life-headline {
            font-size: clamp(1.95rem, 8.5vw, 3rem);
            line-height: 1.12;
          }
          .hero-beam-track {
            width: 200px;
          }
          .hero-life-tagline {
            font-size: 0.9rem;
            padding: 0 0.75rem;
          }
          .hero-bottom-editorial-bar {
            padding: 0 0.85rem !important;
            bottom: clamp(1rem, 2.5vw, 1.75rem) !important;
          }
          .hero-bottom-editorial-card {
            padding: 0.85rem 1rem;
            border-radius: 16px;
            gap: 0.25rem;
          }
          .hero-bottom-editorial-card h2 {
            font-size: 1.15rem !important;
            line-height: 1.25 !important;
          }
          .hero-bottom-editorial-card p {
            font-size: 0.78rem !important;
            line-height: 1.45 !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-life-brand {
            animation: none !important;
          }
          .hero-beam-glow {
            animation: none !important;
          }
          .hero-fullscreen-layer {
            transition: none !important;
          }
        }
      `}</style>

      {/* Sticky Fullscreen Stage */}
      <div className="hero-sticky-viewport">
        {/* ========================================================= */}
        {/* PHASE 0: INITIAL HERO TITLE & STREAMING PHOTO STREAM */}
        {/* ========================================================= */}
        <div
          className="hero-phase0-stage"
          style={{
            opacity: heroStageOpacity,
            transform: `scale(${heroStageScale})`,
            pointerEvents: heroStageOpacity < 0.1 ? 'none' : 'auto'
          }}
        >
          {/* Luminous Radiant Background Aura */}
          <div
            style={{
              position: 'absolute',
              top: '15%',
              left: '50%',
              transform: 'translate(-50%, 0)',
              width: 'min(920px, 90vw)',
              height: '420px',
              borderRadius: '50%',
              background:
                'radial-gradient(ellipse at center, rgba(103, 200, 74, 0.22) 0%, rgba(0, 210, 212, 0.14) 40%, transparent 70%)',
              filter: 'blur(80px)',
              pointerEvents: 'none',
              animation: 'pulseAura 8s ease-in-out infinite',
              zIndex: 0
            }}
          />

          <div className="hero-phase0-content">
            {/* Centered Grand Title Stage */}
            <div
              className="container-wide"
              style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}
            >
              {/* Grand Animated Headline: Life at HexaLearn */}
              <h1 className="hero-life-headline">
                <span className="hero-life-prefix">Life at </span>{'  '}
                <span className="hero-life-brand">HexaLearn</span>
              </h1>

              {/* Animated Light Beam Track */}
              <div className="hero-beam-track">
                <div className="hero-beam-glow" />
              </div>

              {/* Subtle Minimalist Tagline */}
              <p className="hero-life-tagline">
                Great work, real ownership, and balance that lasts.
              </p>
            </div>

            {/* Full-Viewport-Width (100VW) Kinetic Dual-Streaming Photo Stream */}
            <LifeAtHexaLearnHeroAnimation />
          </div>

          {/* Scroll Cue on Initial Hero */}
          <div
            style={{
              position: 'absolute',
              bottom: '14px',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.72rem',
              fontWeight: 700,
              color: 'rgba(255, 255, 255, 0.82)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              whiteSpace: 'nowrap'
            }}
          >
            <span>Scroll to explore</span>
            <div style={{ animation: 'bounceDownCue 1.8s infinite' }}>
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* PHASE 1-3: FULLSCREEN IMAGES WITH BOTTOM EDITORIAL BAR */}
        {/* ========================================================= */}
        {fullscreenSlides.map((slide, idx) => {
          const opacity = getSlideOpacity(idx);

          return (
            <div
              key={slide.id}
              className="hero-fullscreen-layer"
              style={{
                opacity,
                zIndex: isFullscreenActive ? idx + 2 : 0,
                transition: 'opacity 0.28s linear'
              }}
            >
              {/* Soft ambient backdrop for multi-person group photos on mobile screens */}
              {slide.id === 'offsite-2' && (
                <div
                  className="hero-slide-backdrop"
                  style={{
                    position: 'absolute',
                    inset: '-10%',
                    backgroundImage: `url(${getAppUrl(slide.imageUrl)})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center 20%',
                    filter: 'blur(30px) brightness(0.38)',
                    pointerEvents: 'none'
                  }}
                />
              )}

              {/* Fullscreen Photo (object-position center 15% ensures faces are completely visible) */}
              <img
                src={getAppUrl(slide.imageUrl)}
                alt={slide.title}
                className={`fullscreen-slide-img slide-${slide.id}`}
                loading={idx === 0 ? 'eager' : 'lazy'}
              />

              {/* Gradient Vignette ONLY at the Bottom so Faces in Top/Center Are 100% Clear */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(180deg, rgba(0, 10, 28, 0.3) 0%, transparent 25%, rgba(0, 8, 22, 0.65) 65%, rgba(0, 8, 22, 0.95) 100%)',
                  pointerEvents: 'none',
                  zIndex: 2
                }}
              />
            </div>
          );
        })}

        {/* ========================================================= */}
        {/* TEXT SHOWN AT THE BOTTOM OF THE IMAGE ("btn of the img") */}
        {/* ========================================================= */}
        {isFullscreenActive && (
          <div className="hero-bottom-editorial-bar">
            <div className="hero-bottom-editorial-card">
              {/* Top Row: Badge + Location + Step Counter */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.5rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      backgroundColor: currentSlide.accentColor
                    }}
                  />
                  <span
                    style={{
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      color: currentSlide.accentColor,
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase'
                    }}
                  >
                    {currentSlide.badge}
                  </span>
                  <span style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.72rem' }}>
                    •
                  </span>
                    <div
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        fontSize: '0.72rem',
                        color: 'rgba(255, 255, 255, 0.82)',
                        fontWeight: 600
                      }}
                    >
                      <MapPin size={11} color={currentSlide.accentColor} />
                      <span>{currentSlide.location}</span>
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: '#ffffff',
                      backgroundColor: 'rgba(255, 255, 255, 0.12)',
                      padding: '0.2rem 0.6rem',
                      borderRadius: '6px'
                    }}
                  >
                    {currentSlide.tag}
                  </span>
                </div>

                {/* Title */}
                <h2
                  style={{
                    fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)',
                    fontSize: 'clamp(1.35rem, 2.5vw, 2.1rem)',
                    fontWeight: 800,
                    color: '#ffffff',
                    margin: '0.15rem 0',
                    lineHeight: 1.2,
                    letterSpacing: '-0.025em'
                  }}
                >
                  {currentSlide.title}
                </h2>

                {/* Subtitle / Lead */}
                <p
                  style={{
                    fontSize: 'clamp(0.85rem, 1.1vw, 0.98rem)',
                    color: 'rgba(255, 255, 255, 0.82)',
                    margin: 0,
                    lineHeight: 1.5,
                    fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                  }}
                >
                  {currentSlide.lead}
                </p>
            </div>
          </div>
        )}

        {/* Right-Hand Navigation Dots when in Fullscreen Mode */}
        {isFullscreenActive && (
          <div
            style={{
              position: 'absolute',
              right: 'clamp(10px, 2vw, 24px)',
              top: '50%',
              transform: 'translateY(-50%)',
              zIndex: 25,
              display: 'flex',
              flexDirection: 'column',
              gap: '10px'
            }}
          >
            {fullscreenSlides.map((s, idx) => {
              const isActive = idx === activeSlideIndex;
              return (
                <button
                  key={s.id}
                  onClick={() => {
                    if (heroRef.current) {
                      const rect = heroRef.current.getBoundingClientRect();
                      const sectionTop = window.scrollY + rect.top;
                      const totalDistance = heroRef.current.offsetHeight - window.innerHeight;
                      if (totalDistance > 0) {
                        const targetProgress = idx === 0 ? 0.32 : idx === 1 ? 0.60 : 0.88;
                        window.scrollTo({
                          top: sectionTop + targetProgress * totalDistance,
                          behavior: 'smooth'
                        });
                      }
                    }
                  }}
                  aria-label={`Jump to slide ${idx + 1}: ${s.title}`}
                  style={{
                    width: isActive ? '22px' : '7px',
                    height: '7px',
                    borderRadius: '4px',
                    backgroundColor: isActive ? s.accentColor : 'rgba(255, 255, 255, 0.3)',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    boxShadow: isActive ? `0 0 10px ${s.accentColor}` : 'none'
                  }}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
