import React from 'react';
import { Search, List as ListIcon, LayoutGrid, RotateCcw } from 'lucide-react';

interface Props {
  selectedType: string;
  onTypeChange: (type: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  selectedOwner: string;
  onOwnerChange: (owner: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: 'list' | 'matrix';
  onViewModeChange: (mode: 'list' | 'matrix') => void;
  onResetDemo: () => void;
  onAddPage: () => void;
  ownerOptions: string[];
}

export const TrackerToolbar: React.FC<Props> = ({
  selectedType,
  onTypeChange,
  selectedStatus,
  onStatusChange,
  selectedOwner,
  onOwnerChange,
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  onResetDemo,
  onAddPage,
  ownerOptions
}) => {
  return (
    <div className="tracker-toolbar">
      <div className="tracker-filters-group">
        {/* Page Type Filter */}
        <div className="filter-select-wrapper">
          <span className="filter-label">Page Type</span>
          <select 
            className="tracker-select"
            value={selectedType}
            onChange={(e) => onTypeChange(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Core">Core</option>
            <option value="Service">Service</option>
            <option value="Industry">Industry</option>
            <option value="Resource">Resource</option>
            <option value="Other">Other</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="filter-select-wrapper">
          <span className="filter-label">Status</span>
          <select 
            className="tracker-select"
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Complete">Complete</option>
            <option value="QA">QA</option>
            <option value="Development">Development</option>
            <option value="Content">Content</option>
            <option value="Blocked">Blocked</option>
            <option value="Not Started">Not Started</option>
          </select>
        </div>

        {/* Owner Filter */}
        <div className="filter-select-wrapper">
          <span className="filter-label">Owner</span>
          <select 
            className="tracker-select"
            value={selectedOwner}
            onChange={(e) => onOwnerChange(e.target.value)}
          >
            <option value="All">All</option>
            {ownerOptions.map((owner) => (
              <option key={owner} value={owner}>
                {owner}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Search Input */}
      <div className="tracker-search-box">
        <Search />
        <input 
          type="text"
          className="tracker-search-input"
          placeholder="Search pages..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      {/* View Switchers & Controls */}
      <div className="tracker-view-actions">
        <button 
          className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
          onClick={() => onViewModeChange('list')}
          type="button"
        >
          <ListIcon size={16} />
          <span>List</span>
        </button>
        <button 
          className={`view-btn ${viewMode === 'matrix' ? 'active' : ''}`}
          onClick={() => onViewModeChange('matrix')}
          type="button"
        >
          <LayoutGrid size={16} />
          <span>Matrix</span>
        </button>
        <button 
          className="quick-action-btn"
          onClick={onResetDemo}
          title="Reset dataset"
          type="button"
        >
          <RotateCcw size={14} />
          <span>Reset Demo</span>
        </button>
        <button 
          className="quick-action-btn"
          onClick={onAddPage}
          title="Add New Page"
          type="button"
          style={{ backgroundColor: 'var(--brand-accent)', color: '#fff', borderColor: 'var(--brand-accent)' }}
        >
          <span>+ Add Page</span>
        </button>
      </div>
    </div>
  );
};
