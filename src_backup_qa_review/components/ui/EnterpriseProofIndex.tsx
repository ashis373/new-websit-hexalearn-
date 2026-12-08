import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';

export const EnterpriseProofIndex: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div
      className={`enterprise-proof-index-panel ${className}`}
      style={{
        position: 'relative',
        width: '100%',
        maxWidth: '460px',
        margin: '0 auto',
        backgroundColor: 'rgba(255, 255, 255, 0.035)',
        borderRadius: 'var(--radius-xl, 16px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        padding: '2rem 1.75rem',
        backdropFilter: 'blur(16px)',
        boxShadow: '0 25px 60px rgba(0, 0, 0, 0.45)'
      }}
    >
      {/* Top Header Rule */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: '0.85rem',
          marginBottom: '1.5rem'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          <ShieldCheck size={14} color="var(--brand-accent-vibrant, #67C84A)" />
          <span
            style={{
              fontSize: '0.72rem',
              fontWeight: 800,
              color: '#ffffff',
              letterSpacing: '0.08em',
              textTransform: 'uppercase'
            }}
          >
            ENTERPRISE PROOF INDEX
          </span>
        </div>
        <span
          style={{
            fontSize: '0.68rem',
            fontWeight: 700,
            color: 'var(--brand-accent-vibrant, #67C84A)',
            backgroundColor: 'rgba(73, 164, 41, 0.12)',
            padding: '0.15rem 0.5rem',
            borderRadius: '4px',
            border: '1px solid rgba(73, 164, 41, 0.3)'
          }}
        >
          ACTIVE AUDITS
        </span>
      </div>

      {/* Primary Proof Focal Point: 8 Verified Engagements */}
      <div
        style={{
          textAlign: 'center',
          padding: '1.25rem 1rem',
          backgroundColor: 'rgba(0, 18, 56, 0.65)',
          borderRadius: 'var(--radius-lg, 12px)',
          border: '1px solid rgba(73, 164, 41, 0.25)',
          marginBottom: '1.5rem'
        }}
      >
        <div
          style={{
            fontSize: 'clamp(2.5rem, 4vw, 3.25rem)',
            fontWeight: 900,
            color: 'var(--brand-accent-vibrant, #67C84A)',
            lineHeight: 1,
            letterSpacing: '-0.03em',
            marginBottom: '0.35rem'
          }}
        >
          8
        </div>
        <div
          style={{
            fontSize: '0.78rem',
            fontWeight: 800,
            color: '#ffffff',
            letterSpacing: '0.08em',
            textTransform: 'uppercase'
          }}
        >
          VERIFIED ENTERPRISE ENGAGEMENTS
        </div>
        <div
          style={{
            fontSize: '0.72rem',
            color: 'rgba(255, 255, 255, 0.6)',
            marginTop: '0.25rem'
          }}
        >
          Amazon · IKEA · USC · Logistics · Healthcare · Automotive · EdTech
        </div>
      </div>

      {/* 3 Core Metric Signals Horizontal Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '0.75rem',
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          paddingBottom: '1.5rem',
          marginBottom: '1.25rem'
        }}
      >
        {/* Signal 01 */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            borderRadius: 'var(--radius-md, 8px)',
            padding: '0.85rem 0.65rem',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            textAlign: 'center'
          }}
        >
          <div
            style={{
              fontSize: '1.35rem',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1,
              marginBottom: '0.3rem'
            }}
          >
            300
          </div>
          <div
            style={{
              fontSize: '0.65rem',
              fontWeight: 800,
              color: 'var(--brand-accent-vibrant, #67C84A)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}
          >
            COURSES
          </div>
          <div style={{ fontSize: '0.62rem', color: 'rgba(255, 255, 255, 0.55)', marginTop: '0.15rem' }}>
            Converted
          </div>
        </div>

        {/* Signal 02 */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            borderRadius: 'var(--radius-md, 8px)',
            padding: '0.85rem 0.65rem',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            textAlign: 'center'
          }}
        >
          <div
            style={{
              fontSize: '1.35rem',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1,
              marginBottom: '0.3rem'
            }}
          >
            7,400+
          </div>
          <div
            style={{
              fontSize: '0.65rem',
              fontWeight: 800,
              color: '#00d2d4',
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}
          >
            MODULES
          </div>
          <div style={{ fontSize: '0.62rem', color: 'rgba(255, 255, 255, 0.55)', marginTop: '0.15rem' }}>
            Modernized
          </div>
        </div>

        {/* Signal 03 */}
        <div
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.03)',
            borderRadius: 'var(--radius-md, 8px)',
            padding: '0.85rem 0.65rem',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            textAlign: 'center'
          }}
        >
          <div
            style={{
              fontSize: '1.35rem',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1,
              marginBottom: '0.3rem'
            }}
          >
            10,000+
          </div>
          <div
            style={{
              fontSize: '0.65rem',
              fontWeight: 800,
              color: '#38bdf8',
              letterSpacing: '0.04em',
              textTransform: 'uppercase'
            }}
          >
            PERSONNEL
          </div>
          <div style={{ fontSize: '0.62rem', color: 'rgba(255, 255, 255, 0.55)', marginTop: '0.15rem' }}>
            Trained
          </div>
        </div>
      </div>

      {/* Enterprise Transformation Breadth Badges */}
      <div>
        <div
          style={{
            fontSize: '0.68rem',
            fontWeight: 800,
            color: 'rgba(255, 255, 255, 0.5)',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            marginBottom: '0.65rem'
          }}
        >
          PROVEN TRANSFORMATION DOMAINS
        </div>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.4rem'
          }}
        >
          {[
            'Learning Transformation',
            'Digital Platform',
            'Legacy Modernization',
            'Workforce Enablement',
            'Quality & Accessibility'
          ].map((tag, idx) => (
            <span
              key={idx}
              style={{
                fontSize: '0.68rem',
                fontWeight: 700,
                padding: '0.2rem 0.55rem',
                borderRadius: '4px',
                backgroundColor: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                color: '#ffffff'
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
