import React, { useState } from 'react';
import { 
  Building2, 
  Globe2, 
  Workflow, 
  ShieldCheck, 
  Users, 
  Mail, 
  ArrowRight,
  ChevronRight,
  Layers
} from 'lucide-react';
import { NAV_COMPANY_ARCHITECTURE } from '../../data/navigation';

interface CompanyDropdownProps {
  onClose: () => void;
  onNavigate?: (slug: string) => void;
  onOpenConsultation?: (topic: string) => void;
}

export const CompanyDropdown: React.FC<CompanyDropdownProps> = ({ 
  onClose, 
  onNavigate,
  onOpenConsultation 
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2': return <Building2 size={18} color="var(--brand-blue-600)" />;
      case 'Layers': return <Layers size={18} color="var(--brand-cyan-400)" />;
      case 'Globe2': return <Globe2 size={18} color="var(--brand-cyan-400)" />;
      case 'Workflow': return <Workflow size={18} color="var(--brand-blue-600)" />;
      case 'ShieldCheck': return <ShieldCheck size={18} color="var(--brand-green-500)" />;
      case 'Users': return <Users size={18} color="var(--brand-gold-400)" />;
      case 'Mail': return <Mail size={18} color="var(--brand-blue-600)" />;
      default: return <Building2 size={18} />;
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: '100%',
        right: 0,
        width: '460px',
        backgroundColor: '#ffffff',
        boxShadow: '0 25px 50px -12px rgba(0, 18, 56, 0.18)',
        border: '1.5px solid var(--border-light)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.5rem',
        zIndex: 999,
        animation: 'fadeInUp 0.18s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      <div style={{
        fontSize: '0.725rem',
        fontWeight: 800,
        color: 'var(--brand-blue-600)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginBottom: '0.85rem'
      }}>
        HEXALEARN ENTERPRISE ORGANIZATION
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {NAV_COMPANY_ARCHITECTURE.map((item, idx) => {
          const isLiveSub = window.location.pathname.startsWith('/dev/website-transformation');
          const currentPath = isLiveSub ? window.location.pathname.replace('/dev/website-transformation', '') || '/' : window.location.pathname;
          const isActive = currentPath === item.slug || (item.slug === '/company/about' && currentPath === '/about-hexalearn');
          
          return (
            <a
              key={idx}
              href={item.slug}
              onClick={(e) => {
                e.preventDefault();
                onNavigate?.(item.slug);
                onClose();
              }}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.85rem',
                padding: '0.75rem',
                borderRadius: 'var(--radius-lg)',
                textDecoration: 'none',
                transition: 'all 0.18s ease',
                backgroundColor: isActive ? 'rgba(0, 69, 147, 0.08)' : 'transparent',
                borderLeft: isActive ? '3px solid var(--brand-blue-600)' : '3px solid transparent'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
                e.currentTarget.style.transform = 'translateX(3px)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.transform = 'none';
              }}
            >
              <div style={{
                width: '34px',
                height: '34px',
                borderRadius: '8px',
                backgroundColor: isActive ? 'var(--brand-blue-600)' : 'rgba(0, 69, 147, 0.06)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '2px'
              }}>
                {getIcon(item.icon)}
              </div>
              <div>
                <div style={{ fontSize: '0.9rem', fontWeight: 700, color: isActive ? 'var(--brand-blue-600)' : 'var(--brand-navy-950)' }}>
                  {item.title}
                </div>
                <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                  {item.description}
                </div>
              </div>
            </a>
          );
        })}
      </div>

      {/* Direct Contact Bar */}
      <div style={{
        marginTop: '1rem',
        paddingTop: '0.85rem',
        borderTop: '1px solid var(--border-light)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          24-Hour Guaranteed SLA
        </span>
        <button
          onClick={() => {
            onOpenConsultation?.('Company Direct Consultation');
            onClose();
          }}
          style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            color: 'var(--brand-blue-600)',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.25rem'
          }}
        >
          <span>Schedule Discussion</span>
          <ChevronRight size={13} />
        </button>
      </div>
    </div>
  );
};
