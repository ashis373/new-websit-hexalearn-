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

type RangeKey = 'today' | '7d' | '30d' | '90d';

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

export const VisitorAnalyticsView: React.FC = () => {
  const [range, setRange] = useState<RangeKey>('7d');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedPage, setSelectedPage] = useState<string | null>(null);
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'mobile' | null>(null);
  const [activeSection, setActiveSection] = useState<'all' | 'pages' | 'visitors'>('all');
  const [activeCard, setActiveCard] = useState<string | null>(null);
  const [subTab, setSubTab] = useState<'dashboard' | 'pages' | 'visitors' | 'countries' | 'devices'>('dashboard');
  const [journeyVisitor, setJourneyVisitor] = useState<string | null>(null);
  const [journeySteps, setJourneySteps] = useState<Array<{ page: string; created_at: string }>>([]);
  const [journeyLoading, setJourneyLoading] = useState(false);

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
      setJourneySteps(data.steps || []);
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

  const fetchAnalytics = async (activeRange: RangeKey) => {
    setLoading(true);
    setError(null);
    try {
      const admin = getAuthenticatedAdminUser();
      const headers: Record<string, string> = {};
      if (admin?.token) {
        headers['Authorization'] = `Bearer ${admin.token}`;
      }
      const res = await fetch(
        getApiUrl(`/backend/api/telemetry.php?mode=visitor_analytics&range=${activeRange}`),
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
          {(['today', '7d', '30d', '90d'] as RangeKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setRange(key)}
              style={{
                padding: '0.45rem 0.85rem',
                borderRadius: '8px',
                border: '1px solid var(--admin-border, rgba(148,163,184,0.2))',
                background: range === key ? '#3E8F2A' : 'transparent',
                color: range === key ? '#ffffff' : 'var(--admin-text-primary, #e2e8f0)',
                fontWeight: 600,
                fontSize: '0.82rem',
                cursor: 'pointer'
              }}
            >
              {key === 'today' ? 'Today' : key.toUpperCase()}
            </button>
          ))}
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
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))', paddingBottom: '0.75rem' }}>
        {([
          { id: 'dashboard', label: 'Dashboard' },
          { id: 'pages', label: 'Pages Log' },
          { id: 'visitors', label: 'Visitors Log' },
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
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted, #94a3b8)' }}>{card.label}</span>
                <Icon size={16} color="#49A429" />
              </div>
              <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--admin-text-primary, #f8fafc)' }}>
                {loading ? '—' : card.value.toLocaleString()}
              </div>
            </button>
          );
        })}
      </div>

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
                </tr>
              </thead>
              <tbody>
                {Object.entries(
                  filteredVisitors.reduce<Record<string, number>>((acc, v) => {
                    const key = v.location || 'Unknown';
                    acc[key] = (acc[key] || 0) + 1;
                    return acc;
                  }, {})
                ).map(([tz, count]) => (
                  <tr key={tz} style={{ borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.08))' }}>
                    <td style={{ padding: '0.75rem 1.25rem' }}>{tz}</td>
                    <td style={{ padding: '0.75rem 1.25rem', fontWeight: 600 }}>{count}</td>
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
          gridTemplateColumns: subTab === 'dashboard' && activeSection === 'all' ? 'minmax(0, 1.35fr) minmax(0, 1fr)' : undefined,
          flexDirection: subTab === 'dashboard' && activeSection === 'all' ? undefined : 'column',
          gap: '1.25rem',
          alignItems: 'start'
        }}
      >
      {/* Pages Log Table */}
      {subTab !== 'countries' && subTab !== 'devices' && (activeSection === 'all' || activeSection === 'pages') && (
      <div style={{ width: '100%', borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', overflow: 'hidden' }}>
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
                <th style={{ padding: '0.75rem 1.25rem' }}>Page URL</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Page Views</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Unique Visitors</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pages.length === 0 ? (
                <tr>
                  <td colSpan={4} style={{ padding: '1.25rem', textAlign: 'center', color: 'var(--admin-text-muted, #94a3b8)' }}>
                    {loading ? 'Loading page stats...' : 'No page views recorded in this range.'}
                  </td>
                </tr>
              ) : (
                pages.map((p) => (
                  <tr key={p.page_path} style={{ borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.08))' }}>
                    <td style={{ padding: '0.75rem 1.25rem', fontFamily: 'monospace', color: 'var(--admin-text-primary, #e2e8f0)' }}>{p.page_path}</td>
                    <td style={{ padding: '0.75rem 1.25rem', fontWeight: 600 }}>{Number(p.page_views).toLocaleString()}</td>
                    <td style={{ padding: '0.75rem 1.25rem' }}>{Number(p.unique_visitors).toLocaleString()}</td>
                    <td style={{ padding: '0.75rem 1.25rem' }}>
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
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      )}

      {/* Recent Visitors Table */}
      {subTab !== 'countries' && subTab !== 'devices' && (activeSection === 'all' || activeSection === 'visitors') && (
      <div style={{ width: '100%', borderRadius: '12px', background: 'var(--admin-card-bg, rgba(15,23,42,0.7))', border: '1px solid var(--admin-border, rgba(148,163,184,0.16))', overflow: 'hidden' }}>
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.16))', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'var(--admin-text-primary, #f8fafc)' }}>
            Recent Visitors {selectedPage ? `on ${selectedPage}` : ''} ({filteredVisitors.length})
          </h3>
          {(selectedPage || activeSection === 'visitors') && (
            <button
              type="button"
              onClick={() => {
                setSelectedPage(null);
                setSelectedDevice(null);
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
                <th style={{ padding: '0.75rem 1.25rem' }}>IP Address</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Visitor</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Location</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Device</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Browser</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Pages</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Page Views</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>First Visit</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Last Visit</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Duration</th>
                <th style={{ padding: '0.75rem 1.25rem' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredVisitors.length === 0 ? (
                <tr>
                  <td colSpan={11} style={{ padding: '1.25rem', textAlign: 'center', color: 'var(--admin-text-muted, #94a3b8)' }}>
                    {loading ? 'Loading visitors...' : 'No visitors recorded in this range.'}
                  </td>
                </tr>
              ) : (
                filteredVisitors.map((v) => (
                  <tr key={v.session_id} style={{ borderBottom: '1px solid var(--admin-border, rgba(148,163,184,0.08))' }}>
                    <td style={{ padding: '0.75rem 1.25rem', fontFamily: 'monospace' }}>{v.ip_address}</td>
                    <td style={{ padding: '0.75rem 1.25rem', fontFamily: 'monospace', color: '#67C84A' }}>{v.short_id || '—'}</td>
                    <td style={{ padding: '0.75rem 1.25rem' }}>{v.location}</td>
                    <td style={{ padding: '0.75rem 1.25rem' }}>{v.device}</td>
                    <td style={{ padding: '0.75rem 1.25rem' }}>{v.browser}</td>
                    <td style={{ padding: '0.75rem 1.25rem' }}>{v.pages_count ?? 1}</td>
                    <td style={{ padding: '0.75rem 1.25rem' }}>{v.page_views ?? 1}</td>
                    <td style={{ padding: '0.75rem 1.25rem', color: 'var(--admin-text-muted, #94a3b8)', whiteSpace: 'nowrap' }}>{v.first_visit || v.created_at}</td>
                    <td style={{ padding: '0.75rem 1.25rem', color: 'var(--admin-text-muted, #94a3b8)', whiteSpace: 'nowrap' }}>{v.last_visit || v.created_at}</td>
                    <td style={{ padding: '0.75rem 1.25rem', whiteSpace: 'nowrap' }}>{formatDuration(v.duration_secs)}</td>
                    <td style={{ padding: '0.75rem 1.25rem' }}>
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
      </div>
      )}
      </div>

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
                  {journeyVisitor} • {journeySteps.length} Page Views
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
                    <span style={{ color: 'var(--admin-text-muted, #94a3b8)', whiteSpace: 'nowrap' }}>{step.created_at}</span>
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
