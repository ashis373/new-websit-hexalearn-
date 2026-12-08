import React from 'react';
import { ChevronRight } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  route?: string;
}

interface SoftwareBreadcrumbProps {
  currentPage: string;
  onNavigate?: (route: string) => void;
  style?: React.CSSProperties;
}

export const SoftwareBreadcrumb: React.FC<SoftwareBreadcrumbProps> = ({
  currentPage,
  onNavigate,
  style
}) => {
  const items: BreadcrumbItem[] = [
    { label: 'Home', route: '/' },
    { label: 'Services', route: '/services' },
    { label: 'Software Engineering', route: '/services/software' },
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
          fontFamily: "var(--font-sans, 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif)",
          fontSize: '0.78rem',
          lineHeight: 1.45
        }}
      >
        {items.map((b, i) => {
          const isLast = i === items.length - 1;
          const isHome = i === 0;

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
                      boxShadow: '0 0 0 4px rgba(103, 200, 74, 0.08)'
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
                      fontWeight: 600,
                      letterSpacing: '0.02em',
                      transition: 'color 0.2s ease',
                      cursor: b.route ? 'pointer' : 'default'
                    }}
                    onMouseEnter={(e) => {
                      if (b.route) e.currentTarget.style.color = '#67C84A';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.72)';
                    }}
                  >
                    {isHome && (
                      <svg
                        width="13"
                        height="13"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                        style={{ opacity: 0.8 }}
                      >
                        <path
                          d="M3 10.5L12 3L21 10.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M5.5 9.5V20H18.5V9.5"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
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
