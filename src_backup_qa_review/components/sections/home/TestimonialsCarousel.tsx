import React, { useState } from 'react';
import { 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  Building, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';
import { TESTIMONIALS } from '../../../data/content';

export const TestimonialsCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="testimonials" className="section" style={{ backgroundColor: '#ffffff', position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Quote size={14} color="var(--brand-blue-600)" />
            <span>REAL IMPACT · TRUSTED BY OUR CLIENTS</span>
          </div>
          <h2 className="section-title">
            HexaLearn Client Testimonials
          </h2>
          <p className="section-description">
            Real impact, measurable outcomes, and trusted partnerships across global enterprises, high-growth startups, and corporate learning leaders.
          </p>
        </div>

        {/* Carousel Container */}
        <div style={{
          backgroundColor: 'var(--bg-secondary, #f8fafc)',
          borderRadius: 'var(--radius-xl, 16px)',
          padding: 'clamp(2rem, 3.5vw, 3rem)',
          border: '1.5px solid var(--border-light, #e2e8f0)',
          boxShadow: '0 10px 30px rgba(0, 18, 56, 0.04)',
          position: 'relative',
          maxWidth: '1080px',
          margin: '0 auto'
        }}>
          
          {/* Top Row: Quote Badge & Testimonial Index */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <div style={{
                width: '42px',
                height: '42px',
                borderRadius: '10px',
                backgroundColor: 'var(--brand-blue-600, #004593)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                boxShadow: '0 4px 12px rgba(0, 69, 147, 0.25)'
              }}>
                <Quote size={20} />
              </div>
              <div>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--brand-primary, #3E8F2A)', fontFamily: 'monospace', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  VERIFIED CLIENT STORY {currentIndex + 1} OF {TESTIMONIALS.length}
                </span>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950, #000c22)' }}>
                  {current.client} <span style={{ fontWeight: 500, color: 'var(--text-muted, #64748b)', fontSize: '0.9rem' }}>— {current.role} ({current.industry})</span>
                </div>
              </div>
            </div>

            {/* Carousel Navigation Buttons */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid var(--border-light, #e2e8f0)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--brand-navy-900, #001738)',
                  boxShadow: '0 2px 6px rgba(0, 18, 56, 0.04)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--brand-primary, #3E8F2A)',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  boxShadow: '0 4px 12px rgba(62, 143, 42, 0.25)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {/* Authentic Testimonial Quote Text */}
          <blockquote style={{
            fontSize: 'clamp(1.15rem, 1.8vw, 1.35rem)',
            color: 'var(--brand-navy-950, #000c22)',
            lineHeight: 1.6,
            fontWeight: 600,
            marginBottom: '2rem',
            padding: '1.25rem 1.5rem',
            backgroundColor: '#ffffff',
            borderRadius: '12px',
            border: '1px solid var(--border-light, #e2e8f0)',
            boxShadow: '0 2px 8px rgba(0, 18, 56, 0.02)',
            fontStyle: 'italic',
            position: 'relative'
          }}>
            "{current.quote}"
          </blockquote>

          {/* 4-Pillar Key Impact & Results Grid (Directly from verified document) */}
          {current.results && (
            <div>
              <div style={{
                fontSize: '0.72rem',
                fontWeight: 800,
                color: 'var(--brand-blue-600, #004593)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: '0.85rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}>
                <Sparkles size={13} />
                <span>KEY IMPACT & MEASURED RESULTS</span>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '1rem'
              }} className="testimonial-results-grid">
                {current.results.map((res, rIdx) => (
                  <div
                    key={rIdx}
                    style={{
                      backgroundColor: '#ffffff',
                      borderRadius: '10px',
                      padding: '1.15rem 1rem',
                      border: '1px solid var(--border-light, #e2e8f0)',
                      boxShadow: '0 2px 6px rgba(0, 18, 56, 0.02)'
                    }}
                  >
                    <div style={{
                      fontSize: '1.45rem',
                      fontWeight: 900,
                      color: 'var(--brand-primary, #3E8F2A)',
                      fontFamily: "'Inter', sans-serif",
                      lineHeight: 1.15,
                      marginBottom: '0.25rem'
                    }}>
                      {res.metric}
                    </div>
                    <div style={{
                      fontSize: '0.68rem',
                      fontWeight: 800,
                      color: 'var(--brand-navy-950, #000c22)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      marginBottom: '0.35rem'
                    }}>
                      {res.metricLabel}
                    </div>
                    <p style={{
                      fontSize: '0.8rem',
                      color: 'var(--text-secondary, #334155)',
                      lineHeight: 1.45,
                      margin: 0
                    }}>
                      {res.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Assurance Note */}
          <div style={{
            marginTop: '1.75rem',
            paddingTop: '1rem',
            borderTop: '1px solid var(--border-light, #e2e8f0)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem',
            fontSize: '0.78rem',
            color: 'var(--text-secondary, #334155)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
              <CheckCircle2 size={15} color="var(--brand-primary, #3E8F2A)" />
              <span>These results reflect our commitment to delivering real value, measurable impact, and long-term partnership in every engagement.</span>
            </div>
            <span style={{ fontWeight: 700, color: 'var(--brand-navy-950, #000c22)' }}>
              Thank you to our clients for their trust and partnership.
            </span>
          </div>

        </div>
      </div>
    </section>
  );
};
