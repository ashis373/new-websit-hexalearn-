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
    client: "Client Partner",
    role: "Learning & Development Manager",
    industry: "Global Training Solutions",
    badge: "5,000+ LEARNERS IMPACTED",
    results: [
      { metric: "10+", metricLabel: "MODULES DELIVERED", desc: "They helped us complete key modules during a challenging phase.", accent: "var(--brand-primary, #3E8F2A)" },
      { metric: "100%", metricLabel: "ON-TIME DELIVERY", desc: "Despite constraints, timelines were never missed.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "5,000+", metricLabel: "LEARNERS IMPACTED", desc: "The programs delivered have positively impacted over 5,000 learners.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "Ongoing", metricLabel: "PARTNERSHIP", desc: "We're already planning the next phase with them.", accent: "var(--brand-blue-400, #38bdf8)" }
    ]
  },
  {
    id: 'story-2',
    quote: "HexaLearn is a unique company that can provide a complete solution from creative design to software technology. It has certainly made a difference for my company and I would recommend this partnership to everyone.",
    client: "Business Owner",
    role: "Founder & CEO",
    industry: "Technology Solutions Company",
    badge: "2x FASTER GO-LIVE",
    results: [
      { metric: "20+", metricLabel: "DIGITAL SOLUTIONS DELIVERED", desc: "Delivered 20+ web and learning solutions across diverse industries.", accent: "var(--brand-primary, #3E8F2A)" },
      { metric: "End-to-End", metricLabel: "DESIGN → TECH DELIVERY", desc: "From UI/UX to development, everything was handled seamlessly.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "2x", metricLabel: "FASTER GO-LIVE", desc: "Integrated delivery approach helped us go live twice as fast.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "100%", metricLabel: "CLIENT SATISFACTION", desc: "Consistent quality and experience have earned complete trust.", accent: "var(--brand-blue-400, #38bdf8)" }
    ]
  },
  {
    id: 'story-3',
    quote: "HexaLearn delivers! Even for small projects, they put processes in place so that schedules are on time, budgets are in check, and quality is assured. I've worked with the CEO of HexaLearn and other members of his team for many years, and they consistently provide innovative eLearning solutions with great skill and professionalism.",
    client: "Program Manager",
    role: "eLearning & Development",
    industry: "Corporate Training Firm",
    badge: "ZERO BUDGET OVERRUNS",
    results: [
      { metric: "95%", metricLabel: "ON-TIME DELIVERY", desc: "Their processes ensure schedules are always met.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "Zero", metricLabel: "BUDGET OVERRUNS", desc: "They maintain transparency and keep projects within scope.", accent: "var(--brand-primary, #3E8F2A)" },
      { metric: "15+", metricLabel: "PROJECTS DELIVERED", desc: "Successfully delivered 15+ projects together over the years.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "98%", metricLabel: "QUALITY SCORE", desc: "High quality delivery reflected in client and learner feedback.", accent: "var(--brand-blue-400, #38bdf8)" }
    ]
  },
  {
    id: 'story-4',
    quote: "In today's marketplace where the term 'conversation' can and does mean a better match of customers' needs and wants with companies' products and services, emerging technologies are helping humanise the point of contact and harnessing the force of the collective. Tools need to be grounded to yield desired result. HexaLearn takes a consultative approach and when working with their team, we felt as part of our team working collectively on the needs. We endure this relationship and recommend HexaLearn's team to anyone.",
    client: "Head of Strategy",
    role: "Strategy & Innovation",
    industry: "Enterprise Company",
    badge: "EMBEDDED TEAM MODEL",
    results: [
      { metric: "Embedded", metricLabel: "TEAM MODEL", desc: "Working with them feels like working with our internal team.", accent: "var(--brand-primary, #3E8F2A)" },
      { metric: "30%", metricLabel: "FASTER DECISION CYCLES", desc: "Their consultative approach reduced back-and-forth significantly.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "Improved", metricLabel: "SOLUTION FIT", desc: "They focus on outcomes, not just deliverables.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "Long-Term", metricLabel: "RELATIONSHIP", desc: "A relationship built on trust, alignment, and shared success.", accent: "var(--brand-blue-400, #38bdf8)" }
    ]
  },
  {
    id: 'story-5',
    quote: "As a new company, we relied heavily on HexaLearn to develop our new corporate website and to create the user interface designs that became the basis for our new auto dealer management software (DMS). Their team was creative, reliable, and cost-effective - all of the things that we needed. I definitely recommend that any company with similar requirements consider working with HexaLearn.",
    client: "Founder",
    role: "Auto Dealer Management",
    industry: "Startup Company",
    badge: "WEBSITE + DMS UI DELIVERED",
    results: [
      { metric: "Website + DMS UI", metricLabel: "DELIVERED", desc: "Complete website and product UI delivered from scratch.", accent: "var(--brand-blue-400, #38bdf8)" },
      { metric: "40%", metricLabel: "FASTER TIME-TO-MARKET", desc: "We launched 40% faster than our original estimate.", accent: "var(--brand-primary, #3E8F2A)" },
      { metric: "20–30%", metricLabel: "COST SAVINGS", desc: "Cost-effective execution saved 20–30% compared to other alternatives.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "Scalable", metricLabel: "FOUNDATION", desc: "The digital foundation is scalable and future-ready.", accent: "var(--brand-cyan-300, #00d2d4)" }
    ]
  },
  {
    id: 'story-6',
    quote: "Hexalearn delivers. Period. They've got the expertise, they're transparent about costs, and they meet their deadlines. When our site and LMS needed fixes, they handled it. No fluff, no hassle. I'd recommend them without a second thought.",
    client: "Operations Head",
    role: "Education & Training",
    industry: "Institute",
    badge: "100% DEADLINE ADHERENCE",
    results: [
      { metric: "< 24 hrs", metricLabel: "ISSUE RESOLUTION", desc: "Critical issues were resolved within 24 hours on average.", accent: "var(--brand-cyan-300, #00d2d4)" },
      { metric: "100%", metricLabel: "DEADLINE ADHERENCE", desc: "They consistently meet deadlines without follow-ups.", accent: "var(--brand-primary, #3E8F2A)" },
      { metric: "Full", metricLabel: "COST TRANSPARENCY", desc: "Clear estimates, no hidden costs, complete visibility.", accent: "var(--brand-gold-400, #ffcd26)" },
      { metric: "Reliable", metricLabel: "SUPPORT", desc: "Quick, responsive, and dependable support when it matters most.", accent: "var(--brand-blue-400, #38bdf8)" }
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
            <span style={{ color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 800 }}>[ 03 ]</span>
            <span style={{ fontWeight: 700, color: '#ffffff' }}>HexaLearn CLIENT TESTIMONIALS</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'var(--brand-accent, #00d2d4)', boxShadow: '0 0 6px var(--brand-accent, #00d2d4)' }} />
              REAL IMPACT · TRUSTED BY OUR CLIENTS
            </span>
            <span style={{ color: 'rgba(255, 255, 255, 0.25)' }}>•</span>
            <span style={{ color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>ISO 9001 & 27001 GOVERNED</span>
          </div>
        </div>

        {/* Section Headline + TOP Navigation Controls */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '1.25rem',
          marginBottom: '2rem'
        }}>
          <div>
            <div className="badge-pill dark" style={{ marginBottom: '0.5rem', padding: '0.25rem 0.75rem', fontSize: '0.75rem' }}>
              <ShieldCheck size={13} color="var(--brand-cyan-300, #00d2d4)" />
              <span>AUTHENTIC PARTNER TESTIMONIALS</span>
            </div>

            <h2 style={{
              fontSize: 'clamp(1.85rem, 3.4vw, 2.65rem)',
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              margin: '0 0 0.35rem'
            }}>
              Proof, not promises.
            </h2>
            <p style={{
              fontSize: '0.98rem',
              color: 'var(--text-inverse-muted, rgba(255, 255, 255, 0.75))',
              margin: 0,
              maxWidth: '680px',
              lineHeight: 1.5
            }}>
              Real impact and measurable results from enterprise leaders, founders, and L&D managers who partner with HexaLearn.
            </p>
          </div>

          {/* TOP Prev/Next Carousel Navigation Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <button
                onClick={handlePrev}
                aria-label="Previous testimonial"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  border: '1.5px solid rgba(255, 255, 255, 0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
              >
                <ChevronLeft size={18} />
              </button>

              <span style={{
                fontSize: '0.75rem',
                fontWeight: 800,
                color: 'var(--brand-cyan-300, #00d2d4)',
                backgroundColor: 'rgba(0, 210, 212, 0.12)',
                padding: '0.3rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(0, 210, 212, 0.3)',
                letterSpacing: '0.05em'
              }}>
                STORY {String(activeSlideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>

              <button
                onClick={handleNext}
                aria-label="Next testimonial"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--brand-blue-600, #004593)',
                  border: '1.5px solid var(--brand-cyan-300, #00d2d4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(0, 210, 212, 0.25)',
                  transition: 'all 0.2s ease'
                }}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <button
              onClick={() => onOpenConsultation('Proof & Client Audit Consultation')}
              className="btn btn-outline-white"
              style={{
                borderColor: 'rgba(0, 210, 212, 0.4)',
                color: '#ffffff',
                fontSize: '0.82rem',
                padding: '0.55rem 1.25rem',
                gap: '0.4rem'
              }}
            >
              <span>Discuss your project</span>
              <ArrowUpRight size={15} color="var(--brand-cyan-300, #00d2d4)" />
            </button>
          </div>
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
          <div style={{
            background: 'linear-gradient(145deg, #001738 0%, #000f28 100%)',
            borderRadius: '16px',
            padding: 'clamp(1.75rem, 2.5vw, 2.25rem)',
            border: '1.5px solid rgba(0, 210, 212, 0.25)',
            boxShadow: '0 20px 45px rgba(0, 10, 30, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            position: 'relative'
          }}>
            <div>
              {/* Quote Mark */}
              <div style={{
                color: 'var(--brand-cyan-300, #00d2d4)',
                opacity: 0.85,
                marginBottom: '1.25rem',
                display: 'flex'
              }}>
                <svg width="32" height="26" viewBox="0 0 42 34" fill="currentColor">
                  <path d="M12.5 0C5.6 0 0 5.6 0 12.5C0 19.4 5.6 25 12.5 25C13.6 25 14.6 24.8 15.6 24.4C14.3 29.5 9.8 33.3 4.2 33.8L4 34H8.5C16.8 34 22.5 27.3 22.5 19V12.5C22.5 5.6 16.9 0 12.5 0ZM32 0C25.1 0 19.5 5.6 19.5 12.5C19.5 19.4 25.1 25 32 25C33.1 25 34.1 24.8 35.1 24.4C33.8 29.5 29.3 33.3 23.7 33.8L23.5 34H28C36.3 34 42 27.3 42 19V12.5C42 5.6 36.4 0 32 0Z" />
                </svg>
              </div>

              {/* Main Quote Statement */}
              <blockquote style={{
                fontSize: 'clamp(1.1rem, 1.7vw, 1.35rem)',
                color: '#ffffff',
                lineHeight: 1.55,
                fontWeight: 600,
                margin: '0 0 1.5rem',
                letterSpacing: '-0.01em',
                fontStyle: 'italic'
              }}>
                “{currentSlide.quote}”
              </blockquote>
            </div>

            {/* Author Attribution & Badge */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              flexWrap: 'wrap',
              gap: '0.85rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.12)',
              paddingTop: '1.25rem'
            }}>
              <div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.01em' }}>
                  {currentSlide.client}
                </div>
                <div style={{ fontSize: '0.82rem', color: 'rgba(255, 255, 255, 0.7)', marginTop: '0.15rem' }}>
                  {currentSlide.role} • <span style={{ color: 'var(--brand-cyan-300, #00d2d4)', fontWeight: 700 }}>{currentSlide.industry}</span>
                </div>
              </div>

              <div style={{
                padding: '4px 12px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(0, 210, 212, 0.35)',
                backgroundColor: 'rgba(0, 210, 212, 0.1)',
                color: 'var(--brand-cyan-300, #00d2d4)',
                fontSize: '0.7rem',
                fontWeight: 800,
                letterSpacing: '0.04em'
              }}>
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

                  <p style={{
                    fontSize: '0.82rem',
                    lineHeight: 1.45,
                    color: 'rgba(255, 255, 255, 0.75)',
                    margin: 0
                  }}>
                    {res.desc}
                  </p>
                </div>

                <div style={{
                  borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                  paddingTop: '0.5rem',
                  marginTop: '0.85rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.72rem',
                  color: res.accent,
                  fontWeight: 700
                }}>
                  <Sparkles size={12} />
                  <span>Verified outcome</span>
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
              />
            ))}
            <span style={{ fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.65)', marginLeft: '0.5rem', fontWeight: 600 }}>
              Viewing Verified Client {activeSlideIndex + 1} of {totalSlides}
            </span>
          </div>

          {/* Bottom Next / Prev Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <button
              onClick={handlePrev}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.55rem 1.15rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: '#ffffff',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              <ChevronLeft size={16} />
              <span>Previous story</span>
            </button>

            <button
              onClick={handleNext}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.55rem 1.25rem',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--brand-blue-600, #004593)',
                border: '1px solid var(--brand-cyan-300, #00d2d4)',
                color: '#ffffff',
                fontSize: '0.825rem',
                fontWeight: 700,
                cursor: 'pointer',
                boxShadow: '0 4px 14px rgba(0, 210, 212, 0.25)',
                transition: 'all 0.2s ease'
              }}
            >
              <span>Next story</span>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 992px) {
          .ledger-bento-grid {
            grid-template-columns: 1fr !important;
          }
          .ledger-metrics-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 640px) {
          .ledger-metrics-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
};
