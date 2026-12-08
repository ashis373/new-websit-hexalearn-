import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Layers,
  Sparkles
} from 'lucide-react';

interface TestimonialImpactData {
  id: string;
  quote: string;
  client: string;
  role: string;
  industry: string;
  badge: string;
  results: {
    metric: string;
    metricLabel: string;
    desc: string;
    accent: string;
  }[];
}

const VERIFIED_TESTIMONIALS_DATA: TestimonialImpactData[] = [
  {
    id: 'story-1',
    quote: "I am very happy with the work you all have done! Thank you from the bottom of my heart. You've all been incredibly supportive and understanding during our time of need. Rest assured, we have more modules planned, and we'll definitely return to you for those.",
    client: "Melissa",
    role: "Learning & Development",
    industry: "Global Training Solutions",
    badge: "5,000+ learners impacted",
    results: [
      { metric: "10+", metricLabel: "Modules delivered", desc: "They helped us complete key modules during a challenging phase.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "100%", metricLabel: "On-time delivery", desc: "Despite constraints, timelines were never missed.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "5,000+", metricLabel: "Learners impacted", desc: "The programs delivered have positively impacted over 5,000 learners.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "Ongoing", metricLabel: "Partnership", desc: "We're already planning the next phase with them.", accent: "var(--brand-cyan-300, #00d2d4)" }
    ]
  },
  {
    id: 'story-2',
    quote: "HexaLearn is a unique company that can provide a complete solution from creative design to software technology. It has certainly made a difference for my company and I would recommend this partnership to everyone.",
    client: "David",
    role: "Executive Leadership",
    industry: "Technology Solutions Company",
    badge: "2x faster go-live",
    results: [
      { metric: "20+", metricLabel: "Digital solutions delivered", desc: "Delivered 20+ web and learning solutions across diverse industries.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "End-to-End", metricLabel: "Design to tech delivery", desc: "From UI/UX to development, everything was handled seamlessly.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "2x", metricLabel: "Faster go-live", desc: "Integrated delivery approach helped us go live twice as fast.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "100%", metricLabel: "Client satisfaction", desc: "Consistent quality and experience have earned complete trust.", accent: "var(--brand-cyan-300, #00d2d4)" }
    ]
  },
  {
    id: 'story-3',
    quote: "HexaLearn delivers! Even for small projects, they put processes in place so that schedules are on time, budgets are in check, and quality is assured. I've worked with the CEO of HexaLearn and other members of his team for many years, and they consistently provide innovative eLearning solutions with great skill and professionalism.",
    client: "Julie",
    role: "Instructional Design & eLearning",
    industry: "Corporate Training Firm",
    badge: "Zero budget overruns",
    results: [
      { metric: "95%", metricLabel: "On-time delivery", desc: "Their processes ensure schedules are always met.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "Zero", metricLabel: "Budget overruns", desc: "They maintain transparency and keep projects within scope.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "15+", metricLabel: "Projects delivered", desc: "Successfully delivered 15+ projects together over the years.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "98%", metricLabel: "Quality score", desc: "High quality delivery reflected in client and learner feedback.", accent: "var(--brand-cyan-300, #00d2d4)" }
    ]
  },
  {
    id: 'story-4',
    quote: "In today's marketplace where the term 'conversation' can and does mean a better match of customers' needs and wants with companies' products and services, emerging technologies are helping humanise the point of contact and harnessing the force of the collective. Tools need to be grounded to yield desired result. HexaLearn takes a consultative approach and when working with their team, we felt as part of our team working collectively on the needs. We endure this relationship and recommend HexaLearn's team to anyone.",
    client: "Mike",
    role: "Strategy & Innovation",
    industry: "Enterprise Company",
    badge: "Embedded team model",
    results: [
      { metric: "Embedded", metricLabel: "Team model", desc: "Working with them feels like working with our internal team.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "30%", metricLabel: "Faster decision cycles", desc: "Their consultative approach reduced back-and-forth significantly.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "Improved", metricLabel: "Solution fit", desc: "They focus on outcomes, not just deliverables.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "Long-Term", metricLabel: "Relationship", desc: "A relationship built on trust, alignment, and shared success.", accent: "var(--brand-cyan-300, #00d2d4)" }
    ]
  },
  {
    id: 'story-5',
    quote: "As a new company, we relied heavily on HexaLearn to develop our new corporate website and to create the user interface designs that became the basis for our new auto dealer management software (DMS). Their team was creative, reliable, and cost-effective - all of the things that we needed. I definitely recommend that any company with similar requirements consider working with HexaLearn.",
    client: "Jason",
    role: "Product Engineering",
    industry: "Startup Company",
    badge: "Website & DMS UI delivered",
    results: [
      { metric: "Website + DMS UI", metricLabel: "Delivered", desc: "Complete website and product UI delivered from scratch.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "40%", metricLabel: "Faster time-to-market", desc: "We launched 40% faster than our original estimate.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "20–30%", metricLabel: "Cost savings", desc: "Cost-effective execution saved 20–30% compared to other alternatives.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "Scalable", metricLabel: "Foundation", desc: "The digital foundation is scalable and future-ready.", accent: "var(--brand-cyan-300, #00d2d4)" }
    ]
  },
  {
    id: 'story-6',
    quote: "HexaLearn delivers. Period. They've got the expertise, they're transparent about costs, and they meet their deadlines. When our site and LMS needed fixes, they handled it. No fluff, no hassle. I'd recommend them without a second thought.",
    client: "Christine",
    role: "Education & Learning Technology",
    industry: "Institute",
    badge: "100% deadline adherence",
    results: [
      { metric: "< 24 hrs", metricLabel: "Issue resolution", desc: "Critical issues were resolved within 24 hours on average.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "100%", metricLabel: "Deadline adherence", desc: "They consistently meet deadlines without follow-ups.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "Full", metricLabel: "Cost transparency", desc: "Clear estimates, no hidden costs, complete visibility.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "Reliable", metricLabel: "Support", desc: "Quick, responsive, and dependable support when it matters most.", accent: "var(--brand-cyan-300, #00d2d4)" }
    ]
  }
];

interface TestimonialsLedgerProofProps {
  onOpenConsultation: (topic: string) => void;
}

export const TestimonialsLedgerProof: React.FC<TestimonialsLedgerProofProps> = ({ onOpenConsultation }) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const totalSlides = VERIFIED_TESTIMONIALS_DATA.length;

  const handlePrev = () => {
    setActiveSlideIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlideIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const currentSlide = VERIFIED_TESTIMONIALS_DATA[activeSlideIndex];

  return (
    <section
      id="proof-ledger"
      className="section section-dark"
      style={{
        backgroundColor: '#000c22', // HexaLearn Deep Enterprise Navy
        color: '#f8fafc',
        position: 'relative',
        overflow: 'hidden',
        padding: 'clamp(3rem, 5vw, 4.5rem) 0'
      }}
    >
      {/* Precision Ledger Architectural Grid Lines */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(0, 210, 212, 0.04) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 210, 212, 0.04) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      {/* Atmospheric Brand Cyan & Blue Ambient Glow Aura */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '15%',
          width: '580px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 69, 147, 0.35) 0%, rgba(0, 210, 212, 0.12) 45%, transparent 75%)',
          filter: 'blur(50px)',
          pointerEvents: 'none',
          zIndex: 0
        }}
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Ledger Header Rail */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          paddingBottom: '0.65rem',
          marginBottom: '1.5rem',
          fontSize: '0.72rem',
          letterSpacing: '0.08em',
          color: 'var(--text-inverse-muted, rgba(255, 255, 255, 0.65))',
          textTransform: 'uppercase',
          flexWrap: 'wrap',
          gap: '0.75rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span style={{ fontWeight: 700, color: '#ffffff' }}>Verified client outcomes</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span>Real impact</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.75rem' }}>·</span>
            <span>Trusted by our clients</span>
            <span style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.75rem' }}>·</span>
            <span style={{ color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>ISO 9001 & ISO/IEC 27001</span>
          </div>
        </div>

        {/* Section Headline */}
        <div style={{
          marginBottom: '2rem'
        }}>
          <div className="badge-pill dark">
            <ShieldCheck size={14} color="var(--brand-cyan-300, #00d2d4)" />
            <span>AUTHENTIC PARTNER TESTIMONIALS</span>
          </div>

          <h2 className="section-title" style={{
            color: '#ffffff',
            textAlign: 'left'
          }}>
            Proven expertise & real results
          </h2>
          <p className="section-description" style={{
            color: 'var(--text-inverse-muted, rgba(255, 255, 255, 0.85))',
            margin: 0,
            maxWidth: '680px',
            textAlign: 'left'
          }}>
            Real impact and measurable results from enterprise leaders, founders, and L&D managers who partner with HexaLearn.
          </p>
        </div>

        {/* Ledger Bento Grid (Left: Full Quote Card + Right: 4 Metric Cards Grid) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.15fr 1fr',
          gap: '1.5rem',
          alignItems: 'stretch'
        }} className="ledger-bento-grid">

          {/* ======================================================================= */}
          {/* LEFT: AUTHENTIC CLIENT QUOTE CARD                                      */}
          {/* ======================================================================= */}
          <div
            className="ledger-quote-card"
            style={{
              background: 'linear-gradient(145deg, #001738 0%, #000f28 100%)',
              borderRadius: '16px',
              padding: 'clamp(1.75rem, 2.5vw, 2.25rem)',
              border: '1.5px solid rgba(0, 210, 212, 0.25)',
              boxShadow: '0 20px 45px rgba(0, 10, 30, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              position: 'relative'
            }}
          >
            <div>
              {/* Quote Mark */}
              <div
                className="ledger-quote-icon"
                style={{
                  color: 'var(--brand-cyan-300, #00d2d4)',
                  opacity: 0.85,
                  marginBottom: '1.25rem',
                  display: 'flex'
                }}
              >
                <svg width="32" height="26" viewBox="0 0 42 34" fill="currentColor">
                  <path d="M12.5 0C5.6 0 0 5.6 0 12.5C0 19.4 5.6 25 12.5 25C13.6 25 14.6 24.8 15.6 24.4C14.3 29.5 9.8 33.3 4.2 33.8L4 34H8.5C16.8 34 22.5 27.3 22.5 19V12.5C22.5 5.6 16.9 0 12.5 0ZM32 0C25.1 0 19.5 5.6 19.5 12.5C19.5 19.4 25.1 25 32 25C33.1 25 34.1 24.8 35.1 24.4C33.8 29.5 29.3 33.3 23.7 33.8L23.5 34H28C36.3 34 42 27.3 42 19V12.5C42 5.6 36.4 0 32 0Z" />
                </svg>
              </div>

              {/* Main Quote Statement */}
              <blockquote
                className="ledger-quote-text"
                style={{
                  fontSize: 'clamp(1.1rem, 1.7vw, 1.35rem)',
                  color: '#ffffff',
                  lineHeight: 1.55,
                  fontWeight: 600,
                  margin: '0 0 1.5rem',
                  letterSpacing: '-0.01em',
                  fontStyle: 'italic'
                }}
              >
                “{currentSlide.quote}”
              </blockquote>
            </div>

            {/* Author Attribution & Badge */}
            <div
              className="ledger-author-row"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                flexWrap: 'wrap',
                gap: '0.85rem',
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                paddingTop: '1.25rem'
              }}
            >
              <div className="ledger-author-info">
                <div
                  className="ledger-author-name"
                  style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.01em' }}
                >
                  {currentSlide.client}
                </div>
                <div
                  className="ledger-author-meta"
                  style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.15rem' }}
                >
                  {currentSlide.role} • <span style={{ color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>{currentSlide.industry}</span>
                </div>
              </div>

              <div
                className="ledger-author-badge"
                style={{
                  padding: '4px 12px',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid rgba(0, 210, 212, 0.35)',
                  backgroundColor: 'rgba(0, 210, 212, 0.1)',
                  color: 'var(--brand-cyan-300, #00d2d4)',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  letterSpacing: '0.04em'
                }}
              >
                {currentSlide.badge}
              </div>
            </div>
          </div>

          {/* ======================================================================= */}
          {/* RIGHT: 4-PILLAR KEY IMPACT & RESULTS METRIC TILES                       */}
          {/* ======================================================================= */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '1rem'
          }} className="ledger-metrics-grid">
            {currentSlide.results.map((res, rIdx) => (
              <div
                key={rIdx}
                style={{
                  backgroundColor: 'rgba(0, 23, 56, 0.65)',
                  borderRadius: '14px',
                  padding: '1.25rem 1.35rem',
                  border: '1px solid rgba(0, 69, 147, 0.35)',
                  boxShadow: '0 10px 25px rgba(0, 0, 0, 0.25)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative'
                }}
              >
                <div>
                  <div style={{
                    fontSize: 'clamp(1.5rem, 2.2vw, 1.85rem)',
                    fontWeight: 900,
                    lineHeight: 1.1,
                    letterSpacing: '-0.02em',
                    color: res.accent,
                    marginBottom: '0.25rem'
                  }}>
                    {res.metric}
                  </div>

                  <div style={{
                    fontSize: '0.66rem',
                    fontWeight: 800,
                    letterSpacing: '0.06em',
                    color: 'rgba(255, 255, 255, 0.8)',
                    textTransform: 'uppercase',
                    marginBottom: '0.6rem'
                  }}>
                    {res.metricLabel}
                  </div>

                  <p
                    className="ledger-metric-desc"
                    style={{
                      fontSize: '0.82rem',
                      lineHeight: 1.45,
                      color: 'rgba(255, 255, 255, 0.75)',
                      margin: 0
                    }}
                  >
                    {res.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ========================================================================= */}
        {/* BOTTOM PAGINATION TOOLBAR                                                 */}
        {/* ========================================================================= */}
        <div style={{
          marginTop: '2rem',
          paddingTop: '1.25rem',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          {/* Slide Indicator Dots */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {VERIFIED_TESTIMONIALS_DATA.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setActiveSlideIndex(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
                style={{
                  height: '8px',
                  width: activeSlideIndex === idx ? '28px' : '8px',
                  borderRadius: '9999px',
                  backgroundColor: activeSlideIndex === idx ? 'var(--brand-cyan-300, #00d2d4)' : 'rgba(255, 255, 255, 0.25)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                  padding: 0
                }}
                onMouseEnter={(e) => {
                  if (activeSlideIndex !== idx) {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.65)';
                    e.currentTarget.style.width = '14px';
                  }
                }}
                onMouseLeave={(e) => {
                  if (activeSlideIndex !== idx) {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.25)';
                    e.currentTarget.style.width = '8px';
                  }
                }}
              />
            ))}
            <span style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.65)', marginLeft: '0.5rem', fontWeight: 600 }}>
              Viewing verified client {activeSlideIndex + 1} of {totalSlides}
            </span>
          </div>

          {/* Bottom Next/Prev Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="testimonial-nav-btn testimonial-prev-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.55rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--brand-accent, #49A429)';
                e.currentTarget.style.borderColor = 'var(--brand-accent, #49A429)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(73, 164, 41, 0.45)';
                e.currentTarget.style.transform = 'translateX(-2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <ChevronLeft size={16} />
              <span>Previous story</span>
            </button>

            <button
              onClick={handleNext}
              aria-label="Next testimonial"
              className="testimonial-nav-btn testimonial-next-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.55rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--brand-accent, #49A429)';
                e.currentTarget.style.borderColor = 'var(--brand-accent, #49A429)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.boxShadow = '0 6px 18px rgba(73, 164, 41, 0.45)';
                e.currentTarget.style.transform = 'translateX(2px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.2)';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
            >
              <span>Next story</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .ledger-metric-desc {
          display: block;
        }

        @media (max-width: 992px) {
          .ledger-bento-grid {
            grid-template-columns: 1fr !important;
          }
          .ledger-metrics-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 640px) {
          #proof-ledger {
            padding: 2rem 0 !important;
          }
          .ledger-bento-grid {
            gap: 0.75rem !important;
          }
          .ledger-bento-grid > div {
            padding: 1.1rem 0.95rem !important;
          }
          
          /* Mobile Testimonial Quote & Content Compactness */
          .ledger-quote-card {
            padding: 1.15rem 1rem !important;
            border-radius: 14px !important;
          }
          .ledger-quote-icon {
            margin-bottom: 0.65rem !important;
          }
          .ledger-quote-icon svg {
            width: 22px !important;
            height: 18px !important;
          }
          .ledger-quote-text {
            font-size: 0.925rem !important;
            line-height: 1.48 !important;
            margin-bottom: 0.85rem !important;
          }

          /* Mobile User & Author Attribution Compactness */
          .ledger-author-row {
            padding-top: 0.75rem !important;
            gap: 0.5rem !important;
            align-items: center !important;
          }
          .ledger-author-name {
            font-size: 0.95rem !important;
          }
          .ledger-author-meta {
            font-size: 0.75rem !important;
            margin-top: 0.1rem !important;
          }
          .ledger-author-badge {
            font-size: 0.65rem !important;
            padding: 3px 9px !important;
          }

          .ledger-metrics-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 0.55rem !important;
          }
          .ledger-metrics-grid > div {
            padding: 0.75rem 0.85rem !important;
            border-radius: 12px !important;
          }
          .ledger-metrics-grid > div > div > div:first-child {
            font-size: 1.35rem !important;
            margin-bottom: 0.1rem !important;
          }
          .ledger-metrics-grid > div > div > div:nth-child(2) {
            font-size: 0.62rem !important;
            margin-bottom: 0 !important;
            letter-spacing: 0.03em !important;
          }
          /* Hide description strictly on mobile */
          .ledger-metric-desc {
            display: none !important;
          }
          #proof-ledger .container-wide > div:last-child {
            flex-direction: column !important;
            align-items: center !important;
            text-align: center !important;
            gap: 0.75rem !important;
            margin-top: 1.25rem !important;
            padding-top: 0.85rem !important;
          }
        }
      `}</style>
    </section>
  );
};
