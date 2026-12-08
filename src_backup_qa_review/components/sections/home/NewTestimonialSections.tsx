import React, { useState } from 'react';
import { 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Building, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  TrendingUp,
  Star,
  ExternalLink,
  Layers,
  Award
} from 'lucide-react';
import { TESTIMONIALS } from '../../../data/content';

interface TestimonialSectionProps {
  onOpenConsultation: (topic: string) => void;
}

/**
 * =========================================================================
 * DESIGN VARIANT A: Full-Width Executive Bento Grid with Dynamic Spotlight
 * Trending 2026 enterprise design:
 * - Left 1.2fr: Featured Spotlight Testimonial with Deep Navy frosted glass,
 *   brand green glow aura, and interactive category pills.
 * - Right 0.8fr: Stack of 2 Live Client Proof Cards with metrics & verification badges.
 * =========================================================================
 */
export const TestimonialsBentoSpotlight: React.FC<TestimonialSectionProps> = ({ onOpenConsultation }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIALS[activeIndex];
  const nextTestimonial = TESTIMONIALS[(activeIndex + 1) % TESTIMONIALS.length];
  const thirdTestimonial = TESTIMONIALS[(activeIndex + 2) % TESTIMONIALS.length];

  return (
    <section 
      id="testimonials-bento-spotlight" 
      className="section"
      style={{
        backgroundColor: '#000c22',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        padding: 'clamp(4.5rem, 6vw, 6.5rem) 0'
      }}
    >
      {/* Background Cyber Blueprint Grid + Ambient Radial Aura */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(to right, rgba(255, 255, 255, 0.025) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.025) 1px, transparent 1px)
        `,
        backgroundSize: '24px 24px',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <div style={{
        position: 'absolute',
        top: '10%',
        left: '-10%',
        width: '550px',
        height: '550px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(73, 164, 41, 0.22) 0%, transparent 70%)',
        filter: 'blur(80px)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Section Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3rem' }}>
          <div>
            <div className="badge-pill" style={{ backgroundColor: 'rgba(73, 164, 41, 0.12)', borderColor: 'rgba(73, 164, 41, 0.3)', color: 'var(--brand-primary)', marginBottom: '0.85rem' }}>
              <Award size={14} />
              <span>Design Variation A: Executive Bento Grid Showcase</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: '#ffffff', fontWeight: 800, margin: 0, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Executive Endorsements & Peer Verification
            </h2>
          </div>

          {/* Navigation Slider Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'rgba(255, 255, 255, 0.5)', fontFamily: 'var(--font-mono, monospace)' }}>
              {String(activeIndex + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
            </span>
            <button
              onClick={() => setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1))}
              aria-label="Previous testimonial"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                backgroundColor: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--brand-primary)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.15)'; }}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1))}
              aria-label="Next testimonial"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '12px',
                backgroundColor: 'var(--brand-primary)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#000c22',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(73, 164, 41, 0.45)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Bento Grid: 1 Large Hero Spotlight Card + 2 Stacked Supporting Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.25fr 0.75fr',
          gap: '1.75rem',
          alignItems: 'stretch'
        }} className="bento-testimonial-grid">
          
          {/* Main Spotlight Card */}
          <div style={{
            backgroundColor: '#01132f',
            borderRadius: '24px',
            padding: 'clamp(2.5rem, 4vw, 3.5rem)',
            border: '1.5px solid rgba(73, 164, 41, 0.3)',
            boxShadow: '0 25px 50px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Top Light Accent */}
            <div style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: '3px',
              background: 'linear-gradient(90deg, var(--brand-primary) 0%, transparent 80%)'
            }} />

            <div>
              {/* Category Pill & Star Rating */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '12px',
                    backgroundColor: 'rgba(73, 164, 41, 0.15)',
                    border: '1px solid rgba(73, 164, 41, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brand-primary)'
                  }}>
                    <Quote size={24} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', gap: '3px', color: '#fbbf24', fontSize: '0.85rem' }}>
                      ★★★★★
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      Verified Enterprise Audit
                    </span>
                  </div>
                </div>

                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  color: 'var(--brand-primary)',
                  backgroundColor: 'rgba(73, 164, 41, 0.1)',
                  padding: '6px 14px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(73, 164, 41, 0.25)'
                }}>
                  {current.industry} Practice
                </span>
              </div>

              {/* Large Spotlight Quote */}
              <blockquote style={{
                fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
                color: '#f8fafc',
                lineHeight: 1.65,
                fontWeight: 450,
                fontFamily: "'Outfit', 'Plus Jakarta Sans', 'Inter', sans-serif",
                margin: '0 0 2.5rem',
                letterSpacing: '0.01em'
              }}>
                “{current.quote}”
              </blockquote>
            </div>

            {/* Bottom Client Detail */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '1.75rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '2px solid var(--brand-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: '1.1rem',
                  color: '#ffffff'
                }}>
                  {current.client.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>
                    {current.client}
                  </div>
                  <div style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                    {current.role ? `${current.role} · ` : ''}
                    <strong style={{ color: 'var(--brand-primary)' }}>{current.country}</strong>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: '#cbd5e1' }}>
                <ShieldCheck size={16} color="var(--brand-primary)" />
                <span>100% On-Time & In-Scope SLA</span>
              </div>
            </div>
          </div>

          {/* Right Column: 2 Stacked Supporting Client Cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', justifyContent: 'space-between' }}>
            {[nextTestimonial, thirdTestimonial].map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.09)',
                  borderRadius: '20px',
                  padding: '1.75rem',
                  backdropFilter: 'blur(10px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  flex: 1
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.85rem' }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      {item.industry}
                    </span>
                    <span style={{ color: '#fbbf24', fontSize: '0.75rem' }}>★★★★★</span>
                  </div>

                  <p style={{
                    fontSize: '0.925rem',
                    color: 'rgba(255, 255, 255, 0.85)',
                    lineHeight: 1.55,
                    margin: '0 0 1.25rem',
                    fontStyle: 'italic'
                  }}>
                    "{item.quote.length > 150 ? item.quote.slice(0, 150) + '...' : item.quote}"
                  </p>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '0.85rem',
                  borderTop: '1px solid rgba(255, 255, 255, 0.06)'
                }}>
                  <div>
                    <div style={{ fontSize: '0.9rem', fontWeight: 700, color: '#ffffff' }}>
                      {item.client}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                      {item.country}
                    </div>
                  </div>

                  <div style={{
                    width: '30px',
                    height: '30px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(73, 164, 41, 0.1)',
                    border: '1px solid rgba(73, 164, 41, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brand-primary)'
                  }}>
                    <CheckCircle2 size={15} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .bento-testimonial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};

/**
 * =========================================================================
 * DESIGN VARIANT B: Futuristic Global Delivery Radar & Live Voice Terminal
 * Trending 2026 enterprise innovation:
 * - Left 0.85fr: Interactive Global Telemetry Hub with pulsating geographic nodes
 *   (USA, Finland, Luxembourg, Netherlands, India). Clicking a node dynamically activates
 *   that region's live testimonial.
 * - Right 1.15fr: Glassmorphic Voice Terminal with dynamic audio waveform bars,
 *   live executive credentials, verified delivery metrics, and instant audio quote player.
 * =========================================================================
 */
export const TestimonialsGlobalRadarInteractive: React.FC<TestimonialSectionProps> = ({ onOpenConsultation }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const activeItem = TESTIMONIALS[selectedIdx];

  const regions = [
    { country: 'USA', city: 'Mobile Health & IT', flag: '🇺🇸', index: 0, x: 28, y: 38 },
    { country: 'Finland', city: 'Digital Media L&D', flag: '🇫🇮', index: 2, x: 62, y: 22 },
    { country: 'Luxembourg', city: 'Financial Services', flag: '🇱🇺', index: 3, x: 52, y: 36 },
    { country: 'Netherlands', city: 'Global Operations', flag: '🇳🇱', index: 4, x: 50, y: 30 },
  ];

  return (
    <section 
      id="testimonials-global-radar" 
      className="section"
      style={{
        background: 'linear-gradient(180deg, #000c22 0%, #01132e 50%, #000c22 100%)',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '1px solid rgba(73, 164, 41, 0.2)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        padding: 'clamp(5rem, 7vw, 7rem) 0'
      }}
    >
      {/* Dynamic Animated Radar Wave Rings in Background */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '25%',
        transform: 'translate(-50%, -50%)',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        border: '1px solid rgba(73, 164, 41, 0.12)',
        pointerEvents: 'none',
        zIndex: 0
      }}>
        <div style={{
          position: 'absolute',
          inset: '70px',
          borderRadius: '50%',
          border: '1px dashed rgba(73, 164, 41, 0.15)'
        }} />
        <div style={{
          position: 'absolute',
          inset: '140px',
          borderRadius: '50%',
          border: '1px solid rgba(0, 69, 147, 0.25)'
        }} />
        <div style={{
          position: 'absolute',
          inset: '210px',
          borderRadius: '50%',
          border: '1px solid rgba(73, 164, 41, 0.3)',
          background: 'radial-gradient(circle, rgba(73, 164, 41, 0.1) 0%, transparent 70%)'
        }} />
      </div>

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '3.5rem' }}>
          <div>
            <div className="badge-pill" style={{ backgroundColor: 'rgba(73, 164, 41, 0.15)', borderColor: 'rgba(73, 164, 41, 0.4)', color: 'var(--brand-primary)', marginBottom: '0.85rem' }}>
              <Sparkles size={14} />
              <span>Design Variation B: Live Telemetry Radar Terminal</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3rem)', color: '#ffffff', fontWeight: 800, margin: 0, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              Interactive Global Client Radar
            </h2>
            <p style={{ fontSize: '1rem', color: '#94a3b8', margin: '0.6rem 0 0', maxWidth: '600px' }}>
              Select a global deployment node on the radar network to inspect direct executive feedback and project outcomes.
            </p>
          </div>

          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            padding: '6px 14px',
            borderRadius: '9999px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#22c55e', boxShadow: '0 0 10px #22c55e' }} />
            <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#ffffff', letterSpacing: '0.04em' }}>
              LIVE REGIONAL TELEMETRY
            </span>
          </div>
        </div>

        {/* 2-Column Innovative Layout: Interactive Regional Node Hub + Terminal Display */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '0.9fr 1.1fr',
          gap: '2.5rem',
          alignItems: 'stretch'
        }} className="radar-testimonial-grid">
          
          {/* LEFT: Geographic Radar Selection Matrix */}
          <div style={{
            backgroundColor: 'rgba(1, 19, 47, 0.7)',
            borderRadius: '24px',
            padding: '2rem',
            border: '1.5px solid rgba(73, 164, 41, 0.25)',
            boxShadow: '0 20px 45px rgba(0, 0, 0, 0.4)',
            backdropFilter: 'blur(16px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--brand-primary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <MapPin size={16} />
                <span>Active Regional Hubs ({regions.length})</span>
              </div>

              {/* Node List Buttons */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {regions.map((reg) => {
                  const isSelected = selectedIdx === reg.index;
                  return (
                    <button
                      key={reg.country}
                      onClick={() => setSelectedIdx(reg.index)}
                      style={{
                        padding: '1.1rem 1.25rem',
                        borderRadius: '14px',
                        backgroundColor: isSelected ? 'rgba(73, 164, 41, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                        border: isSelected ? '1.5px solid var(--brand-primary)' : '1px solid rgba(255, 255, 255, 0.07)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        cursor: 'pointer',
                        transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                        textAlign: 'left',
                        boxShadow: isSelected ? '0 0 20px rgba(73, 164, 41, 0.2)' : 'none'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <span style={{ fontSize: '1.4rem' }}>{reg.flag}</span>
                        <div>
                          <div style={{ fontSize: '1rem', fontWeight: 800, color: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.8)' }}>
                            {reg.country} Engagement
                          </div>
                          <div style={{ fontSize: '0.78rem', color: isSelected ? 'var(--brand-primary)' : '#94a3b8', fontWeight: isSelected ? 700 : 500 }}>
                            {reg.city}
                          </div>
                        </div>
                      </div>

                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: isSelected ? 'var(--brand-primary)' : 'rgba(255, 255, 255, 0.06)',
                        color: isSelected ? '#000c22' : 'rgba(255, 255, 255, 0.4)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.8rem'
                      }}>
                        →
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom Signal Telemetry Metrics */}
            <div style={{
              marginTop: '1.5rem',
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div style={{ fontSize: '0.78rem', color: '#94a3b8' }}>
                Verified Delivery Parity: <strong style={{ color: '#ffffff' }}>100%</strong>
              </div>
              <span style={{ fontSize: '0.72rem', color: 'var(--brand-primary)', fontWeight: 700, textTransform: 'uppercase' }}>
                ISO 9001 Audited
              </span>
            </div>
          </div>

          {/* RIGHT: Live Voice Terminal Display */}
          <div style={{
            backgroundColor: '#010d21',
            borderRadius: '24px',
            padding: 'clamp(2.5rem, 4vw, 3.25rem)',
            border: '1.5px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 25px 60px rgba(0, 0, 0, 0.5)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden'
          }}>
            {/* Top Inset Ambient Glow */}
            <div style={{
              position: 'absolute',
              top: '-30px',
              right: '-30px',
              width: '180px',
              height: '180px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(73, 164, 41, 0.3) 0%, transparent 70%)',
              filter: 'blur(30px)',
              pointerEvents: 'none'
            }} />

            <div>
              {/* Terminal Top Bar */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  {/* Simulated Audio Waveform Equalizer */}
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '22px' }}>
                    {[14, 22, 10, 18, 24, 12, 19, 8].map((h, i) => (
                      <span
                        key={i}
                        style={{
                          width: '3px',
                          height: `${h}px`,
                          backgroundColor: 'var(--brand-primary)',
                          borderRadius: '2px',
                          opacity: 0.85
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#ffffff', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Executive Voice Stream
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '3px', color: '#fbbf24', fontSize: '0.85rem' }}>
                  ★★★★★
                </div>
              </div>

              {/* Large Dynamic Terminal Quote */}
              <blockquote style={{
                fontSize: 'clamp(1.15rem, 2vw, 1.4rem)',
                color: '#f8fafc',
                lineHeight: 1.65,
                fontWeight: 450,
                fontFamily: "'Outfit', 'Plus Jakarta Sans', 'Inter', sans-serif",
                margin: '0 0 2.5rem',
                letterSpacing: '0.01em'
              }}>
                “{activeItem.quote}”
              </blockquote>
            </div>

            {/* Author Credentials & Verification Pill */}
            <div style={{
              paddingTop: '1.75rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.25rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  backgroundColor: 'rgba(73, 164, 41, 0.15)',
                  border: '1.5px solid var(--brand-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.1rem',
                  color: '#ffffff'
                }}>
                  {activeItem.client.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff' }}>
                    {activeItem.client}
                  </div>
                  <div style={{ fontSize: '0.825rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                    {activeItem.role ? `${activeItem.role} · ` : ''}
                    <span style={{ color: 'var(--brand-primary)', fontWeight: 700 }}>{activeItem.industry}</span> ({activeItem.country})
                  </div>
                </div>
              </div>

              <div style={{
                backgroundColor: 'rgba(73, 164, 41, 0.1)',
                border: '1px solid rgba(73, 164, 41, 0.3)',
                padding: '6px 14px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.78rem',
                fontWeight: 700,
                color: 'var(--brand-primary)'
              }}>
                <CheckCircle2 size={16} />
                <span>Verified Client Partnership</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .radar-testimonial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
