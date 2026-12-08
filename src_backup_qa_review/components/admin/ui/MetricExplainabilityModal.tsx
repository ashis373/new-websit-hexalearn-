import React from 'react';
import { HelpCircle, ShieldCheck, Database, Calendar, CheckCircle2 } from 'lucide-react';

export interface MetricExplainabilityData {
  metricName: string;
  value: string | number;
  period: string;
  sourceTable: string;
  calculationMethod: string;
  provenance: 'LIVE_DATABASE' | 'CALCULATED' | 'BENCHMARK' | 'INSUFFICIENT_DATA';
  confidence: 'HIGH' | 'MEDIUM' | 'LOW' | 'INSUFFICIENT_DATA';
  evidenceChain: { stage: string; count: number | string; description: string }[];
  lastCalculatedAt: string;
}

interface MetricExplainabilityModalProps {
  data: MetricExplainabilityData | null;
  onClose: () => void;
}

export const MetricExplainabilityModal: React.FC<MetricExplainabilityModalProps> = ({ data, onClose }) => {
  if (!data) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'var(--admin-modal-overlay)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        width: '640px',
        backgroundColor: 'var(--admin-modal-bg)',
        borderRadius: '12px',
        padding: '2rem',
        border: '1.5px solid var(--admin-brand-blue)',
        maxHeight: '85vh',
        overflowY: 'auto'
      }}>
        {/* Modal Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', textTransform: 'uppercase' }}>
              Metric Evidence & Data Provenance
            </div>
            <h3 style={{ fontSize: '1.35rem', color: 'var(--admin-text-primary)', margin: '0.2rem 0 0 0', fontWeight: 800 }}>
              {data.metricName} — {data.value}
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--admin-text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
        </div>

        {/* Provenance & Confidence Badges */}
        <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '0.25rem 0.6rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
            ● {data.provenance}
          </span>
          <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '0.25rem 0.6rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-info-bg)', color: 'var(--admin-status-info-text)' }}>
            Confidence: {data.confidence}
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)', alignSelf: 'center', marginLeft: 'auto' }}>
            Timezone: IST (Asia/Kolkata)
          </span>
        </div>

        {/* Calculation Details */}
        <div style={{ backgroundColor: 'var(--admin-surface-subtle)', padding: '1rem 1.25rem', borderRadius: '6px', border: '1px solid var(--admin-border)', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
            Calculation Methodology & Filter
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
            <strong>Source Table:</strong> <code style={{ color: 'var(--admin-brand-cyan)' }}>{data.sourceTable}</code>
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
            <strong>Formula:</strong> {data.calculationMethod}
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)' }}>
            <strong>Period:</strong> {data.period}
          </div>
        </div>

        {/* Underlying Evidence Chain */}
        <h4 style={{ fontSize: '1rem', color: 'var(--admin-text-primary)', margin: '0 0 1rem 0', fontWeight: 700 }}>
          Underlying Attribution Evidence Chain
        </h4>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.75rem' }}>
          {data.evidenceChain.map((step, idx) => (
            <div key={idx} style={{ padding: '0.75rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-nested)', border: '1px solid var(--admin-border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong style={{ color: 'var(--admin-text-primary)', fontSize: '0.85rem' }}>{step.stage}</strong>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{step.description}</div>
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--admin-brand-cyan)' }}>{step.count}</div>
            </div>
          ))}
        </div>

        <button
          onClick={onClose}
          style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: 'var(--admin-text-primary)', fontWeight: 700, cursor: 'pointer' }}
        >
          Close Evidence Explorer
        </button>
      </div>
    </div>
  );
};
