import React from 'react';
import { 
  FolderOpen, 
  Users, 
  Shield, 
  FileCheck2, 
  Calendar, 
  HeartPulse, 
  Target, 
  Layers,
  UserCheck, 
  Briefcase, 
  GitBranch, 
  Clock, 
  CheckCircle2, 
  FileText,
  BarChart3,
  Search,
  Eye,
  Sun,
  Moon,
  Monitor
} from 'lucide-react';
import { AdminRole } from '../../data/identityAccess';

export type AdminThemePreference = 'light' | 'dark' | 'system';

export type AdminTab = 
  | 'demand-command'
  | 'leads-registry'
  | 'form-taxonomy'
  | 'opportunities-pipeline'
  | 'seo-studio'
  | 'content-operations'
  | 'users-rbac'
  | 'security-center'
  | 'asset-library'
  | 'review-calendar'
  | 'page-health'
  | 'executive-intelligence'
  | 'journey-intelligence'
  | 'industry-intelligence'
  | 'search-intelligence'
  | 'recommendations'
  | 'release-validation'
  | 'content-registry'
  | 'brand-center' 
  | 'development-brief' 
  | 'approvals' 
  | 'audit-log';

interface AdminShellProps {
  activeTab: AdminTab;
  setActiveTab: (tab: AdminTab) => void;
  currentRole: AdminRole;
  setCurrentRole: (role: AdminRole) => void;
  themePreference: AdminThemePreference;
  setThemePreference: (theme: AdminThemePreference) => void;
  effectiveTheme: 'light' | 'dark';
  globalSearchTerm: string;
  setGlobalSearchTerm: (term: string) => void;
  pendingApprovalsCount: number;
  activeLeadsCount: number;
  usersCount: number;
  onNavigatePublic: (route: string) => void;
  children: React.ReactNode;
}

export const AdminShell: React.FC<AdminShellProps> = ({
  activeTab,
  setActiveTab,
  currentRole,
  setCurrentRole,
  themePreference,
  setThemePreference,
  effectiveTheme,
  globalSearchTerm,
  setGlobalSearchTerm,
  pendingApprovalsCount,
  activeLeadsCount,
  usersCount,
  onNavigatePublic,
  children
}) => {
  return (
    <div 
      className="hexalearn-admin-root"
      data-admin-theme={effectiveTheme}
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--admin-bg)',
        color: 'var(--admin-text-secondary)',
        display: 'flex',
        fontFamily: 'var(--admin-font-family)',
        transition: 'background-color var(--admin-transition-speed) ease, color var(--admin-transition-speed) ease'
      }}
    >
      {/* 01. ENTERPRISE SIDEBAR NAVIGATION */}
      <aside style={{
        width: '280px',
        backgroundColor: 'var(--admin-sidebar-bg)',
        borderRight: '1px solid var(--admin-border)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        flexShrink: 0
      }}>
        <div>
          {/* Logo / Header */}
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--admin-border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                borderRadius: '8px',
                backgroundColor: 'var(--admin-brand-blue)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
                fontWeight: 800
              }}>
                H
              </div>
              <div>
                <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--admin-text-primary)', letterSpacing: '-0.01em' }}>
                  HexaLearn Control
                </div>
                <div style={{ fontSize: '0.7rem', color: 'var(--admin-brand-cyan)', fontWeight: 700, letterSpacing: '0.05em' }}>
                  DIGITAL EXPERIENCE OS
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links Grouped by Enterprise Domain */}
          <div style={{ padding: '1.25rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.5rem 0.75rem' }}>
              DEMAND & CONVERSIONS
            </div>

            <button
              onClick={() => setActiveTab('demand-command')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'demand-command' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'demand-command' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'demand-command' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <Target size={16} color={activeTab === 'demand-command' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
              <span>Demand Command</span>
            </button>

            <button
              onClick={() => setActiveTab('leads-registry')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'leads-registry' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'leads-registry' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'leads-registry' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <UserCheck size={16} color={activeTab === 'leads-registry' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Leads Registry</span>
              </div>
              <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-info-bg)', color: 'var(--admin-status-info-text)', fontWeight: 700 }}>
                {activeLeadsCount} Active
              </span>
            </button>

            <button
              onClick={() => setActiveTab('form-taxonomy')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'form-taxonomy' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'form-taxonomy' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'form-taxonomy' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <Layers size={16} color={activeTab === 'form-taxonomy' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
              <span>Form Taxonomy</span>
            </button>

            <button
              onClick={() => setActiveTab('opportunities-pipeline')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'opportunities-pipeline' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'opportunities-pipeline' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'opportunities-pipeline' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <Briefcase size={16} color={activeTab === 'opportunities-pipeline' ? 'var(--admin-brand-green)' : 'var(--admin-text-dim)'} />
              <span>Opportunities Pipeline</span>
            </button>

            <button
              onClick={() => setActiveTab('seo-studio')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'seo-studio' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'seo-studio' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'seo-studio' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <Search size={16} color={activeTab === 'seo-studio' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
              <span>SEO Management Studio</span>
            </button>

            <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.75rem 0.75rem 0.5rem' }}>
              OPERATIONS & GOVERNANCE
            </div>

            <button
              onClick={() => setActiveTab('content-operations')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'content-operations' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'content-operations' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'content-operations' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <FolderOpen size={16} color={activeTab === 'content-operations' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
              <span>Content Operations</span>
            </button>

            <button
              onClick={() => setActiveTab('users-rbac')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'users-rbac' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'users-rbac' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'users-rbac' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Users size={16} color={activeTab === 'users-rbac' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Identity & RBAC</span>
              </div>
              <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-info-bg)', color: 'var(--admin-status-info-text)', fontWeight: 700 }}>
                {usersCount} Users
              </span>
            </button>

            <button
              onClick={() => setActiveTab('security-center')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'security-center' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'security-center' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'security-center' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <Shield size={16} color={activeTab === 'security-center' ? 'var(--admin-brand-green)' : 'var(--admin-text-dim)'} />
              <span>Security Events</span>
            </button>

            <button
              onClick={() => setActiveTab('asset-library')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'asset-library' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'asset-library' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'asset-library' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <FileCheck2 size={16} color={activeTab === 'asset-library' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
              <span>Asset Library</span>
            </button>

            <button
              onClick={() => setActiveTab('review-calendar')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'review-calendar' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'review-calendar' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'review-calendar' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <Calendar size={16} color={activeTab === 'review-calendar' ? 'var(--admin-brand-gold)' : 'var(--admin-text-dim)'} />
              <span>Review Schedule</span>
            </button>

            <button
              onClick={() => setActiveTab('page-health')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'page-health' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'page-health' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'page-health' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <HeartPulse size={16} color={activeTab === 'page-health' ? 'var(--admin-brand-green)' : 'var(--admin-text-dim)'} />
              <span>Page Health Matrix</span>
            </button>

            <button
              onClick={() => setActiveTab('content-registry')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'content-registry' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'content-registry' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'content-registry' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <GitBranch size={16} color={activeTab === 'content-registry' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
              <span>Content Registry</span>
            </button>

            <button
              onClick={() => setActiveTab('approvals')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'approvals' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'approvals' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'approvals' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Clock size={16} color={activeTab === 'approvals' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Approval Queue</span>
              </div>
              {pendingApprovalsCount > 0 && (
                <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.45rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)', fontWeight: 800 }}>
                  {pendingApprovalsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab('release-validation')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'release-validation' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'release-validation' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'release-validation' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <CheckCircle2 size={16} color={activeTab === 'release-validation' ? 'var(--admin-brand-green)' : 'var(--admin-text-dim)'} />
              <span>Release Validation</span>
            </button>

            <button
              onClick={() => setActiveTab('audit-log')}
              style={{
                width: '100%',
                padding: '0.65rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'audit-log' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'audit-log' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'audit-log' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.85rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                gap: '0.65rem',
                cursor: 'pointer'
              }}
            >
              <FileText size={16} color={activeTab === 'audit-log' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
              <span>Audit Trail</span>
            </button>
          </div>
        </div>

        {/* Footer info, Role Simulator & Theme Switcher */}
        <div style={{ padding: '1rem', borderTop: '1px solid var(--admin-border)' }}>
          {/* Active Role Switcher */}
          <div style={{ marginBottom: '0.75rem' }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
              ACTIVE RBAC ROLE
            </div>
            <select
              value={currentRole}
              onChange={(e) => setCurrentRole(e.target.value as AdminRole)}
              style={{
                width: '100%',
                padding: '0.35rem 0.5rem',
                borderRadius: '4px',
                backgroundColor: 'var(--admin-surface-subtle)',
                border: '1px solid var(--admin-border)',
                color: 'var(--admin-text-primary)',
                fontSize: '0.75rem',
                fontWeight: 700
              }}
            >
              <option value="SUPER_ADMIN">Super Administrator</option>
              <option value="EXECUTIVE_ADMIN">Executive Administrator</option>
              <option value="CONTENT_MANAGER">Content Manager</option>
              <option value="QA_RELEASE_MANAGER">QA & Release Manager</option>
              <option value="AUDITOR_VIEWER">Auditor / Viewer (Read Only)</option>
            </select>
          </div>

          {/* Theme Switcher */}
          <div style={{ display: 'flex', backgroundColor: 'var(--admin-surface-subtle)', padding: '0.2rem', borderRadius: '6px', border: '1px solid var(--admin-border)', marginBottom: '0.75rem' }}>
            <button onClick={() => setThemePreference('light')} style={{ flex: 1, padding: '0.3rem', borderRadius: '4px', backgroundColor: themePreference === 'light' ? 'var(--admin-surface)' : 'transparent', border: themePreference === 'light' ? '1px solid var(--admin-border)' : 'none', color: themePreference === 'light' ? 'var(--admin-brand-blue)' : 'var(--admin-text-muted)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>Light</button>
            <button onClick={() => setThemePreference('dark')} style={{ flex: 1, padding: '0.3rem', borderRadius: '4px', backgroundColor: themePreference === 'dark' ? 'var(--admin-surface)' : 'transparent', border: themePreference === 'dark' ? '1px solid var(--admin-border)' : 'none', color: themePreference === 'dark' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-muted)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>Dark</button>
            <button onClick={() => setThemePreference('system')} style={{ flex: 1, padding: '0.3rem', borderRadius: '4px', backgroundColor: themePreference === 'system' ? 'var(--admin-surface)' : 'transparent', border: themePreference === 'system' ? '1px solid var(--admin-border)' : 'none', color: themePreference === 'system' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)', fontSize: '0.75rem', fontWeight: 700, cursor: 'pointer' }}>Sys</button>
          </div>

          <button
            onClick={() => onNavigatePublic('/')}
            style={{
              width: '100%',
              padding: '0.6rem',
              borderRadius: '6px',
              backgroundColor: 'var(--admin-surface-subtle)',
              border: '1px solid var(--admin-border)',
              color: 'var(--admin-text-primary)',
              fontSize: '0.8rem',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              cursor: 'pointer'
            }}
          >
            <Eye size={14} color="var(--admin-brand-cyan)" />
            <span>View Public Website</span>
          </button>
        </div>
      </aside>

      {/* 02. MAIN WORKSPACE CONTAINER */}
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        {/* Workspace Header */}
        <header style={{
          height: '64px',
          backgroundColor: 'var(--admin-header-bg)',
          borderBottom: '1px solid var(--admin-border)',
          padding: '0 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', width: '450px' }}>
            <div style={{ position: 'relative', width: '100%' }}>
              <Search size={16} color="var(--admin-text-dim)" style={{ position: 'absolute', left: '12px', top: '10px' }} />
              <input
                type="text"
                placeholder="Global Search (Leads, Opps, Facts, Assets)..."
                value={globalSearchTerm}
                onChange={(e) => setGlobalSearchTerm(e.target.value)}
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
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
              Logged in as: <strong style={{ color: 'var(--admin-text-primary)' }}>Admin Lead ({currentRole})</strong>
            </div>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--admin-brand-blue)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '0.8rem',
              color: '#ffffff'
            }}>
              AL
            </div>
          </div>
        </header>

        {/* View Content */}
        <div style={{ padding: '2rem', flex: 1 }}>
          {children}
        </div>
      </main>
    </div>
  );
};
