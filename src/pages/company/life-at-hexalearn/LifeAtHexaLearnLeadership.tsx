import React from 'react';
import { Compass } from 'lucide-react';
import { getAppUrl } from '../../../services/urlHelper';
import { useBusinessFact } from '../../../services/businessFacts';

export const LifeAtHexaLearnLeadership: React.FC = () => {
  const yearsFact = useBusinessFact('company.experience_years');
  return (
    <section
      id="leadership-mentorship"
      style={{
        backgroundColor: 'var(--brand-navy-950, #000c22)',
        color: '#ffffff',
        paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
      }}
    >
      {/* Ambient Lighting */}
      <div
        style={{
          position: 'absolute',
          top: '20%',
          right: '10%',
          width: '500px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0, 69, 147, 0.25) 0%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none'
        }}
      />

      <div className="container-wide" style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ maxWidth: '820px', margin: '0 auto clamp(2.5rem, 4vw, 3.5rem)', textAlign: 'center' }}>
          <div
            className="badge-pill dark"
            style={{
              margin: '0 auto 1rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              fontSize: '0.80rem',
              fontWeight: 800,
              padding: '0.35rem 0.85rem',
              borderRadius: 'var(--radius-full, 9999px)',
              backgroundColor: 'rgba(0, 210, 212, 0.12)',
              color: 'var(--brand-cyan-300, #00d2d4)',
              border: '1px solid rgba(0, 210, 212, 0.25)',
              textTransform: 'uppercase',
              letterSpacing: '0.08em'
            }}
          >
            <Compass size={14} color="var(--brand-cyan-300, #00d2d4)" />
            <span>LEADERSHIP &amp; MENTORSHIP</span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.18,
              margin: '0 0 0.85rem',
              letterSpacing: '-0.025em',
              fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
            }}
          >
            Experience that guides Leadership that inspires
          </h2>
          <p
            style={{
              fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
              color: 'rgba(255, 255, 255, 0.82)',
              lineHeight: 1.65,
              margin: '0 auto',
              maxWidth: '720px',
              fontFamily: 'var(--font-sans, "Inter", sans-serif)'
            }}
          >
            Our leads bring {yearsFact.display || '15+'} years of real project experience and work directly alongside teams to guide and support them.
          </p>
        </div>

        {/* Central Feature Card Showcase */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.12)',
            padding: 'clamp(1.5rem, 3.5vw, 3.5rem)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.35)',
            marginBottom: 0
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
              gap: 'clamp(1.5rem, 3vw, 2.5rem)',
              alignItems: 'center'
            }}
          >
            {/* Visual Frame */}
            <div
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                position: 'relative',
                height: '420px',
                background: 'linear-gradient(135deg, #001238 0%, #0369a1 100%)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                boxShadow: '0 16px 36px rgba(0,0,0,0.4)'
              }}
            >
              <img
                src={getAppUrl('/images/satyabrata-das-CEO.jpg')}
                alt="HexaLearn Executive Mentorship"
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(0, 12, 34, 0.95) 0%, rgba(0, 12, 34, 0.2) 60%, transparent 100%)'
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  bottom: '1.25rem',
                  left: '1.25rem',
                  right: '1.25rem'
                }}
              >
                <div
                  style={{
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: 'var(--brand-accent-vibrant, #67C84A)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    marginBottom: '0.25rem'
                  }}
                >
                  HANDS-ON COACHING
                </div>
                <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#ffffff' }}>
                  Open, approachable leadership across every team
                </div>
              </div>
            </div>

            {/* Narrative Content */}
            <div>
              <div
                style={{
                  fontSize: '0.725rem',
                  fontWeight: 800,
                  color: 'var(--brand-cyan-300, #00d2d4)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  marginBottom: '0.75rem'
                }}
              >
                LEADERSHIP APPROACH
              </div>
              <h3
                style={{
                  fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                  fontWeight: 800,
                  color: '#ffffff',
                  lineHeight: 1.25,
                  margin: '0 0 1rem'
                }}
              >
                Helping every team member grow
              </h3>
              <p
                style={{
                  fontSize: '0.95rem',
                  color: 'rgba(255, 255, 255, 0.82)',
                  lineHeight: 1.65,
                  margin: '0 0 1.5rem'
                }}
              >
                At HexaLearn, great leadership means helping others succeed. Practice leads review work, share feedback, and hold regular 1-on-1 career chats so you always feel supported.
              </p>

              <div
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  borderRadius: '12px',
                  padding: '1rem 1.25rem',
                  borderLeft: '3px solid var(--brand-accent-vibrant, #67C84A)',
                  marginBottom: '1.5rem'
                }}
              >
                <div style={{ fontSize: '0.875rem', fontStyle: 'italic', color: 'rgba(255, 255, 255, 0.82)', lineHeight: 1.55 }}>
                  "We don't just build software and courses—we help people grow into confident experts."
                </div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--brand-accent-vibrant, #67C84A)', marginTop: '0.45rem' }}>
                  — Satyabrata Das, Founder & CEO
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
