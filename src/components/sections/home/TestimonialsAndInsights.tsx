import React, { useState, useEffect } from 'react';
import { 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { TESTIMONIALS, Testimonial } from '../../../data/content';
import { fetchPublicTestimonials, PublicTestimonialItem } from '../../../services/testimonialsApi';

interface TestimonialsAndInsightsProps {
  onOpenConsultation: (topic: string) => void;
}

export const TestimonialsAndInsights: React.FC<TestimonialsAndInsightsProps> = ({ onOpenConsultation }) => {
  const [items, setItems] = useState<Array<Testimonial | PublicTestimonialItem>>(TESTIMONIALS);
  const [testIndex, setTestIndex] = useState(0);

  useEffect(() => {
    let isMounted = true;
    fetchPublicTestimonials().then((res) => {
      if (isMounted && res.success && res.testimonials.length > 0) {
        setItems(res.testimonials);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const handlePrev = () => {
    setTestIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setTestIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = items[testIndex] || items[0] || TESTIMONIALS[0];

  return (
    <section id="testimonials-insights" className="section section-subtle" style={{ position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header" style={{ marginBottom: '2.5rem' }}>
          <div className="badge-pill">
            <Sparkles size={14} color="var(--brand-primary)" />
            <span>Client voices & global feedback</span>
          </div>
          <h2 className="section-title">
            Trusted by global leaders. Verified across industries.
          </h2>
          <p className="section-description">Authentic, unedited feedback from enterprise leaders, ctos, and L&D directors across the United States, Europe, and asia.</p>
        </div>

        {/* 2-Column Split: Active Testimonial Spotlight (Left) + Slim Scrollable Testimonial List (Right) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.2fr 0.8fr',
          gap: '2rem',
          alignItems: 'stretch',
          marginBottom: '2.5rem'
        }} className="test-split-grid">
          
          {/* ========================================================================= */}
          {/* LEFT: ACTIVE SPOTLIGHT TESTIMONIAL CARD (Executive Obsidian)              */}
          {/* ========================================================================= */}
          <div style={{
            backgroundColor: '#010a1b',
            borderRadius: '20px',
            padding: 'clamp(2rem, 3.5vw, 2.75rem)',
            border: '1.5px solid rgba(255, 255, 255, 0.12)',
            boxShadow: '0 20px 45px rgba(0, 8, 25, 0.45)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative',
            overflow: 'hidden',
            minHeight: '440px'
          }}>
            {/* Subtle Blueprint Grid Lines Background */}
            <div style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `
                linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)
              `,
              backgroundSize: '18px 18px',
              pointerEvents: 'none',
              zIndex: 0
            }} />

            {/* Top-Left Ambient Brand Green Glow Aura */}
            <div style={{
              position: 'absolute',
              top: '4px',
              left: '4px',
              width: '100px',
              height: '100px',
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(73, 164, 41, 0.5) 0%, rgba(73, 164, 41, 0.15) 50%, transparent 75%)',
              filter: 'blur(16px)',
              pointerEvents: 'none',
              zIndex: 0
            }} />

            {/* Top-Right Decorative Accent */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ position: 'absolute', top: 14, right: 14, opacity: 0.5, zIndex: 1 }}>
              <rect x="2" y="2" width="2.5" height="2.5" fill="#49A429" />
              <rect x="9" y="2" width="2.5" height="2.5" fill="#49A429" />
              <rect x="16" y="2" width="2.5" height="2.5" fill="#49A429" />
              <rect x="2" y="9" width="2.5" height="2.5" fill="#49A429" />
              <rect x="9" y="9" width="2.5" height="2.5" fill="#ffffff" />
              <rect x="16" y="9" width="2.5" height="2.5" fill="#49A429" />
              <rect x="2" y="16" width="2.5" height="2.5" fill="#49A429" />
              <rect x="9" y="16" width="2.5" height="2.5" fill="#49A429" />
              <rect x="16" y="16" width="2.5" height="2.5" fill="#49A429" />
            </svg>

            <div style={{ position: 'relative', zIndex: 1 }}>
              {/* Top Meta Bar with 5-Star Rating & Review Count */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '10px',
                    backgroundColor: 'rgba(73, 164, 41, 0.15)',
                    border: '1px solid rgba(73, 164, 41, 0.3)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brand-primary)'
                  }}>
                    <Quote size={20} />
                  </div>
                  <div>
                    <div style={{ display: 'flex', gap: '2px', color: '#fbbf24', fontSize: '0.8rem', marginBottom: '2px' }}>
                      ★★★★★
                    </div>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'rgba(255, 255, 255, 0.65)', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Verified enterprise impact</span>
                  </div>
                </div>

                <span style={{
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  color: 'var(--brand-primary)',
                  backgroundColor: 'rgba(73, 164, 41, 0.12)',
                  padding: '4px 12px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(73, 164, 41, 0.28)'
                }}>
                  {String(testIndex + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
                </span>
              </div>

              {/* Large Editorial Quote Body (Handwritten Caveat Typography) */}
              <blockquote style={{
                fontSize: 'clamp(1.35rem, 2.2vw, 1.7rem)',
                color: '#f8fafc',
                lineHeight: 1.45,
                fontWeight: 600,
                fontFamily: "'Caveat', cursive, sans-serif",
                fontStyle: 'normal',
                margin: '0 0 2.25rem',
                letterSpacing: '0.01em'
              }}>
                “{currentTestimonial.quote}”
              </blockquote>
            </div>

            {/* Bottom Client Credentials & Dark Navigation Controls */}
            <div style={{
              position: 'relative',
              zIndex: 1,
              paddingTop: '1.25rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1.5px solid var(--brand-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  fontWeight: 800,
                  fontSize: '1rem'
                }}>
                  {currentTestimonial.client.charAt(0)}
                </div>
                <div>
                  <div style={{ fontSize: '1.02rem', fontWeight: 800, color: '#ffffff' }}>
                    {currentTestimonial.client}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.78rem', color: '#94a3b8', marginTop: '0.15rem' }}>
                    <span>{currentTestimonial.industry}</span>
                    <span>•</span>
                    <span style={{ color: 'var(--brand-primary)', fontWeight: 600 }}>{currentTestimonial.country}</span>
                  </div>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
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
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--brand-primary)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#000c22',
                    cursor: 'pointer',
                    boxShadow: '0 4px 14px rgba(73, 164, 41, 0.35)',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* RIGHT: FIXED-HEIGHT SLIM SCROLLABLE TESTIMONIAL CARDS LIST                */}
          {/* ========================================================================= */}
          <div 
            className="testimonials-slim-scroll"
            style={{
              maxHeight: '440px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
              paddingLeft: '4px',
              paddingRight: '6px'
            }}
          >
            {items.map((item, idx) => {
              const isSelected = idx === testIndex;

              return (
                <div
                  key={idx}
                  onClick={() => setTestIndex(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setTestIndex(idx); }}
                  aria-label={`Select testimonial from ${item.client}`}
                  style={{
                    backgroundColor: isSelected ? '#ffffff' : 'rgba(255, 255, 255, 0.85)',
                    borderRadius: '14px',
                    padding: '1.1rem 1.35rem 1.1rem 1.6rem',
                    border: isSelected 
                      ? '2px solid var(--brand-primary)' 
                      : '1.5px solid var(--border-light)',
                    boxShadow: isSelected 
                      ? '0 10px 24px rgba(0, 69, 147, 0.1), 0 0 16px rgba(73, 164, 41, 0.15)' 
                      : 'var(--shadow-sm)',
                    cursor: 'pointer',
                    transition: 'border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
                    position: 'relative',
                    flexShrink: 0
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = 'rgba(0, 69, 147, 0.35)';
                      e.currentTarget.style.backgroundColor = '#ffffff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.borderColor = 'var(--border-light)';
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.85)';
                    }
                  }}
                >
                  {/* Distinct Left Accent Pill Indicator */}
                  {isSelected && (
                    <div style={{
                      position: 'absolute',
                      left: '6px',
                      top: '12px',
                      bottom: '12px',
                      width: '4.5px',
                      borderRadius: '4px',
                      backgroundColor: 'var(--brand-primary)',
                      boxShadow: '0 0 8px rgba(73, 164, 41, 0.5)'
                    }} />
                  )}

                  {/* Header: Client & Industry Metadata */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.45rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span style={{
                        fontSize: '0.92rem',
                        fontWeight: isSelected ? 800 : 700,
                        color: isSelected ? 'var(--brand-navy-950)' : 'var(--text-primary)'
                      }}>
                        {item.client}
                      </span>
                      {item.role && (
                        <span style={{
                          fontSize: '0.75rem',
                          color: 'var(--text-muted)',
                          fontWeight: 500
                        }}>
                          · {item.role}
                        </span>
                      )}
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span style={{
                        fontSize: '0.68rem',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        color: isSelected ? 'var(--brand-primary)' : 'var(--brand-blue-600)',
                        backgroundColor: isSelected ? 'rgba(73, 164, 41, 0.12)' : 'rgba(0, 69, 147, 0.06)',
                        padding: '0.15rem 0.5rem',
                        borderRadius: 'var(--radius-full)'
                      }}>
                        {item.industry}
                      </span>
                    </div>
                  </div>

                  {/* Quote Snippet Preview */}
                  <p style={{
                    fontSize: '0.825rem',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    margin: 0,
                    lineHeight: 1.45,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis'
                  }}>
                    "{item.quote}"
                  </p>

                  {/* Footer Country & Active Status Tag */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '0.5rem',
                    paddingTop: '0.35rem',
                    fontSize: '0.74rem',
                    color: 'var(--text-muted)'
                  }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                      <MapPin size={11} color={isSelected ? 'var(--brand-primary)' : 'var(--text-muted)'} />
                      {item.country}
                    </span>

                    {isSelected && (
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.25rem',
                        color: 'var(--brand-primary)',
                        fontWeight: 700,
                        fontSize: '0.72rem'
                      }}>
                        <CheckCircle2 size={12} />Active spotlight</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        /* Slim, Elegant Custom Scrollbar */
        .testimonials-slim-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(0, 69, 147, 0.25) transparent;
        }
        .testimonials-slim-scroll::-webkit-scrollbar {
          width: 5px;
        }
        .testimonials-slim-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .testimonials-slim-scroll::-webkit-scrollbar-thumb {
          background-color: rgba(0, 69, 147, 0.25);
          border-radius: 9999px;
        }
        .testimonials-slim-scroll::-webkit-scrollbar-thumb:hover {
          background-color: var(--brand-primary);
        }

        @media (max-width: 992px) {
          .test-split-grid { 
            grid-template-columns: 1fr !important; 
          }
          .testimonials-slim-scroll {
            max-height: 380px !important;
          }
        }
      `}</style>
    </section>
  );
};
