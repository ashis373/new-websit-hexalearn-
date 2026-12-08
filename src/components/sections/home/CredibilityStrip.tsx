import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useBusinessFact } from '../../../services/businessFacts';

interface CredMetric {
  value: string;
  unit?: string;
  title: string;
  subtitle: string;
}

export const CredibilityStrip: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Centralized Business Fact Accessors
  const yearsFact = useBusinessFact('company.experience_years');
  const clientsFact = useBusinessFact('company.enterprise_clients');
  const projectsFact = useBusinessFact('company.projects_delivered');
  const modulesFact = useBusinessFact('learning.modules_created');
  const sectorsFact = useBusinessFact('company.industry_sectors');

  const credMetrics: CredMetric[] = [
    {
      value: yearsFact.display || '15+',
      unit: yearsFact.unit || 'Years',
      title: 'Trusted by experience',
      subtitle: 'Continuous delivery since 2011'
    },
    {
      value: clientsFact.display || '120+',
      unit: clientsFact.unit || 'Clients',
      title: 'Across the globe',
      subtitle: 'Fortune 500 companies'
    },
    {
      value: projectsFact.display || '7,290+',
      title: 'Projects delivered',
      subtitle: '100% on-time & within scope'
    },
    {
      value: modulesFact.display || '14,306+',
      title: 'eLearning modules',
      subtitle: 'Custom interactive courses'
    },
    {
      value: sectorsFact.display || '56+',
      title: 'Industries served',
      subtitle: 'Global enterprise reach'
    }
  ];

  // Automatic slide rotation every 3.5s on mobile
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev === credMetrics.length - 1 ? 0 : prev + 1));
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused, credMetrics.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? credMetrics.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === credMetrics.length - 1 ? 0 : prev + 1));
  };

  const activeMetric = credMetrics[currentIndex];

  return (
    <section
      style={{
        backgroundColor: 'var(--brand-navy-950)',
        color: '#ffffff',
        padding: '2rem 0',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        position: 'relative'
      }}
    >
      <div className="container-wide">
        {/* Desktop / Tablet Grid View */}
        <div className="credibility-desktop-grid">
          {credMetrics.map((metric, idx) => (
            <div
              key={idx}
              className="cred-item"
              style={{
                borderRight: idx < credMetrics.length - 1 ? '1px solid rgba(255, 255, 255, 0.12)' : 'none',
                paddingRight: idx < credMetrics.length - 1 ? '1.75rem' : '0',
                paddingLeft: idx > 0 && idx === credMetrics.length - 1 ? '0.75rem' : '0'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.35rem', marginBottom: '0.35rem' }}>
                <span style={{ fontSize: 'clamp(2.2rem, 3.2vw, 3rem)', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                  {metric.value}
                </span>
                {metric.unit && (
                  <span style={{ color: 'var(--brand-cyan-300)', fontWeight: 700, fontSize: '1.15rem' }}>
                    {metric.unit}
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>
                {metric.title}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-inverse-muted)', marginTop: '0.2rem' }}>
                {metric.subtitle}
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Slider View (Automated, Minimal Arrows & Dots) */}
        <div
          className="credibility-mobile-slider"
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="cred-slider-content">
            <button
              onClick={handlePrev}
              className="cred-nav-arrow cred-nav-prev"
              aria-label="Previous metric"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="cred-slide-body" key={currentIndex}>
              <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.35rem', marginBottom: '0.2rem' }}>
                <span style={{ fontSize: '2.3rem', fontWeight: 800, color: '#ffffff', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                  {activeMetric.value}
                </span>
                {activeMetric.unit && (
                  <span style={{ color: 'var(--brand-cyan-300)', fontWeight: 700, fontSize: '1.1rem' }}>
                    {activeMetric.unit}
                  </span>
                )}
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 700, color: '#ffffff', letterSpacing: '-0.01em' }}>
                {activeMetric.title}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-inverse-muted)', marginTop: '0.15rem' }}>
                {activeMetric.subtitle}
              </div>
            </div>

            <button
              onClick={handleNext}
              className="cred-nav-arrow cred-nav-next"
              aria-label="Next metric"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Dot Indicators */}
          <div className="cred-slider-dots">
            {credMetrics.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(dotIdx)}
                className={`cred-dot ${dotIdx === currentIndex ? 'active' : ''}`}
                aria-label={`Go to metric ${dotIdx + 1}`}
                aria-current={dotIdx === currentIndex ? 'true' : 'false'}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .credibility-desktop-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 2.25rem;
          align-items: center;
        }

        .credibility-mobile-slider {
          display: none;
        }

        @media (max-width: 1024px) and (min-width: 641px) {
          .credibility-desktop-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 1.5rem !important;
          }
          .cred-item {
            border-right: none !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            padding-bottom: 1rem;
            padding-left: 0 !important;
            padding-right: 0 !important;
          }
          .cred-item:last-child {
            border-bottom: none;
          }
        }

        @media (max-width: 640px) {
          .credibility-desktop-grid {
            display: none !important;
          }
          .credibility-mobile-slider {
            display: flex !important;
            flex-direction: column;
            align-items: center;
            width: 100%;
          }
          .cred-slider-content {
            display: flex;
            align-items: center;
            justifyContent: space-between;
            width: 100%;
            gap: 0.5rem;
            min-height: 95px;
          }
          .cred-slide-body {
            flex: 1;
            text-align: center;
            animation: credFadeIn 0.3s ease forwards;
            padding: 0 0.25rem;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            min-height: 95px;
          }
          /* Simple, non-distracting subtle arrow controls */
          .cred-nav-arrow {
            width: 34px;
            height: 34px;
            border-radius: 50%;
            background: transparent !important;
            border: none;
            color: rgba(255, 255, 255, 0.45);
            display: inline-flex;
            align-items: center;
            justifyContent: center;
            cursor: pointer;
            flex-shrink: 0;
            padding: 0;
            transition: color 0.2s ease;
            -webkit-tap-highlight-color: transparent;
            outline: none;
          }
          .cred-nav-arrow:hover, .cred-nav-arrow:active, .cred-nav-arrow:focus {
            color: #ffffff;
            background: transparent !important;
            box-shadow: none !important;
          }
          .cred-slider-dots {
            display: flex;
            align-items: center;
            justifyContent: center;
            gap: 0.4rem;
            margin-top: 0.75rem;
            height: 12px;
          }
          .cred-dot {
            width: 6px;
            height: 6px;
            border-radius: var(--radius-full, 9999px);
            background: rgba(255, 255, 255, 0.2);
            border: none;
            padding: 0;
            cursor: pointer;
            transition: all 0.25s ease;
          }
          .cred-dot.active {
            width: 18px;
            background: var(--brand-accent, #49A429);
            box-shadow: 0 0 6px rgba(73, 164, 41, 0.4);
          }
        }

        /* Pure opacity transition - no translateY to guarantee zero layout shift */
        @keyframes credFadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
};
