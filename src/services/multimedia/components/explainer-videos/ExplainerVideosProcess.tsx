
import React from 'react';
import { Workflow } from 'lucide-react';

export const ExplainerVideosProcess: React.FC = () => {
  const steps = [
    {
      step: '01',
      title: 'Discover',
      description:
        'Define the target audience, communication objective, key value proposition, and distribution channels.'
    },
    {
      step: '02',
      title: 'Script',
      description:
        'Organize the narrative structure around Hook → Problem → Solution → Call to Action.'
    },
    {
      step: '03',
      title: 'Storyboard',
      description:
        'Plan scenes, character actions, visual metaphors, transitions, and voiceover pacing.'
    },
    {
      step: '04',
      title: 'Animate & produce',
      description:
        'Develop bespoke vector visuals, character movement, voice talent recording, and sound design.'
    },
    {
      step: '05',
      title: 'Review & deliver',
      description:
        'Refine the animation based on feedback and deliver final master video files in required aspect ratios.'
    }
  ];

  return (
    <section
      style={{
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 1.5rem',
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0'
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto'
        }}
      >
        <div
          style={{
            maxWidth: '820px',
            margin: '0 auto 3rem',
            textAlign: 'center'
          }}
        >
          <div
            className="badge-pill"
            style={{
              margin: '0 auto 0.85rem'
            }}
          >
            <Workflow
              size={14}
              color="var(--brand-blue-600, #004593)"
            />
            <span>PRODUCTION METHODOLOGY</span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: 'var(--brand-navy-950, #001238)',
              lineHeight: 1.18,
              letterSpacing: '-0.025em',
              margin: '0 auto 0.85rem',
              fontFamily:
                'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Five-stage governed creative delivery
          </h2>

          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'var(--text-secondary, #334155)',
              lineHeight: 1.65,
              margin: '0 auto',
              maxWidth: '780px',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Every engagement follows verified production checkpoints,
            ensuring creative quality, brand consistency, and predictable
            timelines.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
            gap: '1.25rem'
          }}
        >
          {steps.map((st, idx) => (
            <div
              key={idx}
              style={{
                background:
                  'linear-gradient(145deg, #00234A 0%, #001238 55%, #000C22 100%)',
                borderRadius: '16px',
                padding: '1.75rem',
                border: '1px solid rgba(103, 200, 74, 0.28)',
                position: 'relative',
                boxShadow: '0 12px 30px rgba(0, 18, 56, 0.12)'
              }}
            >
              <div
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 800,
                  color: 'rgba(103, 200, 74, 0.65)',
                  marginBottom: '0.75rem',
                  fontFamily:
                    'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                {st.step}
              </div>

              <h3
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  color: '#FFFFFF',
                  marginBottom: '0.5rem',
                  fontFamily:
                    'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
                }}
              >
                {st.title}
              </h3>

              <p
                style={{
                  fontSize: '0.85rem',
                  color: '#CBD5E1',
                  lineHeight: 1.6,
                  margin: 0,
                  fontFamily: 'var(--font-sans, "Inter", sans-serif)'
                }}
              >
                {st.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
