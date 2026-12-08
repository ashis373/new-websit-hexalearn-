import React from 'react';
import { 
  Building2, 
  Globe2, 
  Workflow, 
  ShieldCheck, 
  Users, 
  Mail, 
  ChevronRight,
  Layers,
  HeartHandshake,
  Award
} from 'lucide-react';
import { NAV_COMPANY_ARCHITECTURE } from '../../data/navigation';
import { getAppUrl } from '../../services/urlHelper';
import { useFactFormatter } from '../../services/businessFacts';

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
  const formatFacts = useFactFormatter();
  const getIcon = (iconName: string, isActive: boolean) => {
    const iconColor = isActive ? '#ffffff' : '#3E8F2A';
    switch (iconName) {
      case 'Building2': return <Building2 size={16} color={iconColor} />;
      case 'Layers': return <Layers size={16} color={iconColor} />;
      case 'Award': return <Award size={16} color={iconColor} />;
      case 'Globe2': return <Globe2 size={16} color={iconColor} />;
      case 'Workflow': return <Workflow size={16} color={iconColor} />;
      case 'ShieldCheck': return <ShieldCheck size={16} color={iconColor} />;
      case 'Users': return <Users size={16} color={iconColor} />;
      case 'HeartHandshake': return <HeartHandshake size={16} color={iconColor} />;
      case 'Mail': return <Mail size={16} color={iconColor} />;
      default: return <Building2 size={16} color={iconColor} />;
    }
  };

  const col1 = NAV_COMPANY_ARCHITECTURE.slice(0, 4);
  const col2 = NAV_COMPANY_ARCHITECTURE.slice(4);

  const renderNavCard = (item: typeof NAV_COMPANY_ARCHITECTURE[0], idx: number) => {
    const isLiveSub = window.location.pathname.startsWith('/dev/website-transformation');
    const currentPath = isLiveSub ? window.location.pathname.replace('/dev/website-transformation', '') || '/' : window.location.pathname;
    const isActive = currentPath === item.slug || 
      (item.slug === '/company/about' && (currentPath === '/about-hexalearn' || currentPath === '/company/about')) ||
      (item.slug === '/company/leadership' && (currentPath === '/leadership' || currentPath === '/company/leadership'));
    
    return (
      <a
        key={idx}
        href={getAppUrl(item.slug)}
        onClick={(e) => {
          e.preventDefault();
          onNavigate?.(item.slug);
          onClose();
        }}
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '0.75rem',
          padding: '0.65rem 0.75rem',
          borderRadius: 'var(--radius-lg, 12px)',
          textDecoration: 'none',
          transition: 'all 0.18s ease',
          backgroundColor: isActive ? 'rgba(62, 143, 42, 0.08)' : 'transparent',
          borderLeft: isActive ? '3px solid #3E8F2A' : '3px solid transparent'
        }}
        onMouseEnter={(e) => {
          if (!isActive) e.currentTarget.style.backgroundColor = 'var(--bg-secondary, #f8fafc)';
          e.currentTarget.style.transform = 'translateX(2px)';
        }}
        onMouseLeave={(e) => {
          if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.transform = 'none';
        }}
      >
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '8px',
          backgroundColor: isActive ? '#3E8F2A' : 'rgba(62, 143, 42, 0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          marginTop: '2px'
        }}>
          {getIcon(item.icon, isActive)}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <span style={{ 
              fontSize: '0.875rem', 
              fontWeight: 700, 
              color: isActive ? '#3E8F2A' : 'var(--brand-navy-950, #000c22)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis'
            }}>
              {item.title}
            </span>
            {(item as any).badge && (
              <span style={{
                fontSize: '0.62rem',
                fontWeight: 700,
                padding: '0.1rem 0.35rem',
                borderRadius: '4px',
                backgroundColor: isActive ? 'rgba(62, 143, 42, 0.15)' : 'rgba(62, 143, 42, 0.08)',
                color: '#3E8F2A'
              }}>
                {(item as any).badge}
              </span>
            )}
          </div>
          <div style={{ 
            fontSize: '0.75rem', 
            color: 'var(--text-secondary, #475569)', 
            lineHeight: 1.35, 
            marginTop: '0.15rem',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {formatFacts(item.description, { years: true, iso9001: true, iso27001: true })}
          </div>
        </div>
      </a>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        top: 'calc(100% - 2px)',
        right: 0,
        width: '660px',
        maxWidth: '92vw',
        backgroundColor: '#ffffff',
        boxShadow: '0 25px 50px -12px rgba(0, 18, 56, 0.18), 0 0 0 1px rgba(0, 18, 56, 0.04)',
        border: '1.5px solid var(--border-light, #e2e8f0)',
        borderRadius: 'var(--radius-xl, 16px)',
        padding: '1.25rem 1.5rem',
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
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '0.85rem',
        paddingBottom: '0.5rem',
        borderBottom: '1px solid var(--border-light, #e2e8f0)'
      }}>
        <div style={{
          fontSize: '0.725rem',
          fontWeight: 800,
          color: 'var(--brand-primary, #3E8F2A)',
          textTransform: 'uppercase',
          letterSpacing: '0.08em'
        }}>
          HexaLearn enterprise organization
        </div>
      </div>

      {/* 2-Column Desktop Grid: 4 items in Column 1, 4 items in Column 2 */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(2, 1fr)', 
        gap: '0.5rem 1.25rem' 
      }}>
        {/* Column 1: Identity, Leadership, Global Reach & Operations */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {col1.map((item, idx) => renderNavCard(item, idx))}
        </div>

        {/* Column 2: Governance, Culture, Careers & Contact */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {col2.map((item, idx) => renderNavCard(item, idx + 4))}
        </div>
      </div>

      {/* Direct Contact Bar */}
      <div style={{
        marginTop: '0.85rem',
        paddingTop: '0.75rem',
        borderTop: '1px solid var(--border-light, #e2e8f0)',
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center'
      }}>
        <button
          onClick={() => {
            onOpenConsultation?.('Company Direct Consultation');
            onClose();
          }}
          style={{
            fontSize: '0.8rem',
            fontWeight: 700,
            color: '#3E8F2A',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.25rem',
            transition: 'color 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = '#2e7d32'}
          onMouseLeave={(e) => e.currentTarget.style.color = '#3E8F2A'}
        >
          <span>Schedule discussion</span>
          <ChevronRight size={13} color="#3E8F2A" />
        </button>
      </div>
    </div>
  );
};
