import React from 'react';
import { Users } from 'lucide-react';
import { AdminUser, PERMISSION_MATRIX } from '../../../data/identityAccess';

interface UsersRBACViewProps {
  users: AdminUser[];
}

export const UsersRBACView: React.FC<UsersRBACViewProps> = ({ users }) => {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
            Enterprise Identity & Role-Based Access Control
          </h1>
          <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>
            Manage authorized users, enforce separation of duties, and audit MFA compliance.
          </p>
        </div>
      </div>

      {/* Users Table */}
      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden', marginBottom: '2rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '1rem' }}>User Name & Email</th>
              <th style={{ padding: '1rem' }}>Assigned RBAC Role</th>
              <th style={{ padding: '1rem' }}>MFA Status</th>
              <th style={{ padding: '1rem' }}>Status</th>
              <th style={{ padding: '1rem' }}>Last Activity</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Active Sessions</th>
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
        <h3 style={{ fontSize: '1.15rem', color: 'var(--admin-text-primary)', margin: '0 0 1rem 0', fontWeight: 700 }}>
          Administrative Permission Matrix by Role
        </h3>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.8rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', textTransform: 'uppercase' }}>
              <th style={{ padding: '0.75rem' }}>Control Center Domain</th>
              <th style={{ padding: '0.75rem' }}>Auditor / Viewer</th>
              <th style={{ padding: '0.75rem' }}>Content Manager</th>
              <th style={{ padding: '0.75rem' }}>QA / Release</th>
              <th style={{ padding: '0.75rem' }}>Executive Admin</th>
              <th style={{ padding: '0.75rem' }}>Super Admin</th>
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
