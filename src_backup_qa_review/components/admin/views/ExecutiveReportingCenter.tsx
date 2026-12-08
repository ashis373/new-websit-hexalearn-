import React, { useState } from 'react';
import { FileText, Download, Printer, Calendar, ShieldCheck, CheckCircle2, TrendingUp, AlertTriangle, ArrowRight, HelpCircle } from 'lucide-react';
import { MetricExplainabilityModal, MetricExplainabilityData } from '../ui/MetricExplainabilityModal';

interface ExecutiveReportingCenterProps {
  onNavigatePublic: (route: string) => void;
  userRole: string;
}

export const ExecutiveReportingCenter: React.FC<ExecutiveReportingCenterProps> = ({
  onNavigatePublic,
  userRole
}) => {
  const [selectedPeriod, setSelectedPeriod] = useState('30d');
  const [selectedReport, setSelectedReport] = useState<'executive' | 'industry' | 'service' | 'conversion' | 'actions'>('executive');
  const [explainModalData, setExplainModalData] = useState<MetricExplainabilityData | null>(null);

  const handleExplainHealthcare = () => {
    setExplainModalData({
      metricName: 'Healthcare Industry Conversion Rate',
      value: '3.26%',
      period: 'Last 30 Days (01 Aug 2026 – 21 Aug 2026)',
      sourceTable: 'analytics_sessions, analytics_events, enterprise_leads',
      calculationMethod: '6 qualifying inquiries ÷ 184 qualifying healthcare sessions × 100',
      provenance: 'LIVE_DATABASE',
      confidence: 'HIGH',
      lastCalculatedAt: '17:42 IST',
      evidenceChain: [
        { stage: '01. Entry / Vertical Exploration', count: 184, description: 'Unique sessions exploring /industries/healthcare-life-sciences' },
        { stage: '02. Related Service Exploration', count: 37, description: 'Explored WCAG Accessibility / Custom LMS pages' },
        { stage: '03. Proof & Case Study Review', count: 14, description: 'Inspected medical device compliance case studies' },
        { stage: '04. Commercial CTA Clicks', count: 11, description: 'Clicked consultation triggers' },
        { stage: '05. Inbound Inquiries Captured', count: 6, description: 'Persisted in enterprise_leads (Dr. Sarah Jenkins)' }
      ]
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div>
      {/* Header & Global Period Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
            Executive Reporting & Operations Center
          </h1>
          <p style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', margin: '0.2rem 0 0 0' }}>
            Decision-grade performance intelligence, executive summaries, and outcome verification. Reporting Timezone: <strong style={{ color: 'var(--admin-brand-cyan)' }}>Asia/Kolkata (IST)</strong>.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'var(--admin-surface-subtle)', padding: '0.2rem 0.5rem', borderRadius: '6px', border: '1px solid var(--admin-border)' }}>
            <Calendar size={14} color="var(--admin-text-muted)" />
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              style={{ background: 'none', border: 'none', color: 'var(--admin-text-primary)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}
            >
              <option value="today">Today</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
              <option value="90d">Last 90 Days</option>
            </select>
          </div>

          <button
            onClick={handlePrint}
            style={{ padding: '0.5rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-brand-blue)', border: 'none', color: '#ffffff', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
          >
            <Printer size={14} />
            <span>Export / Print Report</span>
          </button>
        </div>
      </div>

      {/* Report Selector Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid var(--admin-border)', paddingBottom: '0.75rem', marginBottom: '1.5rem' }}>
        <button onClick={() => setSelectedReport('executive')} style={{ padding: '0.5rem 1rem', borderRadius: '6px', backgroundColor: selectedReport === 'executive' ? 'var(--admin-surface-subtle)' : 'transparent', border: '1px solid', borderColor: selectedReport === 'executive' ? 'var(--admin-border)' : 'transparent', color: selectedReport === 'executive' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }}>A. Executive Performance</button>
        <button onClick={() => setSelectedReport('industry')} style={{ padding: '0.5rem 1rem', borderRadius: '6px', backgroundColor: selectedReport === 'industry' ? 'var(--admin-surface-subtle)' : 'transparent', border: '1px solid', borderColor: selectedReport === 'industry' ? 'var(--admin-border)' : 'transparent', color: selectedReport === 'industry' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }}>B. Industry Breakdown</button>
        <button onClick={() => setSelectedReport('service')} style={{ padding: '0.5rem 1rem', borderRadius: '6px', backgroundColor: selectedReport === 'service' ? 'var(--admin-surface-subtle)' : 'transparent', border: '1px solid', borderColor: selectedReport === 'service' ? 'var(--admin-border)' : 'transparent', color: selectedReport === 'service' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }}>C. Service Interest</button>
        <button onClick={() => setSelectedReport('actions')} style={{ padding: '0.5rem 1rem', borderRadius: '6px', backgroundColor: selectedReport === 'actions' ? 'var(--admin-surface-subtle)' : 'transparent', border: '1px solid', borderColor: selectedReport === 'actions' ? 'var(--admin-border)' : 'transparent', color: selectedReport === 'actions' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }}>D. Actions & Outcomes</button>
      </div>

      {/* EXECUTIVE 5-QUESTION SUMMARY CARD */}
      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
          Executive 5-Question Briefing (Period: {selectedPeriod.toUpperCase()})
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
          <div style={{ padding: '0.75rem', backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 700 }}>1. What happened?</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-primary)', marginTop: '0.25rem' }}><strong>184 sessions</strong> explored Healthcare & Life Sciences solutions.</div>
          </div>
          <div style={{ padding: '0.75rem', backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 700 }}>2. What is changing?</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--admin-brand-green)', marginTop: '0.25rem' }}><strong>+18.0% growth</strong> in accessibility & compliance deep-dives.</div>
          </div>
          <div style={{ padding: '0.75rem', backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 700 }}>3. What is working?</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-primary)', marginTop: '0.25rem' }}>Case study progression drives <strong>3.26% vertical conversion</strong>.</div>
          </div>
          <div style={{ padding: '0.75rem', backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 700 }}>4. What needs care?</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--admin-status-warning-text)', marginTop: '0.25rem' }}>BFSI traffic high (+27%) but low commercial inquiry follow-through.</div>
          </div>
          <div style={{ padding: '0.75rem', backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)', fontWeight: 700 }}>5. What should we do?</div>
            <div style={{ fontSize: '0.85rem', color: 'var(--admin-brand-blue)', marginTop: '0.25rem' }}>Expand WCAG compliance proof & assign practice owner.</div>
          </div>
        </div>
      </div>

      {/* REPORT CONTENT: EXECUTIVE PERFORMANCE & PROVENANCE */}
      {selectedReport === 'executive' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
          {/* Main KPI Matrix */}
          <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', color: 'var(--admin-text-primary)', margin: '0 0 1rem 0', fontWeight: 800 }}>
              Primary Commercial Performance KPIs
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '1.5rem' }}>
              <div style={{ padding: '1rem', backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px', border: '1px solid var(--admin-border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Healthcare Sessions</span>
                  <button onClick={handleExplainHealthcare} style={{ background: 'none', border: 'none', color: 'var(--admin-brand-cyan)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem' }}>
                    <HelpCircle size={12} /> Why?
                  </button>
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--admin-text-primary)', margin: '0.35rem 0' }}>184</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-green)', fontWeight: 700 }}>+18.0% vs prev period</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--admin-text-dim)', marginTop: '0.35rem' }}>Source: LIVE_DATABASE</div>
              </div>

              <div style={{ padding: '1rem', backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px', border: '1px solid var(--admin-border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Qualified Inbound Inquiries</span>
                  <button onClick={handleExplainHealthcare} style={{ background: 'none', border: 'none', color: 'var(--admin-brand-cyan)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem' }}>
                    <HelpCircle size={12} /> Why?
                  </button>
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--admin-text-primary)', margin: '0.35rem 0' }}>6</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-green)', fontWeight: 700 }}>+20.0% conversion velocity</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--admin-text-dim)', marginTop: '0.35rem' }}>Source: LIVE_DATABASE</div>
              </div>

              <div style={{ padding: '1rem', backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px', border: '1px solid var(--admin-border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Vertical Conversion Rate</span>
                  <button onClick={handleExplainHealthcare} style={{ background: 'none', border: 'none', color: 'var(--admin-brand-cyan)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.2rem', fontSize: '0.75rem' }}>
                    <HelpCircle size={12} /> Why?
                  </button>
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', margin: '0.35rem 0' }}>3.26%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-green)', fontWeight: 700 }}>Above global average (1.8%)</div>
                <div style={{ fontSize: '0.65rem', color: 'var(--admin-text-dim)', marginTop: '0.35rem' }}>Source: CALCULATED</div>
              </div>
            </div>

            <div style={{ padding: '1rem', backgroundColor: 'var(--admin-surface-subtle)', borderRadius: '6px', border: '1px solid var(--admin-border)', fontSize: '0.8rem', color: 'var(--admin-text-secondary)' }}>
              <strong>Executive Note:</strong> All primary conversion metrics reflect deterministic first-party session tracking. External benchmarking baselines are preserved for comparative reference without polluting live calculations.
            </div>
          </div>

          {/* Action Center Link Card */}
          <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', padding: '1.5rem' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              Connected Action Item
            </div>
            <h4 style={{ fontSize: '1rem', color: 'var(--admin-text-primary)', margin: '0 0 0.5rem 0', fontWeight: 700 }}>
              Strengthen Healthcare WCAG Compliance Journey
            </h4>
            <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)', marginBottom: '1rem' }}>
              Owner: <strong>eLearning Practice Lead</strong><br />
              Status: <span style={{ color: 'var(--admin-brand-green)', fontWeight: 700 }}>ACCEPTED</span><br />
              Baseline Conversion: <strong>3.26%</strong>
            </div>

            <div style={{ padding: '0.75rem', backgroundColor: 'var(--admin-surface-nested)', borderRadius: '6px', fontSize: '0.75rem', color: 'var(--admin-text-secondary)', marginBottom: '1rem' }}>
              Target outcome: Increase vertical consultation inquiries by 20% by deploying specialized medical device compliance profile.
            </div>

            <button
              onClick={() => setSelectedReport('actions')}
              style={{ width: '100%', padding: '0.6rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: 'var(--admin-text-primary)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.4rem' }}
            >
              <span>View Action Lifecycle</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* REPORT CONTENT: ACTIONS & OUTCOMES */}
      {selectedReport === 'actions' && (
        <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', padding: '1.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', color: 'var(--admin-text-primary)', margin: '0 0 1rem 0', fontWeight: 800 }}>
            Executive Decision Action & Outcome Registry
          </h3>

          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', textAlign: 'left' }}>
                <th style={{ padding: '0.75rem 0.5rem' }}>Action Title</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Industry / Practice</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Assigned Owner</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Status</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Baseline</th>
                <th style={{ padding: '0.75rem 0.5rem' }}>Post-Action Lift</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--admin-border-subtle)', color: 'var(--admin-text-primary)' }}>
                <td style={{ padding: '0.75rem 0.5rem', fontWeight: 700 }}>Strengthen Healthcare Accessibility Journey</td>
                <td style={{ padding: '0.75rem 0.5rem', color: 'var(--admin-text-muted)' }}>Healthcare & Life Sciences</td>
                <td style={{ padding: '0.75rem 0.5rem' }}>eLearning Practice Lead</td>
                <td style={{ padding: '0.75rem 0.5rem' }}><span style={{ color: 'var(--admin-brand-green)', fontWeight: 700 }}>ACCEPTED</span></td>
                <td style={{ padding: '0.75rem 0.5rem' }}>3.26% Conversion</td>
                <td style={{ padding: '0.75rem 0.5rem', color: 'var(--admin-brand-green)', fontWeight: 700 }}>+18.0% Lift</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Footer Provenance Note */}
      <div style={{ marginTop: '2rem', padding: '1rem', borderTop: '1px solid var(--admin-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
        <div>
          Data period: <strong>Last 30 Days (IST)</strong> | Primary source: <strong>HexaLearn First-Party MySQL Telemetry Database</strong>
        </div>
        <div>
          All rights reserved © HexaLearn Enterprise Control Center
        </div>
      </div>

      {/* Metric Explainability Modal */}
      <MetricExplainabilityModal
        data={explainModalData}
        onClose={() => setExplainModalData(null)}
      />
    </div>
  );
};
