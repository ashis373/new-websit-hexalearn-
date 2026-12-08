import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  route?: string;
}

interface MarketingBreadcrumbProps {
  currentPage: string;
  onNavigate?: (route: string) => void;
  style?: React.CSSProperties;
}

export const MarketingBreadcrumb: React.FC<MarketingBreadcrumbProps> = ({
  currentPage,
  onNavigate,
  style
}) => {
  const items: BreadcrumbItem[] = [
    { label: 'Home', route: '/' },
    { label: 'Services', route: '/services' },
    { label: 'Digital Growth', route: '/services/digital-marketing' },
    { label: currentPage }
  ];

  return (
    <nav
      aria-label="Breadcrumb"
      style={{
        marginBottom: '2rem',
        position: 'relative',
        zIndex: 5,
        ...style
      }}
    >
      <ol
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          gap: '0.5rem 0.7rem',
          fontFamily: 'var(--font-sans, "Inter", sans-serif)',
          fontSize: '0.78rem',
          lineHeight: 1.45
        }}
      >
        {items.map((b, i) => {
          const isLast = i === items.length - 1;

          return (
            <React.Fragment key={i}>
              {i > 0 && <ChevronRight size={13} style={{ color: 'rgba(255, 255, 255, 0.4)', flexShrink: 0 }} />}
              {isLast ? (
                <li
                  aria-current="page"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    color: '#ffffff',
                    fontWeight: 700,
                    letterSpacing: '0.02em',
                    textDecoration: 'none',
                    maxWidth: '100%'
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      width: '5px',
                      height: '5px',
                      flexShrink: 0,
                      marginTop: '0.45em',
                      borderRadius: '50%',
                      background: '#67C84A',
                      display: 'inline-block',
                      boxShadow: '0 0 0 4px rgba(103, 200, 74, 0.15)'
                    }}
                  />
                  <span>{b.label}</span>
                </li>
              ) : (
                <li>
                  <a
                    href={b.route || '#'}
                    onClick={(e) => {
                      e.preventDefault();
                      if (b.route) {
                        if (onNavigate) onNavigate(b.route);
                        else window.location.href = b.route;
                      }
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      color: 'rgba(255, 255, 255, 0.72)',
                      textDecoration: 'none',
                      transition: 'color 0.15s ease'
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#67C84A'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)'; }}
                  >
                    <span>{b.label}</span>
                  </a>
                </li>
              )}
            </React.Fragment>
          );
        })}
      </ol>
    </nav>
  );
};

