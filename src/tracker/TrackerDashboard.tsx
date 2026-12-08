import React, { useState, useEffect, useMemo, useCallback } from 'react';
import './tracker.css';
import { TrackerPage, TrackerApiResponse, StatusType, OverallStatus } from './types';
import { fetchTrackerData, updateTrackerPage, resetTrackerDemo, addTrackerPage } from './trackerApi';
import { TrackerStatsBar } from './TrackerStatsBar';
import { TrackerAttentionBar } from './TrackerAttentionBar';
import { TrackerToolbar } from './TrackerToolbar';
import { TrackerTable } from './TrackerTable';
import { TrackerMatrixView } from './TrackerMatrixView';
import { Calendar, CheckCircle, Database, Clock, UserCheck, Edit3, Sparkles } from 'lucide-react';

export const TrackerDashboard: React.FC = () => {
  const [data, setData] = useState<TrackerApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Active Editor Identity State
  const [activeUser, setActiveUser] = useState<string>(() => {
    return localStorage.getItem('hexaTrackerActiveUser') || '';
  });
  const [showUserModal, setShowUserModal] = useState<boolean>(() => {
    return !localStorage.getItem('hexaTrackerActiveUser');
  });
  const [tempUserName, setTempUserName] = useState<string>('');

  const handleSaveUserName = (name: string) => {
    const finalName = name.trim() || 'Anup';
    setActiveUser(finalName);
    localStorage.setItem('hexaTrackerActiveUser', finalName);
    setShowUserModal(false);
    showToast(`Active editor set to: ${finalName}`);
  };

  // Filters & State
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [selectedOwner, setSelectedOwner] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [viewMode, setViewMode] = useState<'list' | 'matrix'>('list');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 15;

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  }, []);

  const loadData = useCallback(async () => {
    try {
      const res = await fetchTrackerData();
      setData(res);
    } catch (e) {
      console.error('Failed to load tracker data', e);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Distinct owners for filter dropdown
  const ownerOptions = useMemo(() => {
    if (!data?.pages) return [];
    const set = new Set<string>();
    data.pages.forEach((p) => {
      if (p.owner) set.add(p.owner);
    });
    return Array.from(set).sort();
  }, [data?.pages]);

  // Filtered pages list
  const filteredPages = useMemo(() => {
    if (!data?.pages) return [];
    return data.pages.filter((page) => {
      if (selectedType !== 'All' && page.page_type.toLowerCase() !== selectedType.toLowerCase()) {
        return false;
      }
      if (selectedStatus !== 'All') {
        const os = page.overall_status.toLowerCase();
        const ss = selectedStatus.toLowerCase();
        if (!os.includes(ss)) return false;
      }
      if (selectedOwner !== 'All' && page.owner.toLowerCase() !== selectedOwner.toLowerCase()) {
        return false;
      }
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchName = page.page_name.toLowerCase().includes(q);
        const matchRoute = page.route_path.toLowerCase().includes(q);
        const matchOwner = page.owner.toLowerCase().includes(q);
        const matchAction = (page.next_action || '').toLowerCase().includes(q);
        if (!matchName && !matchRoute && !matchOwner && !matchAction) {
          return false;
        }
      }
      return true;
    });
  }, [data?.pages, selectedType, selectedStatus, selectedOwner, searchQuery]);

  // Status cycling helper: completed -> in_progress -> blocked -> not_started -> completed
  const cycleStatus = (current: StatusType): StatusType => {
    switch (current) {
      case 'completed': return 'in_progress';
      case 'in_progress': return 'blocked';
      case 'blocked': return 'not_started';
      case 'not_started': return 'completed';
      default: return 'completed';
    }
  };

  // Overall status cycling helper: Complete -> QA -> Development -> Content -> Blocked -> Not Started -> Complete
  const cycleOverall = (current: OverallStatus): OverallStatus => {
    switch (current) {
      case 'Complete': return 'QA';
      case 'QA': return 'Development';
      case 'Development': return 'Content';
      case 'Content': return 'Blocked';
      case 'Blocked': return 'Not Started';
      case 'Not Started': return 'Complete';
      default: return 'Complete';
    }
  };

  // Status Change Handler with Optimistic UI & Database Save
  const handleStatusChange = async (
    pageId: number, 
    field: 'content_status' | 'multimedia_status' | 'development_status' | 'qa_status', 
    currentStatus: StatusType
  ) => {
    const nextStatus = cycleStatus(currentStatus);
    const editor = activeUser || 'Anup';
    
    // Update local state optimistically
    setData((prev) => {
      if (!prev) return prev;
      const updatedPages = prev.pages.map((p) => {
        if (p.id === pageId) {
          return { ...p, [field]: nextStatus };
        }
        return p;
      });

      // Recalculate stats
      let fullyCompleted = 0;
      let contentReady = 0;
      let devDone = 0;
      let qaDone = 0;
      let inProgress = 0;
      let blocked = 0;
      let notStarted = 0;

      updatedPages.forEach((p) => {
        if (p.content_status === 'completed') contentReady++;
        if (p.development_status === 'completed') devDone++;
        if (p.qa_status === 'completed') qaDone++;

        const o = (p.overall_status || '').toLowerCase();
        if (o === 'complete') fullyCompleted++;
        else if (o === 'blocked') blocked++;
        else if (o.includes('not')) notStarted++;
        else inProgress++;
      });

      const total = updatedPages.length;
      const progressPercent = total > 0 ? Math.round((fullyCompleted / total) * 100) : 0;

      return {
        ...prev,
        last_updated_by: editor,
        last_updated: 'Just now',
        pages: updatedPages,
        stats: {
          ...prev.stats,
          total_pages: total,
          content_ready: contentReady,
          dev_done: devDone,
          qa_done: qaDone,
          fully_completed: fullyCompleted,
          in_progress: inProgress,
          blocked: blocked,
          not_started: notStarted,
          progress_percent: progressPercent
        }
      };
    });

    // Save to Database / Backend
    await updateTrackerPage({ id: pageId, [field]: nextStatus, last_updated_by: editor });
    showToast(`Updated by ${editor}: ${field.replace('_', ' ')} on Page #${pageId}`);
  };

  // Overall Milestone Change
  const handleOverallChange = async (pageId: number, currentOverall: OverallStatus) => {
    const nextOverall = cycleOverall(currentOverall);
    const editor = activeUser || 'Anup';

    setData((prev) => {
      if (!prev) return prev;
      const updatedPages = prev.pages.map((p) => {
        if (p.id === pageId) {
          return { ...p, overall_status: nextOverall };
        }
        return p;
      });

      let fullyCompleted = 0;
      let inProgress = 0;
      let blocked = 0;
      let notStarted = 0;

      updatedPages.forEach((p) => {
        const o = (p.overall_status || '').toLowerCase();
        if (o === 'complete') fullyCompleted++;
        else if (o === 'blocked') blocked++;
        else if (o.includes('not')) notStarted++;
        else inProgress++;
      });

      const total = updatedPages.length;
      const progressPercent = total > 0 ? Math.round((fullyCompleted / total) * 100) : 0;

      return {
        ...prev,
        last_updated_by: editor,
        last_updated: 'Just now',
        pages: updatedPages,
        stats: {
          ...prev.stats,
          fully_completed: fullyCompleted,
          in_progress: inProgress,
          blocked: blocked,
          not_started: notStarted,
          progress_percent: progressPercent
        }
      };
    });

    await updateTrackerPage({ id: pageId, overall_status: nextOverall, last_updated_by: editor });
    showToast(`Page #${pageId} status updated to ${nextOverall} by ${editor}`);
  };

  // Owner Update Handler
  const handleOwnerChange = async (pageId: number, newOwner: string) => {
    const editor = activeUser || 'Anup';
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        last_updated_by: editor,
        last_updated: 'Just now',
        pages: prev.pages.map((p) => p.id === pageId ? { ...p, owner: newOwner } : p)
      };
    });
    await updateTrackerPage({ id: pageId, owner: newOwner, last_updated_by: editor });
    showToast(`Owner changed to ${newOwner} by ${editor}`);
  };

  // Next Action Update Handler
  const handleNextActionChange = async (pageId: number, newAction: string) => {
    const editor = activeUser || 'Anup';
    setData((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        last_updated_by: editor,
        last_updated: 'Just now',
        pages: prev.pages.map((p) => p.id === pageId ? { ...p, next_action: newAction } : p)
      };
    });
    await updateTrackerPage({ id: pageId, next_action: newAction, last_updated_by: editor });
    showToast(`Next action updated by ${editor}`);
  };

  // Reset demo dataset
  const handleResetDemo = async () => {
    if (window.confirm('Reset tracker data to default state?')) {
      setLoading(true);
      await resetTrackerDemo();
      await loadData();
      showToast('Tracker reset to initial state');
    }
  };

  // Add new page handler
  const handleAddPage = async () => {
    const pageName = window.prompt('Enter the name of the new page to track:');
    if (!pageName || pageName.trim() === '') return;

    const editor = activeUser || 'Anup';
    const newPage = {
      page_name: pageName.trim(),
      route_path: '—',
      page_type: 'Other' as const,
      content_status: 'not_started' as const,
      multimedia_status: 'not_started' as const,
      development_status: 'not_started' as const,
      qa_status: 'not_started' as const,
      overall_status: 'Not Started' as const,
      owner: editor,
      next_action: 'Define requirements',
      last_updated_by: editor
    };

    setLoading(true);
    const res = await addTrackerPage(newPage);
    if (res.success) {
      await loadData();
      showToast(`Added new page: ${pageName} by ${editor}`);
    } else {
      showToast('Failed to add new page.');
      setLoading(false);
    }
  };

  if (loading && !data) {
    return (
      <div className="tracker-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center', color: '#64748b' }}>
          <div style={{ fontSize: '20px', fontWeight: 700, color: '#0f172a', marginBottom: '8px' }}>
            Loading HexaLearn Tracker...
          </div>
          <div>Connecting to database...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="tracker-wrapper">
      <div className="tracker-container">
        {/* Header matching screenshot with Last Updated By & Active Editor */}
        <header className="tracker-header">
          <div className="tracker-title-area">
            <h1>HexaLearn Website Development</h1>
            <p>Track progress, stay aligned, get it done.</p>
          </div>

          <div className="tracker-meta-group">
            <div className="tracker-timestamp">
              <Calendar size={16} />
              <div className="tracker-timestamp-text">
                <span className="label">Last updated</span>
                <span className="val">{data?.last_updated || 'Just now'}</span>
              </div>
            </div>

            <div className="tracker-timestamp">
              <Clock size={16} color="#00d2d4" />
              <div className="tracker-timestamp-text">
                <span className="label">Last change by</span>
                <span className="val" style={{ color: '#00d2d4', fontWeight: 700 }}>
                  {data?.last_updated_by || 'Anup'}
                </span>
              </div>
            </div>

            <button 
              type="button" 
              className="tracker-active-user-badge"
              onClick={() => {
                setTempUserName(activeUser);
                setShowUserModal(true);
              }}
              title="Click to change your editor name"
            >
              <UserCheck size={16} color="#10b981" />
              <span>Editing as: <strong>{activeUser || 'Guest (Click to set)'}</strong></span>
              <Edit3 size={12} style={{ marginLeft: '4px', opacity: 0.6 }} />
            </button>
          </div>
        </header>

        {/* 8 Metric Stat Cards & Website Progress Bar */}
        {data?.stats && <TrackerStatsBar stats={data.stats} />}



        {/* Filters, Search & View Modes */}
        <TrackerToolbar
          selectedType={selectedType}
          onTypeChange={(t) => { setSelectedType(t); setCurrentPage(1); }}
          selectedStatus={selectedStatus}
          onStatusChange={(s) => { setSelectedStatus(s); setCurrentPage(1); }}
          selectedOwner={selectedOwner}
          onOwnerChange={(o) => { setSelectedOwner(o); setCurrentPage(1); }}
          searchQuery={searchQuery}
          onSearchChange={(q) => { setSearchQuery(q); setCurrentPage(1); }}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          onResetDemo={handleResetDemo}
          onAddPage={handleAddPage}
          ownerOptions={ownerOptions}
        />

        {/* List Table vs Matrix View */}
        {viewMode === 'list' ? (
          <TrackerTable
            pages={filteredPages}
            totalCount={data?.stats?.total_pages || filteredPages.length}
            currentPage={currentPage}
            pageSize={pageSize}
            onPageChange={setCurrentPage}
            onStatusChange={handleStatusChange}
            onOverallChange={handleOverallChange}
            onOwnerChange={handleOwnerChange}
            onNextActionChange={handleNextActionChange}
          />
        ) : (
          <TrackerMatrixView pages={filteredPages} />
        )}
      </div>

      {/* User Identity Setup Modal */}
      {showUserModal && (
        <div className="tracker-user-modal-overlay">
          <div className="tracker-user-modal">
            <div className="tracker-user-modal-header">
              <Sparkles size={28} color="#00d2d4" />
              <h3>Who is updating the Tracker?</h3>
              <p>Enter your name so all changes record who made the latest updates.</p>
            </div>

            <div className="tracker-user-modal-quick">
              <span className="quick-label">Quick Select Team Member:</span>
              <div className="quick-buttons">
                {['Anup', 'Soumya', 'Priyaranjan', 'Multimedia', 'Content Team'].map((member) => (
                  <button
                    key={member}
                    type="button"
                    className={`quick-btn ${tempUserName === member ? 'active' : ''}`}
                    onClick={() => {
                      setTempUserName(member);
                      handleSaveUserName(member);
                    }}
                  >
                    {member}
                  </button>
                ))}
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveUserName(tempUserName);
              }}
              className="tracker-user-modal-form"
            >
              <label>Or Enter Custom Name:</label>
              <input
                type="text"
                placeholder="e.g. Rahul, Developer, QA lead..."
                value={tempUserName}
                onChange={(e) => setTempUserName(e.target.value)}
                autoFocus
              />
              <button type="submit" className="save-user-btn">
                Confirm Name & Start Editing
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Database Connection / Toast Alert */}
      {toastMessage && (
        <div className="tracker-toast">
          <Database size={16} color="#10b981" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};

export default TrackerDashboard;
