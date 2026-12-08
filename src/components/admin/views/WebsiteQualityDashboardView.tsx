import React, { useState, useEffect } from 'react';
import { 
  Play, 
  RefreshCw, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  History, 
  Search, 
  SlidersHorizontal, 
  FileText, 
  Layers, 
  Smartphone, 
  Compass, 
  ShieldCheck, 
  Globe, 
  ExternalLink,
  ChevronRight,
  Info,
  Clock,
  Sparkles,
  GitCompare,
  ArrowRight,
  Activity,
  Check,
  Loader2
} from 'lucide-react';
import { 
  ScanRecord, 
  ScanResultViolation, 
  CategoryScore,
  ExecutionProgress,
  ExecutionCategoryState
} from '../../../data/qualityControlTypes';

export interface WebsiteRouteItem {
  path: string;
  name: string;
  category: string;
  isIndexable: boolean;
  lifecycleStatus?: 'DEVELOPER_COMPLETE' | 'CONTENT_QA' | 'DESIGN_QA' | 'APPROVED';
  ownerRole?: string;
  lastReviewedDate?: string;
}

const CATEGORY_OPTIONS = [
  { id: 'content', label: 'Content & Em Dash Rule', icon: FileText, desc: 'Zero em dash (—) & text formatting' },
  { id: 'typography', label: 'Typography & Tokens', icon: Layers, desc: 'Font family, weights, and H1 count' },
  { id: 'sentence_case', label: 'Sentence Case', icon: Sparkles, desc: 'Headline sentence casing standard' },
  { id: 'responsive', label: 'Responsive & Viewports', icon: Smartphone, desc: 'Horizontal overflow across 9 viewports' },
  { id: 'buttons', label: 'Buttons & CTAs', icon: Compass, desc: 'Accessible names, focus states & links' },
  { id: 'accessibility', label: 'Accessibility (WCAG 2.1 AA)', icon: ShieldCheck, desc: 'Axe-core automated accessibility audits' },
  { id: 'seo', label: 'SEO & Metadata', icon: Globe, desc: 'Canonical URL, OG tags & meta title/desc' },
  { id: 'routes', label: 'Routes & Navigation', icon: ExternalLink, desc: 'Link resolution and 200 HTTP codes' },
  { id: 'design_tokens', label: 'Design Tokens', icon: SlidersHorizontal, desc: 'CSS variables and brand colors' },
  { id: 'runtime', label: 'Runtime & Errors', icon: AlertTriangle, desc: 'Console errors & unhandled exceptions' }
];

import { ALL_WEBSITE_ROUTES } from '../../../../tests/config/pageRegistry';
import { WEBSITE_QUALITY_RULES } from '../../../../tests/config/websiteQualityRules';

export const WebsiteQualityDashboardView: React.FC = () => {
  // Navigation & Page State
  const [routes, setRoutes] = useState<WebsiteRouteItem[]>(ALL_WEBSITE_ROUTES as WebsiteRouteItem[]);
  const [selectedRoute, setSelectedRoute] = useState<string>('/');
  const [searchRoute, setSearchRoute] = useState<string>('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(CATEGORY_OPTIONS.map(c => c.id));
  const [lifecycleFilter, setLifecycleFilter] = useState<string>('ALL');
  
  // Scan Execution State
  const [isRunningScan, setIsRunningScan] = useState<boolean>(false);
  const [scanProgress, setScanProgress] = useState<ExecutionProgress>({
    status: 'IDLE',
    targetRoute: '',
    targetName: '',
    isFullScan: false,
    startedAt: 0,
    lastUpdatedAt: 0,
    totalChecks: 0,
    completedChecks: 0,
    passedChecks: 0,
    failedChecks: 0,
    runningChecks: 0,
    pendingChecks: 0,
    currentCategory: '',
    currentCategoryName: '',
    currentTestTitle: '',
    percent: 0,
    categoryProgress: {},
    log: []
  });
  const [activeTab, setActiveTab] = useState<'CURRENT_SCAN' | 'HISTORY' | 'COMPARISON' | 'RULES_SOURCE'>('CURRENT_SCAN');
  
  // Live Timer State (synchronized with backend startedAt)
  const [nowTimestamp, setNowTimestamp] = useState<number>(Date.now());
  
  // History & Result State
  const [history, setHistory] = useState<ScanRecord[]>([]);
  const [currentResult, setCurrentResult] = useState<ScanRecord | null>(null);
  const [selectedViolation, setSelectedViolation] = useState<ScanResultViolation | null>(null);

  // Comparison State
  const [compareScanA, setCompareScanA] = useState<ScanRecord | null>(null);
  const [compareScanB, setCompareScanB] = useState<ScanRecord | null>(null);

  // Filters
  const [filterSeverity, setFilterSeverity] = useState<string>('ALL');
  const [filterCategory, setFilterCategory] = useState<string>('ALL');
  const [showFullScanModal, setShowFullScanModal] = useState<boolean>(false);

  // Load initial data
  useEffect(() => {
    fetchRoutes();
    fetchHistory();
    fetchInitialStatus();
  }, []);

  // Update live clock every second while scan is active
  useEffect(() => {
    let timer: any = null;
    if (isRunningScan || scanProgress.status === 'RUNNING' || scanProgress.status === 'PREPARING') {
      timer = setInterval(() => {
        setNowTimestamp(Date.now());
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRunningScan, scanProgress.status]);

  const fetchInitialStatus = async () => {
    try {
      const res = await fetch('/api/quality/status');
      if (res.ok) {
        const status: ExecutionProgress = await res.json();
        if (status && (status.status === 'RUNNING' || status.status === 'PREPARING')) {
          setScanProgress(status);
          setIsRunningScan(true);
        }
      }
    } catch (e) {
      console.warn('Failed to fetch initial scan status', e);
    }
  };

  const fetchRoutes = async () => {
    try {
      const res = await fetch('/api/quality/routes');
      if (res.ok) {
        const text = await res.text();
        if (text.startsWith('[') || text.startsWith('{')) {
          const data = JSON.parse(text);
          if (Array.isArray(data) && data.length > 0) {
            setRoutes(data);
          }
        }
      }
    } catch (e) {
      console.warn('Failed to load routes from backend API, using client registry fallback', e);
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await fetch('/api/quality/history');
      if (res.ok) {
        const text = await res.text();
        if (text.startsWith('[') || text.startsWith('{')) {
          const data: ScanRecord[] = JSON.parse(text);
          if (Array.isArray(data)) {
            setHistory(data);
            if (data.length > 0 && !currentResult) {
              setCurrentResult(data[0]);
            }
          }
        }
      }
    } catch (e) {
      console.warn('Failed to load history from backend API', e);
    }
  };

  // Poll scan progress when running
  useEffect(() => {
    let interval: any = null;
    if (isRunningScan) {
      interval = setInterval(async () => {
        try {
          const res = await fetch('/api/quality/status');
          if (res.ok) {
            const status: ExecutionProgress = await res.json();
            setScanProgress(status);
            if (status.status === 'COMPLETED' || status.status === 'ERROR') {
              setIsRunningScan(false);
              const historyRes = await fetch('/api/quality/history');
              if (historyRes.ok) {
                const histData: ScanRecord[] = await historyRes.json();
                if (Array.isArray(histData)) {
                  setHistory(histData);
                  if (histData.length > 0) {
                    setCurrentResult(histData[0]);
                  }
                }
              }
            }
          }
        } catch (e) {
          console.warn('Poll error', e);
        }
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunningScan]);

  const handleStartScan = async (isFull: boolean = false) => {
    setIsRunningScan(true);
    setShowFullScanModal(false);
    setSelectedViolation(null);
    
    const targetObj = ALL_WEBSITE_ROUTES.find(r => r.path === selectedRoute);
    const targetName = isFull ? 'All Canonical Routes (62 Pages)' : (targetObj?.name || selectedRoute);

    const initialCats: Record<string, ExecutionCategoryState> = {};
    for (const catId of selectedCategories) {
      const catMeta = CATEGORY_OPTIONS.find(c => c.id === catId);
      initialCats[catId] = {
        id: catId,
        name: catMeta?.label || catId,
        status: 'PENDING',
        total: catId === 'responsive' ? 9 : 1,
        passed: 0,
        failed: 0
      };
    }

    const now = Date.now();
    setScanProgress({
      status: 'PREPARING',
      targetRoute: isFull ? 'All Canonical Routes' : selectedRoute,
      targetName,
      isFullScan: isFull,
      startedAt: now,
      lastUpdatedAt: now,
      totalChecks: 0,
      completedChecks: 0,
      passedChecks: 0,
      failedChecks: 0,
      runningChecks: 0,
      pendingChecks: 0,
      currentCategory: selectedCategories[0] || '',
      currentCategoryName: CATEGORY_OPTIONS.find(c => c.id === selectedCategories[0])?.label || '',
      currentTestTitle: 'Preparing quality check runner...',
      percent: 0,
      categoryProgress: initialCats,
      log: [`Triggering Playwright scan on ${isFull ? 'all routes' : selectedRoute}...`]
    });

    try {
      const res = await fetch('/api/quality/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          routePath: selectedRoute,
          categories: selectedCategories,
          isFullScan: isFull
        })
      });

      const responseText = await res.text();
      let responseData: any = {};
      try {
        if (responseText) {
          responseData = JSON.parse(responseText);
        }
      } catch (e) {
        console.warn('Response was not valid JSON:', responseText);
      }

      if (!res.ok) {
        alert(`Error starting scan: ${responseData.error || responseText || `HTTP ${res.status}`}`);
        setIsRunningScan(false);
      }
    } catch (err: any) {
      alert(`Network error starting scan: ${err.message}`);
      setIsRunningScan(false);
    }
  };

  const toggleCategory = (id: string) => {
    setSelectedCategories(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const selectAllCategories = () => {
    setSelectedCategories(CATEGORY_OPTIONS.map(c => c.id));
  };

  const clearAllCategories = () => {
    setSelectedCategories([]);
  };

  const filteredRoutes = routes.filter(r => 
    r.path.toLowerCase().includes(searchRoute.toLowerCase()) || 
    r.name.toLowerCase().includes(searchRoute.toLowerCase())
  );

  const displayedViolations = (currentResult?.violations || []).filter(v => {
    if (filterSeverity !== 'ALL' && v.severity !== filterSeverity) return false;
    if (filterCategory !== 'ALL' && v.category !== filterCategory) return false;
    return true;
  });

  // Calculate elapsed time formatted mm:ss
  const formatDuration = (ms: number) => {
    if (!ms || ms < 0) return '00:00';
    const totalSecs = Math.floor(ms / 1000);
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isExecutionActive = isRunningScan || scanProgress.status === 'RUNNING' || scanProgress.status === 'PREPARING';
  const elapsedMs = isExecutionActive && scanProgress.startedAt > 0 ? Math.max(0, nowTimestamp - scanProgress.startedAt) : 0;
  const timeSinceLastUpdateSecs = isExecutionActive && scanProgress.lastUpdatedAt > 0 ? Math.floor(Math.max(0, nowTimestamp - scanProgress.lastUpdatedAt)/1000) : 0;
  const isStalled = isExecutionActive && timeSinceLastUpdateSecs >= 15;

  return (
    <div style={{ padding: '0.5rem 0' }}>
      {/* 01. HEADER SECTION */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '1.75rem',
        paddingBottom: '1.25rem',
        borderBottom: '1px solid var(--admin-border)'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
              HexaLearn Website Quality Control
            </h1>
            <span style={{
              fontSize: '0.7rem',
              fontWeight: 800,
              padding: '0.2rem 0.6rem',
              borderRadius: '999px',
              backgroundColor: 'rgba(62, 143, 42, 0.15)',
              color: 'var(--admin-brand-green)',
              border: '1px solid rgba(62, 143, 42, 0.3)'
            }}>
              PLAYWRIGHT AUTOMATION ENGINE
            </span>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.35rem 0 0 0' }}>
            Automated technical, typography, content formatting, accessibility, responsive, and SEO quality gate.
          </p>
        </div>

        {/* Engine Metadata Badge */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1.25rem',
          backgroundColor: 'var(--admin-surface)',
          padding: '0.65rem 1rem',
          borderRadius: '8px',
          border: '1px solid var(--admin-border)',
          fontSize: '0.78rem'
        }}>
          <div>
            <span style={{ color: 'var(--admin-text-dim)', display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', fontWeight: 700 }}>Environment</span>
            <span style={{ fontWeight: 700, color: 'var(--admin-text-primary)' }}>Local Dev (127.0.0.1:5173)</span>
          </div>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--admin-border)' }} />
          <div>
            <span style={{ color: 'var(--admin-text-dim)', display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', fontWeight: 700 }}>Rules Config</span>
            <span style={{ fontWeight: 700, color: 'var(--admin-brand-cyan)' }}>websiteQualityRules.ts</span>
          </div>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--admin-border)' }} />
          <div>
            <span style={{ color: 'var(--admin-text-dim)', display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', fontWeight: 700 }}>Routes Registry</span>
            <span style={{ fontWeight: 700, color: 'var(--admin-brand-green)' }}>62 Registered Pages</span>
          </div>
        </div>
      </div>

      {/* 02. TOP LEVEL SUMMARY CARDS (STRICT SEPARATION: ACTIVE SCAN vs LAST COMPLETED RESULT) */}
      {isExecutionActive ? (
        /* ACTIVE EXECUTION SUMMARY BANNER & CARDS */
        <div style={{ marginBottom: '1.75rem' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0.6rem 1rem',
            backgroundColor: 'rgba(0, 114, 206, 0.12)',
            border: '1px solid rgba(0, 114, 206, 0.3)',
            borderRadius: '8px 8px 0 0',
            fontSize: '0.78rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, color: 'var(--admin-brand-cyan)' }}>
              <span style={{ display: 'inline-block', width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--admin-brand-cyan)', animation: 'pulse 1.5s infinite' }} />
              <span>ACTIVE SCAN IN PROGRESS — REAL-TIME EXECUTION TELEMETRY</span>
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-muted)' }}>
              Historical results hidden during execution to prevent ambiguity
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
            gap: '1rem',
            backgroundColor: 'var(--admin-surface)',
            padding: '1.25rem',
            borderRadius: '0 0 8px 8px',
            border: '1px solid var(--admin-border)',
            borderTop: 'none'
          }}>
            {/* Target Card */}
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Active Target
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--admin-text-primary)', marginTop: '0.35rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                {scanProgress.targetRoute || selectedRoute}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)', marginTop: '0.2rem', fontWeight: 600 }}>
                {scanProgress.targetName || 'Enterprise Target Page'}
              </div>
            </div>

            {/* Execution Status Card */}
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Execution Status
              </div>
              <div style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--admin-brand-cyan)', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Loader2 size={18} className="animate-spin" />
                <span>{scanProgress.status === 'PREPARING' ? 'PREPARING' : 'RUNNING'}</span>
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', marginTop: '0.2rem' }}>
                Playwright Quality Runner
              </div>
            </div>

            {/* Progress Counters Card */}
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Check Progress
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--admin-text-primary)', marginTop: '0.25rem' }}>
                {scanProgress.totalChecks > 0 ? `${scanProgress.completedChecks} / ${scanProgress.totalChecks}` : `${scanProgress.completedChecks} completed`}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)', marginTop: '0.2rem' }}>
                {scanProgress.totalChecks > 0 ? `${scanProgress.percent}% completed` : 'Calculating total...'}
              </div>
            </div>

            {/* Passed/Failed Real-Time Card */}
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Check Results
              </div>
              <div style={{ fontSize: '1.3rem', fontWeight: 900, color: 'var(--admin-brand-green)', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span>{scanProgress.passedChecks} passed</span>
                {scanProgress.failedChecks > 0 && (
                  <span style={{ color: 'var(--admin-status-error-text)' }}>• {scanProgress.failedChecks} failed</span>
                )}
              </div>
              <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', marginTop: '0.2rem' }}>
                {scanProgress.runningChecks} running • {scanProgress.pendingChecks} pending
              </div>
            </div>

            {/* Elapsed Timer Card */}
            <div>
              <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                Elapsed Duration
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: 'var(--admin-text-primary)', marginTop: '0.25rem', fontFamily: 'monospace' }}>
                {formatDuration(elapsedMs)}
              </div>
              <div style={{ fontSize: '0.75rem', color: isStalled ? 'var(--admin-status-warning-text)' : 'var(--admin-text-muted)', marginTop: '0.2rem' }}>
                {isStalled ? `No update for ${timeSinceLastUpdateSecs}s` : `Heartbeat: ${timeSinceLastUpdateSecs}s ago`}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* COMPLETED SCAN RESULTS SUMMARY CARDS */
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '1rem',
          marginBottom: '1.75rem'
        }}>
          {/* Score Card */}
          <div style={{
            backgroundColor: 'var(--admin-surface)',
            borderRadius: '8px',
            padding: '1.25rem',
            border: '1px solid var(--admin-border)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Overall Quality Score
            </div>
            <div style={{ fontSize: '2rem', fontWeight: 900, color: currentResult ? (currentResult.overallScore >= 95 ? 'var(--admin-brand-green)' : currentResult.overallScore >= 80 ? 'var(--admin-brand-gold)' : 'var(--admin-status-error-text)') : 'var(--admin-text-muted)', marginTop: '0.25rem' }}>
              {currentResult ? `${currentResult.overallScore}%` : 'No scan'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', marginTop: '0.25rem' }}>
              {currentResult ? (currentResult.qaReadiness === 'READY' ? '✓ Passing Quality Baseline' : '✕ Requires Remediation') : 'Run scan to calculate'}
            </div>
          </div>

          {/* QA Readiness Gate */}
          <div style={{
            backgroundColor: 'var(--admin-surface)',
            borderRadius: '8px',
            padding: '1.25rem',
            border: '1px solid var(--admin-border)'
          }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              QA Readiness Gate
            </div>
            <div style={{
              fontSize: '1.15rem',
              fontWeight: 800,
              color: currentResult?.qaReadiness === 'READY' ? 'var(--admin-brand-green)' : (currentResult ? 'var(--admin-status-error-text)' : 'var(--admin-text-muted)'),
              marginTop: '0.65rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem'
            }}>
              {currentResult ? (
                currentResult.qaReadiness === 'READY' ? (
                  <>
                    <CheckCircle2 size={18} color="var(--admin-brand-green)" />
                    <span>READY FOR QA</span>
                  </>
                ) : (
                  <>
                    <XCircle size={18} color="var(--admin-status-error-text)" />
                    <span>NOT READY</span>
                  </>
                )
              ) : 'Pending Scan'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', marginTop: '0.35rem' }}>
              {currentResult ? `${currentResult.violations.filter(v => v.severity === 'HIGH' || v.severity === 'CRITICAL').length} High/Critical Issues` : 'No blockers tracked'}
            </div>
          </div>

          {/* Target Scope Card */}
          <div style={{
            backgroundColor: 'var(--admin-surface)',
            borderRadius: '8px',
            padding: '1.25rem',
            border: '1px solid var(--admin-border)'
          }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Target Scanned
            </div>
            <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--admin-text-primary)', marginTop: '0.65rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {currentResult ? currentResult.targetRoute : 'None'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', marginTop: '0.35rem' }}>
              {currentResult?.scanType === 'FULL_WEBSITE' ? 'Full 62 Canonical Routes' : 'Single Page Mode'}
            </div>
          </div>

          {/* Tests Executed */}
          <div style={{
            backgroundColor: 'var(--admin-surface)',
            borderRadius: '8px',
            padding: '1.25rem',
            border: '1px solid var(--admin-border)'
          }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Checks Executed
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--admin-text-primary)', marginTop: '0.35rem' }}>
              {currentResult ? `${currentResult.passedTests} / ${currentResult.totalTests}` : '0/0'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-green)', marginTop: '0.25rem' }}>
              {currentResult ? `${currentResult.passedTests} Passed (${currentResult.failedTests} Failed)` : 'No executions'}
            </div>
          </div>

          {/* Last Scan Time */}
          <div style={{
            backgroundColor: 'var(--admin-surface)',
            borderRadius: '8px',
            padding: '1.25rem',
            border: '1px solid var(--admin-border)'
          }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Last Execution
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--admin-text-primary)', marginTop: '0.65rem' }}>
              {currentResult ? new Date(currentResult.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : 'Never'}
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', marginTop: '0.35rem' }}>
              {currentResult ? `${(currentResult.durationMs/1000).toFixed(1)}s duration` : 'Awaiting trigger'}
            </div>
          </div>
        </div>
      )}

      {/* 03. SCAN CONTROLLER & WORKBENCH */}
      <div style={{
        backgroundColor: 'var(--admin-surface)',
        borderRadius: '8px',
        padding: '1.5rem',
        border: '1px solid var(--admin-border)',
        marginBottom: '2rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.15rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
              Automated Scan Launcher
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--admin-text-muted)', margin: '0.2rem 0 0 0' }}>
              Select a target page and quality categories to execute Playwright validation.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem' }}>
            <button
              onClick={() => setShowFullScanModal(true)}
              disabled={isExecutionActive}
              style={{
                padding: '0.65rem 1rem',
                borderRadius: '6px',
                backgroundColor: 'transparent',
                border: '1px solid var(--admin-brand-gold)',
                color: 'var(--admin-brand-gold)',
                fontSize: '0.82rem',
                fontWeight: 700,
                cursor: isExecutionActive ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                opacity: isExecutionActive ? 0.5 : 1
              }}
            >
              <Globe size={14} />
              <span>Full Website Scan (62 Pages)</span>
            </button>

            <button
              onClick={() => handleStartScan(false)}
              disabled={isExecutionActive || selectedCategories.length === 0}
              style={{
                padding: '0.65rem 1.35rem',
                borderRadius: '6px',
                backgroundColor: isExecutionActive ? 'var(--admin-surface)' : 'var(--admin-brand-green)',
                border: isExecutionActive ? '1px solid var(--admin-brand-cyan)' : 'none',
                color: '#ffffff',
                fontSize: '0.85rem',
                fontWeight: 700,
                cursor: isExecutionActive ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                boxShadow: isExecutionActive ? 'none' : '0 4px 12px rgba(62, 143, 42, 0.35)'
              }}
            >
              {isExecutionActive ? (
                <>
                  <Loader2 size={15} className="animate-spin" color="var(--admin-brand-cyan)" />
                  <span>Quality Gate Running...</span>
                </>
              ) : (
                <>
                  <Play size={15} fill="#ffffff" />
                  <span>Scan Page ({selectedRoute})</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Route Selector & Category Toggles */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '1.5rem', marginTop: '1rem' }}>
          {/* Column 1: Page Picker */}
          <div>
            <label style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem' }}>
              Select Route to Scan
            </label>
            
            <div style={{ position: 'relative', marginBottom: '0.65rem' }}>
              <Search size={14} color="var(--admin-text-dim)" style={{ position: 'absolute', left: '10px', top: '10px' }} />
              <input
                type="text"
                value={searchRoute}
                onChange={(e) => setSearchRoute(e.target.value)}
                disabled={isExecutionActive}
                placeholder="Search 62 canonical pages..."
                style={{
                  width: '100%',
                  padding: '0.55rem 0.75rem 0.55rem 2rem',
                  borderRadius: '6px',
                  backgroundColor: 'var(--admin-bg)',
                  border: '1px solid var(--admin-border)',
                  color: 'var(--admin-text-primary)',
                  fontSize: '0.82rem',
                  opacity: isExecutionActive ? 0.6 : 1
                }}
              />
            </div>

            <div style={{
              maxHeight: '210px',
              overflowY: 'auto',
              border: '1px solid var(--admin-border)',
              borderRadius: '6px',
              backgroundColor: 'var(--admin-bg)',
              opacity: isExecutionActive ? 0.6 : 1
            }}>
              {filteredRoutes.map((r) => (
                <div
                  key={r.path}
                  onClick={() => !isExecutionActive && setSelectedRoute(r.path)}
                  style={{
                    padding: '0.55rem 0.75rem',
                    fontSize: '0.8rem',
                    borderBottom: '1px solid var(--admin-border)',
                    cursor: isExecutionActive ? 'not-allowed' : 'pointer',
                    backgroundColor: selectedRoute === r.path ? 'rgba(0, 69, 147, 0.3)' : 'transparent',
                    color: selectedRoute === r.path ? 'var(--admin-brand-cyan)' : 'var(--admin-text-primary)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                  }}
                >
                  <div>
                    <div style={{ fontWeight: selectedRoute === r.path ? 700 : 500 }}>{r.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)' }}>{r.path}</div>
                  </div>
                  <span style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface)', color: 'var(--admin-text-muted)' }}>
                    {r.category}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 2: Quality Category Matrix */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <label style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase' }}>
                Select Quality Categories ({selectedCategories.length} / {CATEGORY_OPTIONS.length})
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.75rem' }}>
                <button disabled={isExecutionActive} onClick={selectAllCategories} style={{ background: 'none', border: 'none', color: 'var(--admin-brand-cyan)', cursor: isExecutionActive ? 'not-allowed' : 'pointer', fontWeight: 600 }}>Select All</button>
                <span style={{ color: 'var(--admin-border)' }}>|</span>
                <button disabled={isExecutionActive} onClick={clearAllCategories} style={{ background: 'none', border: 'none', color: 'var(--admin-text-dim)', cursor: isExecutionActive ? 'not-allowed' : 'pointer', fontWeight: 600 }}>Clear</button>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.6rem' }}>
              {CATEGORY_OPTIONS.map((cat) => {
                const IconComponent = cat.icon;
                const isSelected = selectedCategories.includes(cat.id);
                return (
                  <div
                    key={cat.id}
                    onClick={() => !isExecutionActive && toggleCategory(cat.id)}
                    style={{
                      padding: '0.65rem 0.85rem',
                      borderRadius: '6px',
                      border: isSelected ? '1px solid var(--admin-brand-blue)' : '1px solid var(--admin-border)',
                      backgroundColor: isSelected ? 'rgba(0, 69, 147, 0.15)' : 'var(--admin-bg)',
                      cursor: isExecutionActive ? 'not-allowed' : 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.65rem',
                      transition: 'all 0.15s ease',
                      opacity: isExecutionActive ? 0.7 : 1
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={isSelected}
                      disabled={isExecutionActive}
                      onChange={() => {}}
                      style={{ cursor: isExecutionActive ? 'not-allowed' : 'pointer' }}
                    />
                    <IconComponent size={16} color={isSelected ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: isSelected ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)' }}>
                        {cat.label}
                      </div>
                      <div style={{ fontSize: '0.68rem', color: 'var(--admin-text-dim)' }}>
                        {cat.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* REDESIGNED EXECUTION MONITOR PANEL */}
        {isExecutionActive && (
          <div style={{
            marginTop: '1.75rem',
            padding: '1.5rem',
            borderRadius: '8px',
            backgroundColor: 'var(--admin-bg)',
            border: '1px solid var(--admin-brand-blue)',
            boxShadow: '0 8px 24px rgba(0, 69, 147, 0.2)'
          }}>
            {/* Header/Active Check */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <span style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    backgroundColor: scanProgress.status === 'PREPARING' ? 'rgba(255, 179, 0, 0.15)' : 'rgba(0, 114, 206, 0.2)',
                    color: scanProgress.status === 'PREPARING' ? 'var(--admin-brand-gold)' : 'var(--admin-brand-cyan)',
                    border: '1px solid rgba(0, 114, 206, 0.3)'
                  }}>
                    <Loader2 size={12} className="animate-spin" />
                    <span>{scanProgress.status === 'PREPARING' ? 'PREPARING QUALITY CHECKS' : 'QUALITY GATE RUNNING'}</span>
                  </span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>
                    {scanProgress.targetName || 'Enterprise Homepage'} ({scanProgress.targetRoute || selectedRoute})
                  </span>
                </div>

                <div style={{ marginTop: '0.5rem', fontSize: '0.82rem', color: 'var(--admin-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Activity size={14} color="var(--admin-brand-cyan)" />
                  <span style={{ fontWeight: 600 }}>Currently Checking:</span>
                  <span style={{ color: 'var(--admin-brand-cyan)', fontWeight: 700 }}>
                    {scanProgress.currentCategoryName || 'Discovering Suites'}
                  </span>
                  {scanProgress.currentTestTitle && (
                    <span style={{ color: 'var(--admin-text-muted)', fontSize: '0.78rem' }}>
                      — {scanProgress.currentTestTitle}
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Count Badge */}
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '1.15rem', fontWeight: 900, color: 'var(--admin-text-primary)' }}>
                  {scanProgress.totalChecks > 0 ? `${scanProgress.completedChecks} of ${scanProgress.totalChecks} checks completed` : 'Preparing checks...'}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--admin-text-muted)', marginTop: '0.2rem' }}>
                  <span style={{ color: 'var(--admin-brand-green)', fontWeight: 700 }}>{scanProgress.passedChecks} passed</span> • <span style={{ color: scanProgress.failedChecks > 0 ? 'var(--admin-status-error-text)' : 'var(--admin-text-muted)', fontWeight: scanProgress.failedChecks > 0 ? 700 : 400 }}>{scanProgress.failedChecks} failed</span> • <span style={{ color: 'var(--admin-brand-cyan)' }}>{scanProgress.runningChecks} running</span> • <span>{scanProgress.pendingChecks} pending</span>
                </div>
              </div>
            </div>

            {/* Visual Progress Bar (Secondary) */}
            <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--admin-surface)', borderRadius: '999px', overflow: 'hidden', position: 'relative' }}>
              <div style={{
                width: `${scanProgress.percent || (scanProgress.status === 'PREPARING' ? 5 : 10)}%`,
                height: '100%',
                backgroundColor: scanProgress.failedChecks > 0 ? 'var(--admin-brand-gold)' : 'var(--admin-brand-cyan)',
                transition: 'width 0.4s ease'
              }} />
            </div>

            {/* Heartbeat/Stall Alert */}
            <div style={{ marginTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.72rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: isStalled ? 'var(--admin-status-warning-text)' : 'var(--admin-text-dim)' }}>
                <Clock size={12} />
                <span>Started {scanProgress.startedAt ? new Date(scanProgress.startedAt).toLocaleTimeString() : 'now'} • Elapsed {formatDuration(elapsedMs)}</span>
              </div>
              <div style={{ color: isStalled ? 'var(--admin-status-warning-text)' : 'var(--admin-text-dim)', fontWeight: isStalled ? 700 : 500 }}>
                {isStalled ? `⚠️ No progress update for ${timeSinceLastUpdateSecs}s (Playwright worker active)` : `Last update ${timeSinceLastUpdateSecs}s ago`}
              </div>
            </div>

            {/* Live Category Execution Pipeline Grid */}
            <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid var(--admin-border)' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>
                Category Execution Pipeline ({Object.keys(scanProgress.categoryProgress || {}).length} configured suites)
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.65rem' }}>
                {CATEGORY_OPTIONS.filter(c => selectedCategories.includes(c.id)).map(cat => {
                  const catState = scanProgress.categoryProgress[cat.id] || {
                    id: cat.id,
                    name: cat.label,
                    status: 'PENDING',
                    total: cat.id === 'responsive' ? 9 : 1,
                    passed: 0,
                    failed: 0
                  };

                  const isCurrent = scanProgress.currentCategory === cat.id;
                  const isComplete = catState.status === 'COMPLETED';
                  const isFailed = catState.status === 'FAILED';
                  const isRunning = catState.status === 'RUNNING' || isCurrent;

                  return (
                    <div
                      key={cat.id}
                      style={{
                        padding: '0.65rem 0.85rem',
                        borderRadius: '6px',
                        backgroundColor: 'var(--admin-surface)',
                        border: isRunning 
                          ? '1px solid var(--admin-brand-cyan)' 
                          : (isFailed 
                            ? '1px solid var(--admin-status-error-text)' 
                            : (isComplete 
                              ? '1px solid rgba(62, 143, 42, 0.4)' 
                              : '1px solid var(--admin-border)')),
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
                        {isComplete && <CheckCircle2 size={15} color="var(--admin-brand-green)" style={{ flexShrink: 0 }} />}
                        {isFailed && <XCircle size={15} color="var(--admin-status-error-text)" style={{ flexShrink: 0 }} />}
                        {isRunning && <Loader2 size={15} className="animate-spin" color="var(--admin-brand-cyan)" style={{ flexShrink: 0 }} />}
                        {!isComplete && !isFailed && !isRunning && <span style={{ width: '15px', height: '15px', borderRadius: '50%', border: '1px solid var(--admin-border)', display: 'inline-block', flexShrink: 0 }} />}
                        
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: '0.78rem', fontWeight: 700, color: isRunning ? 'var(--admin-brand-cyan)' : 'var(--admin-text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {cat.label}
                          </div>
                          <div style={{ fontSize: '0.68rem', color: 'var(--admin-text-dim)' }}>
                            {isComplete ? `${catState.passed}/${catState.total} passed` : (isFailed ? `${catState.passed}/${catState.total} (${catState.failed} failed)` : (isRunning ? 'Executing...' : 'Pending in queue'))}
                          </div>
                        </div>
                      </div>

                      <span style={{
                        fontSize: '0.65rem',
                        fontWeight: 800,
                        padding: '0.15rem 0.45rem',
                        borderRadius: '4px',
                        textTransform: 'uppercase',
                        backgroundColor: isComplete ? 'rgba(62, 143, 42, 0.15)' : (isFailed ? 'rgba(235, 87, 87, 0.15)' : (isRunning ? 'rgba(0, 114, 206, 0.15)' : 'var(--admin-bg)')),
                        color: isComplete ? 'var(--admin-brand-green)' : (isFailed ? 'var(--admin-status-error-text)' : (isRunning ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'))
                      }}>
                        {isComplete ? 'Complete' : (isFailed ? 'Failed' : (isRunning ? 'Running' : 'Pending'))}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Execution Log Terminal */}
            {scanProgress.log && scanProgress.log.length > 0 && (
              <div style={{
                marginTop: '1rem',
                padding: '0.65rem 0.85rem',
                borderRadius: '6px',
                backgroundColor: 'var(--admin-surface)',
                border: '1px solid var(--admin-border)',
                fontFamily: 'monospace',
                fontSize: '0.72rem',
                color: 'var(--admin-text-muted)',
                maxHeight: '75px',
                overflowY: 'auto'
              }}>
                <div style={{ color: 'var(--admin-brand-cyan)', fontWeight: 700, marginBottom: '0.2rem' }}>$ playwright test --reporter=list,json</div>
                {scanProgress.log.slice(-3).map((l, idx) => (
                  <div key={idx} style={{ color: l.includes('Error') || l.includes('FAIL') ? 'var(--admin-status-error-text)' : 'var(--admin-text-muted)' }}>
                    &gt; {l}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* 04. RESULTS/HISTORY/COMPARISON TABS */}
      <div style={{
        display: 'flex',
        gap: '0.5rem',
        borderBottom: '1px solid var(--admin-border)',
        marginBottom: '1.5rem'
      }}>
        <button
          onClick={() => setActiveTab('CURRENT_SCAN')}
          style={{
            padding: '0.65rem 1.25rem',
            backgroundColor: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'CURRENT_SCAN' ? '2px solid var(--admin-brand-cyan)' : '2px solid transparent',
            color: activeTab === 'CURRENT_SCAN' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}
        >
          <Layers size={14} />
          <span>{isExecutionActive ? 'Current Execution Breakdown' : 'Current Scan Breakdown'}</span>
        </button>

        <button
          onClick={() => setActiveTab('HISTORY')}
          style={{
            padding: '0.65rem 1.25rem',
            backgroundColor: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'HISTORY' ? '2px solid var(--admin-brand-cyan)' : '2px solid transparent',
            color: activeTab === 'HISTORY' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}
        >
          <History size={14} />
          <span>Scan History ({history.length})</span>
        </button>

        <button
          onClick={() => {
            setActiveTab('COMPARISON');
            if (history.length >= 2) {
              setCompareScanA(history[1]);
              setCompareScanB(history[0]);
            }
          }}
          style={{
            padding: '0.65rem 1.25rem',
            backgroundColor: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'COMPARISON' ? '2px solid var(--admin-brand-cyan)' : '2px solid transparent',
            color: activeTab === 'COMPARISON' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
            fontWeight: 700,
            fontSize: '0.85rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem'
          }}
        >
          <GitCompare size={14} />
          <span>Compare Scans</span>
        </button>
      </div>

      {/* TAB CONTENT 1: CURRENT SCAN BREAKDOWN */}
      {activeTab === 'CURRENT_SCAN' && (
        isExecutionActive ? (
          /* LIVE EXECUTION BREAKDOWN DURING ACTIVE SCAN */
          <div style={{
            backgroundColor: 'var(--admin-surface)',
            borderRadius: '8px',
            border: '1px solid var(--admin-border)',
            padding: '2.5rem',
            textAlign: 'center',
            marginBottom: '1.75rem'
          }}>
            <Loader2 size={36} className="animate-spin" color="var(--admin-brand-cyan)" style={{ margin: '0 auto 1rem' }} />
            <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>
              Quality Gate Scanning: {scanProgress.targetRoute || selectedRoute}
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', maxWidth: '500px', margin: '0.5rem auto 1rem', lineHeight: 1.6 }}>
              Playwright suites are currently validating quality rules. Completed results and detected violations will appear as checks finalize.
            </p>
            <div style={{ display: 'inline-flex', gap: '1.5rem', padding: '0.6rem 1.25rem', backgroundColor: 'var(--admin-bg)', borderRadius: '6px', border: '1px solid var(--admin-border)', fontSize: '0.8rem' }}>
              <span>Completed: <strong style={{ color: 'var(--admin-text-primary)' }}>{scanProgress.completedChecks} / {scanProgress.totalChecks || '...'}</strong></span>
              <span>Passed: <strong style={{ color: 'var(--admin-brand-green)' }}>{scanProgress.passedChecks}</strong></span>
              <span>Failed: <strong style={{ color: scanProgress.failedChecks > 0 ? 'var(--admin-status-error-text)' : 'var(--admin-text-primary)' }}>{scanProgress.failedChecks}</strong></span>
              <span>Elapsed: <strong style={{ color: 'var(--admin-brand-cyan)', fontFamily: 'monospace' }}>{formatDuration(elapsedMs)}</strong></span>
            </div>
          </div>
        ) : currentResult ? (
          /* FINALIZED SCAN RESULTS */
          <div>
            {/* Category Scores Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '0.85rem',
              marginBottom: '1.75rem'
            }}>
              {currentResult.categories.map((cat) => (
                <div
                  key={cat.category}
                  style={{
                    backgroundColor: 'var(--admin-surface)',
                    padding: '1rem',
                    borderRadius: '6px',
                    border: '1px solid var(--admin-border)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--admin-text-muted)' }}>{cat.name}</span>
                    <span style={{
                      fontSize: '0.9rem',
                      fontWeight: 800,
                      color: cat.score === 100 ? 'var(--admin-brand-green)' : cat.score >= 80 ? 'var(--admin-brand-gold)' : 'var(--admin-status-error-text)'
                    }}>
                      {cat.score}%
                    </span>
                  </div>
                  <div style={{ marginTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--admin-text-dim)' }}>
                    <span>{cat.passedChecks} passed</span>
                    {cat.failedChecks > 0 && <span style={{ color: 'var(--admin-status-error-text)', fontWeight: 700 }}>{cat.failedChecks} failed</span>}
                  </div>
                </div>
              ))}
            </div>

            {/* Issues Table */}
            <div style={{
              backgroundColor: 'var(--admin-surface)',
              borderRadius: '8px',
              border: '1px solid var(--admin-border)',
              padding: '1.25rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
                    Detected Issues ({displayedViolations.length})
                  </h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>
                    Click an issue to inspect selector, observed snippet, and expected rule criteria.
                  </span>
                </div>

                {/* Filters */}
                <div style={{ display: 'flex', gap: '0.65rem' }}>
                  <select
                    value={filterSeverity}
                    onChange={(e) => setFilterSeverity(e.target.value)}
                    style={{
                      padding: '0.4rem 0.65rem',
                      borderRadius: '4px',
                      backgroundColor: 'var(--admin-bg)',
                      border: '1px solid var(--admin-border)',
                      color: 'var(--admin-text-primary)',
                      fontSize: '0.78rem'
                    }}
                  >
                    <option value="ALL">All Severities</option>
                    <option value="CRITICAL">Critical</option>
                    <option value="HIGH">High</option>
                    <option value="MEDIUM">Medium</option>
                    <option value="LOW">Low</option>
                  </select>

                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    style={{
                      padding: '0.4rem 0.65rem',
                      borderRadius: '4px',
                      backgroundColor: 'var(--admin-bg)',
                      border: '1px solid var(--admin-border)',
                      color: 'var(--admin-text-primary)',
                      fontSize: '0.78rem'
                    }}
                  >
                    <option value="ALL">All Categories</option>
                    {Array.from(new Set(currentResult.violations.map(v => v.category))).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {displayedViolations.length === 0 ? (
                <div style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--admin-text-muted)' }}>
                  <CheckCircle2 size={32} color="var(--admin-brand-green)" style={{ margin: '0 auto 0.65rem' }} />
                  <div style={{ fontWeight: 700, color: 'var(--admin-text-primary)' }}>Zero Violations Detected</div>
                  <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>This page passed all executed Quality Gate checks.</div>
                </div>
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--admin-border)', textAlign: 'left', color: 'var(--admin-text-dim)' }}>
                      <th style={{ padding: '0.65rem 0.5rem' }}>RULE ID</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>SEVERITY</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>CATEGORY</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>ELEMENT</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>OBSERVED VALUE</th>
                      <th style={{ padding: '0.65rem 0.5rem' }}>STATUS</th>
                      <th style={{ padding: '0.65rem 0.5rem', textAlign: 'right' }}>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayedViolations.map((v) => (
                      <tr
                        key={v.id}
                        onClick={() => setSelectedViolation(v)}
                        style={{
                          borderBottom: '1px solid var(--admin-border)',
                          cursor: 'pointer',
                          backgroundColor: selectedViolation?.id === v.id ? 'rgba(0, 69, 147, 0.2)' : 'transparent'
                        }}
                      >
                        <td style={{ padding: '0.75rem 0.5rem', fontWeight: 800, color: 'var(--admin-brand-cyan)' }}>{v.ruleId}</td>
                        <td style={{ padding: '0.75rem 0.5rem' }}>
                          <span style={{
                            padding: '0.15rem 0.5rem',
                            borderRadius: '4px',
                            fontSize: '0.68rem',
                            fontWeight: 800,
                            backgroundColor: v.severity === 'CRITICAL' || v.severity === 'HIGH' ? 'var(--admin-status-error-bg)' : 'var(--admin-status-warning-bg)',
                            color: v.severity === 'CRITICAL' || v.severity === 'HIGH' ? 'var(--admin-status-error-text)' : 'var(--admin-status-warning-text)'
                          }}>
                            {v.severity}
                          </span>
                        </td>
                        <td style={{ padding: '0.75rem 0.5rem', color: 'var(--admin-text-muted)' }}>{v.category}</td>
                        <td style={{ padding: '0.75rem 0.5rem', fontFamily: 'monospace', color: 'var(--admin-text-primary)' }}>{v.element}</td>
                        <td style={{ padding: '0.75rem 0.5rem', color: 'var(--admin-text-secondary)', maxWidth: '300px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {v.observed}
                        </td>
                        <td style={{ padding: '0.75rem 0.5rem' }}>
                          <span style={{ color: 'var(--admin-brand-gold)', fontWeight: 700, fontSize: '0.72rem' }}>{v.status}</span>
                        </td>
                        <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedViolation(v);
                            }}
                            style={{
                              padding: '0.25rem 0.65rem',
                              borderRadius: '4px',
                              backgroundColor: 'transparent',
                              border: '1px solid var(--admin-border)',
                              color: 'var(--admin-brand-cyan)',
                              fontSize: '0.72rem',
                              cursor: 'pointer'
                            }}
                          >
                            Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        ) : (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--admin-text-muted)', backgroundColor: 'var(--admin-surface)', borderRadius: '8px' }}>
            <Activity size={32} color="var(--admin-brand-cyan)" style={{ margin: '0 auto 0.75rem' }} />
            <div style={{ fontWeight: 700, color: 'var(--admin-text-primary)' }}>No Scan Executed Yet</div>
            <div style={{ fontSize: '0.8rem', marginTop: '0.25rem' }}>Select a page and quality categories above to launch an automated Playwright audit.</div>
          </div>
        )
      )}

      {/* TAB CONTENT 2: SCAN HISTORY */}
      {activeTab === 'HISTORY' && (
        <div style={{
          backgroundColor: 'var(--admin-surface)',
          borderRadius: '8px',
          border: '1px solid var(--admin-border)',
          padding: '1.25rem'
        }}>
          <h3 style={{ fontSize: '1rem', color: 'var(--admin-text-primary)', margin: '0 0 1rem 0', fontWeight: 800 }}>
            Persistent Scan History ({history.length} records)
          </h3>

          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--admin-border)', textAlign: 'left', color: 'var(--admin-text-dim)' }}>
                <th style={{ padding: '0.65rem 0.5rem' }}>DATE/TIME</th>
                <th style={{ padding: '0.65rem 0.5rem' }}>TARGET ROUTE</th>
                <th style={{ padding: '0.65rem 0.5rem' }}>TYPE</th>
                <th style={{ padding: '0.65rem 0.5rem' }}>SCORE</th>
                <th style={{ padding: '0.65rem 0.5rem' }}>READINESS</th>
                <th style={{ padding: '0.65rem 0.5rem' }}>ISSUES</th>
                <th style={{ padding: '0.65rem 0.5rem' }}>DURATION</th>
                <th style={{ padding: '0.65rem 0.5rem', textAlign: 'right' }}>ACTION</th>
              </tr>
            </thead>
            <tbody>
              {history.map((record) => (
                <tr key={record.id} style={{ borderBottom: '1px solid var(--admin-border)' }}>
                  <td style={{ padding: '0.75rem 0.5rem', color: 'var(--admin-text-muted)' }}>
                    {new Date(record.timestamp).toLocaleString()}
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', fontWeight: 700, color: 'var(--admin-text-primary)' }}>
                    {record.targetRoute}
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    <span style={{ fontSize: '0.7rem', padding: '0.15rem 0.45rem', borderRadius: '4px', backgroundColor: 'var(--admin-bg)', color: 'var(--admin-brand-cyan)' }}>
                      {record.scanType}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', fontWeight: 800, color: record.overallScore >= 95 ? 'var(--admin-brand-green)' : 'var(--admin-brand-gold)' }}>
                    {record.overallScore}%
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem' }}>
                    <span style={{
                      fontSize: '0.7rem',
                      fontWeight: 800,
                      color: record.qaReadiness === 'READY' ? 'var(--admin-brand-green)' : 'var(--admin-status-error-text)'
                    }}>
                      {record.qaReadiness}
                    </span>
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', color: record.failedTests > 0 ? 'var(--admin-status-error-text)' : 'var(--admin-text-muted)' }}>
                    {record.violations.length} issues
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', color: 'var(--admin-text-dim)' }}>
                    {(record.durationMs/1000).toFixed(1)}s
                  </td>
                  <td style={{ padding: '0.75rem 0.5rem', textAlign: 'right' }}>
                    <button
                      onClick={() => {
                        setCurrentResult(record);
                        setActiveTab('CURRENT_SCAN');
                      }}
                      style={{
                        padding: '0.25rem 0.65rem',
                        borderRadius: '4px',
                        backgroundColor: 'var(--admin-brand-blue)',
                        border: 'none',
                        color: '#ffffff',
                        fontSize: '0.72rem',
                        cursor: 'pointer'
                      }}
                    >
                      Load Result
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB CONTENT 3: COMPARISON VIEW */}
      {activeTab === 'COMPARISON' && (
        <div style={{
          backgroundColor: 'var(--admin-surface)',
          borderRadius: '8px',
          border: '1px solid var(--admin-border)',
          padding: '1.5rem'
        }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--admin-text-primary)', margin: '0 0 1rem 0', fontWeight: 800 }}>
            Historical Scan Comparison
          </h3>

          {history.length < 2 ? (
            <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--admin-text-muted)' }}>
              Requires at least 2 historical scans to generate diff comparison.
            </div>
          ) : (
            <div>
              {/* Scan Pickers */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>
                    Baseline Scan (Scan A)
                  </label>
                  <select
                    value={compareScanA?.id || ''}
                    onChange={(e) => setCompareScanA(history.find(h => h.id === e.target.value) || null)}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-bg)',
                      border: '1px solid var(--admin-border)',
                      color: 'var(--admin-text-primary)',
                      fontSize: '0.8rem'
                    }}
                  >
                    {history.map(h => (
                      <option key={h.id} value={h.id}>
                        {new Date(h.timestamp).toLocaleTimeString()} - {h.targetRoute} ({h.overallScore}%)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', display: 'block', marginBottom: '0.4rem' }}>
                    Comparison Scan (Scan B)
                  </label>
                  <select
                    value={compareScanB?.id || ''}
                    onChange={(e) => setCompareScanB(history.find(h => h.id === e.target.value) || null)}
                    style={{
                      width: '100%',
                      padding: '0.5rem',
                      borderRadius: '6px',
                      backgroundColor: 'var(--admin-bg)',
                      border: '1px solid var(--admin-border)',
                      color: 'var(--admin-text-primary)',
                      fontSize: '0.8rem'
                    }}
                  >
                    {history.map(h => (
                      <option key={h.id} value={h.id}>
                        {new Date(h.timestamp).toLocaleTimeString()} - {h.targetRoute} ({h.overallScore}%)
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {compareScanA && compareScanB && (
                <div>
                  <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gap: '1rem',
                    padding: '1.25rem',
                    backgroundColor: 'var(--admin-bg)',
                    borderRadius: '8px',
                    border: '1px solid var(--admin-border)',
                    marginBottom: '1.5rem'
                  }}>
                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)', textTransform: 'uppercase', fontWeight: 700 }}>Quality Score Delta</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 900, marginTop: '0.25rem', color: compareScanB.overallScore >= compareScanA.overallScore ? 'var(--admin-brand-green)' : 'var(--admin-status-error-text)' }}>
                        {compareScanA.overallScore}% <ArrowRight size={16} style={{ display: 'inline' }} /> {compareScanB.overallScore}%
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)', textTransform: 'uppercase', fontWeight: 700 }}>Issues Count Delta</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 900, marginTop: '0.25rem', color: compareScanB.violations.length <= compareScanA.violations.length ? 'var(--admin-brand-green)' : 'var(--admin-status-error-text)' }}>
                        {compareScanA.violations.length} <ArrowRight size={16} style={{ display: 'inline' }} /> {compareScanB.violations.length}
                      </div>
                    </div>

                    <div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)', textTransform: 'uppercase', fontWeight: 700 }}>Resolved Issues</div>
                      <div style={{ fontSize: '1.6rem', fontWeight: 900, marginTop: '0.25rem', color: 'var(--admin-brand-green)' }}>
                        {Math.max(0, compareScanA.violations.length - compareScanB.violations.length)} Resolved
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* 05. ISSUE DETAIL MODAL */}
      {selectedViolation && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 12, 34, 0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            width: '650px',
            maxWidth: '90%',
            backgroundColor: 'var(--admin-surface)',
            borderRadius: '10px',
            border: '1px solid var(--admin-border)',
            padding: '1.75rem',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{
                    padding: '0.2rem 0.5rem',
                    borderRadius: '4px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    backgroundColor: selectedViolation.severity === 'HIGH' || selectedViolation.severity === 'CRITICAL' ? 'var(--admin-status-error-bg)' : 'var(--admin-status-warning-bg)',
                    color: selectedViolation.severity === 'HIGH' || selectedViolation.severity === 'CRITICAL' ? 'var(--admin-status-error-text)' : 'var(--admin-status-warning-text)'
                  }}>
                    {selectedViolation.severity}
                  </span>
                  <h3 style={{ fontSize: '1.15rem', color: 'var(--admin-brand-cyan)', margin: 0, fontWeight: 800 }}>
                    {selectedViolation.ruleId}
                  </h3>
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)', marginTop: '0.25rem' }}>
                  Category: {selectedViolation.category}
                </div>
              </div>

              <button
                onClick={() => setSelectedViolation(null)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--admin-text-muted)',
                  fontSize: '1.25rem',
                  cursor: 'pointer'
                }}
              >
                ✕
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.85rem' }}>
              <div>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase' }}>Page & Element</span>
                <div style={{ color: 'var(--admin-text-primary)', fontWeight: 700, marginTop: '0.2rem' }}>
                  {selectedViolation.page} &rarr; <code style={{ color: 'var(--admin-brand-gold)' }}>{selectedViolation.element}</code>
                </div>
              </div>

              <div style={{ padding: '0.85rem', borderRadius: '6px', backgroundColor: 'var(--admin-bg)', border: '1px solid var(--admin-border)' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--admin-status-error-text)', textTransform: 'uppercase' }}>Observed DOM Value</span>
                <div style={{ color: 'var(--admin-text-primary)', marginTop: '0.35rem', fontFamily: 'monospace', wordBreak: 'break-word' }}>
                  "{selectedViolation.observed}"
                </div>
              </div>

              <div style={{ padding: '0.85rem', borderRadius: '6px', backgroundColor: 'var(--admin-bg)', border: '1px solid var(--admin-border)' }}>
                <span style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--admin-brand-green)', textTransform: 'uppercase' }}>Expected Quality Rule</span>
                <div style={{ color: 'var(--admin-text-primary)', marginTop: '0.35rem' }}>
                  {selectedViolation.expected}
                </div>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                onClick={() => setSelectedViolation(null)}
                style={{
                  padding: '0.5rem 1rem',
                  borderRadius: '6px',
                  backgroundColor: 'var(--admin-brand-blue)',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 06. FULL WEBSITE SCAN CONFIRMATION MODAL */}
      {showFullScanModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 12, 34, 0.75)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 9999,
          backdropFilter: 'blur(4px)'
        }}>
          <div style={{
            width: '520px',
            backgroundColor: 'var(--admin-surface)',
            borderRadius: '10px',
            border: '1px solid var(--admin-border)',
            padding: '1.75rem',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '1rem' }}>
              <AlertTriangle size={24} color="var(--admin-brand-gold)" />
              <h3 style={{ fontSize: '1.2rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
                Full Website Scan Confirmation
              </h3>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', lineHeight: 1.6 }}>
              Full website scans execute against all <strong>62 registered canonical routes</strong> and all quality test suites in parallel. This operation may take several minutes to complete.
            </p>

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
              <button
                onClick={() => setShowFullScanModal(false)}
                style={{
                  padding: '0.55rem 1rem',
                  borderRadius: '6px',
                  backgroundColor: 'transparent',
                  border: '1px solid var(--admin-border)',
                  color: 'var(--admin-text-muted)',
                  fontSize: '0.82rem',
                  cursor: 'pointer'
                }}
              >
                Cancel
              </button>

              <button
                onClick={() => handleStartScan(true)}
                style={{
                  padding: '0.55rem 1.25rem',
                  borderRadius: '6px',
                  backgroundColor: 'var(--admin-brand-green)',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  cursor: 'pointer'
                }}
              >
                Confirm Full Scan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
