import React from 'react';
import { Shield } from 'lucide-react';
import { SecurityEvent } from '../../../data/identityAccess';

interface SecurityCenterViewProps {
  securityEvents: SecurityEvent[];
}

export const SecurityCenterView: React.FC<SecurityCenterViewProps> = ({ securityEvents }) => {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
          Security Event Center & Access Governance
        </h1>
        <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>
          Real-time immutable logging of privileged security operations, releases, and rollbacks.
        </p>
      </div>

      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '1rem' }}>Timestamp</th>
              <th style={{ padding: '1rem' }}>Event Type</th>
              <th style={{ padding: '1rem' }}>Actor & Role</th>
              <th style={{ padding: '1rem' }}>Target Entity</th>
              <th style={{ padding: '1rem' }}>Risk Level</th>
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
