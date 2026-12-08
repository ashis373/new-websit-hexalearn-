import React from 'react';
import { ExternalLink, History } from 'lucide-react';
import { GovernedContentItem } from '../../../data/contentRegistry';
import { resolveVerifiableRoutes } from '../../../services/urlHelper';

interface ContentRegistryViewProps {
  registry: GovernedContentItem[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (filter: string) => void;
  onSelectHistory: (item: GovernedContentItem) => void;
  onEditItem: (item: GovernedContentItem) => void;
  isLiveSynced?: boolean;
}

export const ContentRegistryView: React.FC<ContentRegistryViewProps> = ({
  registry,
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  onSelectHistory,
  onEditItem,
  isLiveSynced = false
}) => {
  const filteredRegistry = registry.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.key.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Enterprise governed content registry</h1>
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 800,
              padding: '0.2rem 0.5rem',
              borderRadius: '4px',
              backgroundColor: isLiveSynced ? 'var(--admin-status-success-bg)' : 'var(--admin-status-warning-bg)',
              color: isLiveSynced ? 'var(--admin-status-success-text)' : 'var(--admin-status-warning-text)',
              border: '1px solid var(--admin-input-border)'
            }}>
              {isLiveSynced ? 'LIVE DB SYNCED' : 'STATIC DRAFT / PROTOTYPE REGISTRY'}
            </span>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>
            {isLiveSynced
              ? 'Synchronized with live MySQL business facts registry. Updates publish directly to all subscribed website pages.'
              : <>Static metadata reference & mock governance drafts. For authoritative live enterprise facts backed by MySQL and the public API, see the <strong>Business Facts Registry</strong>.</>}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            style={{
              padding: '0.5rem 0.75rem',
              borderRadius: '6px',
              backgroundColor: 'var(--admin-input-bg)',
              border: '1px solid var(--admin-input-border)',
              color: 'var(--admin-input-text)',
              fontSize: '0.85rem'
            }}
          >
            <option value="ALL">All statuses</option>
            <option value="PUBLISHED">Published only</option>
            <option value="IN_REVIEW">In review</option>
            <option value="DRAFT">Drafts</option>
          </select>

          <input
            type="text"
            placeholder="Search registry..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '6px',
              backgroundColor: 'var(--admin-input-bg)',
              border: '1px solid var(--admin-input-border)',
              color: 'var(--admin-input-text)',
              fontSize: '0.85rem'
            }}
          />
        </div>
      </div>

      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '1rem' }}>Governed entity & key</th>
              <th style={{ padding: '1rem' }}>Active value</th>
              <th style={{ padding: '1rem' }}>Version</th>
              <th style={{ padding: '1rem' }}>Risk level</th>
              <th style={{ padding: '1rem' }}>Lifecycle status</th>
              <th style={{ padding: '1rem' }}>Impacted pages</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRegistry.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid var(--admin-border-subtle)' }}>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--admin-text-primary)' }}>{item.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)', fontFamily: 'monospace' }}>{item.key}</div>
                </td>
                <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--admin-text-secondary)' }}>{item.displayValue}</td>
                <td style={{ padding: '1rem', color: 'var(--admin-brand-cyan)', fontWeight: 800 }}>v{item.publishedVersion}</td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: item.riskLevel === 'CRITICAL' ? 'var(--admin-status-danger-bg)' : item.riskLevel === 'HIGH' ? 'var(--admin-status-warning-bg)' : 'var(--admin-status-success-bg)', color: item.riskLevel === 'CRITICAL' ? 'var(--admin-status-danger-text)' : item.riskLevel === 'HIGH' ? 'var(--admin-status-warning-text)' : 'var(--admin-status-success-text)' }}>
                    {item.riskLevel}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: item.status === 'PUBLISHED' ? 'var(--admin-status-success-bg)' : 'var(--admin-status-warning-bg)', color: item.status === 'PUBLISHED' ? 'var(--admin-status-success-text)' : 'var(--admin-status-warning-text)' }}>
                    {item.status}
                  </span>
                </td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
                    {item.dependencies.length} Pages Live
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                    {item.dependencies.map((dep, depIdx) => {
                      const verifyLinks = resolveVerifiableRoutes(dep.route);
                      const target = verifyLinks[0];
                      if (!target) {
                        return (
                          <span
                            key={`${dep.pageTitle}-${depIdx}`}
                            style={{ fontSize: '0.7rem', color: 'var(--admin-text-muted)' }}
                          >
                            {dep.pageTitle}
                          </span>
                        );
                      }
                      return (
                        <a
                          key={`${dep.pageTitle}-${depIdx}`}
                          href={target.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`${dep.pageTitle} (${dep.section}) — Open ${target.href}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            fontSize: '0.7rem',
                            fontWeight: 600,
                            padding: '0.15rem 0.45rem',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(6, 182, 212, 0.1)',
                            border: '1px solid var(--admin-border)',
                            color: 'var(--admin-brand-cyan)',
                            textDecoration: 'none'
                          }}
                        >
                          <span>{dep.pageTitle}</span>
                          <ExternalLink size={10} />
                        </a>
                      );
                    })}
                  </div>
                </td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                    <button
                      onClick={() => onSelectHistory(item)}
                      style={{ padding: '0.35rem 0.65rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: 'var(--admin-brand-cyan)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <History size={12} />
                      <span>History ({item.versionHistory.length})</span>
                    </button>

                    <button
                      onClick={() => onEditItem(item)}
                      style={{ padding: '0.35rem 0.75rem', borderRadius: '4px', backgroundColor: 'var(--admin-brand-blue)', border: 'none', color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                    >Edit/version</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
