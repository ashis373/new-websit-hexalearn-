import React from 'react';
import { Shield } from 'lucide-react';
import { SecurityEvent } from '../../../data/identityAccess';

interface SecurityCenterViewProps {
  securityEvents: SecurityEvent[];
}

export const SecurityCenterView: React.FC<SecurityCenterViewProps> = ({ securityEvents }) => {
  return (
    <div>
      {/* 00. PROTOTYPE / SAMPLE DATA GOVERNANCE BANNER */}
      <div style={{
        padding: '0.85rem 1.25rem',
        borderRadius: '8px',
        backgroundColor: 'rgba(234, 179, 8, 0.12)',
        border: '1px solid rgba(234, 179, 8, 0.35)',
        marginBottom: '1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{
            fontSize: '0.7rem',
            fontWeight: 900,
            padding: '0.2rem 0.6rem',
            borderRadius: '4px',
            backgroundColor: 'var(--admin-status-warning-bg)',
            color: 'var(--admin-status-warning-text)',
            letterSpacing: '0.05em'
          }}>
            PROTOTYPE — SAMPLE DATA
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', fontWeight: 600 }}>
            Not connected to a production SIEM, WAF, or live audit pipeline. Logged security operations are synthetic demonstration events.
          </span>
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
          Operational status: Disconnected
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Security event center & access governance</h1>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)' }}>
            PROTOTYPE
          </span>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>
          Demonstration schema for security event auditing, privilege escalations, and rollback telemetry.
        </p>
      </div>

      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '1rem' }}>Timestamp</th>
              <th style={{ padding: '1rem' }}>Event type</th>
              <th style={{ padding: '1rem' }}>Actor & role</th>
              <th style={{ padding: '1rem' }}>Target entity</th>
              <th style={{ padding: '1rem' }}>Risk level</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {securityEvents.map((evt) => (
              <tr key={evt.id} style={{ borderBottom: '1px solid var(--admin-border-subtle)' }}>
                <td style={{ padding: '1rem', color: 'var(--admin-text-dim)', fontSize: '0.75rem' }}>{evt.timestamp}</td>
                <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--admin-text-primary)' }}>{evt.eventType}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ color: 'var(--admin-text-secondary)' }}>{evt.actorName}</span>
                  <div style={{ fontSize: '0.7rem', color: 'var(--admin-brand-cyan)' }}>{evt.actorRole}</div>
                </td>
                <td style={{ padding: '1rem', color: 'var(--admin-text-muted)' }}>{evt.targetEntity}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: evt.riskLevel === 'HIGH' ? 'var(--admin-status-danger-bg)' : 'var(--admin-status-info-bg)', color: evt.riskLevel === 'HIGH' ? 'var(--admin-status-danger-text)' : 'var(--admin-status-info-text)' }}>
                    {evt.riskLevel}
                  </span>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                    {evt.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
