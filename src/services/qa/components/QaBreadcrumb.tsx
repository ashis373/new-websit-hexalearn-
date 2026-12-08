import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  route?: string;
}

interface QaBreadcrumbProps {
  currentPage?: string;
  currentPageName?: string;
  onNavigate?: (route: string) => void;
  style?: React.CSSProperties;
}

export const QaBreadcrumb: React.FC<QaBreadcrumbProps> = ({
  currentPage,
  currentPageName,
  onNavigate,
  style
}) => {
  const pageLabel = currentPage || currentPageName || '';
  const items: BreadcrumbItem[] = [
    { label: 'Home', route: '/' },
    { label: 'Services', route: '/services' },
    { label: 'Quality Assurance', route: '/services/qa-quality-engineering' },
    { label: pageLabel }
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
                      background: '#10b981',
                      display: 'inline-block',
                      boxShadow: '0 0 0 4px rgba(16, 185, 129, 0.2)'
                    }}
                  />
                  <span>{b.label}</span>
                </li>
              ) : (
                <li>
                  <a
                    href={b.route}
                    onClick={(e) => {
                      e.preventDefault();
                      if (b.route && onNavigate) onNavigate(b.route);
                    }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      color: 'rgba(255, 255, 255, 0.72)',
                      textDecoration: 'none',
                      fontWeight: 600,
                      letterSpacing: '0.02em',
                      transition: 'color 0.2s ease',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = '#10b981';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                    }}
                  >
                    {i === 0 && (
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="M3 10.5L12 3L21 10.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M5.5 9.5V20H18.5V9.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M9.5 20V14H14.5V20" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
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
