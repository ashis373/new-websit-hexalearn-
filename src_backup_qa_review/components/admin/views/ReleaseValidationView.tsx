import React from 'react';
import { CheckCircle2, RefreshCw } from 'lucide-react';
import { ReleaseValidationGate } from '../../../data/releaseValidation';

interface ReleaseValidationViewProps {
  validationGates: ReleaseValidationGate[];
  isRunningValidation: boolean;
  onRunValidation: () => void;
}

export const ReleaseValidationView: React.FC<ReleaseValidationViewProps> = ({
  validationGates,
  isRunningValidation,
  onRunValidation
}) => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
            Enterprise Release Validation Center
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>
            Rigorous 6-step automated pre-flight gates enforcing content accuracy, technical builds, and visual freeze integrity.
          </p>
        </div>

        <button
          onClick={onRunValidation}
          disabled={isRunningValidation}
          style={{
            padding: '0.65rem 1.25rem',
            borderRadius: '6px',
            backgroundColor: 'var(--admin-brand-blue)',
            border: 'none',
            color: '#ffffff',
            fontSize: '0.85rem',
            fontWeight: 700,
            cursor: isRunningValidation ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}
        >
          <RefreshCw size={14} className={isRunningValidation ? 'animate-spin' : ''} />
          <span>{isRunningValidation ? 'Validating 6 Gates...' : 'Re-Validate All Gates'}</span>
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {validationGates.map((gate) => (
          <div
            key={gate.id}
            style={{
              backgroundColor: 'var(--admin-surface)',
              borderRadius: '8px',
              padding: '1.75rem',
              border: '1px solid var(--admin-border)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.35rem' }}>
                  <CheckCircle2 size={20} color="var(--admin-brand-green)" />
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 700 }}>
                    {gate.name}
                  </h3>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', margin: 0 }}>
                  {gate.description}
                </p>
              </div>

              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '0.25rem 0.65rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                  {gate.status} · {gate.metrics}
                </span>
                <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', marginTop: '0.35rem' }}>
                  Last checked: {gate.lastChecked}
                </div>
              </div>
            </div>

            <div style={{ backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px', padding: '1rem 1.25rem', border: '1px solid var(--admin-border-subtle)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Automated Gate Findings:
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {gate.details.map((d, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.825rem', color: 'var(--admin-text-secondary)' }}>
                    <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: 'var(--admin-brand-cyan)' }}></div>
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
