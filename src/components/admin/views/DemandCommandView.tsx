import React from 'react';
import { Target, ArrowRight, UserCheck, Briefcase } from 'lucide-react';
import { EnterpriseLead, EnterpriseOpportunity } from '../../../data/leadDemand';

interface DemandCommandViewProps {
  leads: EnterpriseLead[];
  opportunities: EnterpriseOpportunity[];
  onNavigateTab: (tab: any) => void;
  onSelectLead: (lead: EnterpriseLead) => void;
}

export const DemandCommandView: React.FC<DemandCommandViewProps> = ({
  leads,
  opportunities,
  onNavigateTab,
  onSelectLead
}) => {
  return (
    <div>
      {/* 00. PROTOTYPE / SAMPLE DATA GOVERNANCE BANNER */}
      <div style={{
        padding: '0.85rem 1.25rem',
        borderRadius: '8px',
        backgroundColor: 'rgba(234, 179, 8, 0.12)',
        border: '1px solid rgba(234, 179, 8, 0.35)',
        marginBottom: '1.75rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span style={{
            fontSize: '0.7rem',
            fontWeight: 900,
            padding: '0.2rem 0.6rem',
            borderRadius: '4px',
            backgroundColor: 'var(--admin-status-warning-bg)',
            color: 'var(--admin-status-warning-text)',
            letterSpacing: '0.05em'
          }}>
            PROTOTYPE — SAMPLE DATA
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', fontWeight: 600 }}>
            Not connected to production analytics or live CRM. Displayed traffic, pipeline totals, and lead metrics are synthetic sample values.
          </span>
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
          Operational status: Disconnected
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Enterprise digital demand & conversion operations</h1>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)' }}>
            PROTOTYPE
          </span>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>
          Architectural blueprint connecting website visitor journey attribution directly with qualified sales pipeline and practice revenue.
        </p>
      </div>

      {/* Demand Pipeline Visualizer */}
      <div style={{ backgroundColor: 'var(--admin-surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--admin-border)', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <h3 style={{ fontSize: '1.15rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 700 }}>Commercial conversion pipeline (Sample Model)</h3>
          <span style={{ fontSize: '0.72rem', color: 'var(--admin-text-dim)', fontWeight: 700, textTransform: 'uppercase' }}>
            Reference Mock Telemetry
          </span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div style={{ backgroundColor: 'var(--admin-surface-nested)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--admin-border)', textAlign: 'center', flex: 1, minWidth: '150px' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', fontWeight: 800 }}>VISITORS</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>14,820</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--admin-brand-cyan)' }}>Total traffic</div>
          </div>

          <ArrowRight size={18} color="var(--admin-brand-cyan)" />

          <div style={{ backgroundColor: 'var(--admin-surface-nested)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--admin-border)', textAlign: 'center', flex: 1, minWidth: '150px' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', fontWeight: 800 }}>HIGH INTENT</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>3,240</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--admin-brand-cyan)' }}>21.8% Flow</div>
          </div>

          <ArrowRight size={18} color="var(--admin-brand-cyan)" />

          <div style={{ backgroundColor: 'var(--admin-surface-nested)', padding: '1.25rem', borderRadius: '8px', border: '1px solid var(--admin-border)', textAlign: 'center', flex: 1, minWidth: '150px' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', fontWeight: 800 }}>LEADS LOGGED</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>{leads.length} Active</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--admin-brand-cyan)' }}>Verified inbound</div>
          </div>

          <ArrowRight size={18} color="var(--admin-brand-green)" />

          <div style={{ backgroundColor: 'var(--admin-surface-nested)', padding: '1.25rem', borderRadius: '8px', border: '1.5px solid var(--admin-brand-green)', textAlign: 'center', flex: 1, minWidth: '150px' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--admin-brand-green)', fontWeight: 800 }}>PIPELINE VALUE</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--admin-brand-green)' }}>$325,000</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)' }}>{opportunities.length} Active Deals</div>
          </div>
        </div>
      </div>

      {/* Split Views */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '1.5rem' }}>
        <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.75rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1.05rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 700 }}>Latest high-intent inbound leads</h3>
            <button
              onClick={() => onNavigateTab('leads-registry')}
              style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 600 }}
            >
              View All Leads ({leads.length}) →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {leads.map((l) => (
              <div 
                key={l.id} 
                onClick={() => {
                  onSelectLead(l);
                  onNavigateTab('leads-registry');
                }}
                style={{ padding: '1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
              >
                <div>
                  <strong style={{ color: 'var(--admin-text-primary)', fontSize: '0.95rem' }}>{l.contact.name}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{l.contact.company} · {l.organization.industry}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)', marginTop: '0.2rem' }}>Intent: {l.intent.service}</div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                    Score: {l.qualification.score}/100
                  </span>
                  <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)', marginTop: '0.35rem' }}>{l.ownership.assignedTo}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.75rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
          <h3 style={{ fontSize: '1.05rem', color: 'var(--admin-text-primary)', margin: '0 0 1.25rem 0', fontWeight: 700 }}>Active opportunities by practice</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {opportunities.map((opp) => (
              <div key={opp.id} style={{ padding: '1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border-subtle)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <strong style={{ color: 'var(--admin-text-primary)', fontSize: '0.9rem' }}>{opp.accountName}</strong>
                  <span style={{ fontWeight: 800, color: 'var(--admin-brand-green)', fontSize: '0.95rem' }}>{opp.estimatedValue}</span>
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Practice: {opp.practice} ({opp.stage})</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
