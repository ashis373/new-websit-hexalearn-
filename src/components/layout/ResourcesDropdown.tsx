import React from 'react';
import { 
  BookOpen, 
  FileText, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { NAV_RESOURCES_ARCHITECTURE } from '../../data/navigation';
import { getAppUrl } from '../../services/urlHelper';

interface ResourcesDropdownProps {
  onClose: () => void;
  onNavigate?: (slug: string) => void;
}

export const ResourcesDropdown: React.FC<ResourcesDropdownProps> = ({ onClose, onNavigate }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 'calc(100% - 2px)',
        right: 0,
        width: '420px',
        backgroundColor: '#ffffff',
        boxShadow: '0 25px 50px -12px rgba(0, 18, 56, 0.18), 0 0 0 1px rgba(0, 18, 56, 0.04)',
        border: '1.5px solid var(--border-light)',
        borderRadius: 'var(--radius-xl)',
        padding: '1.5rem',
        zIndex: 999,
        animation: 'headerDropdownIn 0.16s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
    >
      {/* Invisible top hover bridge spanning the trigger gap so cursor never leaves hit area */}
      <div
        style={{
          position: 'absolute',
          top: '-16px',
          left: 0,
          right: 0,
          height: '16px',
          background: 'transparent',
          pointerEvents: 'auto'
        }}
      />
      <div style={{
        fontSize: '0.725rem',
        fontWeight: 800,
        color: 'var(--brand-blue-600)',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        marginBottom: '0.85rem'
      }}>
        Enterprise knowledge & research
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {NAV_RESOURCES_ARCHITECTURE.map((item, idx) => {
          const isLiveSub = window.location.pathname.startsWith('/dev/website-transformation');
          const currentPath = isLiveSub ? window.location.pathname.replace('/dev/website-transformation', '') || '/' : window.location.pathname;
          const isActive = !item.isExternal && (
            currentPath === item.slug || 
            (item.slug === '/resources/brochures' && (currentPath === '/resources/brochures' || currentPath.startsWith('/resources/brochures')))
          );

          return (
            <a
              key={idx}
              href={item.isExternal ? item.slug : getAppUrl(item.slug)}
              target={item.isExternal ? '_blank' : undefined}
              rel={item.isExternal ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (item.isExternal) {
                  onClose();
                  return;
                }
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
                backgroundColor: isActive ? 'rgba(62, 143, 42, 0.08)' : 'transparent',
                borderLeft: isActive ? '3px solid #3E8F2A' : '3px solid transparent'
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
                backgroundColor: isActive ? '#3E8F2A' : 'rgba(62, 143, 42, 0.08)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                marginTop: '2px'
              }}>
                {item.type === 'hub' && <FileText size={16} color={isActive ? '#ffffff' : '#3E8F2A'} />}
                {item.type === 'blog' && <BookOpen size={16} color={isActive ? '#ffffff' : '#3E8F2A'} />}
                {item.type === 'glossary' && <HelpCircle size={16} color={isActive ? '#ffffff' : '#3E8F2A'} />}
                {item.type === 'report' && <CheckCircle2 size={16} color={isActive ? '#ffffff' : '#3E8F2A'} />}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: 700, color: isActive ? '#3E8F2A' : 'var(--brand-navy-950)' }}>
                    {item.title}
                  </span>
                  {item.badge && (
                    <span style={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      padding: '0.1rem 0.4rem',
                      borderRadius: '4px',
                      backgroundColor: isActive ? 'rgba(62, 143, 42, 0.15)' : 'rgba(62, 143, 42, 0.08)',
                      color: '#3E8F2A'
                    }}>
                      {item.badge}
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.775rem', color: 'var(--text-secondary)', lineHeight: 1.4, marginTop: '0.15rem' }}>
                  {item.description}
                </div>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
};
