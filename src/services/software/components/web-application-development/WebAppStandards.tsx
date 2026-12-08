import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

export const WebAppStandards: React.FC = () => {
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  const standards = [
    {
      id: 'iso27001',
      title: iso27001Fact.display || 'ISO/IEC 27001:2022',
      subtitle: 'Information Security Management',
      renderIcon: () => (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M24 5L9 11.5V22.5C9 32.2 15.5 41.2 24 44C32.5 41.2 39 32.2 39 22.5V11.5L24 5Z"
            fill="#0F172A"
          />
          <path
            d="M17 23.5L22 28.5L31 19.5"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    },
    {
      id: 'owasp',
      title: 'OWASP',
      subtitle: 'Application Security Best Practices',
      renderIcon: () => (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="20" stroke="#0F172A" strokeWidth="2.5" fill="#FFFFFF" />
          <circle cx="24" cy="24" r="16.5" fill="#0F172A" />
          <path
            d="M24 13.5L30.5 30.5L24 26L17.5 30.5L24 13.5Z"
            fill="#FFFFFF"
          />
          <circle cx="24" cy="24" r="2" fill="#16A34A" />
        </svg>
      )
    },
    {
      id: 'soc2',
      title: 'SOC 2',
      subtitle: 'Data Privacy & Compliance',
      renderIcon: () => (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M24 5L9 11.5V22.5C9 32.2 15.5 41.2 24 44C32.5 41.2 39 32.2 39 22.5V11.5L24 5Z"
            fill="#0F172A"
          />
          <circle cx="24" cy="22" r="6.5" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="24" cy="22" r="2.5" fill="#16A34A" />
          <line x1="24" y1="28.5" x2="24" y2="33" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )
    },
    {
      id: 'gdpr',
      title: 'GDPR',
      subtitle: 'Data Protection Ready',
      renderIcon: () => (
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="24" cy="24" r="19.5" fill="#0F172A" />
          {[...Array(12)].map((_, idx) => {
            const angle = (idx * 30 * Math.PI) / 180;
            const cx = 24 + 11.5 * Math.sin(angle);
            const cy = 24 - 11.5 * Math.cos(angle);
            return (
              <polygon
                key={idx}
                points={`
                  ${cx},${cy - 2.5}
                  ${cx + 0.75},${cy - 0.75}
                  ${cx + 2.5},${cy - 0.75}
                  ${cx + 1.1},${cy + 0.5}
                  ${cx + 1.6},${cy + 2.2}
                  ${cx},${cy + 1.2}
                  ${cx - 1.6},${cy + 2.2}
                  ${cx - 1.1},${cy + 0.5}
                  ${cx - 2.5},${cy - 0.75}
                  ${cx - 0.75},${cy - 0.75}
                `}
                fill="#FFFFFF"
              />
            );
          })}
        </svg>
      )
    }
  ];

  return (
    <section
      id="engineering-standards"
      style={{
        backgroundColor: '#f8fafc',
        padding: '3.75rem 1.5rem',
        borderBottom: '1px solid #e2e8f0',
        position: 'relative'
      }}
    >
      <div className="container-wide" style={{
        maxWidth: 'var(--container-wide, 1440px)',
        margin: '0 auto',
        boxSizing: 'border-box'
      }}
      >
        <div className="standards-split-layout">
          <style>{`
            .standards-split-layout {
              display: grid;
              grid-template-columns: 310px 1px 1fr;
              gap: 2.5rem;
              align-items: center;
            }
            .standards-divider-line {
              width: 1px;
              height: 100%;
              min-height: 105px;
              background-color: #e2e8f0;
            }
            .standards-items-row {
              display: grid;
              grid-template-columns: repeat(4, 1fr);
              gap: 1.5rem;
              align-items: center;
            }
            .standard-item-col {
              display: flex;
              flex-direction: column;
              align-items: center;
              text-align: center;
              padding: 0 1rem;
              cursor: default;
              transition: all 0.25s ease;
              position: relative;
            }
            .standard-item-col:not(:last-child)::after {
              content: '';
              position: absolute;
              right: 0;
              top: 15%;
              height: 70%;
              width: 1px;
              background-color: #e2e8f0;
            }
            .standard-emblem-wrap {
              width: 52px;
              height: 52px;
              display: flex;
              align-items: center;
              justify-content: center;
              margin-bottom: 0.85rem;
              transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
            }
            .standard-item-col:hover .standard-emblem-wrap {
              transform: translateY(-4px) scale(1.08);
              filter: drop-shadow(0 8px 16px rgba(22, 163, 74, 0.25));
            }
            .standard-title {
              font-size: 1.15rem;
              font-weight: 800;
              color: #0F172A;
              margin-bottom: 0.35rem;
              letter-spacing: -0.01em;
              transition: color 0.2s ease;
            }
            .standard-item-col:hover .standard-title {
              color: #16A34A;
            }
            .standard-subtitle {
              font-size: 0.825rem;
              color: #64748B;
              line-height: 1.45;
              max-width: 180px;
              margin: 0;
            }

            @media (max-width: 1024px) {
              .standards-split-layout {
                grid-template-columns: 1fr;
                gap: 2rem;
              }
              .standards-divider-line {
                display: none;
              }
              .standards-items-row {
                grid-template-columns: repeat(2, 1fr);
                gap: 2rem;
              }
              .standard-item-col::after {
                display: none !important;
              }
            }

            @media (max-width: 580px) {
              .standards-items-row {
                grid-template-columns: 1fr;
                gap: 1.75rem;
              }
            }
          `}</style>

          {/* Left Title & Description */}
          <div>
            <div className="badge-pill" style={{ marginBottom: '0.85rem' }}>
              <ShieldCheck size={14} color="var(--brand-primary, #3E8F2A)" />
              <span>ENGINEERING STANDARDS</span>
            </div>
            <h2
              style={{
                fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                fontWeight: 800,
                color: 'var(--brand-navy-950, #0F172A)',
                lineHeight: 1.18,
                letterSpacing: '-0.025em',
                margin: '0 0 0.75rem 0',
                fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
              }}
            >
              Secure, observable, maintainable
            </h2>
            <p
              style={{
                fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
                lineHeight: 1.65,
                color: 'var(--text-secondary, #475569)',
                margin: 0,
                fontFamily: 'var(--font-sans, "Inter", sans-serif)'
              }}
            >
              We follow industry best practices and modern engineering standards to build systems you can trust — today and tomorrow.
            </p>
          </div>

          {/* Vertical Divider Line */}
          <div className="standards-divider-line" aria-hidden="true" />

          {/* Right Compliance Seals Row */}
          <div className="standards-items-row">
            {standards.map((item) => (
              <div key={item.id} className="standard-item-col">
                <div className="standard-emblem-wrap">
                  {item.renderIcon()}
                </div>
                <div className="standard-title">{item.title}</div>
                <p className="standard-subtitle">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
