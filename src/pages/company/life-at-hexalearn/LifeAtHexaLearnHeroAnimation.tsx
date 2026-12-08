import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { getAppUrl } from '../../../services/urlHelper';
import { 
  Award, 
  ExternalLink, 
  Camera, 
  Compass, 
  ChevronRight, 
  CheckCircle2,
  Calendar,
  X,
  Maximize2
} from 'lucide-react';

interface MomentCard {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  accentColor: string;
  imageUrl: string;
  location: string;
  objectPosition?: string;
}

export const LifeAtHexaLearnHeroAnimation: React.FC = () => {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<MomentCard | null>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const slot1Refs = useRef<(HTMLDivElement | null)[]>([]);
  const slot2Refs = useRef<(HTMLDivElement | null)[]>([]);
  const isPausedRef = useRef<boolean>(false);
  const isModalOpenRef = useRef<boolean>(false);

  useEffect(() => {
    isModalOpenRef.current = !!selectedCard;
  }, [selectedCard]);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCard(null);
      }
    };
    if (selectedCard) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCard]);

  // Smooth sub-pixel per-card GPU translate3d loop (eliminates scrollLeft integer jerk & iOS wide-layer blanking)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const getMetrics = (rowEl: HTMLDivElement | null, slots: (HTMLDivElement | null)[]) => {
      const first = slots[0];
      if (!rowEl || !first) return null;
      const viewW = rowEl.clientWidth || window.innerWidth;
      const cardW = first.offsetWidth;
      if (cardW <= 0) return null;
      const gap = window.innerWidth <= 640 ? 9 : 14;
      return { viewW, cardW, gap, step: cardW + gap };
    };

    let m1 = getMetrics(row1Ref.current, slot1Refs.current);
    let m2 = getMetrics(row2Ref.current, slot2Refs.current);
    let xs1: number[] = m1 ? slot1Refs.current.map((_, i) => i * m1!.step) : [];
    let xs2: number[] = m2 ? slot2Refs.current.map((_, i) => (i - 1) * m2!.step) : [];

    const applyPositions = (slots: (HTMLDivElement | null)[], xs: number[]) => {
      for (let i = 0; i < slots.length; i++) {
        const el = slots[i];
        if (el && xs[i] !== undefined) {
          el.style.transform = `translate3d(${xs[i].toFixed(2)}px, 0, 0)`;
        }
      }
    };

    applyPositions(slot1Refs.current, xs1);
    applyPositions(slot2Refs.current, xs2);

    let lastWidth = window.innerWidth;

    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;

      m1 = getMetrics(row1Ref.current, slot1Refs.current);
      m2 = getMetrics(row2Ref.current, slot2Refs.current);
      if (m1) {
        xs1 = slot1Refs.current.map((_, i) => i * m1!.step);
        applyPositions(slot1Refs.current, xs1);
      }
      if (m2) {
        xs2 = slot2Refs.current.map((_, i) => (i - 1) * m2!.step);
        applyPositions(slot2Refs.current, xs2);
      }
    };

    window.addEventListener('resize', handleResize);

    let rafId = 0;
    let lastTime = performance.now();

    const stepFrame = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!isPausedRef.current && !isModalOpenRef.current) {
        if (!m1) {
          m1 = getMetrics(row1Ref.current, slot1Refs.current);
          if (m1) xs1 = slot1Refs.current.map((_, i) => i * m1!.step);
        }
        if (!m2) {
          m2 = getMetrics(row2Ref.current, slot2Refs.current);
          if (m2) xs2 = slot2Refs.current.map((_, i) => (i - 1) * m2!.step);
        }

        const isMobile = window.innerWidth <= 640;
        const speed1 = isMobile ? 28 : 38;
        const speed2 = isMobile ? 25 : 34;

        // Track 1: Glides Left
        if (m1 && xs1.length > 0) {
          const dx = speed1 * dt;
          for (let i = 0; i < xs1.length; i++) xs1[i] -= dx;
          let maxX = Math.max(...xs1);
          for (let i = 0; i < xs1.length; i++) {
            if (xs1[i] + m1.cardW < -m1.gap) {
              xs1[i] = maxX + m1.step;
              maxX = xs1[i];
            }
          }
          applyPositions(slot1Refs.current, xs1);
        }

        // Track 2: Glides Right
        if (m2 && xs2.length > 0) {
          const dx = speed2 * dt;
          for (let i = 0; i < xs2.length; i++) xs2[i] += dx;
          let minX = Math.min(...xs2);
          for (let i = 0; i < xs2.length; i++) {
            if (xs2[i] > m2.viewW + m2.gap) {
              xs2[i] = minX - m2.step;
              minX = xs2[i];
            }
          }
          applyPositions(slot2Refs.current, xs2);
        }
      }

      rafId = window.requestAnimationFrame(stepFrame);
    };

    rafId = window.requestAnimationFrame(stepFrame);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Row 1 Cards (Top Track - Glides Left)
  const track1Cards: MomentCard[] = [
    {
      id: 't1-1',
      title: 'Annual team summit',
      subtitle: 'Team alignment and year kickoff',
      category: 'ALL-HANDS',
      accentColor: '#67C84A',
      imageUrl: '/images/life%20at%20hexalearn/Events/P-02.png',
      location: 'Main auditorium',
      objectPosition: 'center 20%'
    },
    {
      id: 't1-2',
      title: 'Agile dev sprint',
      subtitle: 'Building and shipping features together',
      category: 'DEV TEAM',
      accentColor: '#00d2d4',
      imageUrl: '/images/life%20at%20hexalearn/Workplace/Collaborative-Office-Laptop-Moment.png',
      location: 'Engineering hub',
      objectPosition: 'center 20%'
    },
    {
      id: 't1-3',
      title: 'Annual awards night',
      subtitle: 'Celebrating great work and milestones',
      category: 'AWARDS',
      accentColor: '#f59e0b',
      imageUrl: '/images/life%20at%20hexalearn/Awards/Pic-01.png',
      location: 'Gala stage',
      objectPosition: 'center 8%'
    },
    {
      id: 't1-4',
      title: 'Creative & LXD studio',
      subtitle: 'Designing engaging learning experiences',
      category: 'CREATIVE LAB',
      accentColor: '#a78bfa',
      imageUrl: '/images/life%20at%20hexalearn/Workplace/Bright-Indian-Office-Team-Brainstorming--01.png',
      location: 'Studio 3',
      objectPosition: 'center 18%'
    },
    {
      id: 't1-5',
      title: 'Nature offsite retreat',
      subtitle: 'Relaxing and connecting outdoors',
      category: 'OFFSITE',
      accentColor: '#10b981',
      imageUrl: '/images/life%20at%20hexalearn/Offsite%20visits/shared-image.png',
      location: 'Hilltop resort',
      objectPosition: 'center 25%'
    },
    {
      id: 't1-6',
      title: 'Client collaboration',
      subtitle: 'Working directly with client teams',
      category: 'CLIENT SYNC',
      accentColor: '#38bdf8',
      imageUrl: '/images/life%20at%20hexalearn/Client%20call/1.png',
      location: 'Meeting room',
      objectPosition: 'center 25%'
    },
    {
      id: 't1-7',
      title: 'Team learning session',
      subtitle: 'Hands-on workshops and certifications',
      category: 'LEARNING',
      accentColor: '#ec4899',
      imageUrl: '/images/life%20at%20hexalearn/Workplace/Collaborative-Training-Session-in-a-Modern-Classroom.png',
      location: 'Training room',
      objectPosition: 'center 18%'
    },
    {
      id: 't1-8',
      title: 'Festive team celebrations',
      subtitle: 'Sharing food, smiles, and traditions',
      category: 'CELEBRATIONS',
      accentColor: '#f43f5e',
      imageUrl: '/images/life%20at%20hexalearn/Fun%20moment/Picture-01.png',
      location: 'Social lounge',
      objectPosition: 'center 25%'
    }
  ];

  // Row 2 Cards (Bottom Track - Glides Right)
  const track2Cards: MomentCard[] = [
    {
      id: 't2-1',
      title: 'Team recognition',
      subtitle: 'Honoring dedicated contributions',
      category: 'EXCELLENCE',
      accentColor: '#f59e0b',
      imageUrl: '/images/life%20at%20hexalearn/Awards/Pic-02.png',
      location: 'Annual gala',
      objectPosition: 'center 8%'
    },
    {
      id: 't2-2',
      title: 'Focused engineering',
      subtitle: 'Building reliable cloud software',
      category: 'TECH SPRINT',
      accentColor: '#00d2d4',
      imageUrl: '/images/life%20at%20hexalearn/Workplace/Attentive-Team-in-a-Modern-Office.png',
      location: 'HexaLearn hub',
      objectPosition: 'center 18%'
    },
    {
      id: 't2-3',
      title: 'Team outdoor trip',
      subtitle: 'Exploring nature trails together',
      category: 'WELLNESS',
      accentColor: '#10b981',
      imageUrl: '/images/life%20at%20hexalearn/Offsite%20visits/shared-image-(3).png',
      location: 'Nature reserve',
      objectPosition: 'center 18%'
    },
    {
      id: 't2-4',
      title: 'Shared team meals',
      subtitle: 'Enjoying festive lunches together',
      category: 'COMMUNITY',
      accentColor: '#f97316',
      imageUrl: '/images/life%20at%20hexalearn/other%20activities/P-001.png',
      location: 'Cafe & terrace',
      objectPosition: 'center center'
    },
    {
      id: 't2-5',
      title: 'Sprint planning sync',
      subtitle: 'Reviewing project goals and roadmaps',
      category: 'CLIENT SYNC',
      accentColor: '#38bdf8',
      imageUrl: '/images/life%20at%20hexalearn/Client%20call/2.png',
      location: 'Meeting pod 1',
      objectPosition: 'center 25%'
    },
    {
      id: 't2-6',
      title: 'Modern workspace',
      subtitle: 'Comfortable, well-equipped desks',
      category: 'WORKPLACE',
      accentColor: '#67C84A',
      imageUrl: '/images/life%20at%20hexalearn/Workplace/Three-Men-Working-in-a-Modern-Office.png',
      location: 'Main workspace',
      objectPosition: 'center 12%'
    },
    {
      id: 't2-7',
      title: 'Milestone celebration',
      subtitle: 'Recognizing team achievements',
      category: 'GALA NIGHT',
      accentColor: '#a78bfa',
      imageUrl: '/images/life%20at%20hexalearn/Awards/Pic-04.png',
      location: 'Grand ballroom',
      objectPosition: 'center 8%'
    },
    {
      id: 't2-8',
      title: 'Coffee break chats',
      subtitle: 'Relaxed moments between sprints',
      category: 'BALANCE',
      accentColor: '#eab308',
      imageUrl: '/images/life%20at%20hexalearn/Workplace/WhatsApp-Image-2026-10-08.png',
      location: 'Breakout hub',
      objectPosition: 'center 22%'
    }
  ];

  // Helper to render individual photo card inside an independently positioned GPU slot
  const renderCard = (
    card: MomentCard,
    idx: number,
    slotRefs: React.MutableRefObject<(HTMLDivElement | null)[]>
  ) => {
    const isHovered = hoveredCard === card.id;

    return (
      <div
        key={card.id}
        ref={(el) => { slotRefs.current[idx] = el; }}
        className="hero-moment-slot"
        style={{
          position: 'absolute',
          top: '4px',
          left: 0,
          width: 'clamp(250px, 20vw, 345px)',
          height: 'calc(100% - 8px)',
          willChange: 'transform',
          backfaceVisibility: 'hidden',
          WebkitBackfaceVisibility: 'hidden'
        }}
      >
        <div
          className="hero-moment-card"
          onMouseEnter={() => setHoveredCard(card.id)}
          onMouseLeave={() => setHoveredCard(null)}
          onClick={() => setSelectedCard(card)}
          title="Click to view moment details"
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '16px',
            position: 'relative',
            overflow: 'hidden',
            backgroundColor: '#001238',
            border: isHovered
              ? `2px solid ${card.accentColor}`
              : '1px solid rgba(255, 255, 255, 0.14)',
            boxShadow: isHovered
              ? `0 18px 42px rgba(0, 0, 0, 0.75), 0 0 24px ${card.accentColor}40`
              : '0 8px 22px rgba(0, 0, 0, 0.5)',
            transform: isHovered ? 'translateY(-4px) scale(1.02)' : undefined,
            transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease, box-shadow 0.3s ease',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          {/* Background Image */}
          <img
            src={getAppUrl(card.imageUrl)}
            alt={card.title}
            loading="eager"
            decoding="async"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: card.objectPosition || 'center 18%',
              display: 'block',
              transition: 'transform 0.5s ease',
              transform: isHovered ? 'scale(1.06)' : undefined
            }}
          />

          {/* Top Right Expand Icon Hint on Hover */}
          <div
            style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              width: '28px',
              height: '28px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 18, 56, 0.85)',
              border: `1px solid ${card.accentColor}70`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: card.accentColor,
              opacity: isHovered ? 1 : 0,
              transform: isHovered ? 'scale(1)' : 'scale(0.8)',
              transition: 'all 0.25s ease',
              zIndex: 2
            }}
          >
            <Maximize2 size={13} />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      className="hero-fullvw-cascade"
      onMouseEnter={() => { isPausedRef.current = true; }}
      onMouseLeave={() => { isPausedRef.current = false; }}
      onTouchStart={() => { isPausedRef.current = true; }}
      onTouchEnd={() => { isPausedRef.current = false; }}
      onTouchCancel={() => { isPausedRef.current = false; }}
      style={{
        position: 'relative',
        width: '100%',
        overflow: 'hidden',
        marginTop: 'clamp(0.6rem, 1.2vh, 1.05rem)',
        padding: '0.2rem 0 0.45rem'
      }}
    >
      <style>{`
        @keyframes modalFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes modalScaleIn {
          from {
            opacity: 0;
            transform: scale(0.92) translateY(12px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .marquee-viewport-row {
          position: relative;
          width: 100%;
          height: clamp(132px, 20.5svh, 248px);
          overflow: hidden;
        }

        .cascade-mask {
          mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 6%,
            black 94%,
            transparent 100%
          );
          -webkit-mask-image: linear-gradient(
            to right,
            transparent 0%,
            black 6%,
            black 94%,
            transparent 100%
          );
        }

        @media (max-width: 1024px) {
          .hero-status-strip {
            width: 100%;
            box-sizing: border-box;
            flex-wrap: wrap !important;
            justify-content: center;
            gap: 0.4rem 0.65rem !important;
            padding: 0 0.85rem;
            font-size: 0.76rem !important;
          }
          .hero-status-pill {
            padding: 0.24rem 0.68rem !important;
            flex-shrink: 0;
          }
          .hero-status-hint {
            flex-shrink: 0;
            white-space: nowrap;
          }
        }

        @media (max-width: 900px) {
          .hero-fullvw-cascade {
            margin-top: 0.65rem !important;
          }
          .marquee-viewport-row {
            height: clamp(112px, 17.5svh, 173px);
          }
          .hero-moment-slot {
            width: clamp(190px, 32vw, 250px) !important;
          }
        }

        @media (max-width: 768px) {
          .cascade-mask {
            mask-image: none !important;
            -webkit-mask-image: none !important;
          }
        }

        @media (max-height: 760px) {
          .hero-fullvw-cascade {
            margin-top: 0.45rem !important;
            padding: 0.1rem 0 0.25rem !important;
          }
          .marquee-viewport-row {
            height: clamp(106px, 17svh, 163px);
          }
          .hero-status-strip {
            margin-top: 0.4rem !important;
          }
        }

        @media (max-width: 640px) {
          .hero-fullvw-cascade {
            margin-top: 0.5rem !important;
            padding: 0.15rem 0 0.35rem !important;
          }

          .cascade-mask {
            gap: 0.4rem !important;
          }

          .marquee-viewport-row {
            height: clamp(100px, 16svh, 158px);
          }

          .hero-moment-slot {
            width: 185px !important;
          }

          .hero-moment-card {
            border-radius: 13px !important;
          }

          .hero-moment-card img {
            object-fit: cover !important;
          }

          .hero-status-strip {
            flex-direction: column !important;
            align-items: center !important;
            margin-top: 0.55rem !important;
            font-size: 0.76rem !important;
            gap: 0.4rem !important;
          }
          .hero-status-pill {
            padding: 0.24rem 0.68rem !important;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-viewport-row {
            display: flex;
            gap: 0.75rem;
            padding: 0 0.75rem;
            height: auto;
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
          }
          .hero-moment-slot {
            position: static !important;
            transform: none !important;
            flex-shrink: 0;
            height: clamp(110px, 18svh, 180px) !important;
          }
        }
      `}</style>

      {/* Masked Dual Streaming Track Container */}
      <div className="cascade-mask" style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.45rem, 0.9vh, 0.75rem)' }}>
        {/* Track 1: Glides Left */}
        <div className="marquee-viewport-row" ref={row1Ref}>
          {track1Cards.map((card, idx) => renderCard(card, idx, slot1Refs))}
        </div>

        {/* Track 2: Glides Right */}
        <div className="marquee-viewport-row" ref={row2Ref}>
          {track2Cards.map((card, idx) => renderCard(card, idx, slot2Refs))}
        </div>
      </div>

      {/* Interactive Bottom Status Strip */}
      <div
        className="hero-status-strip"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.85rem',
          marginTop: 'clamp(0.5rem, 1vh, 0.85rem)',
          fontSize: '0.78rem',
          color: 'rgba(255, 255, 255, 0.82)'
        }}
      >
        <div
          className="hero-status-pill"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            backgroundColor: 'rgba(0, 18, 56, 0.85)',
            border: '1px solid rgba(103, 200, 74, 0.3)',
            borderRadius: '9999px',
            padding: '0.3rem 0.85rem'
          }}
        >
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#67C84A',
              boxShadow: '0 0 10px #67C84A'
            }}
          />
          <span style={{ fontWeight: 800, color: '#ffffff' }}>LIVE TEAM STREAM</span>
        </div>

        <div className="hero-status-hint" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
          <span>Click any photo to view details</span>
        </div>
      </div>

      {/* High-Resolution Interactive Moment Popup Lightbox Modal (portaled to body to escape sticky transform stacking context) */}
      {selectedCard && typeof document !== 'undefined' && createPortal(
        <div
          className="moment-modal-backdrop"
          onClick={() => setSelectedCard(null)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: 'rgba(0, 10, 28, 0.86)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'clamp(0.75rem, 2.5vw, 1.25rem)',
            animation: 'modalFadeIn 0.22s ease-out'
          }}
        >
          <div
            className="moment-modal-dialog"
            onClick={(e) => e.stopPropagation()}
            style={{
              position: 'relative',
              width: 'min(780px, 94vw)',
              maxHeight: '90dvh',
              backgroundColor: '#001238',
              borderRadius: '20px',
              border: `2px solid ${selectedCard.accentColor}70`,
              boxShadow: `0 25px 60px rgba(0, 0, 0, 0.85), 0 0 35px ${selectedCard.accentColor}30`,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              animation: 'modalScaleIn 0.28s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedCard(null)}
              aria-label="Close modal"
              style={{
                position: 'absolute',
                top: '12px',
                right: '12px',
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: 'rgba(0, 18, 56, 0.88)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                zIndex: 10,
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.5)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(0, 18, 56, 0.88)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <X size={18} />
            </button>

            {/* High-Resolution Photo Display (Dual Layer: Ambient Fill + 100% Uncropped Contain) */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 'clamp(260px, 68dvh, 620px)',
                overflow: 'hidden',
                backgroundColor: '#00081a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* Layer 1: Ambient Blurred Backdrop Fill */}
              <img
                src={getAppUrl(selectedCard.imageUrl)}
                alt=""
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  inset: -20,
                  width: 'calc(100% + 40px)',
                  height: 'calc(100% + 40px)',
                  objectFit: 'cover',
                  objectPosition: selectedCard.objectPosition || 'center 20%',
                  filter: 'blur(30px) brightness(0.32)',
                  opacity: 0.75,
                  pointerEvents: 'none'
                }}
              />

              {/* Layer 2: Subtle Radial Vignette */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'radial-gradient(ellipse at center, transparent 35%, rgba(0, 10, 28, 0.75) 100%)',
                  pointerEvents: 'none',
                  zIndex: 1
                }}
              />

              {/* Layer 3: Main Foreground Photo - 100% Visible with ZERO Cropping */}
              <img
                src={getAppUrl(selectedCard.imageUrl)}
                alt={selectedCard.title}
                style={{
                  position: 'relative',
                  zIndex: 2,
                  width: '100%',
                  height: '100%',
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                  objectPosition: 'center',
                  display: 'block'
                }}
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
};
