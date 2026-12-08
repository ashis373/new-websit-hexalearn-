import React, { useState } from 'react';
import { 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  MapPin, 
  Building, 
  BookOpen, 
  Clock, 
  ArrowRight, 
  Sparkles,
  ChevronDown
} from 'lucide-react';
import { TESTIMONIALS, INSIGHTS } from '../../../data/content';

interface TestimonialsAndInsightsProps {
  onOpenConsultation: (topic: string) => void;
}

export const TestimonialsAndInsights: React.FC<TestimonialsAndInsightsProps> = ({ onOpenConsultation }) => {
  const [testIndex, setTestIndex] = useState(0);

  const handlePrev = () => {
    setTestIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setTestIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = TESTIMONIALS[testIndex];
  const topInsights = INSIGHTS.slice(0, 3);

  return (
    <section id="testimonials-insights" className="section section-subtle" style={{ position: 'relative' }}>
      <div className="container-wide">
        {/* Section Header */}
        <div className="section-header">
          <div className="badge-pill">
            <Sparkles size={14} color="var(--brand-blue-600)" />
            <span>Client voices & strategic perspectives</span>
          </div>
          <h2 className="section-title">
            Trusted by global leaders. Driven by deep insight.
          </h2>
          <p className="section-description">
            Authentic client feedback from enterprise engagements worldwide, paired with perspectives from HexaLearn practice architects.
          </p>
        </div>

        {/* 2-Column Split: Testimonial Highlight + 3 Curated Insight Briefs */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.1fr 0.9fr',
          gap: '2.5rem',
          alignItems: 'stretch',
          marginBottom: '2.5rem'
        }} className="test-insight-grid">
          {/* Left: Testimonial Carousel Card */}
          <div style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-md)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <div style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '12px',
                  backgroundColor: 'var(--brand-blue-600)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff'
                }}>
                  <Quote size={22} />
                </div>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                  {testIndex + 1} of {TESTIMONIALS.length} Verified Reviews
                </span>
              </div>

              <blockquote style={{
                fontSize: '1.15rem',
                color: 'var(--brand-navy-950)',
                lineHeight: 1.6,
                fontWeight: 500,
                fontStyle: 'italic',
                marginBottom: '1.75rem'
              }}>
                "{currentTestimonial.quote}"
              </blockquote>
            </div>

            <div style={{
              paddingTop: '1.25rem',
              borderTop: '1px solid var(--border-light)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1rem'
            }}>
              <div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--brand-navy-950)' }}>
                  {currentTestimonial.client} {currentTestimonial.role && <span style={{ fontWeight: 500, color: 'var(--text-muted)', fontSize: '0.875rem' }}>({currentTestimonial.role})</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.825rem', color: 'var(--brand-blue-600)', fontWeight: 600, marginTop: '0.2rem' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Building size={13} /> {currentTestimonial.industry}
                  </span>
                  <span>•</span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.25rem', color: 'var(--text-secondary)' }}>
                    <MapPin size={13} /> {currentTestimonial.country}
                  </span>
                </div>
              </div>

              {/* Navigation Arrows */}
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={handlePrev}
                  aria-label="Previous testimonial"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--bg-secondary)',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--brand-navy-950)'
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next testimonial"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--brand-blue-600)',
                    border: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#ffffff'
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Right: 3 Strategic Insight Briefs */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            justifyContent: 'space-between'
          }}>
            {topInsights.map((art) => (
              <article
                key={art.id}
                onClick={() => onOpenConsultation(art.title)}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-lg)',
                  padding: '1.25rem 1.5rem',
                  border: '1px solid var(--border-light)',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  boxShadow: 'var(--shadow-sm)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--brand-blue-600)';
                  e.currentTarget.style.transform = 'translateX(4px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'var(--border-light)';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--brand-blue-600)', backgroundColor: 'rgba(0, 69, 147, 0.06)', padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-full)' }}>
                    {art.category}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    <Clock size={12} />
                    <span>{art.readTime}</span>
                  </div>
                </div>

                <h4 style={{ fontSize: '1rem', color: 'var(--brand-navy-950)', marginBottom: '0.35rem' }}>
                  {art.title}
                </h4>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                  {art.summary}
                </p>
              </article>
            ))}

            <div style={{ textAlign: 'right' }}>
              <button
                onClick={() => onOpenConsultation('Thought Leadership')}
                style={{
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: 'var(--brand-blue-600)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                <span>View all articles & insights</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .test-insight-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
};
