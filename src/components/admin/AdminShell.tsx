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
  Monitor,
  ShieldCheck,
  Compass,
  Award,
  Sparkles,
  LayoutDashboard,
  SlidersHorizontal,
  FileSpreadsheet,
  LogOut
} from 'lucide-react';
import { AdminRole } from '../../data/identityAccess';
import { getAuthenticatedAdminUser } from '../../services/adminAuth';

export type AdminThemePreference = 'light' | 'dark' | 'system';

export type AdminTab =
  | 'demand-command'
  | 'visitor-analytics'
  | 'leads-registry'
  | 'form-taxonomy'
  | 'opportunities-pipeline'
  | 'seo-studio'
  | 'quality-control'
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
  | 'business-facts'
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
  onLogout?: () => void;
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
  onLogout,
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
          {/* Logo/Header */}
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
                <div style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--admin-text-primary)', letterSpacing: '-0.01em' }}>HexaLearn control</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--admin-brand-cyan)', fontWeight: 700, letterSpacing: '0.05em' }}>
                  DIGITAL EXPERIENCE OS
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links Grouped by Clean Business Architecture */}
          <div style={{ padding: '1.25rem 0.75rem', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            {currentRole === 'SEO_TEAM' ? (
              <>
                <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.4rem 0.75rem 0.25rem' }}>
                  SEO OPERATIONS
                </div>
                <button
                  onClick={() => setActiveTab('seo-studio')}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    borderRadius: '6px',
                    backgroundColor: activeTab === 'seo-studio' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                    border: activeTab === 'seo-studio' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                    color: activeTab === 'seo-studio' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <Search size={15} color="var(--admin-brand-cyan)" />
                    <span>SEO Management Studio</span>
                  </div>
                  <span style={{ fontSize: '0.62rem', fontWeight: 900, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                    LIVE
                  </span>
                </button>
              </>
            ) : (
              <>
            {/* GROUP 1: CONTROL CENTER */}
            <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.4rem 0.75rem 0.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>CONTROL CENTER</span>
            </div>

            <button
              onClick={() => setActiveTab('demand-command')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'demand-command' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'demand-command' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'demand-command' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Target size={15} color={activeTab === 'demand-command' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Demand Command</span>
              </div>
            </button>

            <button
              onClick={() => setActiveTab('visitor-analytics')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'visitor-analytics' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'visitor-analytics' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'visitor-analytics' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <BarChart3 size={15} color={activeTab === 'visitor-analytics' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Visitor Analytics</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>

            <button
              onClick={() => setActiveTab('page-health')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'page-health' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'page-health' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'page-health' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <HeartPulse size={15} color={activeTab === 'page-health' ? 'var(--admin-brand-green)' : 'var(--admin-text-dim)'} />
                <span>Page Health Matrix</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-info-bg)', color: 'var(--admin-status-info-text)' }}>
                READ ONLY
              </span>
            </button>


            {/* GROUP 2: CONTENT & EXPERIENCE (Hidden) */}
            {false && (
              <>
                <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.65rem 0.75rem 0.25rem' }}>
                  CONTENT & EXPERIENCE
                </div>

                <button
                  onClick={() => setActiveTab('content-operations')}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    borderRadius: '6px',
                    backgroundColor: activeTab === 'content-operations' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                    border: activeTab === 'content-operations' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                    color: activeTab === 'content-operations' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <FolderOpen size={15} color={activeTab === 'content-operations' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                    <span>Content Operations</span>
                  </div>
                  <span style={{ fontSize: '0.62rem', fontWeight: 700, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-text-dim)' }}>
                    REF
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('content-registry')}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    borderRadius: '6px',
                    backgroundColor: activeTab === 'content-registry' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                    border: activeTab === 'content-registry' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                    color: activeTab === 'content-registry' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <GitBranch size={15} color={activeTab === 'content-registry' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                    <span>Content Registry</span>
                  </div>
                  <span style={{ fontSize: '0.62rem', fontWeight: 700, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-text-dim)' }}>
                    REF
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('asset-library')}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    borderRadius: '6px',
                    backgroundColor: activeTab === 'asset-library' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                    border: activeTab === 'asset-library' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                    color: activeTab === 'asset-library' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <FileCheck2 size={15} color={activeTab === 'asset-library' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                    <span>Asset Library</span>
                  </div>
                  <span style={{ fontSize: '0.62rem', fontWeight: 700, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-text-dim)' }}>
                    REF
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('brand-center')}
                  style={{
                    width: '100%',
                    padding: '0.6rem 0.75rem',
                    borderRadius: '6px',
                    backgroundColor: activeTab === 'brand-center' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                    border: activeTab === 'brand-center' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                    color: activeTab === 'brand-center' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <Sparkles size={15} color={activeTab === 'brand-center' ? 'var(--admin-brand-gold)' : 'var(--admin-text-dim)'} />
                    <span>Brand & Visual Standards</span>
                  </div>
                  <span style={{ fontSize: '0.62rem', fontWeight: 700, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-text-dim)' }}>
                    REF
                  </span>
                </button>
              </>
            )}


            {/* GROUP 3: BUSINESS GOVERNANCE */}
            <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.65rem 0.75rem 0.25rem' }}>
              BUSINESS GOVERNANCE
            </div>

            <button
              onClick={() => setActiveTab('business-facts')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'business-facts' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'business-facts' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'business-facts' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <BarChart3 size={15} color={activeTab === 'business-facts' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Business Facts Registry</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 900, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>

            <button
              onClick={() => setActiveTab('review-calendar')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'review-calendar' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'review-calendar' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'review-calendar' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Calendar size={15} color={activeTab === 'review-calendar' ? 'var(--admin-brand-gold)' : 'var(--admin-text-dim)'} />
                <span>Verification Calendar</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 700, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-text-dim)' }}>
                REF
              </span>
            </button>

            <button
              onClick={() => setActiveTab('approvals')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'approvals' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'approvals' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'approvals' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Clock size={15} color={activeTab === 'approvals' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Approval Queue</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)' }}>
                  PROTO
                </span>
                {pendingApprovalsCount > 0 && (
                  <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.45rem', borderRadius: '4px', backgroundColor: 'var(--admin-status-warning-bg)', color: 'var(--admin-status-warning-text)', fontWeight: 800 }}>
                    {pendingApprovalsCount}
                  </span>
                )}
              </div>
            </button>

            <button
              onClick={() => setActiveTab('leads-registry')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'leads-registry' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'leads-registry' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'leads-registry' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <UserCheck size={15} color={activeTab === 'leads-registry' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Leads Registry</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>

            <button
              onClick={() => setActiveTab('opportunities-pipeline')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'opportunities-pipeline' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'opportunities-pipeline' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'opportunities-pipeline' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Briefcase size={15} color={activeTab === 'opportunities-pipeline' ? 'var(--admin-brand-green)' : 'var(--admin-text-dim)'} />
                <span>Opportunities Pipeline</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>


            {/* GROUP 4: QUALITY & RELEASE */}
            <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.65rem 0.75rem 0.25rem' }}>
              QUALITY & RELEASE
            </div>

            <button
              onClick={() => setActiveTab('quality-control')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'quality-control' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'quality-control' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'quality-control' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <ShieldCheck size={15} color={activeTab === 'quality-control' ? 'var(--admin-brand-green)' : 'var(--admin-text-dim)'} />
                <span>Website Quality Control</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 900, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>

            <button
              onClick={() => setActiveTab('seo-studio')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'seo-studio' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'seo-studio' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'seo-studio' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Search size={15} color={activeTab === 'seo-studio' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>SEO Management Studio</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 900, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>

            <button
              onClick={() => setActiveTab('form-taxonomy')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'form-taxonomy' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'form-taxonomy' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'form-taxonomy' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Layers size={15} color={activeTab === 'form-taxonomy' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Form Taxonomy</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 700, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-surface-subtle)', color: 'var(--admin-text-dim)' }}>
                REF
              </span>
            </button>

            <button
              onClick={() => setActiveTab('release-validation')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'release-validation' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'release-validation' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'release-validation' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <CheckCircle2 size={15} color={activeTab === 'release-validation' ? 'var(--admin-brand-green)' : 'var(--admin-text-dim)'} />
                <span>Release Validation (6-Gates)</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>


            {/* GROUP 5: SYSTEM & SECURITY */}
            <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', letterSpacing: '0.08em', padding: '0.65rem 0.75rem 0.25rem' }}>
              SYSTEM & SECURITY
            </div>

            <button
              onClick={() => setActiveTab('users-rbac')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'users-rbac' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'users-rbac' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'users-rbac' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Users size={15} color={activeTab === 'users-rbac' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Identity & RBAC</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>

            <button
              onClick={() => setActiveTab('security-center')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'security-center' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'security-center' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'security-center' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <Shield size={15} color={activeTab === 'security-center' ? 'var(--admin-brand-green)' : 'var(--admin-text-dim)'} />
                <span>Security Events</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>

            <button
              onClick={() => setActiveTab('audit-log')}
              style={{
                width: '100%',
                padding: '0.6rem 0.75rem',
                borderRadius: '6px',
                backgroundColor: activeTab === 'audit-log' ? (effectiveTheme === 'dark' ? 'rgba(0, 69, 147, 0.3)' : 'rgba(0, 69, 147, 0.1)') : 'transparent',
                border: activeTab === 'audit-log' ? '1px solid var(--admin-brand-blue)' : '1px solid transparent',
                color: activeTab === 'audit-log' ? 'var(--admin-text-primary)' : 'var(--admin-text-muted)',
                fontSize: '0.82rem',
                fontWeight: 600,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                cursor: 'pointer'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                <FileText size={15} color={activeTab === 'audit-log' ? 'var(--admin-brand-cyan)' : 'var(--admin-text-dim)'} />
                <span>Forensic Audit Trail</span>
              </div>
              <span style={{ fontSize: '0.62rem', fontWeight: 800, padding: '0.1rem 0.35rem', borderRadius: '3px', backgroundColor: 'var(--admin-status-success-bg)', color: 'var(--admin-status-success-text)' }}>
                LIVE
              </span>
            </button>
              </>
            )}
          </div>
        </div>

        {/* Footer info, Role Simulator & Theme Switcher */}
        <div style={{ padding: '1rem', borderTop: '1px solid var(--admin-border)' }}>
          {/* Active Role Switcher (hidden for locked SEO_TEAM accounts) */}
          {getAuthenticatedAdminUser()?.role !== 'SEO_TEAM' && (
          <div style={{ marginBottom: '0.75rem' }}>
            <div style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--admin-text-dim)', textTransform: 'uppercase', marginBottom: '0.35rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>RBAC ROLE SIMULATOR</span>
              <span style={{ fontSize: '0.6rem', color: 'var(--admin-brand-gold)' }}>PROTOTYPE</span>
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
              <option value="SUPER_ADMIN">Super administrator</option>
              <option value="EXECUTIVE_ADMIN">Executive administrator</option>
              <option value="CONTENT_MANAGER">Content manager</option>
              <option value="SEO_TEAM">SEO Team</option>
              <option value="QA_RELEASE_MANAGER">QA & release manager</option>
              <option value="AUDITOR_VIEWER">Auditor/viewer (Read only)</option>
            </select>
          </div>
          )}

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
            <span>View public website</span>
          </button>

          {onLogout && (
            <button
              onClick={onLogout}
              style={{
                width: '100%',
                padding: '0.55rem',
                borderRadius: '6px',
                backgroundColor: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.3)',
                color: '#f87171',
                fontSize: '0.78rem',
                fontWeight: 700,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                cursor: 'pointer',
                marginTop: '0.5rem',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.22)';
                e.currentTarget.style.borderColor = '#ef4444';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.12)';
                e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
              }}
            >
              <LogOut size={13} color="#f87171" />
              <span>Sign out</span>
            </button>
          )}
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
                placeholder="Global search (Leads, opps, facts, assets)..."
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

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>
              Logged in as: <strong style={{ color: 'var(--admin-text-primary)' }}>HexaLearn Administrator ({currentRole})</strong>
            </div>
            <div style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--brand-primary, #3E8F2A)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '0.8rem',
              color: '#ffffff'
            }}>
              HA
            </div>

            {onLogout && (
              <button
                onClick={onLogout}
                title="Sign out of Admin Control Center"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.35rem 0.75rem',
                  borderRadius: '6px',
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#f87171',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.25)';
                  e.currentTarget.style.borderColor = '#ef4444';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
                  e.currentTarget.style.borderColor = 'rgba(239, 68, 68, 0.3)';
                }}
              >
                <LogOut size={13} />
                <span>Log out</span>
              </button>
            )}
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
