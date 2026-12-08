import { TrackerPage, StatusType, OverallStatus } from './types';
import { Check, Clock, X, AlertCircle, ChevronLeft, ChevronRight } from 'lucide-react';

interface Props {
  pages: TrackerPage[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onStatusChange: (pageId: number, field: 'content_status' | 'multimedia_status' | 'development_status' | 'qa_status', currentStatus: StatusType) => void;
  onOverallChange: (pageId: number, currentOverall: OverallStatus) => void;
  onOwnerChange: (pageId: number, newOwner: string) => void;
  onNextActionChange: (pageId: number, newAction: string) => void;
}

export const TrackerTable: React.FC<Props> = ({
  pages,
  totalCount,
  currentPage,
  pageSize,
  onPageChange,
  onStatusChange,
  onOverallChange,
  onOwnerChange,
  onNextActionChange
}) => {
  const totalPages = Math.ceil(pages.length / pageSize) || 1;
  const startIndex = (currentPage - 1) * pageSize;
  const paginatedPages = pages.slice(startIndex, startIndex + pageSize);

  const renderStatusBubble = (
    pageId: number, 
    field: 'content_status' | 'multimedia_status' | 'development_status' | 'qa_status',
    status: StatusType,
    extraVariant?: 'amber'
  ) => {
    let icon = <Clock size={12} />;
    let statusClass = 'not_started';

    if (status === 'completed') {
      icon = <Check size={13} strokeWidth={3} />;
      statusClass = 'completed';
    } else if (status === 'in_progress') {
      icon = <Clock size={12} />;
      statusClass = extraVariant === 'amber' ? 'in_progress amber' : 'in_progress';
    } else if (status === 'blocked') {
      icon = <X size={13} strokeWidth={3} />;
      statusClass = 'blocked';
    } else {
      icon = <span style={{ fontSize: '10px', fontWeight: 800 }}>—</span>;
      statusClass = 'not_started';
    }

    return (
      <button
        type="button"
        className="status-bubble-btn"
        title={`Click to cycle status (Current: ${status.replace('_', ' ')})`}
        onClick={() => onStatusChange(pageId, field, status)}
      >
        <div className={`status-bubble ${statusClass}`}>
          {icon}
        </div>
      </button>
    );
  };

  const renderTypeBadge = (type: string) => {
    const t = type.toLowerCase();
    let badgeClass = 'type-other';
    if (t.includes('core')) badgeClass = 'type-core';
    else if (t.includes('service')) badgeClass = 'type-service';
    else if (t.includes('resource')) badgeClass = 'type-resource';
    else if (t.includes('industry')) badgeClass = 'type-industry';

    return <span className={`type-badge ${badgeClass}`}>{type}</span>;
  };

  const renderOverallPill = (pageId: number, overall: OverallStatus) => {
    let pillClass = 'overall-notstarted';
    let icon = null;

    const lower = (overall || '').toLowerCase();
    if (lower.includes('complete')) {
      pillClass = 'overall-complete';
      icon = <Check size={12} strokeWidth={3} />;
    } else if (lower.includes('qa')) {
      pillClass = 'overall-qa';
    } else if (lower.includes('dev')) {
      pillClass = 'overall-dev';
    } else if (lower.includes('content')) {
      pillClass = 'overall-content';
    } else if (lower.includes('block')) {
      pillClass = 'overall-blocked';
      icon = <AlertCircle size={12} />;
    }

    return (
      <button 
        type="button"
        className={`overall-pill ${pillClass}`}
        title="Click to cycle overall milestone"
        onClick={() => onOverallChange(pageId, overall)}
      >
        {icon}
        <span>{overall}</span>
      </button>
    );
  };

  return (
    <div className="tracker-table-container">
      <div style={{ overflowX: 'auto' }}>
        <table className="tracker-table">
          <thead>
            <tr>
              <th className="col-num">#</th>
              <th>Page Name</th>
              <th>Type</th>
              <th style={{ textAlign: 'center' }}>Content</th>
              <th style={{ textAlign: 'center' }}>Multimedia</th>
              <th style={{ textAlign: 'center' }}>Development</th>
              <th style={{ textAlign: 'center' }}>QA</th>
              <th>Overall</th>
              <th>Owner</th>
              <th>Next Action</th>
            </tr>
          </thead>
          <tbody>
            {paginatedPages.map((page, index) => {
              const displayIndex = startIndex + index + 1;
              return (
                <tr key={page.id}>
                  <td className="col-num">{displayIndex}</td>
                  <td className="col-name">
                    {page.route_path && page.route_path !== '—' ? (
                      <a href={page.route_path} className="page-link" target="_blank" rel="noopener noreferrer">
                        {page.page_name}
                      </a>
                    ) : (
                      <span>{page.page_name}</span>
                    )}
                    {page.route_path && (
                      <span className="page-route">{page.route_path}</span>
                    )}
                  </td>
                  <td>{renderTypeBadge(page.page_type)}</td>
                  <td style={{ textAlign: 'center' }}>
                    {renderStatusBubble(page.id, 'content_status', page.content_status)}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    {renderStatusBubble(page.id, 'multimedia_status', page.multimedia_status, 'amber')}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    {renderStatusBubble(page.id, 'development_status', page.development_status)}
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    {renderStatusBubble(page.id, 'qa_status', page.qa_status)}
                  </td>
                  <td>{renderOverallPill(page.id, page.overall_status)}</td>
                  <td>
                    <input 
                      type="text"
                      className="editable-text-input"
                      value={page.owner}
                      onChange={(e) => onOwnerChange(page.id, e.target.value)}
                      title="Edit Owner"
                    />
                  </td>
                  <td>
                    <input 
                      type="text"
                      className="editable-text-input"
                      value={page.next_action || '—'}
                      onChange={(e) => onNextActionChange(page.id, e.target.value)}
                      title="Edit Next Action"
                    />
                  </td>
                </tr>
              );
            })}
            {paginatedPages.length === 0 && (
              <tr>
                <td colSpan={10} style={{ textAlign: 'center', padding: '36px', color: '#64748b' }}>
                  No pages match your selected filter criteria.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="tracker-pagination">
        <div>
          Showing {pages.length > 0 ? startIndex + 1 : 0}–{Math.min(startIndex + pageSize, pages.length)} of {totalCount}+ pages
        </div>
        <div className="pagination-controls">
          <button 
            className="page-btn" 
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            type="button"
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              className={`page-btn ${pageNum === currentPage ? 'active' : ''}`}
              onClick={() => onPageChange(pageNum)}
              type="button"
            >
              {pageNum}
            </button>
          ))}

          <button 
            className="page-btn" 
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            type="button"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
