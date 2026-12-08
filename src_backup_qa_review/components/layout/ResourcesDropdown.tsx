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

interface ResourcesDropdownProps {
  onClose: () => void;
  onNavigate?: (slug: string) => void;
}

export const ResourcesDropdown: React.FC<ResourcesDropdownProps> = ({ onClose, onNavigate }) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: '100%',
        right: 0,
        width: '420px',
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
        ENTERPRISE KNOWLEDGE & RESEARCH
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {NAV_RESOURCES_ARCHITECTURE.map((item, idx) => (
          <a
            key={idx}
            href={item.slug}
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
              backgroundColor: 'transparent'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = 'var(--bg-secondary)';
              e.currentTarget.style.transform = 'translateX(3px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
              e.currentTarget.style.transform = 'none';
            }}
          >
            <div style={{
              width: '34px',
              height: '34px',
              borderRadius: '8px',
              backgroundColor: 'rgba(0, 210, 212, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginTop: '2px'
            }}>
              {item.type === 'hub' && <Sparkles size={16} color="var(--brand-blue-600)" />}
              {item.type === 'blog' && <BookOpen size={16} color="var(--brand-cyan-400)" />}
              {item.type === 'glossary' && <HelpCircle size={16} color="var(--brand-gold-400)" />}
              {item.type === 'report' && <CheckCircle2 size={16} color="var(--brand-blue-600)" />}
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--brand-navy-950)' }}>
                  {item.title}
                </span>
                {item.badge && (
                  <span style={{
                    fontSize: '0.65rem',
                    fontWeight: 700,
                    padding: '0.1rem 0.4rem',
                    borderRadius: '4px',
                    backgroundColor: 'rgba(0, 69, 147, 0.08)',
                    color: 'var(--brand-blue-600)'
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
        ))}
      </div>
    </div>
  );
};
