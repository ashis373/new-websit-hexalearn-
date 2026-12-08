import React from 'react';
import { Users } from 'lucide-react';
import { AdminUser, PERMISSION_MATRIX } from '../../../data/identityAccess';

interface UsersRBACViewProps {
  users: AdminUser[];
}

export const UsersRBACView: React.FC<UsersRBACViewProps> = ({ users }) => {
  return (
    <div>
      {/* 00. PROTOTYPE / ROLE SIMULATOR GOVERNANCE BANNER */}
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
            PROTOTYPE — ROLE SIMULATOR
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', fontWeight: 600 }}>
            Client-side permissions simulator. Not connected to an enterprise identity provider (IdP / SSO). Users and activity sessions are sample records.
          </span>
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
          Operational status: Simulator Only
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Enterprise identity & role-based access control</h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)' }}>
              PROTOTYPE
            </span>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>
            Simulate administrative role capabilities, visualize separation of duties, and inspect MFA compliance schemas.
          </p>
        </div>
      </div>

      {/* Users Table */}
      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden', marginBottom: '2rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '1rem' }}>User name & email</th>
              <th style={{ padding: '1rem' }}>Assigned RBAC role</th>
              <th style={{ padding: '1rem' }}>MFA status</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Last activity</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Active sessions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} style={{ borderBottom: '1px solid var(--admin-border-subtle)' }}>
                <td style={{ padding: '1rem' }}>
                  <strong style={{ color: 'var(--admin-text-primary)' }}>{u.name}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{u.email}</div>
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-brand-cyan)' }}>
                    {u.role}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                    {u.mfaStatus}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-info-bg)', color: 'var(--admin-status-info-text)' }}>
                    {u.status}
                  </span>
                </td>
                <td style={{ padding: '1rem', color: 'var(--admin-text-dim)' }}>{u.lastLogin}</td>
                <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 700, color: 'var(--admin-text-primary)' }}>
                  {u.activeSessionsCount} Active
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* RBAC Permission Matrix */}
      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', padding: '1.75rem' }}>
        <h3 style={{ fontSize: '1.15rem', color: 'var(--admin-text-primary)', margin: '0 0 1rem 0', fontWeight: 700 }}>Administrative permission matrix by role</h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', textTransform: 'uppercase' }}>
              <th style={{ padding: '0.75rem' }}>Control center domain</th>
              <th style={{ padding: '0.75rem' }}>Auditor/viewer</th>
              <th style={{ padding: '0.75rem' }}>Content manager</th>
              <th style={{ padding: '0.75rem' }}>QA/release</th>
              <th style={{ padding: '0.75rem' }}>Executive admin</th>
              <th style={{ padding: '0.75rem' }}>Super admin</th>
            </tr>
          </thead>
          <tbody>
            {PERMISSION_MATRIX.map((row, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid var(--admin-border-subtle)' }}>
                <td style={{ padding: '0.75rem', fontWeight: 700, color: 'var(--admin-text-primary)' }}>{row.module}</td>
                <td style={{ padding: '0.75rem', color: 'var(--admin-text-muted)' }}>{row.viewer}</td>
                <td style={{ padding: '0.75rem', color: 'var(--admin-text-secondary)' }}>{row.content}</td>
                <td style={{ padding: '0.75rem', color: 'var(--admin-text-secondary)' }}>{row.qa}</td>
                <td style={{ padding: '0.75rem', color: 'var(--admin-brand-gold)', fontWeight: 700 }}>{row.exec}</td>
                <td style={{ padding: '0.75rem', color: 'var(--admin-brand-green)', fontWeight: 800 }}>{row.super}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
