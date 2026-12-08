import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { useBusinessFact } from '../../../../services/businessFacts';

interface UatGovernanceCtaProps {
  onStartProject?: () => void;
}

export const UatGovernanceCta: React.FC<UatGovernanceCtaProps> = ({ onStartProject }) => {
  const iso9001Fact = useBusinessFact('compliance.iso_9001');
  const iso27001Fact = useBusinessFact('compliance.iso_27001');
  return (
    <section
      style={{
        padding: '5rem 1.5rem',
        backgroundColor: '#000c22',
        backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(103, 200, 74, 0.15) 0%, transparent 70%)',
        color: '#ffffff',
        textAlign: 'center',
        position: 'relative'
      }}
    >
      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
        <div className="badge-pill dark" style={{ display: 'inline-flex', marginBottom: '1.25rem' }}>
          <ShieldCheck size={14} color="var(--brand-accent, #49A429)" />
          <span>DIRECT PRACTICE ALIGNMENT</span>
        </div>

        <h2 style={{
          fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
          fontWeight: 800,
          color: '#ffffff',
          lineHeight: 1.18,
          letterSpacing: '-0.025em',
          fontFamily: 'var(--font-heading, "Plus Jakarta Sans", sans-serif)'
        }}>
          Support traceable, informed release decisions
        </h2>
        <p style={{
          fontSize: 'clamp(1rem, 1.2vw, 1.125rem)',
          color: '#94a3b8',
          marginTop: '1.25rem',
          lineHeight: 1.65,
          fontFamily: 'var(--font-sans, "Inter", sans-serif)'
        }}>
          HexaLearn helps teams establish a structured UAT and release governance process with clear responsibilities and documented outcomes. Governance activities can support an organization's quality-management system, aligned with {iso9001Fact.display || 'ISO 9001:2015'} &amp; {iso27001Fact.display || 'ISO/IEC 27001:2022'} frameworks.
        </p>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1rem',
            marginTop: '2.5rem',
            flexWrap: 'wrap'
          }}
        >
          <button
            onClick={onStartProject}
            className="btn btn-primary"
            style={{
              padding: '0.85rem 2.25rem',
              gap: '0.65rem',
              display: 'inline-flex',
              alignItems: 'center'
            }}
          >
            <span>Strengthen your release governance</span>
            <ArrowRight size={18} color="#ffffff" strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </section>
  );
};
