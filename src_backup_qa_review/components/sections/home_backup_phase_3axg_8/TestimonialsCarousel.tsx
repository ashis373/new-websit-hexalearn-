import React, { useState } from 'react';
import { 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Building, 
  Sparkles, 
  Star 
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
            <span>Real Partner Feedback</span>
          </div>
          <h2 className="section-title">
            What our clients say about partnering with HexaLearn
          </h2>
          <p className="section-description">
            Authentic, unedited feedback from enterprise leaders, CTOs, and L&D directors across the United States, Europe, and Asia.
          </p>
        </div>

        {/* Carousel Container */}
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: 'var(--radius-xl)',
          padding: 'clamp(2.5rem, 5vw, 4rem)',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-lg)',
          position: 'relative',
          maxWidth: '960px',
          margin: '0 auto'
        }}>
          {/* Top Quote Icon */}
          <div style={{
            width: '56px',
            height: '56px',
            borderRadius: '16px',
            backgroundColor: 'var(--brand-blue-600)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            marginBottom: '2rem',
            boxShadow: 'var(--shadow-brand)'
          }}>
            <Quote size={28} />
          </div>

          {/* Quote Text */}
          <blockquote style={{
            fontSize: 'clamp(1.15rem, 2.2vw, 1.45rem)',
            color: 'var(--brand-navy-950)',
            lineHeight: 1.6,
            fontWeight: 500,
            marginBottom: '2.5rem',
            fontStyle: 'italic'
          }}>
            "{current.quote}"
          </blockquote>

          {/* Client Details & Carousel Controls */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1.5rem',
            paddingTop: '1.5rem',
            borderTop: '1px solid var(--border-light)'
          }}>
            <div>
              <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-navy-950)' }}>
                {current.client} {current.role && <span style={{ fontWeight: 500, color: 'var(--text-muted)', fontSize: '0.95rem' }}>— {current.role}</span>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', marginTop: '0.25rem', fontSize: '0.875rem', color: 'var(--brand-blue-600)', fontWeight: 600 }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                  <Building size={14} /> {current.industry}
                </span>
                <span>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                  <MapPin size={14} /> {current.country}
                </span>
              </div>
            </div>

            {/* Navigation Arrows & Counter */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                {currentIndex + 1} / {TESTIMONIALS.length}
              </span>
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: '#ffffff',
                  border: '1.5px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--brand-navy-900)',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--brand-blue-600)',
                  border: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  boxShadow: 'var(--shadow-brand)'
                }}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
