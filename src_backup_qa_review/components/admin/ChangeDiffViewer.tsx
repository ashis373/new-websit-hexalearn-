import React from 'react';
import { GitCompare, ArrowRight, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface ChangeDiffViewerProps {
  entityTitle: string;
  entityKey: string;
  previousValue: string;
  proposedValue: string;
  impactedPagesCount: number;
  riskLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  changeReason: string;
  proposedBy: string;
  onApprove?: () => void;
  onReject?: () => void;
  onClose: () => void;
}

export const ChangeDiffViewer: React.FC<ChangeDiffViewerProps> = ({
  entityTitle,
  entityKey,
  previousValue,
  proposedValue,
  impactedPagesCount,
  riskLevel,
  changeReason,
  proposedBy,
  onApprove,
  onReject,
  onClose
}) => {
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
      zIndex: 999
    }}>
      <div style={{
        width: '680px',
        backgroundColor: 'var(--admin-modal-bg)',
        borderRadius: '12px',
        padding: '2rem',
        border: '1.5px solid var(--admin-brand-blue)',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <GitCompare size={20} color="var(--admin-brand-cyan)" />
            <h3 style={{ fontSize: '1.25rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
              Enterprise Change Diff & Blast Radius Inspector
            </h3>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--admin-text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
        </div>

        {/* Entity Key & Metadata */}
        <div style={{ backgroundColor: 'var(--admin-surface-subtle)', padding: '1rem', borderRadius: '6px', border: '1px solid var(--admin-border)', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
            <strong style={{ color: 'var(--admin-text-primary)', fontSize: '0.95rem' }}>{entityTitle}</strong>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: riskLevel === 'CRITICAL' ? 'var(--admin-status-danger-bg)' : 'var(--admin-status-warning-bg)', color: riskLevel === 'CRITICAL' ? 'var(--admin-status-danger-text)' : 'var(--admin-status-warning-text)' }}>
              {riskLevel} RISK · {impactedPagesCount} PAGES AFFECTED
            </span>
          </div>
          <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)', fontFamily: 'monospace' }}>
            Key: {entityKey} · Proposed by: {proposedBy}
          </div>
        </div>

        {/* Visual Side-by-Side Comparison */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          {/* Previous Snapshot */}
          <div style={{ backgroundColor: 'var(--admin-surface-nested)', padding: '1rem', borderRadius: '6px', border: '1px solid var(--admin-border)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              CURRENT LIVE SNAPSHOT (PUBLISHED)
            </div>
            <div style={{ backgroundColor: 'var(--admin-surface-subtle)', padding: '0.75rem', borderRadius: '4px', color: 'var(--admin-text-secondary)', fontSize: '0.9rem', fontFamily: 'monospace', textDecoration: 'line-through' }}>
              {previousValue}
            </div>
          </div>

          {/* Proposed Snapshot */}
          <div style={{ backgroundColor: 'var(--admin-surface-nested)', padding: '1rem', borderRadius: '6px', border: '1px solid var(--admin-border-cyan)' }}>
            <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              PROPOSED RELEASE SNAPSHOT (DRAFT)
            </div>
            <div style={{ backgroundColor: 'var(--admin-status-success-bg)', padding: '0.75rem', borderRadius: '4px', color: 'var(--admin-status-success-text)', fontSize: '0.9rem', fontWeight: 700, fontFamily: 'monospace' }}>
              {proposedValue}
            </div>
          </div>
        </div>

        {/* Change Reason & Justification */}
        <div style={{ marginBottom: '1.5rem', backgroundColor: 'var(--admin-surface-subtle)', padding: '1rem', borderRadius: '6px', border: '1px solid var(--admin-border-subtle)' }}>
          <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', marginBottom: '0.25rem' }}>
            STRUCTURED CHANGE JUSTIFICATION:
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)' }}>
            "{changeReason || 'Annual corporate metric audit and registry validation.'}"
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
          <button
            onClick={onClose}
            style={{ padding: '0.6rem 1.25rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: 'var(--admin-text-primary)', fontWeight: 600, cursor: 'pointer' }}
          >
            Close
          </button>

          {onReject && (
            <button
              onClick={onReject}
              style={{ padding: '0.6rem 1.25rem', borderRadius: '6px', backgroundColor: 'var(--admin-status-danger-bg)', border: 'none', color: 'var(--admin-status-danger-text)', fontWeight: 700, cursor: 'pointer' }}
            >
              Reject Change
            </button>
          )}

          {onApprove && (
            <button
              onClick={onApprove}
              style={{ padding: '0.6rem 1.25rem', borderRadius: '6px', backgroundColor: 'var(--admin-brand-blue)', border: 'none', color: '#ffffff', fontWeight: 700, cursor: 'pointer' }}
            >
              Approve & Deploy to Live DOM
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
