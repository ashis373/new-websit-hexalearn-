
import React from 'react';
import { Workflow } from 'lucide-react';

export const PostProductionProcess: React.FC = () => {

  const steps = [
    {
      step: '01',
      title: 'Review',
      description: 'Ingest raw footage, audio tracks, and project assets, logging media & establishing the narrative roadmap.',
      color: '#246B45',
      accent: '#A3E67C',
    },
    {
      step: '02',
      title: 'Edit',
      description: 'Assemble scenes, eliminate unnecessary pauses, coordinate b-roll coverage, and achieve picture lock.',
      color: '#185536',
      accent: '#8BDD65',
    },
    {
      step: '03',
      title: 'Enhance',
      description: 'Master dialogue, eliminate noise, grade color in DaVinci Resolve, and integrate motion graphics.',
      color: '#0F3F26',
      accent: '#67C84A',
    },
    {
      step: '04',
      title: 'Review & revise',
      description: 'Conduct frame-accurate stakeholder review rounds and incorporate feedback precisely.',
      color: '#0B321F',
      accent: '#67C84A',
    },
    {
      step: '05',
      title: 'Export & deliver',
      description: 'Encode approved files according to required broadcast specifications, aspect ratios, and LMS constraints.',
      color: '#062619',
      accent: '#67C84A',
    },
  ];


  return (
    <section
      style={{
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 1.5rem',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
      }}
    >
      <style>{`
        .pp-card {
          transition: transform .3s ease, box-shadow .3s ease;
        }
        .pp-card:hover {
          transform: translateY(-7px);
          box-shadow: 0 18px 35px rgba(0, 18, 56, .12);
        }
        .pp-card:hover .pp-number {
          transform: translateX(5px);
        }
        .pp-number {
          transition: transform .3s ease;
        }
        @media (prefers-reduced-motion: reduce) {
          .pp-card, .pp-number {
            transition: none;
          }
          .pp-card:hover {
            transform: none;
          }
        }
      `}</style>

      <div style={{
        maxWidth: 'var(--container-wide, 1440px)',
        margin: '0 auto'
      }}>
        <div style={{
          maxWidth: '820px',
          margin: '0 auto 3rem',
          textAlign: 'center'
        }}>
          <div className="badge-pill" style={{
            margin: '0 auto 0.85rem'
          }}>
            <Workflow size={14} color="var(--brand-blue-600, #004593)" />
            <span>PRODUCTION METHODOLOGY</span>
          </div>

          <h2 style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            fontWeight: 800,
            color: 'var(--brand-navy-950, #001238)',
            lineHeight: 1.18,
            letterSpacing: '-0.025em',
            margin: '0 auto 0.85rem',
            fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
          }}>
            Five-stage governed creative delivery
          </h2>

          <p style={{
            fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
            color: 'var(--text-secondary, #334155)',
            lineHeight: 1.65,
            margin: '0 auto',
            maxWidth: '780px',
            fontFamily: 'var(--font-sans, "Inter", sans-serif)'
          }}>
            Every engagement follows verified production checkpoints,
            ensuring creative quality, brand consistency, and predictable timelines.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: '1.25rem'
        }}>
          {steps.map((st) => (
            <div
              key={st.step}
              className="pp-card"
              style={{
                background: `linear-gradient(145deg, ${st.color} 0%, ${st.color} 72%, ${st.accent} 180%)`,
                borderRadius: '16px',
                padding: '1.75rem',
                border: `1px solid ${st.accent}55`,
                position: 'relative',
                overflow: 'hidden',
                minHeight: '225px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-start',
                boxShadow: '0 5px 16px rgba(0, 18, 56, .07)',
              }}
            >
              <div style={{
                position: 'absolute',
                width: '125px',
                height: '125px',
                borderRadius: '50%',
                border: `1px solid ${st.accent}35`,
                right: '-48px',
                top: '-48px',
                pointerEvents: 'none'
              }} />

              <div style={{
                position: 'absolute',
                width: '85px',
                height: '85px',
                borderRadius: '50%',
                border: `1px solid ${st.accent}25`,
                right: '-25px',
                top: '-25px',
                pointerEvents: 'none'
              }} />

              <div className="pp-number" style={{
                fontSize: '2.6rem',
                fontWeight: 800,
                color: st.accent,
                opacity: 0.95,
                marginBottom: '1rem',
                lineHeight: 1,
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}>
                {st.step}
              </div>

              <div style={{
                width: '36px',
                height: '3px',
                borderRadius: '5px',
                backgroundColor: st.accent,
                marginBottom: '1rem'
              }} />

              <h3 style={{
                fontSize: '1.1rem',
                fontWeight: 800,
                color: '#ffffff',
                margin: '0 0 0.65rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}>
                {st.title}
              </h3>

              <p style={{
                fontSize: '0.85rem',
                color: 'rgba(255,255,255,0.82)',
                lineHeight: 1.7,
                margin: 0,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}>
                {st.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
