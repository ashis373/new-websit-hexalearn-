import React, { useState, useEffect } from 'react';
import { AdminShell, AdminTab, AdminThemePreference } from './AdminShell';
import { DemandCommandView } from './views/DemandCommandView';
import { VisitorAnalyticsView } from './views/VisitorAnalyticsView';
import { LeadsRegistryView } from './views/LeadsRegistryView';
import { UsersRBACView } from './views/UsersRBACView';
import { SecurityCenterView } from './views/SecurityCenterView';
import { ContentRegistryView } from './views/ContentRegistryView';
import { BusinessFactsView } from './views/BusinessFactsView';
import { ReleaseValidationView } from './views/ReleaseValidationView';
import { FormTaxonomyView } from './views/FormTaxonomyView';
import { SeoManagementView } from './views/SeoManagementView';
import { WebsiteQualityDashboardView } from './views/WebsiteQualityDashboardView';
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
import { GitCompare, RotateCcw, CheckCircle2, ExternalLink } from 'lucide-react';
import { isAuthenticatedAdmin, logoutAdmin, getAuthenticatedAdminUser } from '../../services/adminAuth';
import { AdminApiClient } from '../../services/adminApi';
import { resolveVerifiableRoutes, getApiUrl } from '../../services/urlHelper';
import { AdminLoginScreen } from './AdminLoginScreen';

const REGISTRY_TO_FACT_KEY: Record<string, string> = {
  YEARS_EXPERIENCE: 'company.experience_years',
  CLIENT_COUNT: 'company.enterprise_clients',
  INDUSTRY_SECTORS: 'company.industry_sectors',
  ISO_9001_CERTIFICATION: 'compliance.iso_9001',
  ISO_27001_CERTIFICATION: 'compliance.iso_27001',
  BRAND_POSITIONING_STATEMENT: 'brand.positioning_statement'
};

interface AdminControlCenterProps {
  onNavigatePublic: (route: string) => void;
}

export const AdminControlCenter: React.FC<AdminControlCenterProps> = ({ onNavigatePublic }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => isAuthenticatedAdmin());

  const [activeTab, setActiveTab] = useState<AdminTab>(() => {
    const authRole = getAuthenticatedAdminUser()?.role;
    if (authRole === 'SEO_TEAM') {
      return 'seo-studio';
    }
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab') as AdminTab;
    if (tabParam) return tabParam;
    if (window.location.pathname.includes('/quality-control') || window.location.pathname.includes('/qa')) {
      return 'quality-control';
    }
    return 'demand-command';
  });
  
  // Phase 3L Lead & Demand States
  const [leads, setLeads] = useState<EnterpriseLead[]>(INITIAL_LEADS);

  // Phase 3K Identity, RBAC & Security States
  const [currentRole, setCurrentRole] = useState<AdminRole>(() => getAuthenticatedAdminUser()?.role || 'SUPER_ADMIN');

  useEffect(() => {
    if (currentRole === 'SEO_TEAM' && activeTab !== 'seo-studio') {
      setActiveTab('seo-studio');
    }
  }, [currentRole, activeTab]);

  useEffect(() => {
    if (!isAuthenticated || currentRole === 'SEO_TEAM') return;
    let mounted = true;
    const admin = getAuthenticatedAdminUser();
    const headers: Record<string, string> = {};
    if (admin?.token) {
      headers['Authorization'] = `Bearer ${admin.token}`;
    }
    fetch(getApiUrl('/backend/api/leads.php'), { headers })
      .then((r) => r.json())
      .then((res) => {
        if (!mounted || !res?.success || !Array.isArray(res.data)) return;
        const mapped: EnterpriseLead[] = res.data.map((row: any) => ({
          ...(INITIAL_LEADS[0] || {}),
          id: row.id,
          createdAt: row.created_at || '',
          contact: {
            name: row.contact_name || 'Unknown',
            email: row.contact_email || '',
            role: row.job_title || '',
            company: row.company || 'Candidate',
            country: row.country || ''
          },
          organization: {
            industry: row.industry || 'Cross-Industry',
            size: row.company_size || ''
          },
          intent: {
            practice: row.practice_intent || '',
            service: row.service_intent || row.initiative || '',
            summary: row.initiative || ''
          },
          attribution: {
            sourceChannel: row.source_channel || 'Inbound Website Form',
            landingPage: row.landing_page || row.source_route || '/'
          },
          qualification: {
            score: Number(row.qualification_score ?? 75),
            priority: row.priority || 'HIGH',
            status: row.status || 'NEW',
            assignedOwner: row.assigned_to || 'Unassigned'
          },
          journey: []
        }));
        setLeads(mapped);
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, [isAuthenticated]);
  const [opportunities] = useState<EnterpriseOpportunity[]>(INITIAL_OPPORTUNITIES);
  const [selectedLead, setSelectedLead] = useState<EnterpriseLead | null>(null);

  // Phase 3K Identity, RBAC & Security States (initialized above)
  const [users] = useState<AdminUser[]>(INITIAL_ADMIN_USERS);
  const [securityEvents] = useState<SecurityEvent[]>(INITIAL_SECURITY_EVENTS);
  const [activeDiffItem, setActiveDiffItem] = useState<ApprovalQueueItem | null>(null);

  // Phase 3I Theme State
  const [themePreference, setThemePreference] = useState<AdminThemePreference>(() => {
    const saved = localStorage.getItem('hexalearn-admin-theme');
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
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
  const [isRegistryLiveSynced, setIsRegistryLiveSynced] = useState<boolean>(false);
  const [isSavingRegistryEdit, setIsSavingRegistryEdit] = useState<boolean>(false);

  // Sync Enterprise Governed Content Registry with live MySQL Business Facts API
  useEffect(() => {
    if (!isAuthenticated) return;
    let mounted = true;
    AdminApiClient.getBusinessFacts().then((res) => {
      if (!mounted || !res.success || !Array.isArray(res.data)) return;
      const byKey = new Map(res.data.map((f) => [f.key, f]));
      setRegistry((prev) =>
        prev.map((item) => {
          const factKey = REGISTRY_TO_FACT_KEY[item.key];
          const liveFact = factKey ? byKey.get(factKey) : undefined;
          if (!liveFact) return item;
          return {
            ...item,
            currentValue: liveFact.raw_numeric !== null ? liveFact.raw_numeric : liveFact.display_value,
            displayValue: liveFact.display_value,
            version: liveFact.version || item.version,
            publishedVersion: liveFact.published_version || item.publishedVersion,
            lastModified: liveFact.last_modified || item.lastModified,
            modifiedBy: liveFact.modified_by || item.modifiedBy,
            status: (liveFact.status as GovernedContentItem['status']) || item.status
          };
        })
      );
      setIsRegistryLiveSynced(true);
    });
    return () => {
      mounted = false;
    };
  }, [isAuthenticated]);

  const handleSaveRegistryEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingItem || !draftDisplayValue.trim()) return;
    setIsSavingRegistryEdit(true);
    const trimmedVal = draftDisplayValue.trim();
    const summary = draftChangeSummary.trim() || `Updated ${editingItem.title} to "${trimmedVal}"`;
    const factKey = REGISTRY_TO_FACT_KEY[editingItem.key];
    const parsedNum = parseFloat(trimmedVal.replace(/,/g, ''));

    try {
      let nextVersion = editingItem.version + 1;
      if (factKey) {
        const apiRes = await AdminApiClient.updateBusinessFact({
          key: factKey,
          display_value: trimmedVal,
          raw_numeric: !isNaN(parsedNum) && /^[0-9,.+\-%\s]+$/.test(trimmedVal) ? parsedNum : null,
          actor: `Admin Lead (${currentRole})`,
          change_summary: summary
        });
        if (apiRes.success && apiRes.version) {
          nextVersion = apiRes.version;
          setIsRegistryLiveSynced(true);
        }
      }

      const nowStr = new Date().toISOString().replace('T', ' ').slice(0, 19);
      const newVersionRecord: ContentVersionRecord = {
        versionNumber: nextVersion,
        timestamp: nowStr,
        modifiedBy: `Admin Lead (${currentRole})`,
        changeSummary: summary,
        valueSnapshot: trimmedVal,
        approvalStatus: 'APPROVED',
        approvedBy: `Admin Lead (${currentRole})`
      };

      setRegistry((prev) =>
        prev.map((item) =>
          item.id === editingItem.id
            ? {
                ...item,
                currentValue: !isNaN(parsedNum) ? parsedNum : trimmedVal,
                displayValue: trimmedVal,
                lastModified: nowStr,
                modifiedBy: `Admin Lead (${currentRole})`,
                version: nextVersion,
                publishedVersion: nextVersion,
                status: 'PUBLISHED',
                versionHistory: [newVersionRecord, ...item.versionHistory]
              }
            : item
        )
      );

      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          timestamp: nowStr,
          actor: 'Admin Lead',
          role: currentRole,
          action: `Published ${editingItem.key} v${nextVersion}`,
          targetEntity: editingItem.title,
          afterValue: trimmedVal,
          ipAddress: '127.0.0.1',
          status: 'SUCCESS'
        },
        ...prev
      ]);
      setEditingItem(null);
      setDraftDisplayValue('');
      setDraftChangeSummary('');
    } finally {
      setIsSavingRegistryEdit(false);
    }
  };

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

  // Security Gate: Reject unauthenticated access attempts
  if (!isAuthenticated) {
    return (
      <AdminLoginScreen
        onLoginSuccess={() => {
          const authRole = getAuthenticatedAdminUser()?.role || 'SUPER_ADMIN';
          setCurrentRole(authRole);
          if (authRole === 'SEO_TEAM') {
            setActiveTab('seo-studio');
          }
          setIsAuthenticated(true);
        }}
        onNavigatePublic={onNavigatePublic}
      />
    );
  }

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
      onLogout={() => {
        logoutAdmin();
        setIsAuthenticated(false);
      }}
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

      {/* 01B. VISITOR ANALYTICS VIEW */}
      {activeTab === 'visitor-analytics' && <VisitorAnalyticsView />}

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
                Not connected to a live CRM or sales pipeline database. Displayed opportunities and deal values are synthetic demonstration records.
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
              Operational status: Disconnected
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Enterprise opportunities & practice pipeline</h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)' }}>
              PROTOTYPE
            </span>
          </div>
          <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Opportunity name & account</th>
                  <th style={{ padding: '1rem' }}>Practice</th>
                  <th style={{ padding: '1rem' }}>Industry</th>
                  <th style={{ padding: '1rem' }}>Stage</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Estimated value</th>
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

      {/* 03C. HEXALEARN WEBSITE QUALITY CONTROL DASHBOARD */}
      {activeTab === 'quality-control' && (
        <WebsiteQualityDashboardView />
      )}

      {/* 04B. CONTENT OPERATIONS VIEW */}
      {activeTab === 'content-operations' && (
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Content operations center</h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-brand-cyan)', border: '1px solid var(--admin-border)' }}>
              STATIC REFERENCE
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.75rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
              <h3 style={{ color: 'var(--admin-text-primary)', margin: '0 0 0.5rem 0', fontWeight: 700 }}>Governed content registry</h3>
              <button onClick={() => setActiveTab('content-registry')} style={{ padding: '0.45rem 0.85rem', borderRadius: '4px', backgroundColor: 'var(--admin-brand-blue)', border: 'none', color: '#ffffff', fontSize: '0.8rem', fontWeight: 700, cursor: 'pointer' }}>Manage Facts Registry →</button>
            </div>
            <div style={{ backgroundColor: 'var(--admin-surface)', padding: '1.75rem', borderRadius: '8px', border: '1px solid var(--admin-border)' }}>
              <h3 style={{ color: 'var(--admin-text-primary)', margin: '0 0 0.5rem 0', fontWeight: 700 }}>Asset library</h3>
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
          isLiveSynced={isRegistryLiveSynced}
          onSelectHistory={(item) => {
            setSelectedRegistryItem(item);
            setIsVersionHistoryOpen(true);
          }}
          onEditItem={(item) => {
            setEditingItem(item);
            setDraftDisplayValue(item.displayValue);
            setDraftChangeSummary(`Updated ${item.title} via Enterprise Governed Content Registry`);
          }}
        />
      )}

      {/* 07B. BUSINESS FACTS & SEMANTIC REGISTRY (Phase 1 & 2 Live DB) */}
      {activeTab === 'business-facts' && (
        <BusinessFactsView currentRole={currentRole} />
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Asset & document library</h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-brand-cyan)', border: '1px solid var(--admin-border)' }}>
              STATIC REFERENCE
            </span>
          </div>
          <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Asset name</th>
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Content verification & renewal calendar</h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-brand-cyan)', border: '1px solid var(--admin-border)' }}>
              STATIC REFERENCE
            </span>
          </div>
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
          {/* 00. LIVE READ-ONLY GOVERNANCE BANNER */}
          <div style={{
            padding: '0.85rem 1.25rem',
            borderRadius: '8px',
            backgroundColor: 'rgba(0, 114, 206, 0.12)',
            border: '1px solid rgba(0, 114, 206, 0.35)',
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
                backgroundColor: 'var(--admin-status-info-bg)',
                color: 'var(--admin-status-info-text)',
                letterSpacing: '0.05em'
              }}>
                LIVE — READ ONLY
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', fontWeight: 600 }}>
                In-memory page governance matrix tracking canonical lifecycle states from page registry. Scores are composite reference benchmarks.
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
              Operational status: Read Only
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Digital experience page health matrix</h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-info-bg)', color: 'var(--admin-status-info-text)' }}>
              LIVE — READ ONLY
            </span>
          </div>
          <div style={{ backgroundColor: 'var(--admin-surface)', borderRadius: '8px', border: '1px solid var(--admin-border)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--admin-surface-subtle)', borderBottom: '1px solid var(--admin-border)', color: 'var(--admin-text-muted)' }}>
                  <th style={{ padding: '1rem' }}>Page title</th>
                  <th style={{ padding: '1rem' }}>Content status</th>
                  <th style={{ padding: '1rem', textAlign: 'right' }}>Composite score</th>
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
          {/* 00. PROTOTYPE GOVERNANCE BANNER */}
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
                PROTOTYPE — WORKFLOW SIMULATOR
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', fontWeight: 600 }}>
                In-memory client approval queue and semantic diff viewer. For production business facts, approval is managed directly in the Business Facts Registry.
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
              Operational status: Simulator Only
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Executive governance approval queue</h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)' }}>
              PROTOTYPE
            </span>
          </div>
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
                    <span>Inspect diff</span>
                  </button>

                  {appr.status === 'PENDING' && (currentRole === 'SUPER_ADMIN' || currentRole === 'EXECUTIVE_ADMIN') && (
                    <button
                      onClick={() => handleApprove(appr.id)}
                      style={{ padding: '0.45rem 0.85rem', borderRadius: '4px', backgroundColor: 'var(--admin-brand-blue)', border: 'none', color: '#ffffff', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}
                    >Approve & publish</button>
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
                PROTOTYPE — SAMPLE LOG
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--admin-text-secondary)', fontWeight: 600 }}>
                Sample client-side forensic log simulation. Authoritative live fact mutation audit logs are tracked in MySQL and accessible via the Business Facts Registry.
              </span>
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--admin-text-dim)' }}>
              Operational status: Sample Telemetry
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Forensic audit trail</h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)' }}>
              PROTOTYPE
            </span>
          </div>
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Brand & visual standards center</h1>
            <span style={{ fontSize: '0.7rem', fontWeight: 800, padding: '0.2rem 0.5rem', borderRadius: '4px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-brand-cyan)', border: '1px solid var(--admin-border)' }}>
              STATIC REFERENCE
            </span>
          </div>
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
                <h3 style={{ fontSize: '1.25rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>Version tree & rollback manager</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--admin-brand-cyan)', fontFamily: 'monospace' }}>
                  {selectedRegistryItem.key} ({selectedRegistryItem.title})
                </div>
              </div>
              <button onClick={() => setIsVersionHistoryOpen(false)} style={{ color: 'var(--admin-text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}>✕</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {selectedRegistryItem.dependencies.length > 0 && (
                <div style={{ padding: '0.85rem 1rem', borderRadius: '8px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)' }}>
                  <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                    Verify Live Page Locations ({selectedRegistryItem.dependencies.length})
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                    {selectedRegistryItem.dependencies.map((dep, depIdx) => {
                      const target = resolveVerifiableRoutes(dep.route)[0];
                      return target ? (
                        <a
                          key={`${dep.pageTitle}-${depIdx}`}
                          href={target.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Open ${target.href} — ${dep.section}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '0.3rem',
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            padding: '0.25rem 0.6rem',
                            borderRadius: '4px',
                            backgroundColor: 'rgba(6, 182, 212, 0.12)',
                            border: '1px solid var(--admin-brand-cyan)',
                            color: 'var(--admin-brand-cyan)',
                            textDecoration: 'none'
                          }}
                        >
                          <span>{dep.pageTitle} ({target.label})</span>
                          <ExternalLink size={11} />
                        </a>
                      ) : null;
                    })}
                  </div>
                </div>
              )}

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

      {/* Edit / Version Modal for Enterprise Governed Content Registry */}
      {editingItem && (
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
          zIndex: 1000
        }}>
          <form
            onSubmit={handleSaveRegistryEdit}
            style={{
              width: '560px',
              maxWidth: '92vw',
              backgroundColor: 'var(--admin-modal-bg)',
              borderRadius: '12px',
              padding: '2rem',
              border: '1.5px solid var(--admin-brand-blue)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.15rem'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--admin-text-primary)', margin: 0, fontWeight: 800 }}>
                  Edit & publish governed fact
                </h3>
                <div style={{ fontSize: '0.78rem', color: 'var(--admin-brand-cyan)', fontFamily: 'monospace', marginTop: '0.2rem' }}>
                  {editingItem.key} ({editingItem.title})
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                style={{ color: 'var(--admin-text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
              >
                ✕
              </button>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.4rem' }}>
                Active display value
              </label>
              <input
                type="text"
                required
                value={draftDisplayValue}
                onChange={(e) => setDraftDisplayValue(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '6px',
                  backgroundColor: 'var(--admin-input-bg)',
                  border: '1px solid var(--admin-input-border)',
                  color: 'var(--admin-input-text)',
                  fontSize: '0.95rem',
                  fontWeight: 700,
                  boxSizing: 'border-box'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--admin-text-secondary)', marginBottom: '0.4rem' }}>
                Change summary (Audit log)
              </label>
              <input
                type="text"
                required
                value={draftChangeSummary}
                onChange={(e) => setDraftChangeSummary(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.6rem 0.85rem',
                  borderRadius: '6px',
                  backgroundColor: 'var(--admin-input-bg)',
                  border: '1px solid var(--admin-input-border)',
                  color: 'var(--admin-input-text)',
                  fontSize: '0.85rem',
                  boxSizing: 'border-box'
                }}
              />
            </div>

            {editingItem.dependencies.length > 0 && (
              <div style={{ padding: '0.8rem 0.9rem', borderRadius: '8px', backgroundColor: 'var(--admin-surface-subtle)', border: '1px solid var(--admin-border)' }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--admin-brand-cyan)', textTransform: 'uppercase', marginBottom: '0.45rem' }}>
                  Verify Live Page Locations ({editingItem.dependencies.length})
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                  {editingItem.dependencies.map((dep, depIdx) => {
                    const target = resolveVerifiableRoutes(dep.route)[0];
                    return target ? (
                      <a
                        key={`${dep.pageTitle}-${depIdx}`}
                        href={target.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Open ${target.href} — ${dep.section}`}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          padding: '0.2rem 0.5rem',
                          borderRadius: '4px',
                          backgroundColor: 'rgba(6, 182, 212, 0.12)',
                          border: '1px solid var(--admin-brand-cyan)',
                          color: 'var(--admin-brand-cyan)',
                          textDecoration: 'none'
                        }}
                      >
                        <span>{dep.pageTitle} ({target.label})</span>
                        <ExternalLink size={10} />
                      </a>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                style={{
                  padding: '0.5rem 1rem',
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
                disabled={isSavingRegistryEdit}
                style={{
                  padding: '0.5rem 1.25rem',
                  borderRadius: '6px',
                  backgroundColor: 'var(--admin-brand-blue)',
                  border: 'none',
                  color: '#ffffff',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  cursor: isSavingRegistryEdit ? 'not-allowed' : 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}
              >
                <CheckCircle2 size={14} />
                <span>{isSavingRegistryEdit ? 'Publishing...' : `Publish v${editingItem.version + 1}`}</span>
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminShell>
  );
};
