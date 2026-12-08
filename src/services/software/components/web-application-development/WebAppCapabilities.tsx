import React from 'react';
import { Layers } from 'lucide-react';
import { WebAppCloudPipelineConsole } from './WebAppCloudPipelineConsole';

export const WebAppCapabilities: React.FC = () => {
  const capabilities = [
    {
      id: 'frontend',
      title: 'Modern frontend experiences',
      description: 'Fast, responsive, and accessible interfaces with React, Next.js, and modern frameworks.',
      renderIcon: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="15" rx="2" />
          <line x1="2" y1="8" x2="22" y2="8" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="18" x2="12" y2="21" />
        </svg>
      )
    },
    {
      id: 'backend',
      title: 'Scalable backend services',
      description: 'Secure APIs, microservices, and real-time capabilities for growth.',
      renderIcon: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="3" width="20" height="7" rx="2" />
          <rect x="2" y="14" width="20" height="7" rx="2" />
          <circle cx="6" cy="6.5" r="1" fill="#16a34a" />
          <circle cx="6" cy="17.5" r="1" fill="#16a34a" />
          <line x1="10" y1="6.5" x2="18" y2="6.5" />
          <line x1="10" y1="17.5" x2="18" y2="17.5" />
        </svg>
      )
    },
    {
      id: 'cloud',
      title: 'Cloud-native infrastructure',
      description: 'Reliable, cost-efficient, and highly available on AWS, Azure, or GCP.',
      renderIcon: () => (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M 6,18 A 4 4 0 0 1 5,10 A 6 6 0 0 1 16,7 A 5 5 0 0 1 21,13 A 3.5 3.5 0 0 1 19,18 Z" />
          <polyline points="9,13 12,10 15,13" />
          <line x1="12" y1="10" x2="12" y2="16" />
        </svg>
      )
    }
  ];

  return (
    <section
      id="section-capabilities"
      style={{
        backgroundColor: '#ffffff',
        padding: 'clamp(3.5rem, 5.5vw, 5rem) 1.5rem',
        borderBottom: '1px solid #e2e8f0',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Precision Blueprint Grid Background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(226, 232, 240, 0.5) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(226, 232, 240, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          opacity: 0.7,
          pointerEvents: 'none'
        }}
        aria-hidden="true"
      />

      {/* Ambient Mint Glow on the Left behind Console */}
      <div
        style={{
          position: 'absolute',
          left: '5%',
          top: '25%',
          width: '560px',
          height: '560px',
          borderRadius: '48px',
          background: 'linear-gradient(135deg, rgba(220, 252, 231, 0.65) 0%, rgba(204, 251, 241, 0.35) 100%)',
          filter: 'blur(55px)',
          opacity: 0.65,
          pointerEvents: 'none',
          zIndex: 0
        }}
        aria-hidden="true"
      />

      <div
        className="container-wide"
        style={{
          maxWidth: 'var(--container-wide, 1440px)',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2,
          boxSizing: 'border-box'
        }}
      >
        <div className="cap-main-grid">
          <style>{`
            .cap-main-grid {
              display: grid;
              grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
              gap: 3.5rem;
              align-items: center;
              width: 100%;
              box-sizing: border-box;
            }

            .cap-item-row {
              display: flex;
              align-items: flex-start;
              gap: 1.25rem;
              margin-bottom: 2rem;
            }
            .cap-item-row:last-child {
              margin-bottom: 0;
            }
            .cap-icon-box {
              width: 52px;
              height: 52px;
              border-radius: 16px;
              background: #ecfdf5;
              border: 1.5px solid #d1fae5;
              display: flex;
              align-items: center;
              justify-content: center;
              flex-shrink: 0;
              margin-top: 2px;
              box-shadow: 0 4px 12px rgba(16, 185, 129, 0.08);
              transition: all 0.25s ease;
            }
            .cap-item-row:hover .cap-icon-box {
              transform: translateY(-2px);
              box-shadow: 0 8px 20px rgba(16, 185, 129, 0.16);
              border-color: #6ee7b7;
            }

            @media (max-width: 1080px) {
              .cap-main-grid {
                grid-template-columns: 1fr;
                gap: 3rem;
              }
              .cap-graphic-col {
                order: 2;
              }
              .cap-copy-col {
                order: 1;
              }
            }
          `}</style>

          {/* LEFT COLUMN: Bespoke Cloud Pipeline Console */}
          <div className="cap-graphic-col" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <WebAppCloudPipelineConsole />
          </div>

          {/* RIGHT COLUMN: Strong Typography & 3 Capability Items */}
          <div className="cap-copy-col" style={{ width: '100%' }}>
            {/* Pill Kicker Badge */}
            <div className="badge-pill" style={{ marginBottom: '1.25rem' }}>
              <Layers size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>OUR CAPABILITIES</span>
            </div>

            {/* Headline with Green Period Dot */}
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #001238)',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                marginBottom: '1.35rem',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              From interface to<br />
              infrastructure

            </h2>

            {/* Subtitle with bold emphasis */}
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: 'var(--text-secondary, #64748b)',
                marginBottom: '2.5rem',
                maxWidth: '520px',
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              We build complete web ecosystems-from intuitive user experiences to robust backend services, cloud infrastructure, and seamless integrations.
            </p>

            {/* 3 Capability Items */}
            <div>
              {capabilities.map((cap) => (
                <div key={cap.id} className="cap-item-row">
                  <div className="cap-icon-box">
                    {cap.renderIcon()}
                  </div>
                  <div>
                    <h3
                      style={{
                        fontSize: '1.15rem',
                        fontWeight: 800,
                        color: '#001238',
                        marginBottom: '0.35rem',
                        letterSpacing: '-0.015em'
                      }}
                    >
                      {cap.title}
                    </h3>
                    <p
                      style={{
                        fontSize: '0.925rem',
                        color: '#64748b',
                        lineHeight: 1.55,
                        margin: 0,
                        maxWidth: '460px'
                      }}
                    >
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
