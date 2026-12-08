import React from 'react';
import { TrackerPage } from './types';
import { CheckCircle2, Clock, AlertTriangle, ShieldAlert } from 'lucide-react';

interface Props {
  pages: TrackerPage[];
  onSelectPage?: (page: TrackerPage) => void;
}

export const TrackerMatrixView: React.FC<Props> = ({ pages }) => {
  const columns = [
    { title: 'Not Started', status: 'Not Started', color: '#64748b' },
    { title: 'Content & Design', status: 'Content', color: '#1d4ed8' },
    { title: 'Development', status: 'Development', color: '#c2410c' },
    { title: 'QA & Review', status: 'QA', color: '#7e22ce' },
    { title: 'Complete & Live', status: 'Complete', color: '#15803d' }
  ];

  return (
    <div className="tracker-matrix-grid">
      {columns.map((col) => {
        const colPages = pages.filter((p) => {
          const s = (p.overall_status || '').toLowerCase();
          if (col.status === 'Complete') return s.includes('complete');
          if (col.status === 'QA') return s.includes('qa');
          if (col.status === 'Development') return s.includes('dev');
          if (col.status === 'Content') return s.includes('content');
          if (col.status === 'Not Started') return s.includes('not') || s.includes('block');
          return false;
        });

        return (
          <div key={col.title} className="matrix-column">
            <div className="matrix-col-header">
              <span className="matrix-col-title" style={{ color: col.color }}>
                {col.title}
              </span>
              <span className="matrix-col-count">{colPages.length}</span>
            </div>

            <div className="matrix-cards-list">
              {colPages.map((page) => (
                <div key={page.id} className="matrix-card-item">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#64748b' }}>
                      #{page.id} • {page.page_type}
                    </span>
                    {page.overall_status === 'Blocked' && (
                      <span style={{ fontSize: '10px', color: '#ef4444', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 2 }}>
                        <ShieldAlert size={12} /> BLOCKED
                      </span>
                    )}
                  </div>

                  <div style={{ fontWeight: 700, fontSize: '14px', color: '#0f172a', margin: '4px 0 2px' }}>
                    {page.route_path && page.route_path !== '—' ? (
                      <a href={page.route_path} style={{ color: 'inherit', textDecoration: 'none' }} target="_blank" rel="noopener noreferrer">
                        {page.page_name}
                      </a>
                    ) : (
                      page.page_name
                    )}
                  </div>

                  {page.attention_note && (
                    <div style={{ fontSize: '11px', color: '#dc2626', fontWeight: 600 }}>
                      ⚠️ {page.attention_note}
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', color: '#64748b', marginTop: '6px' }}>
                    <span>Owner: <strong>{page.owner}</strong></span>
                    <span style={{ fontStyle: 'italic' }}>{page.next_action || '—'}</span>
                  </div>
                </div>
              ))}
              {colPages.length === 0 && (
                <div style={{ padding: '24px', textAlign: 'center', fontSize: '12px', color: '#94a3b8' }}>
                  No pages in this stage
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
