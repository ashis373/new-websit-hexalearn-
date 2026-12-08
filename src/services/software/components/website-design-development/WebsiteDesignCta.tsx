import React from 'react';
import { ArrowRight, Rocket } from 'lucide-react';

interface WebsiteDesignCtaProps {
  onStartProject?: () => void;
}

export const WebsiteDesignCta: React.FC<WebsiteDesignCtaProps> = ({ onStartProject }) => {
  return (
    <section
      id="section-final-cta"
      style={{
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 1.5rem',
        backgroundColor: '#000c22',
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
        color: '#ffffff',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div style={{ maxWidth: '820px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div
          className="badge-pill dark"
          style={{
            margin: '0 auto 1.25rem',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            padding: '0.35rem 0.9rem',
            borderRadius: 'var(--radius-full, 9999px)',
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            color: '#67C84A',
            fontWeight: 800,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            textAlign: 'left'
          }}
        >
          <Rocket size={14} color="#67C84A" style={{ flexShrink: 0 }} />
          <span>START YOUR INITIATIVE</span>
        </div>

        <h2
          style={{
            fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
            fontWeight: 800,
            color: '#ffffff',
            lineHeight: 1.18,
            letterSpacing: '-0.025em',
            margin: '0 0 1rem 0',
            fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
          }}
        >
          Let&apos;s build your next digital experience
        </h2>

        <p
          style={{
            fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
            color: '#94a3b8',
            lineHeight: 1.65,
            maxWidth: '640px',
            margin: '0 auto 2.25rem',
            fontFamily: 'var(--font-sans, "Inter", sans-serif)'
          }}
        >
          Partner with HexaLearn to design and develop websites that create meaningful business
          impact.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            onClick={onStartProject}
            className="btn btn-primary"
            style={{
              fontSize: '15.2px',
              fontWeight: 700,
              borderRadius: 'var(--radius-full, 9999px)',
              padding: '0.9rem 2.2rem',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem'
            }}
          >
            <span>Start your project</span>
            <ArrowRight size={16} strokeWidth={2.2} color="#ffffff" />
          </button>
        </div>
      </div>
    </section>
  );
};
