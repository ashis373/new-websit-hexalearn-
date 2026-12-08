import React, { useState, useEffect } from 'react';
import { AdminShell, AdminTab, AdminThemePreference } from './AdminShell';
import { DemandCommandView } from './views/DemandCommandView';
import { LeadsRegistryView } from './views/LeadsRegistryView';
import { UsersRBACView } from './views/UsersRBACView';
import { SecurityCenterView } from './views/SecurityCenterView';
import { ContentRegistryView } from './views/ContentRegistryView';
import { ReleaseValidationView } from './views/ReleaseValidationView';
import { FormTaxonomyView } from './views/FormTaxonomyView';
import { SeoManagementView } from './views/SeoManagementView';
import { ChangeDiffViewer } from './ChangeDiffViewer';
import { 
  EnterpriseLead, 
  INITIAL_LEADS, 
  EnterpriseOpportunity, 
  INITIAL_OPPORTUNITIES 
} from '../../data/leadDemand';
import { 
  AdminUser, 
  INITIAL_ADMIN_USERS, 
  SecurityEvent, 
  INITIAL_SECURITY_EVENTS, 
  AdminRole 
} from '../../data/identityAccess';
import { 
  GovernedAssetItem, 
  INITIAL_ASSET_REGISTRY 
} from '../../data/assetRegistry';
import { 
  ReviewScheduleItem, 
  INITIAL_REVIEW_SCHEDULE 
} from '../../data/reviewSchedule';
import { 
  PageHealthMetric, 
  INITIAL_PAGE_HEALTH 
} from '../../data/pageHealth';
import { 
  IntelligenceMetric, 
  INITIAL_INTELLIGENCE_METRICS, 
  IndustryIntelligenceItem, 
  INITIAL_INDUSTRY_INTELLIGENCE, 
  ServiceIntelligenceItem, 
  INITIAL_SERVICE_INTELLIGENCE, 
  SearchQueryOpportunity, 
  INITIAL_SEARCH_OPPORTUNITIES, 
  ExecutiveRecommendation, 
  INITIAL_EXECUTIVE_RECOMMENDATIONS, 
  ExecutiveAlert, 
  INITIAL_EXECUTIVE_ALERTS 
} from '../../data/executiveIntelligence';
import { 
  ReleaseValidationGate, 
  INITIAL_VALIDATION_GATES, 
  ReleaseCandidate, 
  INITIAL_RELEASE_CANDIDATES 
} from '../../data/releaseValidation';
import { 
  GovernedContentItem, 
  INITIAL_CONTENT_REGISTRY, 
  ContentVersionRecord 
} from '../../data/contentRegistry';
import { 
  CompanyFactItem, 
  INITIAL_COMPANY_FACTS, 
  BrandGuidelineSection, 
  INITIAL_BRAND_SECTIONS, 
  AuditLogRecord, 
  INITIAL_AUDIT_LOGS, 
  ApprovalQueueItem, 
  INITIAL_APPROVALS 
} from '../../data/adminControlCenter';
import { GitCompare, RotateCcw, CheckCircle2 } from 'lucide-react';

interface AdminControlCenterProps {
  onNavigatePublic: (route: string) => void;
}

export const AdminControlCenter: React.FC<AdminControlCenterProps> = ({ onNavigatePublic }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('demand-command');
  
  // Phase 3L Lead & Demand States
  const [leads] = useState<EnterpriseLead[]>(INITIAL_LEADS);
  const [opportunities] = useState<EnterpriseOpportunity[]>(INITIAL_OPPORTUNITIES);
  const [selectedLead, setSelectedLead] = useState<EnterpriseLead | null>(null);

  // Phase 3K Identity, RBAC & Security States
  const [currentRole, setCurrentRole] = useState<AdminRole>('SUPER_ADMIN');
  const [users] = useState<AdminUser[]>(INITIAL_ADMIN_USERS);
  const [securityEvents] = useState<SecurityEvent[]>(INITIAL_SECURITY_EVENTS);
  const [activeDiffItem, setActiveDiffItem] = useState<ApprovalQueueItem | null>(null);

  // Phase 3I Theme State
  const [themePreference, setThemePreference] = useState<AdminThemePreference>(() => {
    const saved = localStorage.getItem('hexalearn-admin-theme');
    return (saved === 'light' || saved === 'dark' || saved === 'system') ? saved : 'system';
  });

  const [effectiveTheme, setEffectiveTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    localStorage.setItem('hexalearn-admin-theme', themePreference);

    const applyTheme = () => {
      if (themePreference === 'system') {
        const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        setEffectiveTheme(isDark ? 'dark' : 'light');
      } else {
        setEffectiveTheme(themePreference);
      }
    };

    applyTheme();

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (themePreference === 'system') {
        applyTheme();
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [themePreference]);

  // Phase 3J Content Operations States
  const [assets] = useState<GovernedAssetItem[]>(INITIAL_ASSET_REGISTRY);
  const [reviewSchedule] = useState<ReviewScheduleItem[]>(INITIAL_REVIEW_SCHEDULE);
  const [pageHealthMetrics] = useState<PageHealthMetric[]>(INITIAL_PAGE_HEALTH);

  // Global Admin Search State
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');

  // Phase 3H Executive Intelligence States
  const [kpiMetrics] = useState<IntelligenceMetric[]>(INITIAL_INTELLIGENCE_METRICS);
  const [industryIntel] = useState<IndustryIntelligenceItem[]>(INITIAL_INDUSTRY_INTELLIGENCE);
  const [searchOpportunities] = useState<SearchQueryOpportunity[]>(INITIAL_SEARCH_OPPORTUNITIES);
  const [recommendations] = useState<ExecutiveRecommendation[]>(INITIAL_EXECUTIVE_RECOMMENDATIONS);

  // Phase 3G Release Validation State
  const [validationGates, setValidationGates] = useState<ReleaseValidationGate[]>(INITIAL_VALIDATION_GATES);
  const [releaseCandidates, setReleaseCandidates] = useState<ReleaseCandidate[]>(INITIAL_RELEASE_CANDIDATES);
  const [isRunningValidation, setIsRunningValidation] = useState(false);
  const [isDeploySuccessModalOpen, setIsDeploySuccessModalOpen] = useState(false);

  // Phase 3F Governed Content Registry State
  const [registry, setRegistry] = useState<GovernedContentItem[]>(INITIAL_CONTENT_REGISTRY);
  const [selectedRegistryItem, setSelectedRegistryItem] = useState<GovernedContentItem | null>(null);
  const [isVersionHistoryOpen, setIsVersionHistoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  // Governance Drafting & Editing State
  const [editingItem, setEditingItem] = useState<GovernedContentItem | null>(null);
  const [draftDisplayValue, setDraftDisplayValue] = useState<string>('');
  const [draftChangeSummary, setDraftChangeSummary] = useState<string>('');

  // Legacy/Facts States
  const [approvals, setApprovals] = useState<ApprovalQueueItem[]>(INITIAL_APPROVALS);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>(INITIAL_AUDIT_LOGS);
  const [brandSections] = useState<BrandGuidelineSection[]>(INITIAL_BRAND_SECTIONS);
  const [briefGeneratedText, setBriefGeneratedText] = useState('');

  // Run 6-Gate Release Validation Simulation
  const handleRunFullValidation = () => {
    setIsRunningValidation(true);
    setTimeout(() => {
      setValidationGates(prev => prev.map(gate => ({
        ...gate,
        status: 'PASSED',
        lastChecked: new Date().toISOString().replace('T', ' ').slice(0, 19)
      })));
      setIsRunningValidation(false);

      const newLog: AuditLogRecord = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        actor: 'Admin Lead',
        role: currentRole,
        action: 'Executed 6-Gate Full Release Validation',
        targetEntity: 'Release Pipeline (Production)',
        afterValue: '6/6 Gates Passed (100% Score)',
        ipAddress: '127.0.0.1',
        status: 'SUCCESS'
      };
      setAuditLogs(prev => [newLog, ...prev]);
    }, 900);
  };

  const handleApprove = (id: string) => {
    setApprovals(prev => prev.map(a => a.id === id ? { ...a, status: 'APPROVED' } : a));
    const approvedItem = approvals.find(a => a.id === id);
    if (approvedItem) {
      setRegistry(prev => prev.map(item => {
        if (approvedItem.entityName.includes(item.title) || approvedItem.entityName.includes(item.key)) {
          return {
            ...item,
            status: 'PUBLISHED',
            publishedVersion: item.version,
            approvedBy: 'Executive Super Admin',
            approvedAt: new Date().toISOString().replace('T', ' ').slice(0, 19)
          };
        }
        return item;
      }));

      const newLog: AuditLogRecord = {
        id: `log-${Date.now()}`,
        timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
        actor: 'Admin Lead',
        role: currentRole,
        action: `Approved & Published: ${approvedItem.entityName}`,
        targetEntity: approvedItem.entityType,
        ipAddress: '127.0.0.1',
        status: 'SUCCESS'
      };
      setAuditLogs(prev => [newLog, ...prev]);
      setActiveDiffItem(null);
    }
  };

  const handleRollbackVersion = (targetVersion: ContentVersionRecord) => {
    if (!selectedRegistryItem) return;

    const rollbackVersionNum = selectedRegistryItem.version + 1;
    const rollbackRecord: ContentVersionRecord = {
      versionNumber: rollbackVersionNum,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      modifiedBy: 'Content Operations Lead',
      changeSummary: `Rolled back to v${targetVersion.versionNumber} snapshot (${targetVersion.valueSnapshot})`,
      valueSnapshot: targetVersion.valueSnapshot,
      approvalStatus: 'APPROVED',
      approvedBy: 'Content Operations Lead (Rollback Override)'
    };

    const rolledBackItem: GovernedContentItem = {
      ...selectedRegistryItem,
      displayValue: String(targetVersion.valueSnapshot),
      lastModified: new Date().toISOString().replace('T', ' ').slice(0, 19),
      modifiedBy: 'Content Operations Lead',
      version: rollbackVersionNum,
      publishedVersion: rollbackVersionNum,
      status: 'PUBLISHED',
      versionHistory: [rollbackRecord, ...selectedRegistryItem.versionHistory]
    };

    setRegistry(prev => prev.map(item => item.id === selectedRegistryItem.id ? rolledBackItem : item));
    setSelectedRegistryItem(rolledBackItem);

    const newLog: AuditLogRecord = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      actor: 'Admin Lead',
      role: currentRole,
      action: `Executed Rollback on ${selectedRegistryItem.key} to v${targetVersion.versionNumber}`,
      targetEntity: selectedRegistryItem.title,
      afterValue: String(targetVersion.valueSnapshot),
      ipAddress: '127.0.0.1',
      status: 'WARNING'
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const generateDevelopmentBrief = () => {
    const brief = `================================================================================
HEXALEARN ENTERPRISE DEVELOPMENT BRIEF — GOVERNANCE COMPLIANT (Phase 3N)
Generated via HexaLearn Digital Experience Control Center
Timestamp: ${new Date().toISOString()}
================================================================================

1. CRITICAL MANDATORY RULES (DO NOT VIOLATE):
- Homepage Freeze: The homepage hero, visualizer, sine wave line graphic, stepper, and 10 sections are PERMANENTLY FROZEN.
- Modularized Admin Architecture:
  * Views must reside inside src/components/admin/views/
  * Consume semantic tokens from src/styles/adminTheme.css
  * Enforce RBAC permissions at action boundaries.
- Governed Constants: Years: ${registry.find(r => r.key === 'YEARS_EXPERIENCE')?.displayValue || '15+'}, Clients: ${registry.find(r => r.key === 'CLIENT_COUNT')?.displayValue || '120+'}.
================================================================================`;
    setBriefGeneratedText(brief);
  };

  return (
    <AdminShell
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      currentRole={currentRole}
      setCurrentRole={setCurrentRole}
      themePreference={themePreference}
      setThemePreference={setThemePreference}
      effectiveTheme={effectiveTheme}
      globalSearchTerm={globalSearchTerm}
      setGlobalSearchTerm={setGlobalSearchTerm}
      pendingApprovalsCount={approvals.filter(a => a.status === 'PENDING').length}
      activeLeadsCount={leads.length}
      usersCount={users.length}
      onNavigatePublic={onNavigatePublic}
    >
      {/* 01. DEMAND COMMAND VIEW */}
      {activeTab === 'demand-command' && (
        <DemandCommandView
          leads={leads}
          opportunities={opportunities}
          onNavigateTab={setActiveTab}
          onSelectLead={setSelectedLead}
        />
      )}

      {/* 02. LEADS REGISTRY VIEW */}
      {activeTab === 'leads-registry' && (
        <LeadsRegistryView
          leads={leads}
          selectedLead={selectedLead}
          setSelectedLead={setSelectedLead}
        />
      )}

      {/* 03. FORM TAXONOMY VIEW (Phase 3AN) */}
      {activeTab === 'form-taxonomy' && (
        <FormTaxonomyView />
      )}

      {/* 04. OPPORTUNITIES PIPELINE VIEW */}
      {activeTab === 'opportunities-pipeline' && (
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>Enterprise Opportunities & Practice Pipeline</h1>
          <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Opportunity Name & Account</th>
                  <th style={{ padding: '1rem' }}>Practice</th>
                  <th style={{ padding: '1rem' }}>Industry</th>
                  <th style={{ padding: '1rem' }}>Stage</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Estimated Value</th>
                </tr>
              </thead>
              <tbody>
                {opportunities.map((opp) => (
                  <tr key={opp.id} style={{ borderBottom: '1px solid var(--admin-border-subtle)' }}>
                    <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--admin-text-primary)' }}>{opp.name} ({opp.accountName})</td>
                    <td style={{ padding: '1rem', color: 'var(--admin-text-secondary)' }}>{opp.practice}</td>
                    <td style={{ padding: '1rem', color: 'var(--admin-text-muted)' }}>{opp.industry}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-info-bg)', color: 'var(--admin-status-info-text)' }}>
                        {opp.stage}
                      </span>
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 800, color: 'var(--admin-brand-green)', fontSize: '1.05rem' }}>{opp.estimatedValue}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 03B. ENTERPRISE SEO MANAGEMENT STUDIO */}
      {activeTab === 'seo-studio' && (
        <SeoManagementView />
      )}

      {/* 04. CONTENT OPERATIONS VIEW */}
      {activeTab === 'content-operations' && (
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>Content Operations Center</h1>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.75rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
              <h3 style={{ color: 'var(--admin-text-primary)', margin: '0 0 0.5rem 0', fontWeight: 700 }}>Governed Content Registry</h3>
              <button onClick={() => setActiveTab('content-registry')} style={{ padding: '0.45rem 0.85rem', borderRadius: '4px', backgroundColor: 'var(--admin-brand-blue)', border: 'none', color: '#ffffff', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>Manage Facts Registry →</button>
            </div>
            <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.75rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
              <h3 style={{ color: 'var(--admin-text-primary)', margin: '0 0 0.5rem 0', fontWeight: 700 }}>Asset Library</h3>
              <button onClick={() => setActiveTab('asset-library')} style={{ padding: '0.45rem 0.85rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: 'var(--admin-text-primary)', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>View Assets ({assets.length}) →</button>
            </div>
          </div>
        </div>
      )}

      {/* 05. USERS & RBAC VIEW */}
      {activeTab === 'users-rbac' && (
        <UsersRBACView users={users} />
      )}

      {/* 06. SECURITY CENTER VIEW */}
      {activeTab === 'security-center' && (
        <SecurityCenterView securityEvents={securityEvents} />
      )}

      {/* 07. CONTENT REGISTRY VIEW */}
      {activeTab === 'content-registry' && (
        <ContentRegistryView
          registry={registry}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          onSelectHistory={(item) => {
            setSelectedRegistryItem(item);
            setIsVersionHistoryOpen(true);
          }}
          onEditItem={(item) => {
            setEditingItem(item);
            setDraftDisplayValue(item.displayValue);
          }}
        />
      )}

      {/* 08. RELEASE VALIDATION VIEW */}
      {activeTab === 'release-validation' && (
        <ReleaseValidationView
          validationGates={validationGates}
          isRunningValidation={isRunningValidation}
          onRunValidation={handleRunFullValidation}
        />
      )}

      {/* 09. ASSET LIBRARY VIEW */}
      {activeTab === 'asset-library' && (
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>Asset & Document Library</h1>
          <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Asset Name</th>
                  <th style={{ padding: '1rem' }}>Category</th>
                  <th style={{ padding: '1rem' }}>Version</th>
                  <th style={{ padding: '1rem' }}>Usage</th>
                </tr>
              </thead>
              <tbody>
                {assets.map(a => (
                  <tr key={a.id} style={{ borderBottom: '1px solid var(--admin-border-subtle)' }}>
                    <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--admin-text-primary)' }}>{a.name}</td>
                    <td style={{ padding: '1rem' }}>{a.category}</td>
                    <td style={{ padding: '1rem', color: 'var(--admin-brand-cyan)' }}>v{a.version}</td>
                    <td style={{ padding: '1rem', color: 'var(--admin-text-muted)' }}>{a.usageCount} Locations</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 10. REVIEW CALENDAR VIEW */}
      {activeTab === 'review-calendar' && (
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>Content Verification & Renewal Calendar</h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {reviewSchedule.map(r => (
              <div key={r.id} style={{ backgroundColor: 'var(--admin-surface)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
                <strong style={{ color: 'var(--admin-text-primary)', fontSize: '1rem' }}>{r.entityName}</strong>
                <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.85rem', margin: '0.25rem 0' }}>{r.actionRequired}</p>
                <div style={{ fontSize: '0.75rem', color: 'var(--admin-brand-gold)' }}>Due Date: {r.dueDate}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 11. PAGE HEALTH MATRIX */}
      {activeTab === 'page-health' && (
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>Digital Experience Page Health Matrix</h1>
          <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Page Title</th>
                  <th style={{ padding: '1rem' }}>Content Status</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Composite Score</th>
                </tr>
              </thead>
              <tbody>
                {pageHealthMetrics.map(p => (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--admin-border-subtle)' }}>
                    <td style={{ padding: '1rem', fontWeight: 700, color: 'var(--admin-text-primary)' }}>{p.pageTitle}</td>
                    <td style={{ padding: '1rem', color: 'var(--admin-brand-green)' }}>{p.contentStatus}</td>
                    <td style={{ padding: '1rem', textAlign: 'right', fontWeight: 800, color: 'var(--admin-brand-green)' }}>{p.compositeScore}/100</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 12. APPROVAL QUEUE & DIFF VIEWER */}
      {activeTab === 'approvals' && (
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>Executive Governance Approval Queue</h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {approvals.map((appr) => (
              <div key={appr.id} style={{ backgroundColor: 'var(--admin-surface)', padding: '1.75rem', borderRadius: '8px', border: '1px solid var(--admin-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '1.05rem', color: 'var(--admin-text-primary)' }}>{appr.entityName}</strong>
                  <p style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)', margin: '0.25rem 0' }}>{appr.changeSummary}</p>
                </div>

                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <button
                    onClick={() => setActiveDiffItem(appr)}
                    style={{ padding: '0.45rem 0.85rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)', color: 'var(--admin-brand-cyan)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                  >
                    <GitCompare size={14} />
                    <span>Inspect Diff</span>
                  </button>

                  {appr.status === 'PENDING' && (currentRole === 'SUPER_ADMIN' || currentRole === 'EXECUTIVE_ADMIN') && (
                    <button
                      onClick={() => handleApprove(appr.id)}
                      style={{ padding: '0.45rem 0.85rem', borderRadius: '4px', backgroundColor: 'var(--admin-brand-blue)', border: 'none', color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                    >
                      Approve & Publish
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {activeDiffItem && (
            <ChangeDiffViewer
              entityTitle={activeDiffItem.entityName}
              entityKey={activeDiffItem.entityType}
              previousValue="120+ Clients"
              proposedValue="135+ Clients"
              impactedPagesCount={activeDiffItem.impactedPagesCount}
              riskLevel="HIGH"
              changeReason={activeDiffItem.changeSummary}
              proposedBy={activeDiffItem.submittedBy}
              onApprove={() => handleApprove(activeDiffItem.id)}
              onReject={() => setActiveDiffItem(null)}
              onClose={() => setActiveDiffItem(null)}
            />
          )}
        </div>
      )}

      {/* 13. AUDIT LOG VIEW */}
      {activeTab === 'audit-log' && (
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>Forensic Audit Trail</h1>
          <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Timestamp</th>
                  <th style={{ padding: '1rem' }}>Actor</th>
                  <th style={{ padding: '1rem' }}>Action</th>
                  <th style={{ padding: '1rem' }}>Target</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.map((log) => (
                  <tr key={log.id} style={{ borderBottom: '1px solid var(--admin-border-subtle)' }}>
                    <td style={{ padding: '1rem', color: 'var(--admin-text-dim)' }}>{log.timestamp}</td>
                    <td style={{ padding: '1rem', color: 'var(--admin-text-primary)' }}>{log.actor}</td>
                    <td style={{ padding: '1rem', color: 'var(--admin-text-secondary)' }}>{log.action}</td>
                    <td style={{ padding: '1rem', color: 'var(--admin-brand-cyan)' }}>{log.targetEntity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 14. BRAND CENTER & AI DEVELOPMENT BRIEF */}
      {activeTab === 'brand-center' && (
        <div>
          <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', marginBottom: '1.5rem', fontWeight: 800 }}>Brand & Visual Standards Center</h1>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {brandSections.map((sec) => (
              <div key={sec.id} style={{ backgroundColor: 'var(--admin-surface)', padding: '1.75rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
                <h3 style={{ color: 'var(--admin-text-primary)', margin: '0 0 0.5rem 0', fontWeight: 700 }}>{sec.title}</h3>
                <p style={{ color: 'var(--admin-text-muted)', fontSize: '0.85rem' }}>{sec.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Version History Modal */}
      {isVersionHistoryOpen && selectedRegistryItem && (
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
            width: '680px',
            backgroundColor: 'var(--admin-modal-bg)',
            borderRadius: '12px',
            padding: '2rem',
            border: '1.5px solid var(--admin-brand-blue)',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
                  Version Tree & Rollback Manager
                </h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--admin-brand-cyan)', fontFamily: 'monospace' }}>
                  {selectedRegistryItem.key} ({selectedRegistryItem.title})
                </div>
              </div>
              <button onClick={() => setIsVersionHistoryOpen(false)} style={{ color: 'var(--admin-text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {selectedRegistryItem.versionHistory.map((ver) => (
                <div
                  key={ver.versionNumber}
                  style={{
                    padding: '1.25rem',
                    borderRadius: '8px',
                    backgroundColor: ver.versionNumber === selectedRegistryItem.publishedVersion ? 'rgba(0, 69, 147, 0.25)' : 'var(--admin-surface-subtle)',
                    border: ver.versionNumber === selectedRegistryItem.publishedVersion ? '1.5px solid var(--admin-brand-blue)' : '1px solid var(--admin-border-subtle)'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.9rem', fontWeight: 800, color: 'var(--admin-text-primary)' }}>Version {ver.versionNumber}</span>
                    {ver.versionNumber !== selectedRegistryItem.publishedVersion && (
                      <button
                        onClick={() => handleRollbackVersion(ver)}
                        style={{ padding: '0.35rem 0.75rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', border: '1px solid var(--admin-border)', color: 'var(--admin-status-warning-text)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem' }}
                      >
                        <RotateCcw size={12} />
                        <span>Rollback to v{ver.versionNumber}</span>
                      </button>
                    )}
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', fontFamily: 'monospace', backgroundColor: 'var(--admin-surface-nested)', padding: '0.5rem', borderRadius: '4px' }}>
                    "{String(ver.valueSnapshot)}"
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
};
