import React, { useState, useEffect, useMemo } from 'react';
import { 
  BarChart3, 
  Search, 
  Filter, 
  History, 
  Edit3, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  RotateCcw, 
  ExternalLink,
  Layers,
  Sparkles,
  Info,
  Calendar,
  User,
  Shield,
  FileCheck2,
  RefreshCw,
  X,
  Compass,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Globe2,
  FileCode,
  CheckCircle,
  HelpCircle
} from 'lucide-react';
import { AdminApiClient, BusinessFactItem, BusinessFactVersionSnapshot, UpdateFactPayload } from '../../../services/adminApi';
import { FALLBACK_BUSINESS_FACTS } from '../../../data/businessFactsFallback';
import { BUSINESS_FACTS_USAGE_REGISTRY, FactUsageSummary, getFactUsage } from '../../../data/businessFactsUsage';
import { resolveVerifiableRoutes } from '../../../services/urlHelper';

interface BusinessFactsViewProps {
  currentRole?: string;
}

type SortField = 'title' | 'display_value' | 'category' | 'version' | 'status' | 'risk_level' | 'last_modified' | 'usages';
type SortDirection = 'asc' | 'desc';

export const BusinessFactsView: React.FC<BusinessFactsViewProps> = ({ currentRole = 'SUPER_ADMIN' }) => {
  const [facts, setFacts] = useState<BusinessFactItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Filters
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [domainFilter, setDomainFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [riskFilter, setRiskFilter] = useState<string>('ALL');
  const [verificationFilter, setVerificationFilter] = useState<string>('ALL');
  const [usageFilter, setUsageFilter] = useState<string>('ALL');

  // Sorting
  const [sortField, setSortField] = useState<SortField>('title');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');

  // Modals
  const [editingFact, setEditingFact] = useState<BusinessFactItem | null>(null);
  const [editFormData, setEditFormData] = useState<UpdateFactPayload | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const [historyFact, setHistoryFact] = useState<BusinessFactItem | null>(null);
  const [historySnapshots, setHistorySnapshots] = useState<BusinessFactVersionSnapshot[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState<boolean>(false);

  // Where Used Modal
  const [whereUsedFact, setWhereUsedFact] = useState<BusinessFactItem | null>(null);
  const [whereUsedData, setWhereUsedData] = useState<FactUsageSummary | null>(null);

  // Permission checks
  const canEdit = currentRole === 'SUPER_ADMIN' || currentRole === 'EXECUTIVE_ADMIN' || currentRole === 'CONTENT_MANAGER';

  // Load live business facts from backend
  const loadFacts = async (showRefreshIndicator = false) => {
    if (showRefreshIndicator) setIsRefreshing(true);
    else setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await AdminApiClient.getBusinessFacts();
      if (response.success && response.data && Array.isArray(response.data)) {
        setFacts(response.data);
      } else {
        // Build fallback dataset from FALLBACK_BUSINESS_FACTS if API offline
        const fallbackList: BusinessFactItem[] = Object.entries(FALLBACK_BUSINESS_FACTS).map(([key, fb], idx) => ({
          id: `fact-fallback-${idx + 1}`,
          key,
          title: key.replace(/_/g, ' ').replace(/\./g, ' › ').toUpperCase(),
          description: `Authoritative enterprise metric for ${key}`,
          category: fb.category,
          display_value: fb.display,
          data_type: fb.data_type || 'NUMBER',
          raw_numeric: fb.raw_numeric ?? null,
          prefix: fb.prefix || null,
          qualifier: fb.qualifier || null,
          suffix: fb.suffix || null,
          unit: fb.unit || null,
          display_override: fb.display_override || null,
          status: 'PUBLISHED',
          risk_level: 'HIGH',
          owner: 'Executive Operations',
          verification_source: 'Enterprise Canonical Fallback Registry',
          last_verified: '2026-08-01',
          version: fb.version,
          published_version: fb.version,
          last_modified: '2026-08-01 10:00:00',
          modified_by: 'System Seed'
        }));
        setFacts(fallbackList);
        if (response.error) {
          setErrorMessage(`Notice: Operating in offline fallback mode (${response.error})`);
        }
      }
    } catch (err: any) {
      setErrorMessage(`Failed to load business facts: ${err.message || String(err)}`);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    loadFacts();
  }, []);

  // Compute available domains/categories
  const domains = useMemo(() => {
    const set = new Set<string>();
    facts.forEach(f => {
      if (f.category) set.add(f.category);
    });
    return Array.from(set).sort();
  }, [facts]);

  // Handle Sort Toggle
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(prev => prev === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  // Filtered and Sorted facts
  const filteredAndSortedFacts = useMemo(() => {
    const filtered = facts.filter(fact => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch = !query || 
        fact.title.toLowerCase().includes(query) ||
        fact.key.toLowerCase().includes(query) ||
        (fact.description && fact.description.toLowerCase().includes(query)) ||
        (fact.verification_source && fact.verification_source.toLowerCase().includes(query)) ||
        (fact.display_value && fact.display_value.toLowerCase().includes(query));

      const matchesDomain = domainFilter === 'ALL' || fact.category === domainFilter;
      const matchesStatus = statusFilter === 'ALL' || fact.status === statusFilter;
      const matchesRisk = riskFilter === 'ALL' || fact.risk_level === riskFilter;
      
      let matchesVerification = true;
      if (verificationFilter === 'VERIFIED') {
        matchesVerification = fact.status === 'PUBLISHED' && fact.last_verified !== null && fact.last_verified !== '';
      } else if (verificationFilter === 'NEEDS_VERIFICATION') {
        matchesVerification = !fact.last_verified || fact.last_verified === '' || fact.status === 'DRAFT';
      }

      const usageInfo = getFactUsage(fact.key);
      let matchesUsage = true;
      if (usageFilter === 'LIVE_CONSUMERS') {
        matchesUsage = usageInfo.liveConsumersCount > 0;
      } else if (usageFilter === 'NO_CONSUMERS') {
        matchesUsage = usageInfo.liveConsumersCount === 0 || usageInfo.migrationStatus === 'NO_CONSUMER';
      }

      return matchesSearch && matchesDomain && matchesStatus && matchesRisk && matchesVerification && matchesUsage;
    });

    return [...filtered].sort((a, b) => {
      let valA: any = a[sortField as keyof BusinessFactItem];
      let valB: any = b[sortField as keyof BusinessFactItem];

      if (sortField === 'usages') {
        valA = getFactUsage(a.key).totalUsages;
        valB = getFactUsage(b.key).totalUsages;
      }

      if (valA === undefined || valA === null) valA = '';
      if (valB === undefined || valB === null) valB = '';

      if (typeof valA === 'string') {
        const comp = valA.localeCompare(String(valB));
        return sortDirection === 'asc' ? comp : -comp;
      }
      if (typeof valA === 'number') {
        return sortDirection === 'asc' ? valA - Number(valB) : Number(valB) - valA;
      }
      return 0;
    });
  }, [facts, searchQuery, domainFilter, statusFilter, riskFilter, verificationFilter, usageFilter, sortField, sortDirection]);

  // Reset all filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setDomainFilter('ALL');
    setStatusFilter('ALL');
    setRiskFilter('ALL');
    setVerificationFilter('ALL');
    setUsageFilter('ALL');
    setSortField('title');
    setSortDirection('asc');
  };

  // Open Edit Modal
  const handleOpenEdit = (fact: BusinessFactItem) => {
    if (!canEdit) {
      alert(`Permission Denied: Your active role (${currentRole}) has read-only access.`);
      return;
    }
    setEditingFact(fact);
    setEditFormData({
      key: fact.key,
      title: fact.title,
      description: fact.description,
      category: fact.category,
      display_value: fact.display_value,
      raw_numeric: fact.raw_numeric,
      prefix: fact.prefix || '',
      qualifier: fact.qualifier || '',
      suffix: fact.suffix || '',
      unit: fact.unit || '',
      display_override: fact.display_override || '',
      data_type: fact.data_type || 'NUMBER',
      status: fact.status || 'PUBLISHED',
      risk_level: fact.risk_level || 'HIGH',
      owner: fact.owner || 'Executive Leadership',
      verification_source: fact.verification_source || '',
      last_verified: fact.last_verified || new Date().toISOString().slice(0, 10),
      actor: `Admin Lead (${currentRole})`,
      change_summary: `Updated ${fact.title} via Admin Control Center`
    });
  };

  // Open History Modal
  const handleOpenHistory = async (fact: BusinessFactItem) => {
    setHistoryFact(fact);
    setIsLoadingHistory(true);
    setHistorySnapshots([]);

    try {
      const response = await AdminApiClient.getFactHistory(fact.key);
      if (response.success && response.history) {
        setHistorySnapshots(response.history);
      } else {
        // Fallback snapshot representation
        setHistorySnapshots([
          {
            id: 1,
            content_item_id: fact.id,
            version_number: fact.version,
            value_snapshot: fact.display_value,
            raw_numeric: fact.raw_numeric,
            prefix: fact.prefix,
            qualifier: fact.qualifier,
            suffix: fact.suffix,
            unit: fact.unit,
            display_override: fact.display_override,
            data_type: fact.data_type,
            change_summary: 'Baseline verified enterprise record snapshot.',
            modified_by: fact.modified_by || 'System Seed',
            approval_status: 'APPROVED',
            approved_by: fact.owner || 'Executive Board',
            created_at: fact.last_modified || '2026-08-01 10:00:00'
          }
        ]);
      }
    } catch (err) {
      console.warn('Error loading history:', err);
    } finally {
      setIsLoadingHistory(false);
    }
  };

  // Open Where Used Modal
  const handleOpenWhereUsed = (fact: BusinessFactItem) => {
    setWhereUsedFact(fact);
    setWhereUsedData(getFactUsage(fact.key));
  };

  // Compute live preview of edited fact
  const previewDisplayValue = useMemo(() => {
    if (!editFormData) return '';
    if (editFormData.display_override && editFormData.display_override.trim() !== '') {
      return editFormData.display_override.trim();
    }
    if (editFormData.raw_numeric !== null && editFormData.raw_numeric !== undefined && !isNaN(Number(editFormData.raw_numeric))) {
      const num = Number(editFormData.raw_numeric);
      const formatted = num.toLocaleString('en-US');
      const p = editFormData.prefix || '';
      const q = editFormData.qualifier || '';
      const s = editFormData.suffix || '';
      return `${p}${q}${formatted}${s}`;
    }
    return editFormData.display_value || '';
  }, [editFormData]);

  // Handle Save / Publish Fact
  const handleSaveFact = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editFormData || !editingFact) return;

    if (!editFormData.title || !editFormData.title.trim()) {
      alert('Validation Error: Fact title is mandatory.');
      return;
    }
    if (!editFormData.change_summary || !editFormData.change_summary.trim()) {
      alert('Validation Error: Mandatory change summary must be provided for the audit log.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: UpdateFactPayload = {
        ...editFormData,
        raw_numeric: editFormData.raw_numeric !== null && editFormData.raw_numeric !== undefined && editFormData.raw_numeric !== ('' as any)
          ? Number(editFormData.raw_numeric)
          : null,
        display_override: editFormData.display_override ? editFormData.display_override.trim() : null,
        prefix: editFormData.prefix || '',
        qualifier: editFormData.qualifier || '',
        suffix: editFormData.suffix || '',
        unit: editFormData.unit || '',
        display_value: previewDisplayValue
      };

      const res = await AdminApiClient.updateBusinessFact(payload);
      if (res.success) {
        setSuccessToast(`Successfully published ${editingFact.title} (v${res.version || editingFact.version + 1})`);
        setEditingFact(null);
        setEditFormData(null);
        await loadFacts(true);
        setTimeout(() => setSuccessToast(null), 4000);
      } else {
        alert(`Failed to save fact: ${res.error || 'Unknown error'}`);
      }
    } catch (err: any) {
      alert(`Error submitting update: ${err.message || String(err)}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.25rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800, letterSpacing: '-0.02em' }}>
              Business Facts & Semantic Registry
            </h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.55rem', borderRadius: '4px', backgroundColor: 'var(--admin-brand-blue)', color: '#ffffff' }}>
              DATABASE SOURCE OF TRUTH
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', margin: 0, maxWidth: '850px' }}>
            Authoritative registry for all HexaLearn verified statistics, corporate milestones, compliance certifications, and SLA metrics. Changes snapshot version histories, record forensic audit trails, and synchronize the React business-facts layer automatically.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          {!canEdit && (
            <span style={{ fontSize: '0.75rem', fontWeight: 700, padding: '0.35rem 0.65rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: 'var(--admin-brand-gold)' }}>
              Read-Only Mode ({currentRole})
            </span>
          )}

          <button
            onClick={() => loadFacts(true)}
            disabled={isRefreshing || isLoading}
            style={{
              padding: '0.5rem 0.85rem',
              borderRadius: '6px',
              backgroundColor: 'var(--admin-surface-subtle)',
              border: '1px solid var(--admin-border)',
              color: 'var(--admin-text-primary)',
              fontSize: '0.8rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              cursor: isRefreshing ? 'wait' : 'pointer'
            }}
          >
            <RefreshCw size={14} className={isRefreshing ? 'admin-spin' : ''} />
            <span>{isRefreshing ? 'Refreshing...' : 'Refresh live DB'}</span>
          </button>
        </div>
      </div>

      {/* Success Toast */}
      {successToast && (
        <div style={{
          padding: '0.85rem 1.25rem',
          borderRadius: '8px',
          backgroundColor: 'var(--admin-status-success-bg)',
          border: '1px solid var(--admin-brand-green)',
          color: 'var(--admin-status-success-text)',
          fontSize: '0.85rem',
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <CheckCircle2 size={16} />
          <span>{successToast}</span>
        </div>
      )}

      {/* Error Banner */}
      {errorMessage && (
        <div style={{
          padding: '0.85rem 1.25rem',
          borderRadius: '8px',
          backgroundColor: 'var(--admin-status-warning-bg)',
          border: '1px solid var(--admin-brand-gold)',
          color: 'var(--admin-status-warning-text)',
          fontSize: '0.85rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem'
        }}>
          <AlertTriangle size={16} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Summary KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
        <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-muted)', textTransform: 'uppercase' }}>Total Governed Facts</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--admin-text-primary)', marginTop: '0.25rem' }}>{facts.length}</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--admin-brand-cyan)', marginTop: '0.25rem' }}>100% In MySQL Registry</div>
        </div>

        <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-muted)', textTransform: 'uppercase' }}>Published Public Facts</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--admin-brand-green)', marginTop: '0.25rem' }}>
            {facts.filter(f => f.status === 'PUBLISHED').length}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', marginTop: '0.25rem' }}>Active on public_facts.php</div>
        </div>

        <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-muted)', textTransform: 'uppercase' }}>Live Website Consumers</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', marginTop: '0.25rem' }}>
            {Object.values(BUSINESS_FACTS_USAGE_REGISTRY).filter(u => u.liveConsumersCount > 0).length} Facts
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', marginTop: '0.25rem' }}>Active Pilot Consumers</div>
        </div>

        <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-muted)', textTransform: 'uppercase' }}>Internal / Draft Facts</div>
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--admin-brand-gold)', marginTop: '0.25rem' }}>
            {facts.filter(f => f.status === 'DRAFT' || f.status === 'IN_REVIEW').length}
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--admin-status-warning-text)', marginTop: '0.25rem' }}>Excluded from public APIs</div>
        </div>
      </div>

      {/* Filter & Search Controls */}
      <div style={{ 
        backgroundColor: 'var(--admin-surface)', 
        padding: '1.25rem', 
        borderRadius: '8px', 
        border: '1px solid var(--admin-border)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Search Bar */}
          <div style={{ position: 'relative', flex: '1 1 280px', minWidth: '240px' }}>
            <Search size={15} color="var(--admin-text-dim)" style={{ position: 'absolute', left: '12px', top: '10px' }} />
            <input
              type="text"
              placeholder="Search by fact title, key, unit, source..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '0.5rem 1rem 0.5rem 2.25rem',
                borderRadius: '6px',
                backgroundColor: 'var(--admin-input-bg)',
                border: '1px solid var(--admin-input-border)',
                color: 'var(--admin-input-text)',
                fontSize: '0.85rem'
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={handleResetFilters}
              style={{
                padding: '0.45rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: 'var(--admin-surface-subtle)',
                border: '1px solid var(--admin-border)',
                color: 'var(--admin-text-secondary)',
                fontSize: '0.8rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <RotateCcw size={13} />
              <span>Reset filters</span>
            </button>
          </div>
        </div>

        {/* Dropdown Filters Row */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', borderTop: '1px solid var(--admin-border-subtle)', paddingTop: '0.85rem' }}>
          {/* Domain Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 600 }}>Domain:</span>
            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
              style={{
                padding: '0.4rem 0.65rem',
                borderRadius: '6px',
                backgroundColor: 'var(--admin-input-bg)',
                border: '1px solid var(--admin-input-border)',
                color: 'var(--admin-input-text)',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <option value="ALL">All domains ({facts.length})</option>
              {domains.map(d => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          {/* Publication Status Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 600 }}>Publish:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{
                padding: '0.4rem 0.65rem',
                borderRadius: '6px',
                backgroundColor: 'var(--admin-input-bg)',
                border: '1px solid var(--admin-input-border)',
                color: 'var(--admin-input-text)',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <option value="ALL">All statuses</option>
              <option value="PUBLISHED">Published only</option>
              <option value="DRAFT">Draft / Internal</option>
              <option value="IN_REVIEW">In Review</option>
            </select>
          </div>

          {/* Verification Status Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 600 }}>Verification:</span>
            <select
              value={verificationFilter}
              onChange={(e) => setVerificationFilter(e.target.value)}
              style={{
                padding: '0.4rem 0.65rem',
                borderRadius: '6px',
                backgroundColor: 'var(--admin-input-bg)',
                border: '1px solid var(--admin-input-border)',
                color: 'var(--admin-input-text)',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <option value="ALL">All verification states</option>
              <option value="VERIFIED">Verified & Dated</option>
              <option value="NEEDS_VERIFICATION">Needs Verification</option>
            </select>
          </div>

          {/* Risk Level Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 600 }}>Risk:</span>
            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              style={{
                padding: '0.4rem 0.65rem',
                borderRadius: '6px',
                backgroundColor: 'var(--admin-input-bg)',
                border: '1px solid var(--admin-input-border)',
                color: 'var(--admin-input-text)',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <option value="ALL">All risk levels</option>
              <option value="CRITICAL">Critical</option>
              <option value="HIGH">High</option>
              <option value="MEDIUM">Medium</option>
              <option value="LOW">Low</option>
            </select>
          </div>

          {/* Where-Used Intelligence Filter */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 600 }}>Where Used:</span>
            <select
              value={usageFilter}
              onChange={(e) => setUsageFilter(e.target.value)}
              style={{
                padding: '0.4rem 0.65rem',
                borderRadius: '6px',
                backgroundColor: 'var(--admin-input-bg)',
                border: '1px solid var(--admin-input-border)',
                color: 'var(--admin-input-text)',
                fontSize: '0.8rem',
                fontWeight: 600
              }}
            >
              <option value="ALL">All usage types</option>
              <option value="LIVE_CONSUMERS">Live Consumers Active</option>
              <option value="NO_CONSUMERS">No Public Consumers</option>
            </select>
          </div>
        </div>
      </div>

      {/* Facts Management Table */}
      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
        {isLoading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--admin-text-muted)' }}>
            <RefreshCw size={24} className="admin-spin" style={{ marginBottom: '0.5rem' }} />
            <div>Loading live business facts registry...</div>
          </div>
        ) : filteredAndSortedFacts.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--admin-text-muted)' }}>
            <Info size={24} style={{ marginBottom: '0.5rem', color: 'var(--admin-brand-gold)' }} />
            <div style={{ fontWeight: 700 }}>No business facts match the active search and filter criteria.</div>
            <button
              onClick={handleResetFilters}
              style={{
                marginTop: '0.75rem',
                padding: '0.4rem 0.8rem',
                borderRadius: '4px',
                backgroundColor: 'var(--admin-surface-subtle)',
                border: '1px solid var(--admin-border)',
                color: 'var(--admin-brand-cyan)',
                fontSize: '0.8rem',
                cursor: 'pointer'
              }}
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.82rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  <th onClick={() => handleSort('title')} style={{ padding: '0.9rem 1rem', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span>Fact Name & Key</span>
                      {sortField === 'title' ? (sortDirection === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} color="var(--admin-text-dim)" />}
                    </div>
                  </th>
                  <th onClick={() => handleSort('display_value')} style={{ padding: '0.9rem 1rem', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span>Display Value</span>
                      {sortField === 'display_value' ? (sortDirection === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} color="var(--admin-text-dim)" />}
                    </div>
                  </th>
                  <th style={{ padding: '0.9rem 1rem' }}>Semantic Anatomy</th>
                  <th onClick={() => handleSort('status')} style={{ padding: '0.9rem 1rem', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span>Publication</span>
                      {sortField === 'status' ? (sortDirection === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} color="var(--admin-text-dim)" />}
                    </div>
                  </th>
                  <th style={{ padding: '0.9rem 1rem' }}>Verification Status</th>
                  <th onClick={() => handleSort('usages')} style={{ padding: '0.9rem 1rem', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span>Where Used</span>
                      {sortField === 'usages' ? (sortDirection === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} color="var(--admin-text-dim)" />}
                    </div>
                  </th>
                  <th onClick={() => handleSort('risk_level')} style={{ padding: '0.9rem 1rem', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span>Risk</span>
                      {sortField === 'risk_level' ? (sortDirection === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} color="var(--admin-text-dim)" />}
                    </div>
                  </th>
                  <th onClick={() => handleSort('version')} style={{ padding: '0.9rem 1rem', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span>Ver</span>
                      {sortField === 'version' ? (sortDirection === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} color="var(--admin-text-dim)" />}
                    </div>
                  </th>
                  <th onClick={() => handleSort('last_modified')} style={{ padding: '0.9rem 1rem', cursor: 'pointer', userSelect: 'none' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <span>Modified</span>
                      {sortField === 'last_modified' ? (sortDirection === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={12} color="var(--admin-text-dim)" />}
                    </div>
                  </th>
                  <th style={{ padding: '0.9rem 1rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredAndSortedFacts.map((fact) => {
                  const isDraft = fact.status === 'DRAFT';
                  const isVerified = fact.last_verified && fact.last_verified !== '';
                  const usageInfo = getFactUsage(fact.key);

                  return (
                    <tr key={fact.id || fact.key} style={{ borderBottom: '1px solid var(--admin-border-subtle)', backgroundColor: isDraft ? 'rgba(255, 205, 38, 0.03)' : 'transparent' }}>
                      {/* Name & Key */}
                      <td style={{ padding: '0.9rem 1rem', minWidth: '220px' }}>
                        <div style={{ fontWeight: 700, color: 'var(--admin-text-primary)' }}>{fact.title}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--admin-brand-cyan)', fontFamily: 'monospace', marginTop: '0.15rem' }}>
                          {fact.key}
                        </div>
                        <div style={{ fontSize: '0.68rem', color: 'var(--admin-text-dim)', marginTop: '0.15rem' }}>
                          Domain: <strong>{fact.category}</strong>
                        </div>
                      </td>

                      {/* Display Value */}
                      <td style={{ padding: '0.9rem 1rem', minWidth: '140px' }}>
                        <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>
                          {fact.display_value}
                        </div>
                        {fact.display_override && (
                          <div style={{ fontSize: '0.68rem', color: 'var(--admin-brand-gold)', fontWeight: 600 }}>
                            (Manual Override)
                          </div>
                        )}
                      </td>

                      {/* Semantic Anatomy */}
                      <td style={{ padding: '0.9rem 1rem', minWidth: '160px' }}>
                        {fact.raw_numeric !== null && fact.raw_numeric !== undefined ? (
                          <div style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--admin-text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.1rem' }}>
                            <div>raw: <strong style={{ color: 'var(--admin-brand-cyan)' }}>{fact.raw_numeric}</strong></div>
                            <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)' }}>
                              {fact.qualifier ? `qualifier: "${fact.qualifier}" ` : ''}
                              {fact.unit ? `unit: "${fact.unit}"` : ''}
                            </div>
                          </div>
                        ) : (
                          <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)', fontStyle: 'italic' }}>
                            {fact.data_type || 'STRING'}
                          </div>
                        )}
                      </td>

                      {/* Publication Status */}
                      <td style={{ padding: '0.9rem 1rem', minWidth: '110px' }}>
                        <span style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.5rem',
                          borderRadius: '4px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                          backgroundColor: fact.status === 'PUBLISHED' ? 'var(--admin-status-success-bg)' : 'var(--admin-status-warning-bg)',
                          color: fact.status === 'PUBLISHED' ? 'var(--admin-status-success-text)' : 'var(--admin-status-warning-text)'
                        }}>
                          {fact.status === 'PUBLISHED' ? <CheckCircle2 size={11} /> : <AlertTriangle size={11} />}
                          {fact.status}
                        </span>
                      </td>

                      {/* Verification Status & Source */}
                      <td style={{ padding: '0.9rem 1rem', minWidth: '180px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: '0.2rem' }}>
                          <span style={{
                            fontSize: '0.68rem',
                            fontWeight: 700,
                            padding: '0.15rem 0.45rem',
                            borderRadius: '4px',
                            backgroundColor: isVerified ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            color: isVerified ? 'var(--admin-brand-green)' : 'var(--admin-brand-danger)'
                          }}>
                            {isVerified ? 'VERIFIED' : 'NEEDS_VERIFICATION'}
                          </span>
                          {fact.last_verified && (
                            <span style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)' }}>
                              ({fact.last_verified})
                            </span>
                          )}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-muted)', lineHeight: '1.2' }} title={fact.verification_source || 'No source specified'}>
                          {fact.verification_source ? (fact.verification_source.length > 30 ? fact.verification_source.slice(0, 30) + '...' : fact.verification_source) : 'No source specified'}
                        </div>
                      </td>

                      {/* Where Used Intelligence Badge */}
                      <td style={{ padding: '0.9rem 1rem', minWidth: '150px' }}>
                        <button
                          onClick={() => handleOpenWhereUsed(fact)}
                          style={{
                            background: 'none',
                            border: 'none',
                            padding: 0,
                            cursor: 'pointer',
                            textAlign: 'left',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.2rem'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            <Compass size={13} color={usageInfo.liveConsumersCount > 0 ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                            <span style={{
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              color: usageInfo.liveConsumersCount > 0 ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'
                            }}>
                              {usageInfo.liveConsumersCount} {usageInfo.liveConsumersCount === 1 ? 'location' : 'locations'}
                            </span>
                          </div>

                          <div style={{ fontSize: '0.68rem', color: 'var(--admin-text-dim)' }}>
                            {usageInfo.liveConsumersCount > 0 ? (
                              <span style={{ color: 'var(--admin-brand-green)', fontWeight: 600 }}>{usageInfo.liveConsumersCount} Live {usageInfo.liveConsumersCount === 1 ? 'Consumer' : 'Consumers'}</span>
                            ) : (
                              <span style={{ fontStyle: 'italic' }}>No live website consumers</span>
                            )}
                          </div>
                        </button>
                      </td>

                      {/* Risk Level */}
                      <td style={{ padding: '0.9rem 1rem' }}>
                        <span style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          padding: '0.2rem 0.45rem',
                          borderRadius: '4px',
                          backgroundColor: fact.risk_level === 'CRITICAL' ? 'var(--admin-status-danger-bg)' : fact.risk_level === 'HIGH' ? 'var(--admin-status-warning-bg)' : 'var(--admin-status-info-bg)',
                          color: fact.risk_level === 'CRITICAL' ? 'var(--admin-status-danger-text)' : fact.risk_level === 'HIGH' ? 'var(--admin-status-warning-text)' : 'var(--admin-status-info-text)'
                        }}>
                          {fact.risk_level}
                        </span>
                      </td>

                      {/* Version */}
                      <td style={{ padding: '0.9rem 1rem', color: 'var(--admin-brand-cyan)', fontWeight: 800 }}>
                        v{fact.version || 1}
                      </td>

                      {/* Last Modified */}
                      <td style={{ padding: '0.9rem 1rem', color: 'var(--admin-text-dim)', fontSize: '0.75rem', minWidth: '120px' }}>
                        <div>{fact.last_modified ? fact.last_modified.slice(0, 10) : '—'}</div>
                        <div style={{ fontSize: '0.68rem', color: 'var(--admin-text-muted)' }}>by {fact.modified_by || 'Admin'}</div>
                      </td>

                      {/* Actions */}
                      <td style={{ padding: '0.9rem 1rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                        <div style={{ display: 'inline-flex', gap: '0.35rem', alignItems: 'center' }}>
                          <button
                            onClick={() => handleOpenWhereUsed(fact)}
                            title="Inspect Where Used intelligence"
                            style={{
                              padding: '0.35rem 0.55rem',
                              borderRadius: '4px',
                              backgroundColor: 'var(--admin-surface-subtle)',
                              border: '1px solid var(--admin-border)',
                              color: 'var(--admin-text-primary)',
                              fontSize: '0.72rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.25rem'
                            }}
                          >
                            <Compass size={12} color="var(--admin-brand-cyan)" />
                            <span>Usage</span>
                          </button>

                          <button
                            onClick={() => handleOpenHistory(fact)}
                            title="Inspect version history snapshot tree"
                            style={{
                              padding: '0.35rem 0.55rem',
                              borderRadius: '4px',
                              backgroundColor: 'var(--admin-surface-subtle)',
                              border: '1px solid var(--admin-border)',
                              color: 'var(--admin-brand-cyan)',
                              fontSize: '0.72rem',
                              fontWeight: 600,
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.25rem'
                            }}
                          >
                            <History size={12} />
                            <span>History</span>
                          </button>

                          {canEdit && (
                            <button
                              onClick={() => handleOpenEdit(fact)}
                              title="Edit semantic values and publish new snapshot"
                              style={{
                                padding: '0.35rem 0.65rem',
                                borderRadius: '4px',
                                backgroundColor: 'var(--admin-brand-blue)',
                                border: 'none',
                                color: '#ffffff',
                                fontSize: '0.72rem',
                                fontWeight: 700,
                                cursor: 'pointer',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.25rem'
                              }}
                            >
                              <Edit3 size={12} />
                              <span>Edit</span>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 01. WHERE USED INTELLIGENCE MODAL */}
      {whereUsedFact && whereUsedData && (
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
          zIndex: 9999,
          padding: '1.5rem'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '780px',
            backgroundColor: 'var(--admin-modal-bg)',
            borderRadius: '12px',
            padding: '2rem',
            border: '1.5px solid var(--admin-brand-cyan)',
            maxHeight: '85vh',
            overflowY: 'auto',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
          }}>
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', borderBottom: '1px solid var(--admin-border)', paddingBottom: '0.85rem' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  WHERE USED / USAGE INTELLIGENCE AUDIT
                </div>
                <h2 style={{ fontSize: '1.35rem', color: 'var(--admin-text-primary)', margin: '0.2rem 0 0 0', fontWeight: 800 }}>
                  {whereUsedFact.title}
                </h2>
                <div style={{ fontSize: '0.78rem', color: 'var(--admin-text-dim)', fontFamily: 'monospace', marginTop: '0.15rem' }}>
                  Canonical Key: <strong>{whereUsedFact.key}</strong> • Current Value: <strong>"{whereUsedFact.display_value}"</strong>
                </div>
              </div>

              <button
                onClick={() => {
                  setWhereUsedFact(null);
                  setWhereUsedData(null);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--admin-text-muted)',
                  cursor: 'pointer',
                  padding: '0.25rem'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {/* Overview Summary Box */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: '1rem',
              marginBottom: '1.5rem',
              backgroundColor: 'var(--admin-surface-subtle)',
              padding: '1rem',
              borderRadius: '8px',
              border: '1px solid var(--admin-border)'
            }}>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', textTransform: 'uppercase', fontWeight: 700 }}>Live Pages / Locations</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--admin-brand-green)' }}>{whereUsedData.liveConsumersCount}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', textTransform: 'uppercase', fontWeight: 700 }}>Status</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: whereUsedData.liveConsumersCount > 0 ? 'var(--admin-brand-green)' : 'var(--admin-text-muted)', marginTop: '0.25rem' }}>
                  {whereUsedData.liveConsumersCount > 0 ? 'LIVE_IN_PRODUCTION' : 'NO_PUBLIC_CONSUMER'}
                </div>
              </div>
            </div>

            {/* Usage Details List */}
            {whereUsedData.usages.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--admin-text-muted)' }}>
                <HelpCircle size={24} style={{ marginBottom: '0.5rem', color: 'var(--admin-text-dim)' }} />
                <div style={{ fontWeight: 700 }}>No website consumers detected for this canonical key.</div>
                <div style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>This fact is registered in MySQL but is not currently consumed in website templates.</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--admin-text-primary)', marginBottom: '0.25rem' }}>
                  Tracked Consumers & Integration Points:
                </div>

                {whereUsedData.usages.map((usage, idx) => {
                  const verifyLinks = resolveVerifiableRoutes(usage.route);
                  return (
                  <div
                    key={idx}
                    style={{
                      padding: '1rem',
                      borderRadius: '8px',
                      backgroundColor: usage.migrationState === 'MIGRATED_LIVE' ? 'rgba(16, 185, 129, 0.08)' : 'var(--admin-surface-subtle)',
                      border: usage.migrationState === 'MIGRATED_LIVE' ? '1.5px solid var(--admin-brand-green)' : '1px solid var(--admin-border-subtle)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem', marginBottom: '0.45rem' }}>
                      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>
                          {usage.pageTitle}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)', fontFamily: 'monospace' }}>
                          ({usage.route})
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        {verifyLinks.map((target) => (
                          <a
                            key={target.href}
                            href={target.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={`Open ${target.href} in a new tab to verify live`}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              fontSize: '0.72rem',
                              fontWeight: 700,
                              padding: '0.2rem 0.55rem',
                              borderRadius: '4px',
                              backgroundColor: 'rgba(6, 182, 212, 0.12)',
                              border: '1px solid var(--admin-brand-cyan)',
                              color: 'var(--admin-brand-cyan)',
                              textDecoration: 'none'
                            }}
                          >
                            <span>{verifyLinks.length > 1 ? `Open ${target.label}` : 'Open live page'}</span>
                            <ExternalLink size={11} />
                          </a>
                        ))}

                        <span style={{
                          fontSize: '0.68rem',
                          fontWeight: 800,
                          padding: '0.15rem 0.45rem',
                          borderRadius: '4px',
                          backgroundColor: usage.migrationState === 'MIGRATED_LIVE' ? 'var(--admin-status-success-bg)' : 'var(--admin-status-warning-bg)',
                          color: usage.migrationState === 'MIGRATED_LIVE' ? 'var(--admin-status-success-text)' : 'var(--admin-status-warning-text)'
                        }}>
                          {usage.migrationState}
                        </span>
                      </div>
                    </div>

                    <div style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: 'var(--admin-brand-cyan)', marginBottom: '0.35rem' }}>
                      {usage.component} › {usage.section}
                    </div>

                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                      {usage.detail}
                    </div>
                  </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 02. EDIT / PUBLISH MODAL */}
      {editingFact && editFormData && (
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
          zIndex: 9999,
          padding: '1.5rem'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '780px',
            backgroundColor: 'var(--admin-modal-bg)',
            borderRadius: '12px',
            padding: '2rem',
            border: '1.5px solid var(--admin-brand-blue)',
            maxHeight: '90vh',
            overflowY: 'auto',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
          }}>
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', borderBottom: '1px solid var(--admin-border)', paddingBottom: '1rem' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                  SEMANTIC BUSINESS FACT EDITOR
                </div>
                <h2 style={{ fontSize: '1.35rem', color: 'var(--admin-text-primary)', margin: '0.2rem 0 0 0', fontWeight: 800 }}>
                  {editingFact.title}
                </h2>
                <div style={{ fontSize: '0.78rem', color: 'var(--admin-text-dim)', fontFamily: 'monospace', marginTop: '0.2rem' }}>
                  key: {editingFact.key} (Current v{editingFact.version})
                </div>
              </div>

              <button
                onClick={() => {
                  setEditingFact(null);
                  setEditFormData(null);
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--admin-text-muted)',
                  cursor: 'pointer',
                  padding: '0.25rem'
                }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveFact} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Dynamic Live Preview Box */}
              <div style={{
                backgroundColor: 'var(--admin-surface-subtle)',
                border: '1.5px dashed var(--admin-brand-cyan)',
                borderRadius: '8px',
                padding: '1.25rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Live Computed Display Preview (React Output)
                  </div>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--admin-text-primary)', marginTop: '0.2rem' }}>
                    {previewDisplayValue || <span style={{ color: 'var(--admin-text-dim)', fontStyle: 'italic' }}>[Empty Value]</span>}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)', marginTop: '0.2rem' }}>
                    Unit: <strong>{editFormData.unit || 'None'}</strong> • Target Version: <strong>v{editingFact.version + 1}</strong>
                  </div>
                </div>

                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', marginBottom: '0.2rem' }}>Publication Target:</div>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    padding: '0.25rem 0.6rem',
                    borderRadius: '4px',
                    backgroundColor: editFormData.status === 'PUBLISHED' ? 'var(--admin-status-success-bg)' : 'var(--admin-status-warning-bg)',
                    color: editFormData.status === 'PUBLISHED' ? 'var(--admin-status-success-text)' : 'var(--admin-status-warning-text)'
                  }}>
                    {editFormData.status}
                  </span>
                </div>
              </div>

              {/* Blast Radius & Where-Used Impact Banner */}
              {(() => {
                const usage = getFactUsage(editingFact.key);
                return (
                  <div style={{
                    backgroundColor: 'var(--admin-surface)',
                    border: '1px solid var(--admin-border)',
                    borderRadius: '8px',
                    padding: '1rem'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <Compass size={14} color="var(--admin-brand-cyan)" />
                        <span style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', textTransform: 'uppercase' }}>
                          Blast Radius & Where Used Impact
                        </span>
                      </div>
                      <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--admin-text-dim)' }}>
                        {usage.liveConsumersCount} Live {usage.liveConsumersCount === 1 ? 'Consumer' : 'Consumers'}
                      </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.75rem' }}>
                      {usage.usages.map((u, idx) => {
                        const verifyLinks = resolveVerifiableRoutes(u.route);
                        return (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 0.55rem', backgroundColor: 'var(--admin-surface-subtle)', borderRadius: '4px' }}>
                          <div style={{ minWidth: 0 }}>
                            <strong style={{ color: 'var(--admin-text-primary)' }}>{u.pageTitle}</strong>
                            <span style={{ color: 'var(--admin-text-dim)', marginLeft: '0.35rem' }}>({u.component.split('/').pop()} › {u.section})</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexShrink: 0 }}>
                            {verifyLinks[0] && (
                              <a
                                href={verifyLinks[0].href}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={`Open ${verifyLinks[0].href} in a new tab`}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.25rem',
                                  fontSize: '0.68rem',
                                  fontWeight: 700,
                                  color: 'var(--admin-brand-cyan)',
                                  textDecoration: 'none'
                                }}
                              >
                                <span>{u.route}</span>
                                <ExternalLink size={10} />
                              </a>
                            )}
                            <span style={{
                              fontSize: '0.65rem',
                              fontWeight: 800,
                              padding: '0.1rem 0.4rem',
                              borderRadius: '3px',
                              backgroundColor: u.migrationState === 'MIGRATED_LIVE' ? 'var(--admin-status-success-bg)' : 'var(--admin-status-warning-bg)',
                              color: u.migrationState === 'MIGRATED_LIVE' ? 'var(--admin-status-success-text)' : 'var(--admin-status-warning-text)'
                            }}>
                              {u.migrationState === 'MIGRATED_LIVE' ? 'LIVE CONSUMER' : 'CANDIDATE TARGET'}
                            </span>
                          </div>
                        </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}

              {/* Title & Category */}
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
                    Fact Title / Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.title || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, title: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-input-bg)',
                      border: '1px solid var(--admin-input-border)',
                      color: 'var(--admin-input-text)',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
                    Category / Domain *
                  </label>
                  <input
                    type="text"
                    required
                    value={editFormData.category || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-input-bg)',
                      border: '1px solid var(--admin-input-border)',
                      color: 'var(--admin-input-text)',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>
              </div>

              {/* Semantic Breakdown */}
              <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-brand-blue)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                  Semantic Anatomy (Preserves Numeric Integrity)
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '0.75rem' }}>
                  {/* Raw Numeric */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: 'var(--admin-text-muted)', marginBottom: '0.25rem' }}>
                      Raw Numeric
                    </label>
                    <input
                      type="number"
                      step="any"
                      placeholder="e.g. 7290"
                      value={editFormData.raw_numeric !== null && editFormData.raw_numeric !== undefined ? editFormData.raw_numeric : ''}
                      onChange={(e) => setEditFormData({ ...editFormData, raw_numeric: e.target.value === '' ? null : Number(e.target.value) })}
                      style={{
                        width: '100%',
                        padding: '0.45rem 0.65rem',
                        borderRadius: '6px',
                        backgroundColor: 'var(--admin-input-bg)',
                        border: '1px solid var(--admin-input-border)',
                        color: 'var(--admin-input-text)',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>

                  {/* Prefix */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: 'var(--admin-text-muted)', marginBottom: '0.25rem' }}>
                      Prefix (e.g. $)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. $"
                      value={editFormData.prefix || ''}
                      onChange={(e) => setEditFormData({ ...editFormData, prefix: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.45rem 0.65rem',
                        borderRadius: '6px',
                        backgroundColor: 'var(--admin-input-bg)',
                        border: '1px solid var(--admin-input-border)',
                        color: 'var(--admin-input-text)',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>

                  {/* Qualifier */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: 'var(--admin-text-muted)', marginBottom: '0.25rem' }}>
                      Qualifier (e.g. &gt;)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. >"
                      value={editFormData.qualifier || ''}
                      onChange={(e) => setEditFormData({ ...editFormData, qualifier: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.45rem 0.65rem',
                        borderRadius: '6px',
                        backgroundColor: 'var(--admin-input-bg)',
                        border: '1px solid var(--admin-input-border)',
                        color: 'var(--admin-input-text)',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>

                  {/* Suffix */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: 'var(--admin-text-muted)', marginBottom: '0.25rem' }}>
                      Suffix (e.g. +, %)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. +"
                      value={editFormData.suffix || ''}
                      onChange={(e) => setEditFormData({ ...editFormData, suffix: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.45rem 0.65rem',
                        borderRadius: '6px',
                        backgroundColor: 'var(--admin-input-bg)',
                        border: '1px solid var(--admin-input-border)',
                        color: 'var(--admin-input-text)',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>

                  {/* Unit */}
                  <div>
                    <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: 'var(--admin-text-muted)', marginBottom: '0.25rem' }}>
                      Unit (e.g. Projects)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Projects"
                      value={editFormData.unit || ''}
                      onChange={(e) => setEditFormData({ ...editFormData, unit: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.45rem 0.65rem',
                        borderRadius: '6px',
                        backgroundColor: 'var(--admin-input-bg)',
                        border: '1px solid var(--admin-input-border)',
                        color: 'var(--admin-input-text)',
                        fontSize: '0.85rem'
                      }}
                    />
                  </div>
                </div>

                {/* Manual Display Override */}
                <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--admin-border-subtle)' }}>
                  <label style={{ display: 'block', fontSize: '0.7rem', fontWeight: 700, color: 'var(--admin-brand-gold)', marginBottom: '0.25rem' }}>
                    Manual Display Override (Optional — only for irregular non-numeric text like "ISO 9001:2015")
                  </label>
                  <input
                    type="text"
                    placeholder="Leave empty to use computed semantic display"
                    value={editFormData.display_override || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, display_override: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.45rem 0.65rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-input-bg)',
                      border: '1px solid var(--admin-input-border)',
                      color: 'var(--admin-input-text)',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>
              </div>

              {/* Status, Risk, Owner, Verification */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
                {/* Publication Status */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
                    Publication Lifecycle Status *
                  </label>
                  <select
                    value={editFormData.status || 'PUBLISHED'}
                    onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value as any })}
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-input-bg)',
                      border: '1px solid var(--admin-input-border)',
                      color: 'var(--admin-input-text)',
                      fontSize: '0.85rem',
                      fontWeight: 600
                    }}
                  >
                    <option value="PUBLISHED">PUBLISHED (Live on Public API)</option>
                    <option value="DRAFT">DRAFT (Internal only - hidden from public)</option>
                    <option value="IN_REVIEW">IN_REVIEW (Executive review pending)</option>
                    <option value="ARCHIVED">ARCHIVED</option>
                  </select>
                </div>

                {/* Risk Level */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
                    Risk Level *
                  </label>
                  <select
                    value={editFormData.risk_level || 'HIGH'}
                    onChange={(e) => setEditFormData({ ...editFormData, risk_level: e.target.value as any })}
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-input-bg)',
                      border: '1px solid var(--admin-input-border)',
                      color: 'var(--admin-input-text)',
                      fontSize: '0.85rem',
                      fontWeight: 600
                    }}
                  >
                    <option value="LOW">LOW</option>
                    <option value="MEDIUM">MEDIUM</option>
                    <option value="HIGH">HIGH</option>
                    <option value="CRITICAL">CRITICAL</option>
                  </select>
                </div>

                {/* Owner */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
                    Business Owner / Stakeholder
                  </label>
                  <input
                    type="text"
                    value={editFormData.owner || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, owner: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-input-bg)',
                      border: '1px solid var(--admin-input-border)',
                      color: 'var(--admin-input-text)',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>

                {/* Last Verified Date */}
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
                    Last Verified Date
                  </label>
                  <input
                    type="date"
                    value={editFormData.last_verified || ''}
                    onChange={(e) => setEditFormData({ ...editFormData, last_verified: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-input-bg)',
                      border: '1px solid var(--admin-input-border)',
                      color: 'var(--admin-input-text)',
                      fontSize: '0.85rem'
                    }}
                  />
                </div>
              </div>

              {/* Verification Source */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.35rem' }}>
                  Authoritative Verification Source / Audit Reference
                </label>
                <input
                  type="text"
                  placeholder="e.g. ERP Finance Registry, MSA Records, ISO Audit #ISMS-22104"
                  value={editFormData.verification_source || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, verification_source: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg)',
                    border: '1px solid var(--admin-input-border)',
                    color: 'var(--admin-input-text)',
                    fontSize: '0.85rem'
                  }}
                />
              </div>

              {/* Change Summary */}
              <div>
                <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', marginBottom: '0.35rem' }}>
                  Mandatory Change Summary (Recorded in Forensic Audit Trail & Version Snapshot) *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Describe reason for this metric update..."
                  value={editFormData.change_summary || ''}
                  onChange={(e) => setEditFormData({ ...editFormData, change_summary: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-input-bg)',
                    border: '1.5px solid var(--admin-border-accent)',
                    color: 'var(--admin-input-text)',
                    fontSize: '0.85rem',
                    fontWeight: 600
                  }}
                />
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--admin-border)' }}>
                <button
                  type="button"
                  onClick={() => {
                    setEditingFact(null);
                    setEditFormData(null);
                  }}
                  style={{
                    padding: '0.55rem 1rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-surface-subtle)',
                    border: '1px solid var(--admin-border)',
                    color: 'var(--admin-text-secondary)',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    padding: '0.55rem 1.25rem',
                    borderRadius: '6px',
                    backgroundColor: 'var(--admin-brand-blue)',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '0.85rem',
                    fontWeight: 800,
                    cursor: isSubmitting ? 'wait' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.4rem'
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw size={14} className="admin-spin" />
                      <span>Publishing Transaction...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 size={14} />
                      <span>Publish Fact & Snapshot v{editingFact.version + 1}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 03. VERSION HISTORY MODAL */}
      {historyFact && (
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
          zIndex: 9999,
          padding: '1.5rem'
        }}>
          <div style={{
            width: '100%',
            maxWidth: '720px',
            backgroundColor: 'var(--admin-modal-bg)',
            borderRadius: '12px',
            padding: '2rem',
            border: '1.5px solid var(--admin-brand-cyan)',
            maxHeight: '85vh',
            overflowY: 'auto',
            boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
          }}>
            {/* Modal Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', borderBottom: '1px solid var(--admin-border)', paddingBottom: '0.75rem' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)', fontWeight: 800, textTransform: 'uppercase' }}>
                  FORENSIC VERSION TREE & REVISION AUDIT
                </div>
                <h2 style={{ fontSize: '1.3rem', color: 'var(--admin-text-primary)', margin: '0.2rem 0 0 0', fontWeight: 800 }}>
                  {historyFact.title}
                </h2>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)', fontFamily: 'monospace' }}>
                  key: {historyFact.key} • Active Live: v{historyFact.version}
                </div>
              </div>

              <button
                onClick={() => setHistoryFact(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--admin-text-muted)',
                  cursor: 'pointer',
                  padding: '0.25rem'
                }}
              >
                <X size={20} />
              </button>
            </div>

            {isLoadingHistory ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--admin-text-muted)' }}>
                <RefreshCw size={20} className="admin-spin" style={{ marginBottom: '0.5rem' }} />
                <div>Retrieving version snapshot history...</div>
              </div>
            ) : historySnapshots.length === 0 ? (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--admin-text-muted)' }}>
                No prior version snapshots recorded for this fact.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {historySnapshots.map((snapshot) => {
                  const isCurrent = snapshot.version_number === historyFact.version;

                  return (
                    <div
                      key={snapshot.id || snapshot.version_number}
                      style={{
                        padding: '1rem 1.25rem',
                        borderRadius: '8px',
                        backgroundColor: isCurrent ? 'rgba(0, 69, 147, 0.2)' : 'var(--admin-surface-subtle)',
                        border: isCurrent ? '1.5px solid var(--admin-brand-blue)' : '1px solid var(--admin-border-subtle)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <span style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>
                            Version {snapshot.version_number}
                          </span>
                          {isCurrent && (
                            <span style={{ fontSize: '0.68rem', fontWeight: 800, padding: '0.15rem 0.45rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                              ACTIVE PUBLISHED
                            </span>
                          )}
                        </div>

                        <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)' }}>
                          {snapshot.created_at}
                        </div>
                      </div>

                      {/* Display Value Snapshot */}
                      <div style={{
                        fontSize: '0.88rem',
                        fontFamily: 'monospace',
                        color: 'var(--admin-text-primary)',
                        backgroundColor: 'var(--admin-surface-nested)',
                        padding: '0.5rem 0.75rem',
                        borderRadius: '4px',
                        marginBottom: '0.4rem',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}>
                        <span>Value Snapshot: <strong>"{snapshot.value_snapshot}"</strong></span>
                        {snapshot.raw_numeric !== null && snapshot.raw_numeric !== undefined && (
                          <span style={{ color: 'var(--admin-brand-cyan)', fontSize: '0.75rem' }}>
                            raw_numeric: {snapshot.raw_numeric}
                          </span>
                        )}
                      </div>

                      {/* Change summary & Actor */}
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', display: 'flex', justifyContent: 'space-between' }}>
                        <span>Change summary: <em>{snapshot.change_summary || 'No summary specified'}</em></span>
                        <span>Modified by: <strong style={{ color: 'var(--admin-text-secondary)' }}>{snapshot.modified_by || 'Admin'}</strong></span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
