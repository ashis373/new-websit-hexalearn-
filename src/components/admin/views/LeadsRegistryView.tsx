import React from 'react';
import { UserCheck } from 'lucide-react';
import { EnterpriseLead } from '../../../data/leadDemand';

interface LeadsRegistryViewProps {
  leads: EnterpriseLead[];
  selectedLead: EnterpriseLead | null;
  setSelectedLead: (lead: EnterpriseLead | null) => void;
}

export const LeadsRegistryView: React.FC<LeadsRegistryViewProps> = ({
  leads,
  selectedLead,
  setSelectedLead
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
            backgroundColor: 'var(--admin-status-success-bg)',
            color: 'var(--admin-status-success-text)',
            letterSpacing: '0.05em'
          }}>
            LIVE DATABASE
          </span>
          <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', fontWeight: 600 }}>
            No live lead database or CRM connected. Displayed leads (e.g. Dr. Sarah Jenkins, Marcus Vance) are synthetic sample records demonstrating journey attribution schema.
          </span>
        </div>
        <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
          Operational status: Disconnected
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Governed inbound lead registry</h1>
          <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)' }}>
            PROTOTYPE
          </span>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0 0 0' }}>Full contextual lead capture schema: Source channel, landing page journey, intent qualification, and timeline audit.</p>
      </div>

      <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)', fontSize: '0.75rem', textTransform: 'uppercase' }}>
              <th style={{ padding: '1rem' }}>Contact & organization</th>
              <th style={{ padding: '1rem' }}>Initiative intent</th>
              <th style={{ padding: '1rem' }}>Journey source</th>
              <th style={{ padding: '1rem' }}>Score</th>
              <th style={{ padding: '1rem' }}>Assigned owner</th>
              <th style={{ padding: '1rem', textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id} style={{ borderBottom: '1px solid var(--admin-border-subtle)' }}>
                <td style={{ padding: '1rem' }}>
                  <strong style={{ color: 'var(--admin-text-primary)' }}>{lead.contact.name}</strong>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{lead.contact.jobTitle} · {lead.contact.company}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)' }}>{lead.contact.email}</div>
                </td>
                <td style={{ padding: '1rem' }}>
                  <div style={{ fontWeight: 700, color: 'var(--admin-text-primary)' }}>{lead.intent.service}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>{lead.intent.practice}</div>
                </td>
                <td style={{ padding: '1rem', color: 'var(--admin-text-muted)' }}>
                  <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-secondary)' }}>{lead.source.landingPage}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--admin-text-dim)' }}>{lead.source.channel}</div>
                </td>
                <td style={{ padding: '1rem' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                    {lead.qualification.score}/100 ({lead.qualification.priority})
                  </span>
                </td>
                <td style={{ padding: '1rem', color: 'var(--admin-text-primary)', fontWeight: 600 }}>
                  {lead.ownership.assignedTo}
                </td>
                <td style={{ padding: '1rem', textAlign: 'right' }}>
                  <button
                    onClick={() => setSelectedLead(lead)}
                    style={{ padding: '0.35rem 0.75rem', borderRadius: '4px', backgroundColor: 'var(--admin-brand-blue)', border: 'none', color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                  >
                    Inspect Lead & Timeline →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Lead Timeline & Detail Modal */}
      {selectedLead && (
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
          zIndex: 999
        }}>
          <div style={{
            width: '720px',
            backgroundColor: 'var(--admin-modal-bg)',
            borderRadius: '12px',
            padding: '2rem',
            border: '1.5px solid var(--admin-brand-blue)',
            maxHeight: '85vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1.35rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
                  {selectedLead.contact.name} — {selectedLead.contact.company}
                </h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--admin-brand-cyan)' }}>
                  {selectedLead.contact.jobTitle} · {selectedLead.organization.industry}
                </div>
              </div>
              <button onClick={() => setSelectedLead(null)} style={{ background: 'none', border: 'none', color: 'var(--admin-text-muted)', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>

            {/* Score Justification */}
            <div style={{ backgroundColor: 'var(--admin-surface-subtle)', padding: '1rem', borderRadius: '6px', border: '1px solid var(--admin-border)', marginBottom: '1.5rem' }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--admin-status-success-text)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                Lead Qualification Score: {selectedLead.qualification.score}/100 ({selectedLead.qualification.priority})
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                {(selectedLead.qualification?.scoreJustification || []).map((j, idx) => (
                  <div key={idx} style={{ fontSize: '0.8rem', color: 'var(--admin-text-secondary)' }}>• {j}</div>
                ))}
              </div>
            </div>

            {/* Chronological Website Journey Timeline */}
            <h4 style={{ fontSize: '1rem', color: 'var(--admin-text-primary)', margin: '0 0 1rem 0', fontWeight: 700 }}>Observed website journey & context timeline</h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.5rem' }}>
              {(selectedLead.timeline || []).map((item, idx) => (
                <div key={idx} style={{ padding: '0.75rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-nested)', border: '1px solid var(--admin-border-subtle)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong style={{ color: 'var(--admin-text-primary)', fontSize: '0.85rem' }}>{item.event}</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>{item.details}</div>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-cyan)', fontFamily: 'monospace' }}>{item.timestamp}</div>
                </div>
              ))}
            </div>

            {(() => {
              const summaryText = selectedLead.intent?.summary || '';
              const match = summaryText.match(/\[Stored Resume File\]:\s*(\S+)/i);
              if (!match) return null;
              return (
                <div style={{ marginBottom: '1rem', padding: '0.85rem 1rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-nested)', border: '1px solid var(--admin-brand-blue)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
                  <div>
                    <strong style={{ color: 'var(--admin-text-primary)', fontSize: '0.85rem' }}>Candidate Resume / CV</strong>
                    <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-muted)' }}>Uploaded via Careers application</div>
                  </div>
                  <a
                    href={match[1]}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ padding: '0.45rem 0.9rem', borderRadius: '6px', backgroundColor: '#3E8F2A', color: '#ffffff', fontSize: '0.78rem', fontWeight: 700, textDecoration: 'none' }}
                  >
                    Download / View CV
                  </a>
                </div>
              );
            })()}

            <button
              onClick={() => setSelectedLead(null)}
              style={{ width: '100%', padding: '0.65rem', borderRadius: '6px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: 'var(--admin-text-primary)', fontWeight: 700, cursor: 'pointer' }}
            >Close inspector</button>
          </div>
        </div>
      )}
    </div>
  );
};
