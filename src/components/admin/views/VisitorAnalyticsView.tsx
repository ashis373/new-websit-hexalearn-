import React, { useEffect, useState } from 'react';
import {
  Users,
  Eye,
  Monitor,
  Smartphone,
  Calendar,
  RefreshCw,
  Globe,
  Filter
} from 'lucide-react';
import { getApiUrl } from '../../../services/urlHelper';
import { getAuthenticatedAdminUser } from '../../../services/adminAuth';

type RangeKey = 'today' | '7d' | '30d' | '90d' | 'all';

interface AnalyticsSummary {
  totalVisitors: number;
  totalSessions?: number;
  todayVisitors: number;
  monthVisitors: number;
  totalPageViews: number;
  desktopUsers: number;
  mobileUsers: number;
}

interface PageStat {
  page_path: string;
  page_views: number;
  unique_visitors: number;
  avg_time_secs?: number;
}

interface VisitorRow {
  session_id: string;
  ip_address: string;
  visitor_id?: string;
  short_id?: string;
  location: string;
  device: string;
  browser: string;
  page: string;
  created_at: string;
  pages_count?: number;
  page_views?: number;
  first_visit?: string;
  last_visit?: string;
  duration_secs?: number;
}

const formatDuration = (secs?: number): string => {
  const s = Number(secs || 0);
  if (s <= 0) return '0s';
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const rem = s % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m`;
  return `${rem}s`;
};

const formatDDMMYYYY = (val?: string): string => {
  if (!val) return '';
  const [datePart, timePart] = val.split(' ');
  const parts = datePart.split('-');
  if (parts.length !== 3) return val;
  const formatted = `${parts[2]}-${parts[1]}-${parts[0]}`;
  return timePart ? `${formatted} ${timePart}` : formatted;
};

export const VisitorAnalyticsView: React.FC = () => {
  const [range, setRange] = useState<RangeKey>('7d');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPage, setSelectedPage] = useState<string | null>(null);
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'mobile' | null>(null);
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<'all' | 'pages' | 'visitors'>('all');
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [subTab, setSubTab] = useState<'dashboard' | 'pages' | 'visitors' | 'reports' | 'countries' | 'devices'>('dashboard');
  const [dailyReports, setDailyReports] = useState<Array<{ visit_date: string; visitors: number; page_views: number; desktop_cnt: number; mobile_cnt: number; top_page: string }>>([]);
  const [hoveredDay, setHoveredDay] = useState<{ date: string; page_views: number; visitors: number; xPct: number } | null>(null);
  const [journeyVisitor, setJourneyVisitor] = useState<string | null>(null);
  const [journeySteps, setJourneySteps] = useState<Array<{ page: string; created_at: string }>>([]);
  const [journeyLoading, setJourneyLoading] = useState(false);
  const [heatmap, setHeatmap] = useState<Array<{ d: number; h: number; cnt: number }>>([]);
  const [topEvents, setTopEvents] = useState<Array<{ event_name: string; cnt: number; visitors_cnt: number }>>([]);
  const getSevenDaysRange = () => {
    const today = new Date().toISOString().slice(0, 10);
    const weekAgo = new Date(Date.now() - 6 * 86400000).toISOString().slice(0, 10);
    return { from: weekAgo, to: today };
  };
  const [dateFrom, setDateFrom] = useState(() => getSevenDaysRange().from);
  const [dateTo, setDateTo] = useState(() => getSevenDaysRange().to);
  const [pagesPage, setPagesPage] = useState(1);
  const [visitorsPage, setVisitorsPage] = useState(1);
  const [firstTrackedDate, setFirstTrackedDate] = useState<string>('2026-12-17');
  const [activeQuick, setActiveQuick] = useState<string>('Last 7 Days');
  const PAGE_SIZE = 20;

  const openJourney = async (visitorId: string) => {
    setJourneyVisitor(visitorId);
    setJourneyLoading(true);
    try {
      const admin = getAuthenticatedAdminUser();
      const headers: Record<string, string> = {};
      if (admin?.token) {
        headers['Authorization'] = `Bearer ${admin.token}`;
      }
      const res = await fetch(
        getApiUrl(`/backend/api/telemetry.php?mode=visitor_journey&visitor_id=${encodeURIComponent(visitorId)}`),
        { headers }
      );
      const data = await res.json();
      const rawSteps: Array<{ page: string; created_at: string }> = data.steps || [];
      const deduped = rawSteps.filter((step, idx) => {
        if (idx === 0) return true;
        const prev = rawSteps[idx - 1];
        return !(prev.page === step.page && prev.created_at === step.created_at);
      });
      setJourneySteps(deduped);
    } catch {
      setJourneySteps([]);
    } finally {
      setJourneyLoading(false);
    }
  };
  const [summary, setSummary] = useState<AnalyticsSummary>({
    totalVisitors: 0,
    todayVisitors: 0,
    monthVisitors: 0,
    totalPageViews: 0,
    desktopUsers: 0,
    mobileUsers: 0
  });
  const [pages, setPages] = useState<PageStat[]>([]);
  const [visitors, setVisitors] = useState<VisitorRow[]>([]);

  const fetchAnalytics = async (activeRange: RangeKey, customFrom = dateFrom, customTo = dateTo) => {
    setLoading(true);
    setError(null);
    try {
      const admin = getAuthenticatedAdminUser();
      const headers: Record<string, string> = {};
      if (admin?.token) {
        headers['Authorization'] = `Bearer ${admin.token}`;
      }
      const dateParams = customFrom && customTo ? `&date_from=${encodeURIComponent(customFrom)}&date_to=${encodeURIComponent(customTo)}` : '';
      const res = await fetch(
        getApiUrl(`/backend/api/telemetry.php?mode=visitor_analytics&range=${activeRange}${dateParams}`),
        { headers }
      );
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      setSummary(data.summary || {
        totalVisitors: 0,
        totalSessions: 0,
        todayVisitors: 0,
        monthVisitors: 0,
        totalPageViews: 0,
        desktopUsers: 0,
        mobileUsers: 0
      });
      setPages(data.pages || []);
      setVisitors(data.recentVisitors || []);
      setPagesPage(1);
      setVisitorsPage(1);
      setHeatmap(data.heatmap || []);
      setTopEvents(data.topEvents || []);
      setDailyReports(data.dailyReports || []);
      if (data.firstTrackedDate) setFirstTrackedDate(data.firstTrackedDate);
    } catch (err: any) {
      setError(err.message || 'Failed to load visitor analytics');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics(range);
  }, [range]);

  const filteredVisitors = (() => {
    const base = visitors.filter((v) => {
      if (selectedPage && v.page !== selectedPage) return false;
      if (selectedDevice && !v.device.toLowerCase().includes(selectedDevice)) return false;
      if (selectedLocation && (v.location || 'Unknown') !== selectedLocation) return false;
      return true;
    });
    if (selectedPage) return base;
    const seen = new Set<string>();
    return base.filter((v) => {
      const key = activeCard === 'sessions'
        ? v.session_id.split('_').slice(0, 3).join('_')
        : v.ip_address;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  })();

  const kpiCards = [
    {
      key: 'total',
      label: 'Total Visitors',
      value: summary.totalVisitors,
      icon: Users,
      active: activeCard === 'total',
      onClick: () => {
        setActiveCard(activeCard === 'total' ? null : 'total');
        setSelectedDevice(null);
        setSelectedPage(null);
        setActiveSection(activeCard === 'total' ? 'all' : 'visitors');
      }
    },
    {
      key: 'sessions',
      label: 'Sessions',
      value: summary.totalSessions ?? 0,
      icon: RefreshCw,
      active: activeCard === 'sessions',
      onClick: () => {
        const next = activeCard === 'sessions' ? null : 'sessions';
        setActiveCard(next);
        setSelectedDevice(null);
        setSelectedPage(null);
        setActiveSection(next ? 'visitors' : 'all');
      }
    },
    {
      key: 'today',
      label: "Today's Visitors",
      value: summary.todayVisitors,
      icon: Calendar,
      active: activeCard === 'today',
      onClick: () => {
        setActiveCard('today');
        setSelectedDevice(null);
        setSelectedPage(null);
        setActiveSection('visitors');
        setRange('today');
      }
    },
    {
      key: 'month',
      label: 'This Month',
      value: summary.monthVisitors,
      icon: Globe,
      active: activeCard === 'month',
      onClick: () => {
        setActiveCard('month');
        setSelectedDevice(null);
        setSelectedPage(null);
        setActiveSection('visitors');
        setRange('30d');
      }
    },
    {
      key: 'views',
      label: 'Total Page Views',
      value: summary.totalPageViews,
      icon: Eye,
      active: activeCard === 'views',
      onClick: () => {
        const next = activeCard === 'views' ? null : 'views';
        setActiveCard(next);
        setSelectedDevice(null);
        setSelectedPage(null);
        setActiveSection(next ? 'pages' : 'all');
      }
    },
    {
      key: 'desktop',
      label: 'Desktop Users',
      value: summary.desktopUsers,
      icon: Monitor,
      active: activeCard === 'desktop',
      onClick: () => {
        const next = activeCard === 'desktop' ? null : 'desktop';
        setActiveCard(next);
        setSelectedDevice(next ? 'desktop' : null);
        setActiveSection(next ? 'visitors' : 'all');
      }
    },
    {
      key: 'mobile',
      label: 'Mobile Users',
      value: summary.mobileUsers,
      icon: Smartphone,
      active: activeCard === 'mobile',
      onClick: () => {
        const next = activeCard === 'mobile' ? null : 'mobile';
        setActiveCard(next);
        setSelectedDevice(next ? 'mobile' : null);
        setActiveSection(next ? 'visitors' : 'all');
      }
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header & Range Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h2 style={{ margin: 0, fontSize: '1.4rem', fontWeight: 700, color: 'var(--admin-text-primary, #f8fafc)' }}>
            HexaLearn Visitor & Page Analytics
          </h2>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.875rem', color: 'var(--admin-text-muted, #94a3b8)' }}>
            Live page views, unique visitors, devices, and recent visitor activity across hexalearn.com
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            onClick={() => fetchAnalytics(range)}
            disabled={loading}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.45rem 0.85rem',
              borderRadius: '8px',
              border: '1px solid var(--admin-border, rgba(148,163,184,0.2))',
              background: 'transparent',
              color: 'var(--admin-text-primary, #e2e8f0)',
              fontSize: '0.82rem',
              cursor: 'pointer'
            }}
          >
            <RefreshCw size={14} />
            Refresh
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div style={{ display: 'inline-flex', gap: '0.35rem', flexWrap: 'wrap', padding: '0.35rem', borderRadius: '10px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', width: 'fit-content' }}>
        {([
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'pages', label: 'Pages Log' },
          { id: 'visitors', label: 'Visitors Log' },
          { id: 'reports', label: 'Reports' },
          { id: 'countries', label: 'Countries' },
          { id: 'devices', label: 'Devices' }
        ] as const).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => {
              setSubTab(tab.id);
              setSelectedPage(null);
              setSelectedDevice(null);
              setActiveCard(null);
              setActiveSection(tab.id === 'pages' ? 'pages' : tab.id === 'visitors' ? 'visitors' : 'all');
            }}
            style={{
              padding: '0.45rem 0.9rem',
              borderRadius: '8px',
              border: subTab === tab.id ? '1px solid #49A429' : '1px solid transparent',
              background: subTab === tab.id ? 'rgba(62, 143, 42, 0.16)' : 'transparent',
              color: subTab === tab.id ? '#67C84A' : 'var(--admin-text-muted, #94a3b8)',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Date From / Date To & Quick Filter Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem', padding: '0.75rem 1rem', borderRadius: '10px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap', fontSize: '0.82rem' }}>
          <span style={{ color: 'var(--admin-text-muted, #94a3b8)' }}>Date From:</span>
          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 0.65rem', borderRadius: '6px', border: '1px solid var(--admin-border, rgba(148,163,184,0.25))', color: 'var(--admin-text-primary, #e2e8f0)', fontSize: '0.8rem', minWidth: '122px', justifyContent: 'space-between' }}>
            <span>{dateFrom ? formatDDMMYYYY(dateFrom) : 'DD-MM-YYYY'}</span>
            <Calendar size={14} color="#e2e8f0" />
            <input
              type="date"
              value={dateFrom}
              onChange={(e) => setDateFrom(e.target.value)}
              onClick={(e) => (e.currentTarget as any).showPicker?.()}
              style={{ position: 'absolute', inset: 0, opacity: 0, width: '100%', height: '100%', cursor: 'pointer' }}
            />
          </div>
          <span style={{ color: 'var(--admin-text-muted, #94a3b8)' }}>Date To:</span>
          <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 0.65rem', borderRadius: '6px', border: '1px solid var(--admin-border, rgba(148,163,184,0.25))', color: 'var(--admin-text-primary, #e2e8f0)', fontSize: '0.8rem', minWidth: '122px', justifyContent: 'space-between' }}>
            <span>{dateTo ? formatDDMMYYYY(dateTo) : 'DD-MM-YYYY'}</span>
            <Calendar size={14} color="#e2e8f0" />
            <input
              type="date"
              value={dateTo}
              onChange={(e) => setDateTo(e.target.value)}
              onClick={(e) => (e.currentTarget as any).showPicker?.()}
              style={{ position: 'absolute', inset: 0, opacity: 0, width: '100%', height: '100%', cursor: 'pointer' }}
            />
          </div>
          <button
            type="button"
            onClick={() => {
              setActiveQuick('');
              fetchAnalytics(range, dateFrom, dateTo);
            }}
            style={{ padding: '0.38rem 0.8rem', borderRadius: '6px', border: 'none', background: '#3E8F2A', color: '#fff', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}
          >
            Filter
          </button>
          <button
            type="button"
            onClick={() => {
              const r7 = getSevenDaysRange();
              setDateFrom(r7.from);
              setDateTo(r7.to);
              setRange('7d');
              setActiveQuick('Last 7 Days');
              setSelectedPage(null);
              setSelectedDevice(null);
              setSelectedLocation(null);
              setActiveCard(null);
              setActiveSection('all');
              fetchAnalytics('7d', r7.from, r7.to);
            }}
            style={{ padding: '0.38rem 0.75rem', borderRadius: '6px', border: '1px solid var(--admin-border, rgba(148,163,184,0.25))', background: 'transparent', color: 'var(--admin-text-muted, #94a3b8)', fontWeight: 600, fontSize: '0.8rem', cursor: 'pointer' }}
          >
            Reset
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flexWrap: 'wrap', fontSize: '0.78rem' }}>
          <span style={{ color: 'var(--admin-text-muted, #94a3b8)', marginRight: '0.2rem' }}>Quick:</span>
          {([
            { label: 'Today', fn: () => { const d = new Date().toISOString().slice(0, 10); setDateFrom(d); setDateTo(d); setActiveQuick('Today'); fetchAnalytics('today', d, d); } },
            { label: 'Yesterday', fn: () => { const d = new Date(Date.now() - 86400000).toISOString().slice(0, 10); setDateFrom(d); setDateTo(d); setActiveQuick('Yesterday'); fetchAnalytics('today', d, d); } },
            { label: 'Last 7 Days', fn: () => { const r7 = getSevenDaysRange(); setDateFrom(r7.from); setDateTo(r7.to); setRange('7d'); setActiveQuick('Last 7 Days'); fetchAnalytics('7d', r7.from, r7.to); } },
            { label: 'This Month', fn: () => { const now = new Date(); const f = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-01`; const t = now.toISOString().slice(0, 10); setDateFrom(f); setDateTo(t); setActiveQuick('This Month'); fetchAnalytics('30d', f, t); } },
            { label: 'All Time', fn: () => { const today = new Date().toISOString().slice(0, 10); const start = firstTrackedDate || today; setDateFrom(start); setDateTo(today); setRange('all'); setActiveQuick('All Time'); fetchAnalytics('all', start, today); } }
          ]).map((q) => {
            const isQuickActive = activeQuick === q.label;
            return (
              <button
                key={q.label}
                type="button"
                onClick={q.fn}
                style={{
                  padding: '0.3rem 0.65rem',
                  borderRadius: '6px',
                  border: isQuickActive ? '1px solid #49A429' : '1px solid var(--admin-border, rgba(148,163,184,0.22))',
                  background: isQuickActive ? '#3E8F2A' : 'transparent',
                  color: isQuickActive ? '#ffffff' : 'var(--admin-text-primary, #e2e8f0)',
                  fontWeight: isQuickActive ? 600 : 400,
                  fontSize: '0.78rem',
                  cursor: 'pointer'
                }}
              >
                {q.label}
              </button>
            );
          })}
        </div>
      </div>

      {error && (
        <div style={{ padding: '0.85rem 1rem', borderRadius: '8px', background: 'rgba(239,68,68,0.12)', border: '1px solid rgba(239,68,68,0.35)', color: '#fca5a5', fontSize: '0.875rem' }}>
          {error}
        </div>
      )}

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.key}
              type="button"
              onClick={card.onClick}
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                padding: '1rem 1.15rem',
                borderRadius: '12px',
                background: card.active ? 'rgba(62, 143, 42, 0.14)' : 'var(--admin-card-bg, rgba(15,23,42,0.7))',
                border: card.active ? '1px solid #49A429' : '1px solid var(--admin-border, rgba(148,163,184,0.16))'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.6rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--admin-text-muted, #94a3b8)' }}>{card.label}</span>
                <span style={{ width: '30px', height: '30px', borderRadius: '8px', background: 'rgba(73,164,41,0.14)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={15} color="#49A429" />
                </span>
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--admin-text-primary, #f8fafc)' }}>
                {loading ? '—' : card.value.toLocaleString()}
              </div>
            </button>
          );
        })}
      </div>

      {/* Reports Tab */}
      {subTab === 'reports' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Visitors Overview SVG Line/Area Chart */}
          <div style={{ borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', padding: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>
                  Visitors Overview
                </h3>
                <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--admin-text-muted, #94a3b8)' }}>
                  Your traffic at a glance
                </p>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', fontSize: '0.78rem', color: 'var(--admin-text-muted, #94a3b8)', flexWrap: 'wrap' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', border: '2px solid #8b5cf6', display: 'inline-block' }} /> Page Views
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '50%', border: '2px dashed #0ea5e9', display: 'inline-block' }} /> Unique Visitors
                </span>
                <select
                  value={range}
                  onChange={(e) => {
                    const val = e.target.value as RangeKey;
                    setDateFrom('');
                    setDateTo('');
                    setRange(val);
                    fetchAnalytics(val, '', '');
                  }}
                  style={{
                    padding: '0.3rem 0.6rem',
                    borderRadius: '6px',
                    border: '1px solid var(--admin-border, rgba(148,163,184,0.25))',
                    background: 'var(--admin-card-bg, #0f172a)',
                    color: 'var(--admin-text-primary, #e2e8f0)',
                    fontSize: '0.78rem',
                    cursor: 'pointer'
                  }}
                >
                  <option value="today">Today</option>
                  <option value="7d">Last 7 Days</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="90d">Last 90 Days</option>
                  <option value="all">All Time / Yearly</option>
                </select>
              </div>
            </div>
            {dailyReports.length === 0 ? (
              <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--admin-text-muted, #94a3b8)', fontSize: '0.85rem' }}>
                No chart data available.
              </div>
            ) : (() => {
              const byDate = new Map(dailyReports.map((r) => [r.visit_date, r]));
              const rows = Array.from({ length: 7 }, (_, idx) => {
                const d = new Date(Date.now() - (6 - idx) * 86400000).toISOString().slice(0, 10);
                const found = byDate.get(d);
                return {
                  visit_date: d,
                  page_views: Number(found?.page_views || 0),
                  visitors: Number(found?.visitors || 0)
                };
              });
              const w = 720;
              const h = 190;
              const padX = 28;
              const padY = 20;
              const maxV = Math.max(1, ...rows.map((r) => r.page_views));
              const stepX = (w - padX * 2) / (rows.length - 1);
              const pt = (idx: number, val: number) => ({
                x: padX + idx * stepX,
                y: h - padY - (val / maxV) * (h - padY * 2)
              });
              const smoothPath = (pts: Array<{ x: number; y: number }>) =>
                pts.map((p, i) => {
                  if (i === 0) return `M${p.x},${p.y}`;
                  const prev = pts[i - 1];
                  const cx = (prev.x + p.x) / 2;
                  return `C${cx},${prev.y} ${cx},${p.y} ${p.x},${p.y}`;
                }).join(' ');
              const pvPts = rows.map((r, i) => pt(i, r.page_views));
              const visPts = rows.map((r, i) => pt(i, r.visitors));
              const pvLine = smoothPath(pvPts);
              const visLine = smoothPath(visPts);
              const areaPath = `${pvLine} L${pvPts[pvPts.length - 1].x},${h - padY} L${pvPts[0].x},${h - padY} Z`;
              return (
                <div style={{ position: 'relative', width: '100%', overflowX: 'auto' }} onMouseLeave={() => setHoveredDay(null)}>
                  {hoveredDay && (
                    <div
                      style={{
                        position: 'absolute',
                        top: '8px',
                        left: `${Math.min(82, Math.max(8, hoveredDay.xPct))}%`,
                        transform: 'translateX(-50%)',
                        background: '#0f172a',
                        border: '1px solid rgba(148,163,184,0.3)',
                        borderRadius: '10px',
                        padding: '0.5rem 0.75rem',
                        fontSize: '0.78rem',
                        color: '#f8fafc',
                        pointerEvents: 'none',
                        zIndex: 10,
                        boxShadow: '0 8px 20px rgba(0,0,0,0.35)',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      <div style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{formatDDMMYYYY(hoveredDay.date)}</div>
                      <div style={{ color: '#c4b5fd' }}>● Page Views: <strong>{hoveredDay.page_views}</strong></div>
                      <div style={{ color: '#38bdf8' }}>● Unique Visitors: <strong>{hoveredDay.visitors}</strong></div>
                    </div>
                  )}
                  <svg viewBox={`0 0 ${w} ${h + 20}`} preserveAspectRatio="none" style={{ width: '100%', minWidth: '520px', height: '210px', display: 'block' }}>
                    <defs>
                      <linearGradient id="pvAreaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    {[0, 0.5, 1].map((t) => {
                      const y = h - padY - t * (h - padY * 2);
                      const val = Math.round(t * maxV);
                      return (
                        <g key={t}>
                          <line x1={padX} y1={y} x2={w - padX} y2={y} stroke="rgba(148,163,184,0.12)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
                          <text x={padX - 6} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9">{val}</text>
                        </g>
                      );
                    })}
                    {areaPath && <path d={areaPath} fill="url(#pvAreaGrad)" />}
                    <path d={pvLine} fill="none" stroke="#8b5cf6" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                    <path d={visLine} fill="none" stroke="#0ea5e9" strokeWidth="2" strokeDasharray="5 5" vectorEffect="non-scaling-stroke" />
                    {pvPts.map((p, i) => (
                      <g
                        key={`pv-${i}`}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() =>
                          setHoveredDay({
                            date: rows[i].visit_date,
                            page_views: rows[i].page_views,
                            visitors: rows[i].visitors,
                            xPct: (p.x / w) * 100
                          })
                        }
                      >
                        <rect x={p.x - 24} y={0} width={48} height={h} fill="transparent" />
                        <text x={p.x} y={h + 10} textAnchor="middle" fill="#94a3b8" fontSize="10">
                          {formatDDMMYYYY(rows[i].visit_date)}
                        </text>
                      </g>
                    ))}
                  </svg>
                  {pvPts.map((p, i) => (
                    <React.Fragment key={`dots-${i}`}>
                      <div
                        style={{
                          position: 'absolute',
                          left: `${(p.x / w) * 100}%`,
                          top: `${(p.y / (h + 20)) * 100}%`,
                          width: '9px',
                          height: '9px',
                          borderRadius: '50%',
                          background: '#0f172a',
                          border: '2px solid #8b5cf6',
                          transform: 'translate(-50%, -50%)',
                          pointerEvents: 'none'
                        }}
                      />
                      <div
                        style={{
                          position: 'absolute',
                          left: `${(visPts[i].x / w) * 100}%`,
                          top: `${(visPts[i].y / (h + 20)) * 100}%`,
                          width: '8px',
                          height: '8px',
                          borderRadius: '50%',
                          background: '#0f172a',
                          border: '2px solid #0ea5e9',
                          transform: 'translate(-50%, -50%)',
                          pointerEvents: 'none'
                        }}
                      />
                    </React.Fragment>
                  ))}
                </div>
              );
            })()}
          </div>

          {/* 3-Column Breakdown Row: Audience Devices | Top Browsers | Top Locations */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            {/* Audience Devices Donut */}
            <div style={{ borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', padding: '1.25rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '100%', marginBottom: '0.75rem' }}>
                <h4 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>Audience Devices</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted, #94a3b8)' }}>Device breakdown</span>
              </div>
              {(() => {
                const total = Math.max(1, summary.desktopUsers + summary.mobileUsers);
                const deskPct = (summary.desktopUsers / total) * 100;
                const r = 46;
                const circ = 2 * Math.PI * r;
                const deskLen = (deskPct / 100) * circ;
                return (
                  <>
                    <svg width="130" height="130" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r={r} fill="none" stroke="#3b82f6" strokeWidth="14" />
                      <circle cx="60" cy="60" r={r} fill="none" stroke="#0d9488" strokeWidth="14" strokeDasharray={`${deskLen} ${circ}`} transform="rotate(-90 60 60)" />
                      <text x="60" y="57" textAnchor="middle" fill="#f8fafc" fontSize="18" fontWeight="700">{summary.totalVisitors}</text>
                      <text x="60" y="73" textAnchor="middle" fill="#94a3b8" fontSize="10">Visitors</text>
                    </svg>
                    <div style={{ display: 'flex', gap: '1rem', fontSize: '0.78rem', color: 'var(--admin-text-muted, #94a3b8)', marginTop: '0.5rem' }}>
                      <span><span style={{ color: '#0d9488' }}>●</span> Desktop ({summary.desktopUsers})</span>
                      <span><span style={{ color: '#3b82f6' }}>●</span> Mobile ({summary.mobileUsers})</span>
                    </div>
                  </>
                );
              })()}
            </div>

            {/* Top Browsers */}
            <div style={{ borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', padding: '1.25rem' }}>
              <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.95rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>Top Browsers</h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted, #94a3b8)' }}>Browser usage</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.85rem' }}>
                {Object.entries(
                  filteredVisitors.reduce<Record<string, number>>((acc, v) => {
                    const b = v.browser || 'Unknown';
                    acc[b] = (acc[b] || 0) + 1;
                    return acc;
                  }, {})
                ).map(([b, cnt]) => {
                  const pct = Math.round((cnt / Math.max(1, filteredVisitors.length)) * 100);
                  return (
                    <div key={b} style={{ fontSize: '0.8rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                        <span>{b}</span>
                        <span style={{ color: 'var(--admin-text-muted, #94a3b8)' }}>{cnt} ({pct}%)</span>
                      </div>
                      <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(148,163,184,0.15)', overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', background: '#3b82f6' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Top Locations */}
            <div style={{ borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', padding: '1.25rem' }}>
              <h4 style={{ margin: '0 0 0.25rem', fontSize: '0.95rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>Top Locations</h4>
              <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted, #94a3b8)' }}>Timezone distribution</span>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginTop: '0.85rem' }}>
                {Object.entries(
                  filteredVisitors.reduce<Record<string, number>>((acc, v) => {
                    const l = v.location || 'Unknown';
                    acc[l] = (acc[l] || 0) + 1;
                    return acc;
                  }, {})
                ).map(([loc, cnt]) => {
                  const pct = Math.round((cnt / Math.max(1, filteredVisitors.length)) * 100);
                  return (
                    <div key={loc} style={{ fontSize: '0.8rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.2rem' }}>
                        <span>{loc}</span>
                        <span style={{ color: 'var(--admin-text-muted, #94a3b8)' }}>{cnt} ({pct}%)</span>
                      </div>
                      <div style={{ height: '6px', borderRadius: '3px', background: 'rgba(148,163,184,0.15)', overflow: 'hidden' }}>
                        <div style={{ width: `${pct}%`, height: '100%', background: '#8b5cf6' }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div style={{ borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>
                  Daily Analytics Report ({dailyReports.length})
                </h3>
                <p style={{ margin: '0.2rem 0 0', fontSize: '0.78rem', color: 'var(--admin-text-muted, #94a3b8)' }}>
                  Daily breakdown of visitors, page views, devices, and top page
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const header = 'Date,Visitors,Page Views,Desktop,Mobile,Top Page\n';
                  const rows = dailyReports.map((r) => `"${r.visit_date}",${r.visitors},${r.page_views},${r.desktop_cnt},${r.mobile_cnt},"${r.top_page || '/'}"`).join('\n');
                  const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'visitor_analytics_report.csv';
                  a.click();
                  URL.revokeObjectURL(url);
                }}
                style={{
                  padding: '0.45rem 0.9rem',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#3E8F2A',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                Download Report (CSV)
              </button>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ textAlign: 'left', color: 'var(--admin-text-muted, #94a3b8)', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))' }}>
                    <th style={{ padding: '0.75rem 1.25rem' }}>Date</th>
                    <th style={{ padding: '0.75rem 1.25rem' }}>Visitors</th>
                    <th style={{ padding: '0.75rem 1.25rem' }}>Page Views</th>
                    <th style={{ padding: '0.75rem 1.25rem' }}>Desktop</th>
                    <th style={{ padding: '0.75rem 1.25rem' }}>Mobile</th>
                    <th style={{ padding: '0.75rem 1.25rem' }}>Top Page</th>
                  </tr>
                </thead>
                <tbody>
                  {dailyReports.length === 0 ? (
                    <tr>
                      <td colSpan={6} style={{ padding: '1.25rem', textAlign: 'center', color: 'var(--admin-text-muted, #94a3b8)' }}>
                        No report data available.
                      </td>
                    </tr>
                  ) : (
                    dailyReports.map((r) => (
                      <tr key={r.visit_date} style={{ borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.08))' }}>
                        <td style={{ padding: '0.75rem 1.25rem', fontWeight: 600 }}>{formatDDMMYYYY(r.visit_date)}</td>
                        <td style={{ padding: '0.75rem 1.25rem' }}>{Number(r.visitors).toLocaleString()}</td>
                        <td style={{ padding: '0.75rem 1.25rem' }}>{Number(r.page_views).toLocaleString()}</td>
                        <td style={{ padding: '0.75rem 1.25rem' }}>{Number(r.desktop_cnt).toLocaleString()}</td>
                        <td style={{ padding: '0.75rem 1.25rem' }}>{Number(r.mobile_cnt).toLocaleString()}</td>
                        <td style={{ padding: '0.75rem 1.25rem', fontFamily: 'monospace' }}>{r.top_page || '/'}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Countries / Timezone Breakdown */}
      {subTab === 'countries' && (
        <div style={{ borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', overflow: 'hidden' }}>
          <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>
              Countries / Timezones
            </h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--admin-text-muted, #94a3b8)', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))' }}>
                  <th style={{ padding: '0.75rem 1.25rem' }}>Timezone</th>
                  <th style={{ padding: '0.75rem 1.25rem' }}>Total Visitors</th>
                  <th style={{ padding: '0.75rem 1.25rem' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(
                  visitors.reduce<Record<string, number>>((acc, v) => {
                    const key = v.location || 'Unknown';
                    acc[key] = (acc[key] || 0) + 1;
                    return acc;
                  }, {})
                ).map(([tz, count]) => (
                  <tr key={tz} style={{ borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.08))' }}>
                    <td style={{ padding: '0.75rem 1.25rem' }}>{tz}</td>
                    <td style={{ padding: '0.75rem 1.25rem', fontWeight: 600 }}>{count}</td>
                    <td style={{ padding: '0.75rem 1.25rem' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLocation(tz);
                          setSubTab('visitors');
                          setActiveSection('visitors');
                        }}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          padding: '0.3rem 0.65rem',
                          borderRadius: '6px',
                          border: '1px solid rgba(73,164,41,0.4)',
                          background: 'rgba(73,164,41,0.12)',
                          color: '#67C84A',
                          fontSize: '0.78rem',
                          cursor: 'pointer'
                        }}
                      >
                        <Filter size={12} />
                        View Visitors
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Devices & Browsers Breakdown */}
      {subTab === 'devices' && (
        <div style={{ borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', overflow: 'hidden' }}>
          <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))' }}>
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>
              Devices & Browsers
            </h3>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ textAlign: 'left', color: 'var(--admin-text-muted, #94a3b8)', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))' }}>
                  <th style={{ padding: '0.75rem 1.25rem' }}>Device / Browser</th>
                  <th style={{ padding: '0.75rem 1.25rem' }}>Visitors</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(
                  filteredVisitors.reduce<Record<string, number>>((acc, v) => {
                    const key = `${v.device || 'desktop'} • ${v.browser || 'Unknown'}`;
                    acc[key] = (acc[key] || 0) + 1;
                    return acc;
                  }, {})
                ).map(([label, count]) => (
                  <tr key={label} style={{ borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.08))' }}>
                    <td style={{ padding: '0.75rem 1.25rem' }}>{label}</td>
                    <td style={{ padding: '0.75rem 1.25rem', fontWeight: 600 }}>{count}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Dashboard 2-column layout (Recent Visitors + Top Pages) or individual full-width view */}
      <div
        style={{
          display: subTab === 'dashboard' && activeSection === 'all' ? 'grid' : 'flex',
          gridTemplateColumns: subTab === 'dashboard' && activeSection === 'all' ? 'repeat(auto-fit, minmax(min(100%, 460px), 1fr))' : undefined,
          flexDirection: subTab === 'dashboard' && activeSection === 'all' ? undefined : 'column',
          gap: '1.25rem',
          alignItems: 'start'
        }}
      >
        {/* Pages Log Table */}
        {subTab !== 'countries' && subTab !== 'devices' && subTab !== 'reports' && (activeSection === 'all' || activeSection === 'pages') && (
          <div style={{ width: '100%', order: subTab === 'dashboard' && activeSection === 'all' ? 2 : undefined, borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>
                Pages Log ({pages.length})
              </h3>
              {selectedPage && (
                <button
                  onClick={() => setSelectedPage(null)}
                  style={{ fontSize: '0.8rem', color: '#67C84A', background: 'transparent', border: 'none', cursor: 'pointer' }}
                >
                  Clear page filter ({selectedPage})
                </button>
              )}
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ textAlign: 'left', color: 'var(--admin-text-muted, #94a3b8)', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))' }}>
                    <th style={{ padding: '0.65rem 0.85rem' }}>Page URL</th>
                    <th style={{ padding: '0.65rem 0.85rem' }}>Page Views</th>
                    <th style={{ padding: '0.65rem 0.85rem' }}>Unique Visitors</th>
                    {!(subTab === 'dashboard' && activeSection === 'all') && (
                      <>
                        <th style={{ padding: '0.65rem 0.85rem' }}>Avg. Time on Page</th>
                        <th style={{ padding: '0.65rem 0.85rem' }}>Actions</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody>
                  {pages.length === 0 ? (
                    <tr>
                      <td colSpan={subTab === 'dashboard' && activeSection === 'all' ? 3 : 5} style={{ padding: '1.25rem', textAlign: 'center', color: 'var(--admin-text-muted, #94a3b8)' }}>
                        {loading ? 'Loading page stats...' : 'No page views recorded in this range.'}
                      </td>
                    </tr>
                  ) : (
                    pages.slice((pagesPage - 1) * PAGE_SIZE, pagesPage * PAGE_SIZE).map((p) => (
                      <tr key={p.page_path} style={{ borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.08))' }}>
                        <td style={{ padding: '0.65rem 0.85rem', fontFamily: 'monospace', color: 'var(--admin-text-primary, #e2e8f0)' }}>{p.page_path}</td>
                        <td style={{ padding: '0.65rem 0.85rem', fontWeight: 600 }}>{Number(p.page_views).toLocaleString()}</td>
                        <td style={{ padding: '0.65rem 0.85rem' }}>{Number(p.unique_visitors).toLocaleString()}</td>
                        {!(subTab === 'dashboard' && activeSection === 'all') && (
                          <>
                            <td style={{ padding: '0.65rem 0.85rem', color: 'var(--admin-text-muted, #94a3b8)' }}>{formatDuration(p.avg_time_secs)}</td>
                            <td style={{ padding: '0.65rem 0.85rem' }}>
                              <button
                                onClick={() => {
                                  setSelectedPage(p.page_path);
                                  setActiveSection('visitors');
                                }}
                                style={{
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  padding: '0.3rem 0.65rem',
                                  borderRadius: '6px',
                                  border: '1px solid rgba(73,164,41,0.4)',
                                  background: 'rgba(73,164,41,0.12)',
                                  color: '#67C84A',
                                  fontSize: '0.78rem',
                                  cursor: 'pointer'
                                }}
                              >
                                <Filter size={12} />
                                View Visitors
                              </button>
                            </td>
                          </>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {pages.length > PAGE_SIZE && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1.25rem', borderTop: '1px solid var(--admin-border, rgba(148,163,184,0.16))', fontSize: '0.82rem' }}>
                <span style={{ color: 'var(--admin-text-muted, #94a3b8)' }}>
                  Page {pagesPage} of {Math.ceil(pages.length / PAGE_SIZE)}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button type="button" disabled={pagesPage <= 1} onClick={() => setPagesPage((p) => Math.max(1, p - 1))} style={{ padding: '0.3rem 0.7rem', borderRadius: '6px', border: '1px solid var(--admin-border, rgba(148,163,184,0.25))', background: 'transparent', color: 'var(--admin-text-primary, #e2e8f0)', cursor: pagesPage <= 1 ? 'not-allowed' : 'pointer', opacity: pagesPage <= 1 ? 0.5 : 1 }}>Prev</button>
                  <button type="button" disabled={pagesPage >= Math.ceil(pages.length / PAGE_SIZE)} onClick={() => setPagesPage((p) => p + 1)} style={{ padding: '0.3rem 0.7rem', borderRadius: '6px', border: '1px solid var(--admin-border, rgba(148,163,184,0.25))', background: 'transparent', color: 'var(--admin-text-primary, #e2e8f0)', cursor: pagesPage >= Math.ceil(pages.length / PAGE_SIZE) ? 'not-allowed' : 'pointer', opacity: pagesPage >= Math.ceil(pages.length / PAGE_SIZE) ? 0.5 : 1 }}>Next</button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Recent Visitors Table */}
        {subTab !== 'countries' && subTab !== 'devices' && subTab !== 'reports' && (activeSection === 'all' || activeSection === 'visitors') && (
          <div style={{ width: '100%', order: subTab === 'dashboard' && activeSection === 'all' ? 1 : undefined, borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', overflow: 'hidden' }}>
            <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)', display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                <span>Recent Visitors</span>
                {selectedPage && (
                  <span style={{ padding: '0.2rem 0.6rem', borderRadius: '6px', background: 'rgba(73,164,41,0.16)', border: '1px solid rgba(73,164,41,0.4)', color: '#67C84A', fontFamily: 'monospace', fontSize: '0.85rem' }}>
                    {selectedPage}
                  </span>
                )}
                <span>({filteredVisitors.length})</span>
              </h3>
              {(selectedPage || activeSection === 'visitors') && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPage(null);
                    setSelectedDevice(null);
                    setSelectedLocation(null);
                    setActiveCard(null);
                    setActiveSection('all');
                  }}
                  style={{
                    padding: '0.35rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid var(--admin-border, rgba(148,163,184,0.25))',
                    background: 'transparent',
                    color: '#67C84A',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    cursor: 'pointer'
                  }}
                >
                  ← Back to Pages
                </button>
              )}
            </div>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ textAlign: 'left', color: 'var(--admin-text-muted, #94a3b8)', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))' }}>
                    <th style={{ padding: '0.65rem 0.85rem' }}>IP Address</th>
                    {!(subTab === 'dashboard' && activeSection === 'all') && <th style={{ padding: '0.65rem 0.85rem' }}>Visitor</th>}
                    <th style={{ padding: '0.65rem 0.85rem' }}>Location</th>
                    <th style={{ padding: '0.65rem 0.85rem' }}>Device</th>
                    <th style={{ padding: '0.65rem 0.85rem' }}>Browser</th>
                    {subTab === 'dashboard' && activeSection === 'all' ? (
                      <th style={{ padding: '0.65rem 0.85rem' }}>Page</th>
                    ) : (
                      <>
                        <th style={{ padding: '0.65rem 0.85rem' }}>Pages</th>
                        <th style={{ padding: '0.65rem 0.85rem' }}>Page Views</th>
                        <th style={{ padding: '0.65rem 0.85rem' }}>Duration</th>
                      </>
                    )}
                    <th style={{ padding: '0.65rem 0.85rem' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredVisitors.length === 0 ? (
                    <tr>
                      <td colSpan={9} style={{ padding: '1.25rem', textAlign: 'center', color: 'var(--admin-text-muted, #94a3b8)' }}>
                        {loading ? 'Loading visitors...' : 'No visitors recorded in this range.'}
                      </td>
                    </tr>
                  ) : (
                    filteredVisitors.slice((visitorsPage - 1) * PAGE_SIZE, visitorsPage * PAGE_SIZE).map((v) => (
                      <tr key={v.session_id} style={{ borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.08))' }}>
                        <td style={{ padding: '0.65rem 0.85rem', fontFamily: 'monospace', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={v.ip_address}>{v.ip_address}</td>
                        {!(subTab === 'dashboard' && activeSection === 'all') && (
                          <td style={{ padding: '0.65rem 0.85rem', fontFamily: 'monospace', color: '#67C84A' }}>{v.short_id || '—'}</td>
                        )}
                        <td style={{ padding: '0.65rem 0.85rem', whiteSpace: 'nowrap' }}>{v.location}</td>
                        <td style={{ padding: '0.65rem 0.85rem' }}>{v.device}</td>
                        <td style={{ padding: '0.65rem 0.85rem' }}>{v.browser}</td>
                        {subTab === 'dashboard' && activeSection === 'all' ? (
                          <td style={{ padding: '0.65rem 0.85rem', fontFamily: 'monospace', maxWidth: '140px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={v.page}>{v.page}</td>
                        ) : (
                          <>
                            <td style={{ padding: '0.65rem 0.85rem' }}>{v.pages_count ?? 1}</td>
                            <td style={{ padding: '0.65rem 0.85rem' }}>{v.page_views ?? 1}</td>
                            <td style={{ padding: '0.65rem 0.85rem', whiteSpace: 'nowrap' }}>{formatDuration(v.duration_secs)}</td>
                          </>
                        )}
                        <td style={{ padding: '0.65rem 0.85rem' }}>
                          <button
                            type="button"
                            onClick={() => openJourney(v.visitor_id || v.ip_address)}
                            style={{
                              padding: '0.3rem 0.65rem',
                              borderRadius: '6px',
                              border: '1px solid rgba(73,164,41,0.4)',
                              background: 'rgba(73,164,41,0.12)',
                              color: '#67C84A',
                              fontSize: '0.78rem',
                              cursor: 'pointer'
                            }}
                          >
                            View Journey
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {filteredVisitors.length > PAGE_SIZE && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem 1.25rem', borderTop: '1px solid var(--admin-border, rgba(148,163,184,0.16))', fontSize: '0.82rem' }}>
                <span style={{ color: 'var(--admin-text-muted, #94a3b8)' }}>
                  Page {visitorsPage} of {Math.ceil(filteredVisitors.length / PAGE_SIZE)}
                </span>
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  <button type="button" disabled={visitorsPage <= 1} onClick={() => setVisitorsPage((p) => Math.max(1, p - 1))} style={{ padding: '0.3rem 0.65rem', borderRadius: '6px', border: '1px solid var(--admin-border, rgba(148,163,184,0.25))', background: 'transparent', color: 'var(--admin-text-primary, #e2e8f0)', cursor: visitorsPage <= 1 ? 'not-allowed' : 'pointer', opacity: visitorsPage <= 1 ? 0.5 : 1 }}>Prev</button>
                  {Array.from({ length: Math.ceil(filteredVisitors.length / PAGE_SIZE) }, (_, idx) => idx + 1).map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setVisitorsPage(num)}
                      style={{
                        padding: '0.3rem 0.65rem',
                        borderRadius: '6px',
                        border: '1px solid var(--admin-border, rgba(148,163,184,0.25))',
                        background: visitorsPage === num ? '#3E8F2A' : 'transparent',
                        color: visitorsPage === num ? '#ffffff' : 'var(--admin-text-primary, #e2e8f0)',
                        fontWeight: visitorsPage === num ? 700 : 400,
                        cursor: 'pointer'
                      }}
                    >
                      {num}
                    </button>
                  ))}
                  <button type="button" disabled={visitorsPage >= Math.ceil(filteredVisitors.length / PAGE_SIZE)} onClick={() => setVisitorsPage((p) => p + 1)} style={{ padding: '0.3rem 0.65rem', borderRadius: '6px', border: '1px solid var(--admin-border, rgba(148,163,184,0.25))', background: 'transparent', color: 'var(--admin-text-primary, #e2e8f0)', cursor: visitorsPage >= Math.ceil(filteredVisitors.length / PAGE_SIZE) ? 'not-allowed' : 'pointer', opacity: visitorsPage >= Math.ceil(filteredVisitors.length / PAGE_SIZE) ? 0.5 : 1 }}>Next</button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Most Active Hours (Heatmap) & Top Events on Dashboard */}
      {subTab === 'dashboard' && activeSection === 'all' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {/* Most Active Hours */}
          <div style={{ borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', padding: '1.25rem', overflowX: 'auto' }}>
            <h3 style={{ margin: '0 0 1rem', fontSize: '1rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>
              Most Active Hours <span style={{ fontSize: '0.8rem', fontWeight: 400, color: 'var(--admin-text-muted, #94a3b8)' }}>(Server Time)</span>
            </h3>
            {(() => {
              const grid: Record<number, Record<number, number>> = {};
              let maxVal = 0;
              for (const row of heatmap) {
                const d = Number(row.d);
                const h = Number(row.h);
                const c = Number(row.cnt);
                if (!grid[d]) grid[d] = {};
                grid[d][h] = c;
                if (c > maxVal) maxVal = c;
              }
              const days = [
                { d: 2, name: 'Mon' },
                { d: 3, name: 'Tue' },
                { d: 4, name: 'Wed' },
                { d: 5, name: 'Thu' },
                { d: 6, name: 'Fri' },
                { d: 7, name: 'Sat' },
                { d: 1, name: 'Sun' }
              ];
              return (
                <div style={{ minWidth: '680px', display: 'grid', gridTemplateColumns: '44px repeat(24, 1fr)', gap: '4px', alignItems: 'center' }}>
                  <div />
                  {['12am', '4am', '8am', '12pm', '4pm', '8pm'].map((lbl) => (
                    <div key={lbl} style={{ gridColumn: 'span 4', fontSize: '0.72rem', color: 'var(--admin-text-muted, #94a3b8)', fontWeight: 600 }}>
                      {lbl}
                    </div>
                  ))}
                  {days.map(({ d, name }) => (
                    <React.Fragment key={d}>
                      <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted, #94a3b8)', textAlign: 'right', paddingRight: '6px' }}>{name}</div>
                      {Array.from({ length: 24 }, (_, h) => {
                        const val = grid[d]?.[h] || 0;
                        const opacity = maxVal > 0 ? Math.max(val > 0 ? 0.2 : 0, val / maxVal) : 0;
                        return (
                          <div
                            key={h}
                            title={`${name} ${h}:00 — ${val} views`}
                            style={{
                              height: '24px',
                              borderRadius: '4px',
                              cursor: 'pointer',
                              background: val > 0 ? `rgba(73, 164, 41, ${opacity})` : 'rgba(148,163,184,0.1)'
                            }}
                          />
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* Visitor Journey Modal */}
      {journeyVisitor && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.65)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem'
          }}
          onClick={() => setJourneyVisitor(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '580px',
              maxHeight: '80vh',
              overflowY: 'auto',
              borderRadius: '12px',
              background: 'var(--admin-card-bg, #0f172a)',
              border: '1px solid var(--admin-border, rgba(148,163,184,0.25))',
              padding: '1.25rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.05rem', color: 'var(--admin-text-primary, #f8fafc)' }}>
                  Visitor Journey
                </h3>
                <div style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: '#67C84A', marginTop: '0.2rem' }}>
                  Visitor ID: {journeyVisitor} • {journeySteps.length} Page Views
                </div>
              </div>
              <button
                type="button"
                onClick={() => setJourneyVisitor(null)}
                style={{
                  padding: '0.35rem 0.7rem',
                  borderRadius: '6px',
                  border: '1px solid var(--admin-border, rgba(148,163,184,0.25))',
                  background: 'transparent',
                  color: 'var(--admin-text-primary, #e2e8f0)',
                  cursor: 'pointer'
                }}
              >
                Close
              </button>
            </div>

            {journeyLoading ? (
              <div style={{ padding: '1rem', color: 'var(--admin-text-muted, #94a3b8)' }}>Loading journey...</div>
            ) : journeySteps.length === 0 ? (
              <div style={{ padding: '1rem', color: 'var(--admin-text-muted, #94a3b8)' }}>No page views recorded.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {journeySteps.map((step, idx) => (
                  <div
                    key={`${step.created_at}-${idx}`}
                    style={{
                      display: 'flex',
                      gap: '0.75rem',
                      alignItems: 'center',
                      padding: '0.5rem 0.75rem',
                      borderRadius: '8px',
                      background: 'rgba(148,163,184,0.06)',
                      fontSize: '0.82rem'
                    }}
                  >
                    <span style={{ color: 'var(--admin-text-muted, #94a3b8)', whiteSpace: 'nowrap' }}>{formatDDMMYYYY(step.created_at)}</span>
                    <span style={{ color: '#67C84A' }}>→</span>
                    <span style={{ fontFamily: 'monospace', color: 'var(--admin-text-primary, #e2e8f0)' }}>{step.page}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
