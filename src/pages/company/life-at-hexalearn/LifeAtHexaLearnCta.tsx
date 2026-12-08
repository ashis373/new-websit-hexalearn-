import React from 'react';
import { ArrowRight, Mail, HeartHandshake, ShieldCheck, Globe2 } from 'lucide-react';
import { getAppUrl } from '../../../services/urlHelper';

interface LifeAtHexaLearnCtaProps {
  onNavigate?: (route: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

export const LifeAtHexaLearnCta: React.FC<LifeAtHexaLearnCtaProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  return (
    <section
      id="life-cta"
      style={{
        backgroundColor: 'var(--brand-navy-950, #000c22)',
        color: '#ffffff',
        paddingTop: 'clamp(3.5rem, 5.5vw, 5rem)',
        paddingBottom: 'clamp(3.5rem, 5.5vw, 5rem)',
        position: 'relative',
        overflow: 'hidden',
        borderTop: '2px solid rgba(103, 200, 74, 0.3)'
      }}
    >
      <style>{`
        @media (max-width: 480px) {
          .life-cta-btns {
            flex-direction: column !important;
            width: 100% !important;
          }
          .life-cta-btns .btn {
            width: 100% !important;
            justify-content: center !important;
          }
        }
      `}</style>

      {/* Background Lighting Aura */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '700px',
          height: '400px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(62, 143, 42, 0.18) 0%, rgba(0, 210, 212, 0.08) 45%, transparent 70%)',
          filter: 'blur(70px)',
          pointerEvents: 'none'
        }}
      />

      <div className="container" style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 1 }}>
        {/* Eyebrow */}
        <div
          className="badge-pill dark"
          style={{
            margin: '0 auto 1.25rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.80rem',
            fontWeight: 800,
            padding: '0.35rem 0.85rem',
            borderRadius: 'var(--radius-full, 9999px)',
            backgroundColor: 'rgba(73, 164, 41, 0.14)',
            color: 'var(--brand-accent-vibrant, #67C84A)',
            border: '1px solid rgba(73, 164, 41, 0.35)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em'
          }}
        >
          <HeartHandshake size={14} color="var(--brand-accent-vibrant, #67C84A)" />
          <span>JOIN OUR TEAM</span>
        </div>

        {/* Heading H2 */}
        <h2
          style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.18,
            margin: '0 0 1rem',
            letterSpacing: '-0.025em',
            fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
          }}
        >
          Ready to experience life at HexaLearn?
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
            color: 'rgba(255, 255, 255, 0.82)',
            lineHeight: 1.65,
            margin: '0 auto 2.25rem',
            maxWidth: '680px',
            fontFamily: 'var(--font-sans, "Inter", sans-serif)'
          }}
        >
          Explore open roles where you can build, learn, and grow with a supportive team.
        </p>

        {/* Action Buttons */}
        <div
          className="life-cta-btns"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            marginBottom: '2.5rem'
          }}
        >
          <a
            href={getAppUrl('/company/careers')}
            onClick={(e) => {
              e.preventDefault();
              onNavigate?.('/company/careers');
            }}
            className="btn btn-primary"
            style={{
              fontSize: '15.2px',
              fontWeight: 700,
              borderRadius: '9999px',
              padding: '0.85rem 1.85rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              textDecoration: 'none',
              backgroundColor: 'var(--brand-primary, #3E8F2A)',
              color: '#ffffff',
              boxShadow: '0 8px 24px rgba(62, 143, 42, 0.4)',
              transition: 'all 0.2s ease'
            }}
          >
            <span>View open roles</span>
            <ArrowRight size={16} />
          </a>

          <button
            onClick={() => {
              onOpenConsultation?.('Career Inquiry');
            }}
            className="btn btn-secondary"
            style={{
              fontSize: '15.2px',
              fontWeight: 700,
              borderRadius: '9999px',
              padding: '0.85rem 1.75rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              color: '#ffffff',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              cursor: 'pointer',
              backdropFilter: 'blur(8px)',
              transition: 'all 0.2s ease'
            }}
          >
            <Mail size={15} />
            <span>Contact talent team</span>
          </button>
        </div>

        {/* Micro-Trust Tags */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1.5rem',
            fontSize: '0.825rem',
            color: 'rgba(255, 255, 255, 0.82)',
            borderTop: '1px solid rgba(255, 255, 255, 0.1)',
            paddingTop: '1.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <ShieldCheck size={15} color="var(--brand-accent-vibrant, #67C84A)" />
            <span>Equal opportunity employer</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <Globe2 size={15} color="var(--brand-cyan-300, #00d2d4)" />
            <span>Remote &amp; hybrid options</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <HeartHandshake size={15} color="var(--brand-accent-vibrant, #67C84A)" />
            <span>Fast, clear hiring process</span>
          </div>
        </div>
      </div>
    </section>
  );
};
